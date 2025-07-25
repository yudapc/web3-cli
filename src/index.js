require('dotenv').config();
const { Command } = require('commander');
const eth = require('./commands/eth');
const bsc = require('./commands/bsc');
const base = require('./commands/base');

const program = new Command();

program
  .name('web3-cli')
  .description('CLI for Ethereum, BSC and Base networks')
  .version('1.0.0');

program.addCommand(eth);
program.addCommand(bsc);
program.addCommand(base);

program.parse(process.argv);