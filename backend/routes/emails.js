const express = require('express');
const router = express.Router();

// Mock data for development
let mockEmails = [
  {
    id: '1',
    from: 'alice@example.com',
    to: 'bob@example.com',
    subject: 'Welcome to FHEMail!',
    content: 'Welcome to the future of privacy-preserving email communication. Your messages are protected by Fully Homomorphic Encryption technology.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    isRead: false,
    isDeleted: false,
    encryptedSubject: 'encrypted_welcome_to_fhemail',
    encryptedContent: 'encrypted_welcome_message_content'
  },
  {
    id: '2',
    from: 'charlie@example.com',
    to: 'bob@example.com',
    subject: 'Meeting Tomorrow',
    content: 'Hi Bob, just a reminder about our meeting tomorrow at 2 PM. We\'ll be discussing the new FHE implementation.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    isRead: true,
    isDeleted: false,
    encryptedSubject: 'encrypted_meeting_tomorrow',
    encryptedContent: 'encrypted_meeting_reminder_content'
  }
];

// GET /api/emails - Get all emails with pagination and filtering
router.get('/', async (req, res) => {
  try {
    const { 
      searchTerm, 
      status, 
      page = 1, 
      pageSize = 10,
      from,
      to,
      dateFrom,
      dateTo
    } = req.query;

    let filteredEmails = [...mockEmails];

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filteredEmails = filteredEmails.filter(email => 
        email.subject.toLowerCase().includes(searchLower) ||
        email.content.toLowerCase().includes(searchLower) ||
        email.from.toLowerCase().includes(searchLower)
      );
    }

    // Apply status filter
    if (status === 'unread') {
      filteredEmails = filteredEmails.filter(email => !email.isRead);
    } else if (status === 'read') {
      filteredEmails = filteredEmails.filter(email => email.isRead);
    }

    // Apply sender filter
    if (from) {
      filteredEmails = filteredEmails.filter(email => 
        email.from.toLowerCase().includes(from.toLowerCase())
      );
    }

    // Apply recipient filter
    if (to) {
      filteredEmails = filteredEmails.filter(email => 
        email.to.toLowerCase().includes(to.toLowerCase())
      );
    }

    // Apply date filters
    if (dateFrom) {
      const fromDate = new Date(dateFrom);
      filteredEmails = filteredEmails.filter(email => 
        new Date(email.timestamp) >= fromDate
      );
    }

    if (dateTo) {
      const toDate = new Date(dateTo);
      filteredEmails = filteredEmails.filter(email => 
        new Date(email.timestamp) <= toDate
      );
    }

    // Apply pagination
    const pageNum = parseInt(page);
    const pageSizeNum = parseInt(pageSize);
    const startIndex = (pageNum - 1) * pageSizeNum;
    const endIndex = startIndex + pageSizeNum;

    const paginatedEmails = filteredEmails.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: {
        emails: paginatedEmails,
        total: filteredEmails.length,
        page: pageNum,
        pageSize: pageSizeNum,
        totalPages: Math.ceil(filteredEmails.length / pageSizeNum)
      }
    });
  } catch (error) {
    console.error('Error getting emails:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve emails',
      error: error.message
    });
  }
});

// GET /api/emails/:id - Get single email by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const email = mockEmails.find(e => e.id === id);

    if (!email) {
      return res.status(404).json({
        success: false,
        message: 'Email not found'
      });
    }

    res.json({
      success: true,
      data: email
    });
  } catch (error) {
    console.error('Error getting email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve email',
      error: error.message
    });
  }
});

// POST /api/emails - Send new email
router.post('/', async (req, res) => {
  try {
    const { to, encryptedSubject, encryptedContent, recipientPublicKey } = req.body;

    if (!to || !encryptedSubject || !encryptedContent) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: to, encryptedSubject, encryptedContent'
      });
    }

    const newEmail = {
      id: Date.now().toString(),
      from: 'current_user@example.com', // In real app, get from authenticated user
      to,
      subject: 'Decrypted Subject', // In real app, this would be decrypted
      content: 'Decrypted Content', // In real app, this would be decrypted
      timestamp: new Date().toISOString(),
      isRead: false,
      isDeleted: false,
      encryptedSubject,
      encryptedContent
    };

    mockEmails.unshift(newEmail);

    res.status(201).json({
      success: true,
      message: 'Email sent successfully',
      data: newEmail
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message
    });
  }
});

// PATCH /api/emails/:id/read - Mark email as read
router.patch('/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    const email = mockEmails.find(e => e.id === id);

    if (!email) {
      return res.status(404).json({
        success: false,
        message: 'Email not found'
      });
    }

    email.isRead = true;

    res.json({
      success: true,
      message: 'Email marked as read',
      data: email
    });
  } catch (error) {
    console.error('Error marking email as read:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark email as read',
      error: error.message
    });
  }
});

// DELETE /api/emails/:id - Delete email
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const emailIndex = mockEmails.findIndex(e => e.id === id);

    if (emailIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Email not found'
      });
    }

    mockEmails.splice(emailIndex, 1);

    res.json({
      success: true,
      message: 'Email deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete email',
      error: error.message
    });
  }
});

module.exports = router;
