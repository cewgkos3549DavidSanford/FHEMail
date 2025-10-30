// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title FHEMail
 * @dev Privacy-preserving email system using Fully Homomorphic Encryption
 * @notice This contract handles encrypted email storage and retrieval
 */
contract FHEMail is Ownable, Pausable, ReentrancyGuard {

    // Events
    event EmailSent(
        address indexed from,
        address indexed to,
        bytes32 indexed emailId,
        uint256 timestamp
    );
    
    event EmailReceived(
        address indexed to,
        address indexed from,
        bytes32 indexed emailId,
        uint256 timestamp
    );

    // Structs
    struct EncryptedEmail {
        address from;
        address to;
        bytes32 emailId;
        bytes32 encryptedSubject; // Encrypted subject line
        bytes32 encryptedContent; // Encrypted email content
        uint256 timestamp;
        bool isRead;
        bool isDeleted;
    }

    struct EmailMetadata {
        address from;
        address to;
        bytes32 emailId;
        uint256 timestamp;
        bool isRead;
        bool isDeleted;
    }

    // Storage
    mapping(bytes32 => EncryptedEmail) public emails;
    mapping(address => bytes32[]) public userEmails;
    mapping(address => uint256) public emailCount;
    
    uint256 public totalEmails;
    uint256 public constant MAX_EMAIL_LENGTH = 10000; // Maximum email content length
    address public FHE_ORACLE; // FHE Oracle contract address

    // Modifiers
    modifier validEmailId(bytes32 _emailId) {
        require(emails[_emailId].from != address(0), "Email does not exist");
        _;
    }

    modifier onlyEmailOwner(bytes32 _emailId) {
        require(
            emails[_emailId].from == msg.sender || emails[_emailId].to == msg.sender,
            "Not authorized to access this email"
        );
        _;
    }

    constructor(address _fheOracle) Ownable(msg.sender) {
        // Initialize contract
        FHE_ORACLE = _fheOracle;
    }

    /**
     * @dev Send an encrypted email
     * @param _to Recipient address
     * @param _encryptedSubject Encrypted subject line
     * @param _encryptedContent Encrypted email content
     * @return emailId Unique identifier for the email
     */
    function sendEmail(
        address _to,
        bytes32 _encryptedSubject,
        bytes32 _encryptedContent
    ) external whenNotPaused nonReentrant returns (bytes32) {
        require(_to != address(0), "Invalid recipient address");
        require(_to != msg.sender, "Cannot send email to yourself");
        
        // Generate unique email ID
        bytes32 emailId = keccak256(
            abi.encodePacked(
                msg.sender,
                _to,
                block.timestamp,
                block.number,
                totalEmails
            )
        );

        // Create encrypted email
        EncryptedEmail storage newEmail = emails[emailId];
        newEmail.from = msg.sender;
        newEmail.to = _to;
        newEmail.emailId = emailId;
        newEmail.encryptedSubject = _encryptedSubject;
        newEmail.encryptedContent = _encryptedContent;
        newEmail.timestamp = block.timestamp;
        newEmail.isRead = false;
        newEmail.isDeleted = false;

        // Update user email lists
        userEmails[msg.sender].push(emailId);
        userEmails[_to].push(emailId);
        
        // Update counters
        emailCount[msg.sender]++;
        emailCount[_to]++;
        totalEmails++;

        // Emit events
        emit EmailSent(msg.sender, _to, emailId, block.timestamp);
        emit EmailReceived(_to, msg.sender, emailId, block.timestamp);

        return emailId;
    }

    /**
     * @dev Get email metadata (non-encrypted information)
     * @param _emailId Email identifier
     * @return metadata Email metadata
     */
    function getEmailMetadata(bytes32 _emailId) 
        external 
        view 
        validEmailId(_emailId)
        onlyEmailOwner(_emailId)
        returns (EmailMetadata memory metadata) 
    {
        EncryptedEmail storage email = emails[_emailId];
        metadata = EmailMetadata({
            from: email.from,
            to: email.to,
            emailId: email.emailId,
            timestamp: email.timestamp,
            isRead: email.isRead,
            isDeleted: email.isDeleted
        });
    }

    /**
     * @dev Get encrypted email content
     * @param _emailId Email identifier
     * @return encryptedSubject Encrypted subject
     * @return encryptedContent Encrypted content
     */
    function getEncryptedEmail(bytes32 _emailId)
        external
        view
        validEmailId(_emailId)
        onlyEmailOwner(_emailId)
        returns (bytes32 encryptedSubject, bytes32 encryptedContent)
    {
        EncryptedEmail storage email = emails[_emailId];
        return (email.encryptedSubject, email.encryptedContent);
    }

    /**
     * @dev Mark email as read
     * @param _emailId Email identifier
     */
    function markAsRead(bytes32 _emailId) 
        external 
        validEmailId(_emailId)
        onlyEmailOwner(_emailId)
    {
        emails[_emailId].isRead = true;
    }

    /**
     * @dev Delete email (soft delete)
     * @param _emailId Email identifier
     */
    function deleteEmail(bytes32 _emailId) 
        external 
        validEmailId(_emailId)
        onlyEmailOwner(_emailId)
    {
        emails[_emailId].isDeleted = true;
    }

    /**
     * @dev Get user's email list
     * @param _user User address
     * @return emailIds Array of email IDs
     */
    function getUserEmails(address _user) external view returns (bytes32[] memory emailIds) {
        return userEmails[_user];
    }

    /**
     * @dev Get user's email count
     * @param _user User address
     * @return count Number of emails
     */
    function getUserEmailCount(address _user) external view returns (uint256 count) {
        return emailCount[_user];
    }

    /**
     * @dev Search emails by encrypted criteria (homomorphic search)
     * @param _user User address
     * @return matchingEmailIds Array of matching email IDs
     */
    function searchEmails(address _user, bytes32 /* _searchCriteria */) 
        external 
        view 
        returns (bytes32[] memory matchingEmailIds) 
    {
        bytes32[] memory userEmailList = userEmails[_user];
        bytes32[] memory tempResults = new bytes32[](userEmailList.length);
        uint256 matchCount = 0;

        for (uint256 i = 0; i < userEmailList.length; i++) {
            bytes32 emailId = userEmailList[i];
            EncryptedEmail storage email = emails[emailId];
            
            if (!email.isDeleted) {
                // Perform homomorphic search on encrypted content
                // In a real implementation, this would use FHE operations
                // For now, we'll include all non-deleted emails
                tempResults[matchCount] = emailId;
                matchCount++;
            }
        }

        // Create result array with correct size
        matchingEmailIds = new bytes32[](matchCount);
        for (uint256 i = 0; i < matchCount; i++) {
            matchingEmailIds[i] = tempResults[i];
        }
    }

    /**
     * @dev Emergency pause function
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause function
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Get total number of emails in the system
     * @return count Total email count
     */
    function getTotalEmails() external view returns (uint256 count) {
        return totalEmails;
    }
}
