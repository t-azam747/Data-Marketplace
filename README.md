# Stellar Smart Contract Rush: High-Stakes Competitive Coding ⚡

A fully functional, decentralized competitive coding platform built on the **Stellar Soroban** blockchain. Developers compete in "Rushes" to solve smart contract challenges, optimize gas, and fix vulnerabilities, with real-time on-chain tracking and rewards.

## Deployment Details

*   **Contract ID / Address:** `CDRLNIAWHX62MKLEELMJHW2E6XEC7ZRBJV25ZTJ3RG7BGLZFZUT3Z3FI`
*   **Network:** Stellar Testnet
*   **WASM Hash:** `71f7b464eb013c736cb0052e3fc6cf7183e18a97b884425b8a434bba3a25b6d8`

### Dashboard Preview

![Dashboard Preview](./frontend/src/assets/dashboard.png)

### On-Chain Verification

![On-Chain Verification](./frontend/src/assets/stellarLab.png)

## Features ✨

*   **Immersive Mission Console**: A dedicated "hacking" environment with live system logs, code viewers, and countdown timers.
*   **On-Chain Competitive Logic**: Participate in challenges where submissions are tracked on-chain for speed and accuracy.
*   **Dynamic Performance Dashboard**: Track your global rank, total XLM rewards, and active mission status with interactive charts.
*   **Premium "Rush" Aesthetics**: A high-energy neon UI built with React, Vite, and Framer Motion, offering a professional fintech feel.
*   **Stellar Wallet Integration**: Securely join rushes and broadcast solutions via the Stellar network.

## Project Architecture 🏗️

The project is divided into two main components:

1.  **Smart Contract (`/contracts/smart-contract-rush`)**: Written in Rust using the Soroban SDK (v25). It handles player staking, submission timestamps, and secure reward distribution.
2.  **Frontend (`/frontend`)**: A high-performance React + Vite application that interacts with the deployed contract on the Stellar Testnet.

---

## Getting Started 🚀

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18+)
*   [Rust](https://www.rust-lang.org/) (v1.80+)
*   [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup)
*   [Freighter Wallet Extension](https://www.freighter.app/)

### 1. Smart Contract (Phase A)

1.  **Build**:
    ```bash
    stellar contract build
    ```
2.  **Run Unit Tests**:
    ```bash
    cargo test -p smart-contract-rush
    ```
3.  **Deploy**:
    ```bash
    stellar contract deploy --wasm target/wasm32v1-none/release/smart_contract_rush.wasm --source-account <your-account> --network testnet --alias smart_contract_rush
    ```

### 2. Frontend Application (Phase B)

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173`.

---
Built with 🧡 on **Stellar Soroban**.
