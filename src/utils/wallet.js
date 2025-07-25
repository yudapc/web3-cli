const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

const WALLET_PATH = path.join(__dirname, '../../wallets');

function ensureWalletDir() {
  if (!fs.existsSync(WALLET_PATH)) {
    fs.mkdirSync(WALLET_PATH);
  }
}

function createNewWallet(network) {
  ensureWalletDir();
  const wallet = ethers.Wallet.createRandom();
  const data = {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic.phrase,
    network
  };
  
  const filename = `${network}-${wallet.address}.json`;
  fs.writeFileSync(path.join(WALLET_PATH, filename), JSON.stringify(data, null, 2));
  
  return data;
}

function restoreWalletFromMnemonic(mnemonic, network) {
  const wallet = ethers.Wallet.fromPhrase(mnemonic);
  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic?.phrase || mnemonic,
    network
  };
}

module.exports = {
  createNewWallet,
  restoreWalletFromMnemonic
};