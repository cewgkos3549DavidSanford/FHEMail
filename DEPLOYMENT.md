# FHEMail Deployment Guide

## Overview
This guide covers the complete deployment process for FHEMail, including smart contracts, backend API, and frontend application.

## Prerequisites

### System Requirements
- Node.js 18 or higher
- npm 8 or higher
- Git
- MetaMask wallet
- Ethereum Sepolia testnet ETH

### Environment Setup
1. **MetaMask Installation**
   - Install MetaMask browser extension
   - Create or import a wallet
   - Switch to Sepolia testnet
   - Get test ETH from faucet

2. **RPC Provider**
   - Sign up for Infura, Alchemy, or similar service
   - Get Sepolia RPC URL
   - Add to environment variables

## Step 1: Smart Contract Deployment

### 1.1 Configure Environment
```bash
# Copy environment template
cp env.example .env

# Edit .env file with your configuration
nano .env
```

Required environment variables:
```env
SEPOLIA_RPC_URL="https://sepolia.infura.io/v3/YOUR_PROJECT_ID"
PRIVATE_KEY="your_private_key_here"
VITE_FHE_ORACLE_ADDRESS="0x..." # Zama FHE Oracle address
```

### 1.2 Install Dependencies
```bash
cd contracts
npm install
```

### 1.3 Compile Contracts
```bash
npm run compile
```

### 1.4 Deploy to Sepolia
```bash
npm run deploy:sepolia
```

### 1.5 Verify Deployment
After deployment, you should see:
- Contract address
- Transaction hash
- Gas used
- Block number

## Step 2: Backend API Deployment

### 2.1 Configure Backend
```bash
cd backend
npm install
```

### 2.2 Update Environment Variables
Add contract address to `.env`:
```env
VITE_CONTRACT_ADDRESS="0x..." # From step 1.4
```

### 2.3 Start Backend Server
```bash
# Development
npm run dev

# Production
npm start
```

### 2.4 Verify Backend
Check health endpoint:
```bash
curl http://localhost:3001/health
```

## Step 3: Frontend Deployment

### 3.1 Configure Frontend
```bash
cd frontend
npm install
```

### 3.2 Update Environment Variables
Ensure `.env` has all required variables:
```env
VITE_API_BASE_URL="http://localhost:3001/api"
VITE_CONTRACT_ADDRESS="0x..." # From step 1.4
VITE_FHE_ORACLE_ADDRESS="0x..." # Zama FHE Oracle
```

### 3.3 Build Frontend
```bash
npm run build
```

### 3.4 Start Development Server
```bash
npm run dev
```

### 3.5 Verify Frontend
Open `http://localhost:3000` in browser

## Step 4: Production Deployment

### 4.1 Frontend Deployment (GitHub Pages)

1. **Install gh-pages**
```bash
cd frontend
npm install --save-dev gh-pages
```

2. **Update package.json**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Deploy to GitHub Pages**
```bash
npm run deploy
```

### 4.2 Backend Deployment (Vercel/Netlify)

1. **Create vercel.json**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

2. **Deploy to Vercel**
```bash
npx vercel
```

### 4.3 Smart Contract Verification

1. **Install Hardhat Verify Plugin**
```bash
cd contracts
npm install --save-dev @nomicfoundation/hardhat-verify
```

2. **Add to hardhat.config.js**
```javascript
require("@nomicfoundation/hardhat-verify");

module.exports = {
  // ... existing config
  etherscan: {
    apiKey: "YOUR_ETHERSCAN_API_KEY"
  }
};
```

3. **Verify Contract**
```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS FHE_ORACLE_ADDRESS
```

## Step 5: Testing Deployment

### 5.1 Test Smart Contracts
```bash
cd contracts
npm test
```

### 5.2 Test Backend API
```bash
cd backend
npm test
```

### 5.3 Test Frontend
```bash
cd frontend
npm test
```

### 5.4 End-to-End Testing
1. Connect MetaMask wallet
2. Compose and send an email
3. Verify email appears in inbox
4. Test search functionality
5. Verify encryption/decryption

## Troubleshooting

### Common Issues

#### 1. Contract Deployment Fails
- **Issue**: Insufficient gas or network issues
- **Solution**: Check RPC URL, increase gas limit, ensure sufficient ETH

#### 2. Frontend Can't Connect to Backend
- **Issue**: CORS or network configuration
- **Solution**: Check API_BASE_URL, ensure backend is running

#### 3. MetaMask Connection Issues
- **Issue**: Wrong network or wallet not connected
- **Solution**: Switch to Sepolia, refresh page, reconnect wallet

#### 4. FHE Operations Fail
- **Issue**: Invalid FHE Oracle address
- **Solution**: Verify FHE_ORACLE_ADDRESS is correct for Sepolia

### Debug Commands

```bash
# Check contract deployment
cd contracts
npx hardhat console --network sepolia

# Check backend logs
cd backend
npm run dev

# Check frontend build
cd frontend
npm run build
```

## Security Considerations

### 1. Private Key Security
- Never commit private keys to version control
- Use environment variables for sensitive data
- Consider using hardware wallets for production

### 2. Contract Security
- Verify contracts on Etherscan
- Use established libraries (OpenZeppelin)
- Test thoroughly before deployment

### 3. API Security
- Implement rate limiting
- Use HTTPS in production
- Validate all inputs

## Monitoring and Maintenance

### 1. Contract Monitoring
- Monitor contract events
- Track gas usage
- Watch for failed transactions

### 2. Backend Monitoring
- Monitor API response times
- Track error rates
- Monitor resource usage

### 3. Frontend Monitoring
- Track user interactions
- Monitor performance metrics
- Watch for JavaScript errors

## Rollback Procedures

### 1. Smart Contract Rollback
- Deploy new contract with bug fixes
- Update frontend to use new address
- Migrate data if necessary

### 2. Backend Rollback
- Revert to previous version
- Update environment variables
- Restart services

### 3. Frontend Rollback
- Revert to previous build
- Update API endpoints
- Clear browser cache

## Support and Resources

### Documentation
- [Hardhat Documentation](https://hardhat.org/docs)
- [React Documentation](https://reactjs.org/docs)
- [Ethers.js Documentation](https://docs.ethers.io)

### Community
- GitHub Issues for bug reports
- Discord for community support
- Stack Overflow for technical questions

### Professional Support
- Contact development team
- Enterprise support available
- Custom deployment services

---

**Note**: This deployment guide is for demonstration purposes. For production deployments, additional security measures and testing are required.
