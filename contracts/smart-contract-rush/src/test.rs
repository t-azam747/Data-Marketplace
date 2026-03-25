#![cfg(test)]
use super::*;
use soroban_sdk::testutils::{Address as _, Ledger};
use soroban_sdk::{Address, Env};

#[test]
fn test_create_competition() {
    let env = Env::default();
    let contract_id = env.register_contract(None, SmartContractRush);
    let client = SmartContractRushClient::new(&env, &contract_id);

    let creator = Address::generate(&env);
    let title = String::from_str(&env, "Rush #1");
    let desc = String::from_str(&env, "First competition");
    let stake = 1000;
    let duration = 3600;

    env.mock_all_auths();

    let comp_id = client.create_competition(&creator, &title, &desc, &stake, &duration);
    assert_eq!(comp_id, 1);

    let comp = client.get_competition(&comp_id);
    assert_eq!(comp.title, title);
    assert_eq!(comp.stake_amount, stake);
}

#[test]
fn test_submit_solution() {
    let env = Env::default();
    let contract_id = env.register_contract(None, SmartContractRush);
    let client = SmartContractRushClient::new(&env, &contract_id);

    let creator = Address::generate(&env);
    let player = Address::generate(&env);
    let title = String::from_str(&env, "Rush #1");
    let desc = String::from_str(&env, "First competition");
    
    env.mock_all_auths();

    let comp_id = client.create_competition(&creator, &title, &desc, &100, &3600);
    
    let sol_hash = String::from_str(&env, "solution_hash_123");
    client.submit_solution(&player, &comp_id, &sol_hash);

    let submissions = client.get_submissions(&comp_id);
    assert_eq!(submissions.len(), 1);
    assert_eq!(submissions.get(0).unwrap().player, player);
}
