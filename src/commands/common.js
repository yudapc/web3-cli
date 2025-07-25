const { ethers } = require('ethers');
const { getWallet, getProvider } = require('../utils/providers');
const { createNewWallet, restoreWalletFromMnemonic } = require('../utils/wallet');

async function checkBalance(network, address) {
  const provider = getProvider(network);
  const balance = await provider.getBalance(address);
  return ethers.formatEther(balance);
}

async function transfer(network, privateKey, toAddress, amount) {
  const wallet = getWallet(network, privateKey);
  const tx = {
    to: toAddress,
    value: ethers.parseEther(amount)
  };
  
  const txResponse = await wallet.sendTransaction(tx);
  return txResponse.hash;
}

module.exports = {
  createNewWallet,
  restoreWalletFromMnemonic,
  checkBalance,
  transfer
};