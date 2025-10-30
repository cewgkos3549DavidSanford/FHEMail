import { ethers } from 'ethers';
import { Email, SendEmailForm } from '../types';

// Contract ABI - this would be generated from the compiled contract
const FHEMAIL_ABI = [
  "function sendEmail(address _to, bytes32 _encryptedSubject, bytes32 _encryptedContent) external returns (bytes32)",
  "function getEncryptedEmail(bytes32 _emailId) external view returns (bytes32 encryptedSubject, bytes32 encryptedContent)",
  "function getUserEmails(address _user) external view returns (bytes32[] memory)",
  "function getUserEmailCount(address _user) external view returns (uint256)",
  "function searchEmails(address _user, bytes32 _searchCriteria) external view returns (bytes32[] memory)",
  "function markAsRead(bytes32 _emailId) external",
  "function deleteEmail(bytes32 _emailId) external",
  "event EmailSent(address indexed from, address indexed to, bytes32 indexed emailId, uint256 timestamp)",
  "event EmailRead(address indexed user, bytes32 indexed emailId, uint256 timestamp)",
  "event EmailDeleted(address indexed user, bytes32 indexed emailId, uint256 timestamp)"
];

// Contract address from deployment
const CONTRACT_ADDRESS = (import.meta as any).env?.VITE_CONTRACT_ADDRESS || '0x2B3073A738C5a13f7E1DCc595834068e71606972';

export class BlockchainService {
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;
  private contract: ethers.Contract | null = null;

  async connect() {
    if (typeof window.ethereum !== 'undefined') {
      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      this.contract = new ethers.Contract(CONTRACT_ADDRESS, FHEMAIL_ABI, this.signer);
      return true;
    }
    return false;
  }

  async sendEmail(form: SendEmailForm): Promise<string> {
    if (!this.contract) throw new Error('Contract not connected');

    // Encrypt subject and content (simplified - in production use real FHE)
    const encryptedSubject = ethers.keccak256(ethers.toUtf8Bytes(form.subject));
    const encryptedContent = ethers.keccak256(ethers.toUtf8Bytes(form.content));

    const tx = await this.contract.sendEmail(form.to, encryptedSubject, encryptedContent);
    await tx.wait();
    
    // Get the email ID from the transaction logs
    const receipt = await this.provider!.getTransactionReceipt(tx.hash);
    const event = this.contract.interface.parseLog(receipt!.logs[0]);
    return event!.args[2]; // emailId
  }

  async getEmails(userAddress: string): Promise<Email[]> {
    if (!this.contract) throw new Error('Contract not connected');

    const emailIds = await this.contract.getUserEmails(userAddress);
    const emails: Email[] = [];

    for (const emailId of emailIds) {
      try {
        const [encryptedSubject, encryptedContent] = await this.contract.getEncryptedEmail(emailId);
        
        // In a real implementation, you would decrypt these
        // For now, we'll create mock data
        const email: Email = {
          id: emailId,
          from: userAddress, // This would be the actual sender
          to: userAddress,   // This would be the actual recipient
          subject: `Encrypted Subject: ${encryptedSubject.substring(0, 10)}...`,
          content: `Encrypted Content: ${encryptedContent.substring(0, 20)}...`,
          timestamp: new Date().toISOString(),
          isRead: false,
          isDeleted: false
        };
        emails.push(email);
      } catch (error) {
        console.error('Error fetching email:', error);
      }
    }

    return emails;
  }

  async markAsRead(emailId: string): Promise<void> {
    if (!this.contract) throw new Error('Contract not connected');
    const tx = await this.contract.markAsRead(emailId);
    await tx.wait();
  }

  async deleteEmail(emailId: string): Promise<void> {
    if (!this.contract) throw new Error('Contract not connected');
    const tx = await this.contract.deleteEmail(emailId);
    await tx.wait();
  }

  async searchEmails(userAddress: string, searchTerm: string): Promise<Email[]> {
    if (!this.contract) throw new Error('Contract not connected');
    
    const encryptedSearch = ethers.keccak256(ethers.toUtf8Bytes(searchTerm));
    const emailIds = await this.contract.searchEmails(userAddress, encryptedSearch);
    
    // Convert email IDs to Email objects (simplified)
    return emailIds.map((id: string) => ({
      id,
      from: userAddress,
      to: userAddress,
      subject: `Search Result: ${id.substring(0, 10)}...`,
      content: `Found in search: ${searchTerm}`,
      timestamp: new Date().toISOString(),
      isRead: false,
      isDeleted: false
    }));
  }
}

export const blockchainService = new BlockchainService();
