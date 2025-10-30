const { ethers } = require("hardhat");
require("dotenv").config({ path: "../.env" });

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Use default FHE Oracle address for testing
  const FHEOracleAddress = process.env.VITE_FHE_ORACLE_ADDRESS || "0x0000000000000000000000000000000000000000";
  
  if (FHEOracleAddress === "0x0000000000000000000000000000000000000000") {
    console.log("Using default FHE Oracle address for testing:", FHEOracleAddress);
    console.log("Note: This is a placeholder address. In production, use a real FHE Oracle contract.");
  } else {
    console.log("Using FHE Oracle address:", FHEOracleAddress);
  }

  try {
    // Deploy FHEMail contract
    console.log("\nDeploying FHEMail contract...");
    const FHEMail = await ethers.getContractFactory("FHEMail");
    const fheMail = await FHEMail.deploy(FHEOracleAddress);
    await fheMail.waitForDeployment();

    const fheMailAddress = await fheMail.getAddress();
    console.log("FHEMail contract deployed to:", fheMailAddress);

    // Verify deployment
    console.log("\nVerifying deployment...");
    const owner = await fheMail.owner();
    const fheOracle = await fheMail.FHE_ORACLE();
    
    console.log("Contract owner:", owner);
    console.log("FHE Oracle address:", fheOracle);

    // Save deployment info
    const deploymentInfo = {
      network: "sepolia",
      fheMailAddress: fheMailAddress,
      fheOracleAddress: FHEOracleAddress,
      deployer: deployer.address,
      deploymentTime: new Date().toISOString(),
      blockNumber: await ethers.provider.getBlockNumber()
    };

    console.log("\n=== Deployment Summary ===");
    console.log("Network: Sepolia Testnet");
    console.log("FHEMail Contract:", fheMailAddress);
    console.log("FHE Oracle:", FHEOracleAddress);
    console.log("Deployer:", deployer.address);
    console.log("Deployment Time:", deploymentInfo.deploymentTime);

    console.log("\n=== Next Steps ===");
    console.log("1. Update your .env file with the contract address:");
    console.log(`   VITE_CONTRACT_ADDRESS="${fheMailAddress}"`);
    console.log("2. Start the backend server:");
    console.log("   cd ../backend && npm start");
    console.log("3. Start the frontend development server:");
    console.log("   cd ../frontend && npm run dev");
    console.log("4. Open http://localhost:3000 in your browser");

    console.log("\n=== Contract ABI ===");
    console.log("The contract ABI is available in artifacts/contracts/src/FHEMail.sol/FHEMail.json");

  } catch (error) {
    console.error("Deployment failed:", error);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });