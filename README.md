# 🔐 Text Encryption Using Cryptographic Algorithms

This is a full-stack project that demonstrates **text encryption and decryption** using both **symmetric (AES-256-GCM)** and **asymmetric (RSA)** cryptographic algorithms.

It includes:
- 🧠 **Backend:** Node.js + Express (handles encryption/decryption)
- 💻 **Frontend:** React + Vite (user interface)
- 🔒 AES-256-GCM encryption with passphrase
- 🔑 RSA public/private key generation and encryption
- REST API endpoints: `/encrypt`, `/decrypt`, `/generate-keys`

---

## 🗂️ Project Structure

```
text-encryption-crypto/
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── routes/
│   │   └── crypto.js
│   ├── utils/
│   │   └── cryptoUtils.js
│   └── keys/ (generated RSA keys - .gitignored)
├── frontend/
│   ├── package.json
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── components/
│   │       ├── EncryptForm.jsx
│   │       └── ResultCard.jsx
└── .gitignore
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/sidkori09/text-encryption-crypto.git
cd text-encryption-crypto
```

---

### 2️⃣ Run the Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend will start at **http://localhost:4000**

---

### 3️⃣ Run the Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will start at **http://localhost:5173**

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|---------|-----------|-------------|
| POST | `/api/crypto/encrypt/aes` | Encrypt plaintext using AES-256-GCM |
| POST | `/api/crypto/decrypt/aes` | Decrypt AES ciphertext |
| GET | `/api/crypto/generate-keys` | Generate RSA public/private key pair |
| POST | `/api/crypto/encrypt/rsa` | Encrypt plaintext using RSA public key |
| POST | `/api/crypto/decrypt/rsa` | Decrypt ciphertext using RSA private key |

---

## 🧠 Security Notes
This project is for **learning purposes only**.  
In production, make sure to:
- Store private keys securely (e.g., in environment variables or HSM)
- Rate-limit encryption/decryption APIs
- Validate and sanitize all inputs

---

## 📜 License
MIT License © 2025 [sidkori09](https://github.com/sidkori09)
