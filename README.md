# FHEMail - Privacy-Preserving Email System

## Project Overview
FHEMail is a revolutionary email system that leverages Fully Homomorphic Encryption (FHE) technology to ensure complete privacy and security. All email content remains encrypted during transmission, storage, and even during search operations, providing unprecedented privacy protection.

## Key Features

### 🔐 Privacy & Security
- **End-to-End FHE Encryption**: All email content is encrypted using Fully Homomorphic Encryption
- **Zero-Knowledge Proofs**: Verify operations without revealing sensitive data
- **Homomorphic Search**: Search encrypted emails without decrypting them
- **Decentralized Identity**: User identities managed on blockchain
- **MetaMask Integration**: Seamless wallet-based authentication

### 📧 Email Features
- **Encrypted Communication**: Send and receive fully encrypted emails
- **Privacy-Preserving Search**: Find emails without exposing content
- **Draft Management**: Save and manage email drafts securely
- **Real-time Notifications**: Get notified of new encrypted emails
- **Cross-Platform**: Works on desktop and mobile devices

### 🚀 Technical Features
- **FHE-Powered**: Built on Zama's fhEVM for homomorphic operations
- **Blockchain Storage**: Decentralized data storage on Ethereum
- **No Traditional Database**: Relies on blockchain and IPFS for data persistence
- **Modern UI**: Built with React, TypeScript, and Ant Design
- **Responsive Design**: Optimized for all screen sizes

## Technology Stack

### Smart Contracts
- **Solidity ^0.8.24**: Smart contract development
- **OpenZeppelin**: Secure contract libraries
- **Zama fhEVM**: Fully Homomorphic Encryption
- **Hardhat**: Development and deployment framework

### Frontend
- **React 18**: Modern UI framework
- **TypeScript**: Type-safe development
- **Ant Design**: Professional UI components
- **Vite**: Fast build tool
- **Ethers.js**: Blockchain interaction
- **React Query**: State management

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **No Database**: Blockchain-only storage
- **FHE Integration**: Homomorphic encryption services

## Project Structure

```
FHEMail/
├── contracts/              # Smart contracts
│   ├── src/               # Contract source code
│   │   ├── FHEMail.sol    # Main email contract
│   │   └── FHEMailBase.sol # FHE utilities
│   ├── scripts/           # Deployment scripts
│   ├── hardhat.config.js  # Hardhat configuration
│   └── package.json       # Contract dependencies
├── frontend/              # React frontend
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   └── contexts/      # React contexts
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
├── backend/               # Node.js backend
│   ├── routes/            # API routes
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
└── docs/                  # Documentation
```

## Quick Start

### Prerequisites
- Node.js 18+
- MetaMask wallet
- Git
- Ethereum Sepolia testnet ETH

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd FHEMail
```

2. **Install dependencies**
```bash
# Install smart contract dependencies
cd contracts
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

3. **Configure environment variables**
```bash
# Copy example environment file
cp env.example .env

# Edit .env with your configuration
# Required: SEPOLIA_RPC_URL, PRIVATE_KEY, VITE_FHE_ORACLE_ADDRESS
```

4. **Deploy smart contracts**
```bash
cd contracts
npm run compile
npm run deploy:sepolia
```

5. **Start the development servers**
```bash
# Start backend (Terminal 1)
cd backend
npm start

# Start frontend (Terminal 2)
cd frontend
npm run dev
```

6. **Open the application**
- Navigate to `http://localhost:3000`
- Connect your MetaMask wallet
- Start sending encrypted emails!

## Usage Guide

### Getting Started
1. **Connect Wallet**: Click "Connect Wallet" to link your MetaMask
2. **Compose Email**: Click "Compose Email" to create a new message
3. **Send Encrypted**: Your email will be encrypted using FHE before sending
4. **Search Privately**: Use the search feature to find emails without decrypting them

### Key Features
- **Encrypted Storage**: All emails are stored encrypted on the blockchain
- **Privacy-Preserving Search**: Find emails without revealing content
- **Secure Communication**: Only the intended recipient can decrypt emails
- **Decentralized**: No central authority controls your data

## Network Support

### Testnet
- **Ethereum Sepolia**: Primary testnet for development and testing
- **FHE Oracle**: Zama's FHE Oracle for homomorphic operations

### Mainnet
- Coming soon with full production deployment

## Security Features

### Encryption
- **FHE Technology**: Fully Homomorphic Encryption for all operations
- **256-bit Keys**: Strong encryption key management
- **Zero-Knowledge**: Operations without data exposure

### Privacy
- **End-to-End**: Complete encryption from sender to recipient
- **Homomorphic Search**: Search without decryption
- **Decentralized**: No central data storage

## Development

### Smart Contracts
```bash
cd contracts
npm run compile      # Compile contracts
npm run test         # Run tests
npm run deploy:sepolia # Deploy to Sepolia
```

### Frontend
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend
```bash
cd backend
npm start            # Start production server
npm run dev          # Start development server
```

## Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

- **Documentation**: Check the docs/ folder
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Join our community discussions

## Roadmap

### Phase 1 (Current)
- ✅ Basic FHE email system
- ✅ MetaMask integration
- ✅ Encrypted storage
- ✅ Privacy-preserving search

### Phase 2 (Upcoming)
- 🔄 Advanced FHE operations
- 🔄 Mobile app
- 🔄 Group messaging
- 🔄 File attachments

### Phase 3 (Future)
- 📋 Mainnet deployment
- 📋 Enterprise features
- 📋 API integrations
- 📋 Advanced analytics

---

**Note**: This is a demonstration project. Please do not use real funds for testing in production environments.