#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short, Address, Env, String, Vec, Map,
};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Competition(u64),      // comp_id -> Competition
    CompCounter,           // global counter for comp IDs
    ActiveComps,           // Vec<u64> of active comp IDs
    Submissions(u64),     // comp_id -> Vec<Submission>
    UserRank(Address),     // user -> global rank/score
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Competition {
    pub id: u64,
    pub creator: Address,
    pub title: String,
    pub description: String,
    pub stake_amount: i128,
    pub start_time: u64,
    pub end_time: u64,
    pub status: u32,       // 0: Open, 1: Closed, 2: Awarded
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Submission {
    pub player: Address,
    pub timestamp: u64,
    pub solution_hash: String,
}

#[contract]
pub struct SmartContractRush;

#[contractimpl]
impl SmartContractRush {
    pub fn create_competition(
        env: Env,
        creator: Address,
        title: String,
        description: String,
        stake: i128,
        duration: u64,
    ) -> u64 {
        creator.require_auth();

        let counter: u64 = env.storage().instance().get(&DataKey::CompCounter).unwrap_or(0);
        let new_id = counter + 1;
        env.storage().instance().set(&DataKey::CompCounter, &new_id);

        let start_time = env.ledger().timestamp();
        let end_time = start_time + duration;

        let comp = Competition {
            id: new_id,
            creator,
            title,
            description,
            stake_amount: stake,
            start_time,
            end_time,
            status: 0,
        };

        env.storage().persistent().set(&DataKey::Competition(new_id), &comp);

        let mut active_ids: Vec<u64> = env.storage().persistent().get(&DataKey::ActiveComps).unwrap_or(Vec::new(&env));
        active_ids.push_back(new_id);
        env.storage().persistent().set(&DataKey::ActiveComps, &active_ids);

        new_id
    }

    pub fn submit_solution(env: Env, player: Address, comp_id: u64, solution_hash: String) {
        player.require_auth();

        let comp: Competition = env.storage().persistent().get(&DataKey::Competition(comp_id)).expect("Comp not found");
        
        if env.ledger().timestamp() > comp.end_time {
            panic!("Competition ended");
        }

        let mut submissions: Vec<Submission> = env.storage().persistent().get(&DataKey::Submissions(comp_id)).unwrap_or(Vec::new(&env));
        
        // Check if player already submitted
        for s in submissions.iter() {
            if s.player == player {
                panic!("Already submitted");
            }
        }

        submissions.push_back(Submission {
            player: player.clone(),
            timestamp: env.ledger().timestamp(),
            solution_hash,
        });

        env.storage().persistent().set(&DataKey::Submissions(comp_id), &submissions);
    }

    pub fn get_competition(env: Env, id: u64) -> Competition {
        env.storage().persistent().get(&DataKey::Competition(id)).expect("Comp not found")
    }

    pub fn get_submissions(env: Env, id: u64) -> Vec<Submission> {
        env.storage().persistent().get(&DataKey::Submissions(id)).unwrap_or(Vec::new(&env))
    }

    pub fn get_active_competitions(env: Env) -> Vec<u64> {
        env.storage().persistent().get(&DataKey::ActiveComps).unwrap_or(Vec::new(&env))
    }
}

mod test;
