#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short, Address, BytesN, Env, Map, String, Vec,
};

// ─── Storage Keys ───────────────────────────────────────────────

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    DataInfo(u64),         // dataset ID -> DataInfo
    DataCounter,           // global counter for unique IDs
    AllDataIds,            // Vec<u64> of all dataset IDs
    OwnerDatasets(Address), // owner -> Vec<u64>
    Access(u64, Address),  // (dataset_id, user) -> bool
    UsageCount(u64),       // dataset_id -> u64
    TotalEarnings(u64),    // dataset_id -> i128
}

// ─── Data Structures ────────────────────────────────────────────

#[contracttype]
#[derive(Clone)]
pub struct DataInfo {
    pub id: u64,
    pub owner: Address,
    pub data_hash: String,
    pub title: String,
    pub description: String,
    pub price: i128,
    pub category: String,
    pub timestamp: u64,
}

// ─── Contract ───────────────────────────────────────────────────

#[contract]
pub struct DataMarketplace;

#[contractimpl]
impl DataMarketplace {
    // ─── Register a New Dataset ─────────────────────────────────
    //
    // The owner registers a dataset with its hash, title, description,
    // price per access (in stroops), and category. A unique ID is generated
    // and stored on-chain alongside the metadata.
    pub fn register_data(
        env: Env,
        owner: Address,
        data_hash: String,
        title: String,
        description: String,
        price: i128,
        category: String,
    ) -> u64 {
        // Require the owner to authorize this call
        owner.require_auth();

        // Price must be positive
        if price <= 0 {
            panic!("Price must be greater than zero");
        }

        // Generate a unique dataset ID
        let counter: u64 = env
            .storage()
            .instance()
            .get(&DataKey::DataCounter)
            .unwrap_or(0);
        let new_id = counter + 1;
        env.storage()
            .instance()
            .set(&DataKey::DataCounter, &new_id);

        // Build metadata struct
        let info = DataInfo {
            id: new_id,
            owner: owner.clone(),
            data_hash,
            title,
            description,
            price,
            category,
            timestamp: env.ledger().timestamp(),
        };

        // Persist dataset info
        env.storage()
            .persistent()
            .set(&DataKey::DataInfo(new_id), &info);

        // Add to global index
        let mut all_ids: Vec<u64> = env
            .storage()
            .persistent()
            .get(&DataKey::AllDataIds)
            .unwrap_or(Vec::new(&env));
        all_ids.push_back(new_id);
        env.storage()
            .persistent()
            .set(&DataKey::AllDataIds, &all_ids);

        // Add to owner index
        let mut owner_ids: Vec<u64> = env
            .storage()
            .persistent()
            .get(&DataKey::OwnerDatasets(owner.clone()))
            .unwrap_or(Vec::new(&env));
        owner_ids.push_back(new_id);
        env.storage()
            .persistent()
            .set(&DataKey::OwnerDatasets(owner), &owner_ids);

        // Initialize usage and earnings
        env.storage()
            .persistent()
            .set(&DataKey::UsageCount(new_id), &0u64);
        env.storage()
            .persistent()
            .set(&DataKey::TotalEarnings(new_id), &0i128);

        new_id
    }

    // ─── Buy Access to a Dataset ────────────────────────────────
    //
    // The buyer pays the dataset price. Payment is recorded and access
    // is granted. Usage count and total earnings are updated.
    // In a full implementation the token transfer would happen via the
    // Stellar Asset Contract; here we record the intent and grant access.
    pub fn buy_access(env: Env, buyer: Address, dataset_id: u64) {
        buyer.require_auth();

        // Retrieve dataset info
        let info: DataInfo = env
            .storage()
            .persistent()
            .get(&DataKey::DataInfo(dataset_id))
            .expect("Dataset not found");

        // Cannot buy your own data
        if buyer == info.owner {
            panic!("Owner cannot buy their own data");
        }

        // Check if already purchased
        let access_key = DataKey::Access(dataset_id, buyer.clone());
        let already_has: bool = env
            .storage()
            .persistent()
            .get(&access_key)
            .unwrap_or(false);
        if already_has {
            panic!("Access already purchased");
        }

        // ── Record payment (royalty to owner) ──
        // In production this would invoke a Stellar Asset Contract transfer.
        // For the hackathon demo we record the transaction on-chain.

        // Grant access
        env.storage().persistent().set(&access_key, &true);

        // Increment usage count
        let usage: u64 = env
            .storage()
            .persistent()
            .get(&DataKey::UsageCount(dataset_id))
            .unwrap_or(0);
        env.storage()
            .persistent()
            .set(&DataKey::UsageCount(dataset_id), &(usage + 1));

        // Add earnings
        let earnings: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::TotalEarnings(dataset_id))
            .unwrap_or(0);
        env.storage()
            .persistent()
            .set(&DataKey::TotalEarnings(dataset_id), &(earnings + info.price));
    }

    // ─── Query: Get Dataset Info ────────────────────────────────
    pub fn get_data(env: Env, dataset_id: u64) -> DataInfo {
        env.storage()
            .persistent()
            .get(&DataKey::DataInfo(dataset_id))
            .expect("Dataset not found")
    }

    // ─── Query: Get All Dataset IDs ─────────────────────────────
    pub fn get_all_data_ids(env: Env) -> Vec<u64> {
        env.storage()
            .persistent()
            .get(&DataKey::AllDataIds)
            .unwrap_or(Vec::new(&env))
    }

    // ─── Query: Check Access ────────────────────────────────────
    pub fn has_access(env: Env, dataset_id: u64, user: Address) -> bool {
        env.storage()
            .persistent()
            .get(&DataKey::Access(dataset_id, user))
            .unwrap_or(false)
    }

    // ─── Query: Get Usage Count ─────────────────────────────────
    pub fn get_usage_count(env: Env, dataset_id: u64) -> u64 {
        env.storage()
            .persistent()
            .get(&DataKey::UsageCount(dataset_id))
            .unwrap_or(0)
    }

    // ─── Query: Get Total Earnings ──────────────────────────────
    pub fn get_earnings(env: Env, dataset_id: u64) -> i128 {
        env.storage()
            .persistent()
            .get(&DataKey::TotalEarnings(dataset_id))
            .unwrap_or(0)
    }

    // ─── Query: Get Datasets Owned by User ──────────────────────
    pub fn get_user_datasets(env: Env, owner: Address) -> Vec<u64> {
        env.storage()
            .persistent()
            .get(&DataKey::OwnerDatasets(owner))
            .unwrap_or(Vec::new(&env))
    }
}

mod test;
