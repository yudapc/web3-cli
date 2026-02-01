const { ethers } = require('ethers');
const qrcode = require('qrcode-terminal');
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(resolve => rl.question(q, resolve));

async function main() {
    console.clear();
    console.log("🔒 OFFLINE COLD SIGNER (Air-Gapped)");
    console.log("===================================");

    // 1. Pilih Network (Untuk Konteks Verifikasi)
    console.log("Pilih Network untuk Signing:");
    console.log("[1] Ethereum (ETH)");
    console.log("[2] BNB Smart Chain (BSC)");
    const netChoice = await ask("Pilihan (1/2): ");
    
    // Mapping Chain ID untuk validasi keamanan
    const EXPECTED_CHAIN_ID = netChoice === '1' ? 1n : 56n; 
    const NETWORK_NAME = netChoice === '1' ? "Ethereum" : "BNB Chain";

    console.log(`✅ Mode: ${NETWORK_NAME} (Chain ID: ${EXPECTED_CHAIN_ID})\n`);

    // 2. Input Kunci Rahasia (Aman karena Offline)
    const secret = await ask("🔑 Masukkan Private Key / Seed Phrase: ");
    
    let wallet;
    try {
        if (secret.includes(" ")) {
            wallet = ethers.Wallet.fromPhrase(secret.trim());
        } else {
            wallet = new ethers.Wallet(secret.trim());
        }
        console.log(`🔓 Wallet Terbuka: ${wallet.address}\n`);
    } catch (e) {
        console.error("❌ Credential Salah!"); process.exit(1);
    }

    // 3. Input Data Transaksi (Scan QR/Paste)
    const rawInput = await ask("📲 Paste Data String (dari QR Code Online): ");
    
    try {
        const payload = JSON.parse(rawInput);
        const txData = ethers.Transaction.from(payload.data);

        // --- SECURITY CHECKPOINT (Logic SafePal) ---
        console.clear();
        console.log("⚠️  VERIFIKASI TRANSAKSI  ⚠️");
        console.log("==========================");
        console.log(`Network Label : ${payload.net}`);
        console.log(`Chain ID Tx   : ${txData.chainId} ${txData.chainId === EXPECTED_CHAIN_ID ? "✅ (MATCH)" : "❌ (MISMATCH!)"}`);
        console.log("--------------------------");
        console.log(`Tujuan (To)   : ${txData.to}`);
        console.log(`Jumlah        : ${ethers.formatEther(txData.value)} ${payload.symbol}`);
        console.log(`Nonce         : ${txData.nonce}`);
        console.log(`Max Fee/Gas   : ${ethers.formatEther(txData.maxFeePerGas || txData.gasPrice)} Gwei`);
        console.log("==========================");

        if (txData.chainId !== EXPECTED_CHAIN_ID) {
            console.log("❌ BAHAYA: Chain ID Transaksi tidak cocok dengan Network yang Anda pilih!");
            process.exit(1);
        }

        const confirm = await ask("Ketik 'YES' untuk tanda tangan: ");
        if (confirm !== 'YES') { console.log("Dibatalkan."); process.exit(0); }

        // 4. Signing
        // Re-construct object for signing
        const txRequest = {
            to: txData.to,
            value: txData.value,
            chainId: txData.chainId,
            nonce: txData.nonce,
            gasLimit: txData.gasLimit,
            gasPrice: txData.gasPrice,
            data: txData.data
        };

        const signedTx = await wallet.signTransaction(txRequest);

        console.clear();
        console.log("✅ SUKSES DITANDATANGANI!");
        console.log("Scan QR ini di Laptop Online untuk Broadcast:");
        
        qrcode.generate(signedTx, { small: true });
        
        console.log("\nSigned Hex String:");
        console.log(signedTx);
        
        console.log("\n⚠️  Segera tutup terminal dan restart komputer!");

    } catch (err) {
        console.error("❌ Gagal Decode Transaksi:", err.message);
    } finally {
        rl.close();
    }
}

main();