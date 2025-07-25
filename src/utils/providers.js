const { ethers } = require('ethers');

const PROVIDERS = {
  eth: {
    rpc: process.env.ETH_RPC || 'https://cloudflare-eth.com',
    chainId: 1
  },
  bsc: {
    rpc: process.env.BSC_RPC || 'https://bsc-dataseed.binance.org/',
    chainId: 56
  },
  base: {
    rpc: process.env.BASE_RPC || 'https://mainnet.base.org',
    chainId: 8453
  }
};

function getProvider(network) {
  return new ethers.JsonRpcProvider(PROVIDERS[network].rpc);
}

function getWallet(network, privateKey) {
  const provider = getProvider(network);
  return new ethers.Wallet(privateKey, provider);
}

module.exports = {
  getProvider,
  getWallet,
  PROVIDERS
};