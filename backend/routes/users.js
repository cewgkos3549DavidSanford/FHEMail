const express = require('express');
const router = express.Router();

// Mock user data
let mockUsers = [
  {
    id: '1',
    address: '0x1234567890123456789012345678901234567890',
    email: 'bob@example.com',
    name: 'Bob Smith',
    isRegistered: true,
    totalEmails: 5,
    totalSent: 2,
    joinDate: '2024-01-01T00:00:00.000Z',
    encryptionKey: 'mock_encryption_key_1',
    lastActive: new Date().toISOString()
  }
];

// GET /api/users/stats - Get user statistics
router.get('/stats', async (req, res) => {
  try {
    const { address } = req.query;
    
    if (!address) {
      return res.status(400).json({
        success: false,
        message: 'Wallet address is required'
      });
    }

    // Find user by address
    const user = mockUsers.find(u => u.address.toLowerCase() === address.toLowerCase());
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const stats = {
      totalEmails: user.totalEmails,
      unreadEmails: 3, // Mock data
      sentEmails: user.totalSent,
      receivedEmails: user.totalEmails - user.totalSent,
      totalUsers: mockUsers.length,
      averageResponseTime: 2.5, // hours
      lastActive: user.lastActive
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error getting user stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user statistics',
      error: error.message
    });
  }
});

// POST /api/users/register - Register new user
router.post('/register', async (req, res) => {
  try {
    const { address, email, name } = req.body;

    if (!address) {
      return res.status(400).json({
        success: false,
        message: 'Wallet address is required'
      });
    }

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.address.toLowerCase() === address.toLowerCase());
    
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already registered'
      });
    }

    const newUser = {
      id: Date.now().toString(),
      address: address.toLowerCase(),
      email: email || `${address.slice(0, 8)}@fhemail.com`,
      name: name || 'Anonymous User',
      isRegistered: true,
      totalEmails: 0,
      totalSent: 0,
      joinDate: new Date().toISOString(),
      encryptionKey: `mock_encryption_key_${Date.now()}`,
      lastActive: new Date().toISOString()
    };

    mockUsers.push(newUser);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: newUser.id,
        address: newUser.address,
        email: newUser.email,
        name: newUser.name,
        joinDate: newUser.joinDate
      }
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to register user',
      error: error.message
    });
  }
});

// GET /api/users/profile - Get user profile
router.get('/profile', async (req, res) => {
  try {
    const { address } = req.query;
    
    if (!address) {
      return res.status(400).json({
        success: false,
        message: 'Wallet address is required'
      });
    }

    const user = mockUsers.find(u => u.address.toLowerCase() === address.toLowerCase());
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Return profile without sensitive data
    const profile = {
      id: user.id,
      address: user.address,
      email: user.email,
      name: user.name,
      isRegistered: user.isRegistered,
      totalEmails: user.totalEmails,
      totalSent: user.totalSent,
      joinDate: user.joinDate,
      lastActive: user.lastActive
    };

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    console.error('Error getting user profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user profile',
      error: error.message
    });
  }
});

// PUT /api/users/profile - Update user profile
router.put('/profile', async (req, res) => {
  try {
    const { address, email, name } = req.body;
    
    if (!address) {
      return res.status(400).json({
        success: false,
        message: 'Wallet address is required'
      });
    }

    const user = mockUsers.find(u => u.address.toLowerCase() === address.toLowerCase());
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update user data
    if (email) user.email = email;
    if (name) user.name = name;
    user.lastActive = new Date().toISOString();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user.id,
        address: user.address,
        email: user.email,
        name: user.name,
        lastActive: user.lastActive
      }
    });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user profile',
      error: error.message
    });
  }
});

module.exports = router;
