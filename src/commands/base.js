const { Command } = require('commander');
const common = require('./common');

const program = new Command();
program.name('base');

program
  .command('create-wallet')
  .description('Create new Ethereum wallet')
  .action(() => {
    const wallet = common.createNewWallet('base');
    console.log('New Ethereum Wallet:');
    console.log(`Address: ${wallet.address}`);
    console.log(`Private Key: ${wallet.privateKey}`);
    console.log(`Mnemonic: ${wallet.mnemonic}`);
  });

program
  .command('restore <mnemonic>')
  .description('Restore wallet from mnemonic')
  .action((mnemonic) => {
    const wallet = common.restoreWalletFromMnemonic(mnemonic, 'base');
    console.log('Restored Ethereum Wallet:');
    console.log(`Address: ${wallet.address}`);
    console.log(`Private Key: ${wallet.privateKey}`);
  });

program
  .command('balance <address>')
  .description('Check ETH balance')
  .action(async (address) => {
    const balance = await common.checkBalance('base', address);
    console.log(`Balance: ${balance} ETH`);
  });

program
  .command('transfer <privateKey> <toAddress> <amount>')
  .description('Transfer ETH')
  .action(async (privateKey, toAddress, amount) => {
    const txHash = await common.transfer('base', privateKey, toAddress, amount);
    console.log(`Transaction Hash: ${txHash}`);
  });

module.exports = program;