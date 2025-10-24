const express = require('express');
const router = express.Router();
const {
  aesEncrypt,
  aesDecrypt,
  generateRsaKeyPair,
  rsaEncryptWithPublicKey,
  rsaDecryptWithPrivateKey
} = require('../utils/cryptoUtils');

router.post('/encrypt/aes', async (req, res) => {
  try {
    const { plaintext, passphrase } = req.body;
    if (!plaintext || !passphrase) return res.status(400).json({ error: 'plaintext and passphrase required' });
    const result = aesEncrypt(plaintext, passphrase);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/decrypt/aes', async (req, res) => {
  try {
    const { ciphertext, passphrase } = req.body;
    if (!ciphertext || !passphrase) return res.status(400).json({ error: 'ciphertext and passphrase required' });
    const plaintext = aesDecrypt(ciphertext, passphrase);
    res.json({ plaintext });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/generate-keys', (req, res) => {
  try {
    const keys = generateRsaKeyPair();
    res.json(keys);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/encrypt/rsa', (req, res) => {
  try {
    const { plaintext, publicKey } = req.body;
    if (!plaintext || !publicKey) return res.status(400).json({ error: 'plaintext and publicKey required' });
    const ciphertext = rsaEncryptWithPublicKey(plaintext, publicKey);
    res.json({ ciphertext });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/decrypt/rsa', (req, res) => {
  try {
    const { ciphertext, privateKey } = req.body;
    if (!ciphertext || !privateKey) return res.status(400).json({ error: 'ciphertext and privateKey required' });
    const plaintext = rsaDecryptWithPrivateKey(ciphertext, privateKey);
    res.json({ plaintext });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;