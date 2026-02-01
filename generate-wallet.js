// =========================================================================
// OFFLINE WALLET GENERATOR (12 & 24 WORDS)
// HANYA JALANKAN SAAT KOMPUTER OFFLINE (AIR-GAPPED)
// =========================================================================

const bip39 = require('bip39');
const { BIP32Factory } = require('bip32');
const ecc = require('tiny-secp256k1');
const bitcoin = require('bitcoinjs-lib');
const { ethers } = require('ethers');

const bip32 = BIP32Factory(ecc);

// Fungsi utama untuk generate wallet
async function generateNewWallet(strength, label) {
    console.log(`\n==========================================================`);
    console.log(`   GENERATING NEW ${label} WALLET (${strength === 128 ? '12 Words' : '24 Words'})`);
    console.log(`==========================================================`);

    // 1. Generate Mnemonic (Entropy)
    // 128 bits = 12 words
    // 256 bits = 24 words
    const mnemonic = bip39.generateMnemonic(strength);
    
    console.log(`\n🔐 SEED PHRASE (${label}):`);
    console.log(`----------------------------------------------------------`);
    console.log(mnemonic);
    console.log(`----------------------------------------------------------`);

    // 2. Derive Seed & Root
    const seed = await bip39.mnemonicToSeed(mnemonic);
    const root = bip32.fromSeed(seed);

    // 3. Bitcoin (Native Segwit - bc1q)
    const btcPath = "m/84'/0'/0'/0/0";
    const btcChild = root.derivePath(btcPath);
    const { address: btcAddress } = bitcoin.payments.p2wpkh({
        pubkey: btcChild.publicKey,
        network: bitcoin.networks.bitcoin,
    });
    const btcPrivateKey = btcChild.toWIF();

    // 4. Ethereum / BNB Chain (EVM)
    const ethWallet = ethers.Wallet.fromPhrase(mnemonic);

    // 5. Output
    console.log(`\n[ BITCOIN (BTC) - Native Segwit ]`);
    console.log(`Address    : ${btcAddress}`);
    console.log(`Private Key: ${btcPrivateKey}`);

    console.log(`\n[ ETHEREUM (ETH) & BNB CHAIN (BSC) ]`);
    console.log(`Address    : ${ethWallet.address}`);
    console.log(`Private Key: ${ethWallet.privateKey}`);
}

async function main() {
    console.clear();
    console.log("🚀 STARTING SECURE GENERATION PROCESS...\n");

    // Generate 12 Kata (Standard Hot Wallet)
    await generateNewWallet(128, "12-WORD");

    // Generate 24 Kata (Standard Cold Wallet / SafePal)
    await generateNewWallet(256, "24-WORD");

    console.log("\n\n==========================================================");
    console.log("⚠️  PENTING:");
    console.log("1. Catat Seed Phrase di kertas SEKARANG.");
    console.log("2. JANGAN PERNAH screenshot atau copy-paste ke file digital.");
    console.log("3. Clear terminal & Restart PC sebelum connect internet.");
    console.log("==========================================================");
}

main().catch(console.error);