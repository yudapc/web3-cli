# web3-cli

A simple CLI to manage wallets and transactions on Ethereum, BSC, and Base networks.

## Features
- Create new wallets for ETH, BSC, and Base
- Restore wallet from mnemonic
- Check wallet balance
- Transfer coins between wallets

## Installation

1. Clone this repo and install dependencies:
   ```bash
   git clone <repo-url>
   cd web3-cli
   npm install
   ```
2. Create a `.env` file and fill in the RPC endpoints:
   ```env
   ETH_RPC=https://mainnet.infura.io/v3/YOUR_INFURA_KEY
   BSC_RPC=https://bsc-dataseed.binance.org/
   BASE_RPC=https://mainnet.base.org
   ```

## Usage

Run the following commands as needed:

### Create a New Wallet
- Ethereum:  `npm run create:wallet:eth`
- BSC:       `npm run create:wallet:bsc`
- Base:      `npm run create:wallet:base`

### Check Balance
- Ethereum:  `npm run balance:eth <address>`
- BSC:       `npm run balance:bsc <address>`
- Base:      `npm run balance:base <address>`

### Transfer Coins
- Ethereum:  `npm run send:eth <privateKey> <toAddress> <amount>`
- BSC:       `npm run send:bsc <privateKey> <toAddress> <amount>`
- Base:      `npm run send:base <privateKey> <toAddress> <amount>`

### Restore Wallet from Mnemonic
- Ethereum:  `npm run restore:wallet:eth "<mnemonic>"`
- BSC:       `npm run restore:wallet:bsc "<mnemonic>"`
- Base:      `npm run restore:wallet:base "<mnemonic>"`

Or, using node directly:
```bash
node src/index.js eth restore "your mnemonic phrase"
```

## Project Structure
- `src/index.js`         : CLI entry point
- `src/commands/`        : Commands for each chain
- `src/utils/`           : Utilities (provider, wallet, etc)
- `wallets/`             : Saved wallets

## License
MIT
