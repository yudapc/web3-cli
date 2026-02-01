// =========================================================================
// OFFLINE WALLET RESTORE (INTERACTIVE INPUT)
// HANYA JALANKAN SAAT KOMPUTER OFFLINE (AIR-GAPPED)
// =========================================================================

const bip39 = require('bip39');
const { BIP32Factory } = require('bip32');
const ecc = require('tiny-secp256k1');
const bitcoin = require('bitcoinjs-lib');
const { ethers } = require('ethers');
const readline = require('readline');

// Inisialisasi
const bip32 = BIP32Factory(ecc);

// Setup Interface Input Terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper function untuk input via terminal (Promise based)
const askQuestion = (query) => {
    return new Promise((resolve) => rl.question(query, resolve));
};

async function main() {
    console.clear();
    console.log("==================================================");
    console.log("       OFFLINE SEED PHRASE VERIFICATION");
    console.log("==================================================\n");

    try {
        // 1. Input Mnemonic dari User
        console.log("Silakan ketik/paste 12 atau 24 kata Seed Phrase Anda.");
        console.log("Pastikan dipisahkan dengan spasi (conth: witch collapse ...).");
        const rawMnemonic = await askQuestion("\n📝 Masukkan Seed Phrase: ");
        
        // Bersihkan input (trim spasi depan/belakang/double space)
        const myMnemonic = rawMnemonic.trim().replace(/\s+/g, ' ');

        // 2. Input Passphrase (Optional)
        const myPassphrase = await askQuestion("🔑 Masukkan Passphrase (Biarkan kosong jika tidak ada): ");

        console.log("\n🔄 Memproses data... Mohon tunggu...");

        // 3. Validasi
        if (!bip39.validateMnemonic(myMnemonic)) {
            throw new Error("❌ Mnemonic Seed Phrase TIDAK VALID! Cek ejaan atau urutan kata.");
        }

        // 4. Generate Root
        const seed = await bip39.mnemonicToSeed(myMnemonic, myPassphrase);
        const root = bip32.fromSeed(seed);

        // ---------------------------------------------------------------------
        // A. BITCOIN (BTC) - Native Segwit (bc1q...)
        // ---------------------------------------------------------------------
        const btcPath = "m/84'/0'/0'/0/0";
        const btcChild = root.derivePath(btcPath);
        const { address: btcAddress } = bitcoin.payments.p2wpkh({
            pubkey: btcChild.publicKey,
            network: bitcoin.networks.bitcoin,
        });
        const btcPrivateKeyWIF = btcChild.toWIF();

        console.log("\n--------------------------------------------------");
        console.log("[ BITCOIN (BTC) - Native Segwit ]");
        console.log(`Address    : ${btcAddress}`);
        console.log(`Private Key: ${btcPrivateKeyWIF}`);

        // ---------------------------------------------------------------------
        // B. ETHEREUM (ETH) & BNB CHAIN (BSC)
        // ---------------------------------------------------------------------
        const ethWallet = ethers.Wallet.fromPhrase(myMnemonic, myPassphrase);

        console.log("\n[ ETHEREUM (ETH) & BNB CHAIN (BSC) ]");
        console.log(`Address    : ${ethWallet.address}`);
        console.log(`Private Key: ${ethWallet.privateKey}`);
        console.log("--------------------------------------------------");

    } catch (error) {
        console.error("\n❌ ERROR:", error.message);
    } finally {
        rl.close();
        console.log("\n⚠️  PENTING: Segera jalankan 'history -c' atau 'Clear-History' untuk menghapus jejak input terminal!");
    }
}

main();