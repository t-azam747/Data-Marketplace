#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_register_and_get_data() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(DataMarketplace, ());
    let client = DataMarketplaceClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let hash = String::from_str(&env, "QmHash123");
    let title = String::from_str(&env, "Test Dataset");
    let desc = String::from_str(&env, "A test dataset");
    let category = String::from_str(&env, "Finance");

    let id = client.register_data(&owner, &hash, &title, &desc, &100_i128, &category);
    assert_eq!(id, 1);

    let info = client.get_data(&id);
    assert_eq!(info.owner, owner);
    assert_eq!(info.price, 100);
}

#[test]
fn test_buy_access() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(DataMarketplace, ());
    let client = DataMarketplaceClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let buyer = Address::generate(&env);
    let hash = String::from_str(&env, "QmHash456");
    let title = String::from_str(&env, "Premium Data");
    let desc = String::from_str(&env, "Premium dataset");
    let category = String::from_str(&env, "AI");

    let id = client.register_data(&owner, &hash, &title, &desc, &500_i128, &category);

    // Before purchase
    assert_eq!(client.has_access(&id, &buyer), false);

    // Purchase access
    client.buy_access(&buyer, &id);

    // After purchase
    assert_eq!(client.has_access(&id, &buyer), true);
    assert_eq!(client.get_usage_count(&id), 1);
    assert_eq!(client.get_earnings(&id), 500);
}

#[test]
fn test_multiple_datasets() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(DataMarketplace, ());
    let client = DataMarketplaceClient::new(&env, &contract_id);

    let owner = Address::generate(&env);
    let hash1 = String::from_str(&env, "QmHash1");
    let hash2 = String::from_str(&env, "QmHash2");
    let title1 = String::from_str(&env, "Dataset 1");
    let title2 = String::from_str(&env, "Dataset 2");
    let desc = String::from_str(&env, "Description");
    let cat = String::from_str(&env, "General");

    client.register_data(&owner, &hash1, &title1, &desc, &100_i128, &cat);
    client.register_data(&owner, &hash2, &title2, &desc, &200_i128, &cat);

    let all_ids = client.get_all_data_ids();
    assert_eq!(all_ids.len(), 2);

    let owner_datasets = client.get_user_datasets(&owner);
    assert_eq!(owner_datasets.len(), 2);
}
