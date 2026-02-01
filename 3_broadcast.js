const { ethers } = require('ethers');
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(resolve => rl.question(q, resolve));

const NETWORKS = {
    '1': 'https://rpc.ankr.com/eth',
    '2': 'https://bsc-dataseed.binance.org/'
};

async function main() {
    console.clear();
    console.log("🚀 TRANSACTION BROADCASTER");
    
    console.log("Pilih Network tujuan Broadcast:");
    console.log("[1] Ethereum");
    console.log("[2] BNB Smart Chain");
    const choice = await ask("Pilihan: ");
    const rpc = NETWORKS[choice] || NETWORKS['2'];

    const signedTx = await ask("\n📋 Paste Signed Hex String (dari Offline Device): ");

    try {
        console.log("Mengirim ke Blockchain...");
        const provider = new ethers.JsonRpcProvider(rpc);
        const txRes = await provider.broadcastTransaction(signedTx);
        
        console.log("\n✅ TERKIRIM!");
        console.log(`Hash: ${txRes.hash}`);
        console.log("Cek di Explorer (Etherscan/BscScan).");
    } catch (err) {
        console.error("\n❌ Gagal Broadcast:", err.message);
    } finally {
        rl.close();
    }
}

main();