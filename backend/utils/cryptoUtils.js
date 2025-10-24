const crypto = require('crypto');

function aesEncrypt(plaintext, passphrase) {
  const salt = crypto.randomBytes(16);
  const key = crypto.pbkdf2Sync(passphrase, salt, 100000, 32, 'sha256');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { ciphertext: Buffer.concat([salt, iv, tag, encrypted]).toString('base64') };
}

function aesDecrypt(payloadB64, passphrase) {
  const data = Buffer.from(payloadB64, 'base64');
  const salt = data.slice(0, 16);
  const iv = data.slice(16, 28);
  const tag = data.slice(28, 44);
  const ciphertext = data.slice(44);
  const key = crypto.pbkdf2Sync(passphrase, salt, 100000, 32, 'sha256');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return decrypted.toString('utf8');
}

function generateRsaKeyPair() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicExponent: 0x10001,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
  });
  return { publicKey, privateKey };
}

function rsaEncryptWithPublicKey(plaintext, publicKeyPem) {
  const buffer = Buffer.from(plaintext, 'utf8');
  const encrypted = crypto.publicEncrypt({ key: publicKeyPem, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, buffer);
  return encrypted.toString('base64');
}

function rsaDecryptWithPrivateKey(ciphertextBase64, privateKeyPem) {
  const buffer = Buffer.from(ciphertextBase64, 'base64');
  const decrypted = crypto.privateDecrypt({ key: privateKeyPem, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, buffer);
  return decrypted.toString('utf8');
}

module.exports = { aesEncrypt, aesDecrypt, generateRsaKeyPair, rsaEncryptWithPublicKey, rsaDecryptWithPrivateKey };