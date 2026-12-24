# SOLNEXUS Devnet Token Verifier

A work-in-progress open-source project for inspecting
Solana Devnet token information.

## Features

- Verify token mint accounts.
- Read total token supply.
- Inspect token decimals.
- Check mint authority.
- Check freeze authority.
- Read directly from Solana Devnet RPC.

## Requirements

- Node.js 18 or newer.
- Internet connection.

## Usage

Clone the repository:

    git clone https://github.com/neel43patel/solnexus-devnet-token-verifier.git

Enter the project:

    cd solnexus-devnet-token-verifier

Verify a token:

    npm run verify -- YOUR_DEVNET_MINT_ADDRESS

## Network

Solana Devnet only.

## Security

- Read-only RPC requests.
- No private keys.
- No seed phrase collection.
- No wallet signing.
- No trading or payments.

Devnet tokens have no monetary value.

## Development status

Version 0.1.0 — Initial development.
