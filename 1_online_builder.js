const { ethers } = require('ethers');
const qrcode = require('qrcode-terminal');
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// Config Network
const NETWORKS = {
    '1': { name: 'Ethereum Mainnet', rpc: 'https://rpc.ankr.com/eth', symbol: 'ETH', chainId: 1 },
    '2': { name: 'BNB Smart Chain', rpc: 'https://bsc-dataseed.binance.org/', symbol: 'BNB', chainId: 56 }
};

const ask = (q) => new Promise(resolve => rl.question(q, resolve));

async function main() {
    console.clear();
    console.log("📡 ONLINE TRANSACTION BUILDER (Watch-Only)");
    console.log("==========================================");

    // 1. Pilih Network
    console.log("Pilih Network:");
    console.log("[1] Ethereum (ETH)");
    console.log("[2] BNB Smart Chain (BSC)");
    const netChoice = await ask("Pilihan (1/2): ");
    const NETWORK = NETWORKS[netChoice] || NETWORKS['2']; // Default BNB
    console.log(`✅ Network terpilih: ${NETWORK.name}\n`);

    // 2. Input Data Transaksi (Interactive)
    const senderAddr = await ask("📤 Masukkan Alamat Pengirim (Wallet Anda): ");
    const receiverAddr = await ask("📥 Masukkan Alamat Tujuan: ");
    const amount = await ask(`💰 Masukkan Jumlah ${NETWORK.symbol}: `);

    try {
        console.log("\n🔄 Mengambil data Nonce & Gas Price dari Blockchain...");
        const provider = new ethers.JsonRpcProvider(NETWORK.rpc);
        
        // Ambil data live
        const nonce = await provider.getTransactionCount(senderAddr);
        const feeData = await provider.getFeeData();

        // Buat Objek Transaksi (Unsigned)
        const txPayload = {
            to: receiverAddr,
            value: ethers.parseEther(amount),
            chainId: NETWORK.chainId, // Hard lock chainId sesuai pilihan
            nonce: nonce,
            gasLimit: 21000,
            gasPrice: feeData.gasPrice,
        };

        const txObj = ethers.Transaction.from(txPayload);
        
        // Bungkus payload untuk ditransfer ke offline device
        const qrPayload = JSON.stringify({
            net: NETWORK.name, // Info network untuk verifikasi mata
            symbol: NETWORK.symbol,
            data: txObj.unsignedSerialized
        });

        console.clear();
        console.log("✅ DATA TRANSAKSI SIAP (BELUM DITANDA TANGANI)");
        console.log("---------------------------------------------------");
        console.log(`From:   ${senderAddr}`);
        console.log(`To:     ${receiverAddr}`);
        console.log(`Amount: ${amount} ${NETWORK.symbol}`);
        console.log(`Fee:    ~${ethers.formatEther(feeData.gasPrice * 21000n)} ${NETWORK.symbol}`);
        console.log("---------------------------------------------------");
        console.log("Scan QR ini di Laptop Offline:");
        
        qrcode.generate(qrPayload, { small: true });

        console.log("\nAtau Copy String ini:");
        console.log(qrPayload);

    } catch (err) {
        console.error("❌ Error:", err.message);
    } finally {
        rl.close();
    }
}

main();