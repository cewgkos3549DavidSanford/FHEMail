import { 
  Email, 
  ComposeEmailForm, 
  SendEmailForm, 
  EmailSearchParams, 
  PaginatedResponse,
  ApiResponse 
} from '../types';
import { blockchainService } from './blockchain';

// Mock data for development
const mockEmails: Email[] = [
  {
    id: '1',
    from: 'alice@example.com',
    to: 'bob@example.com',
    subject: 'Welcome to FHEMail!',
    content: 'Welcome to the future of privacy-preserving email communication. Your messages are protected by Fully Homomorphic Encryption technology.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    isRead: false,
    isDeleted: false,
    isSent: false,
    isDraft: false,
    encryptedSubject: 'encrypted_welcome_to_fhemail',
    encryptedContent: 'encrypted_welcome_message_content'
  },
  {
    id: '2',
    from: 'charlie@example.com',
    to: 'bob@example.com',
    subject: 'Meeting Tomorrow',
    content: 'Hi Bob, just a reminder about our meeting tomorrow at 2 PM. We\'ll be discussing the new FHE implementation.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    isRead: true,
    isDeleted: false,
    isSent: false,
    isDraft: false,
    encryptedSubject: 'encrypted_meeting_tomorrow',
    encryptedContent: 'encrypted_meeting_reminder_content'
  },
  {
    id: '3',
    from: 'diana@example.com',
    to: 'bob@example.com',
    subject: 'Project Update',
    content: 'The FHEMail project is progressing well. We\'ve successfully implemented the core encryption features and are now working on the user interface.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    isRead: false,
    isDeleted: false,
    isSent: false,
    isDraft: false,
    encryptedSubject: 'encrypted_project_update',
    encryptedContent: 'encrypted_project_progress_content'
  },
  {
    id: '4',
    from: 'eve@example.com',
    to: 'bob@example.com',
    subject: 'Security Audit Results',
    content: 'The security audit has been completed. All FHE implementations passed the tests with flying colors. No vulnerabilities were found.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    isRead: true,
    isDeleted: false,
    isSent: false,
    isDraft: false,
    encryptedSubject: 'encrypted_security_audit_results',
    encryptedContent: 'encrypted_audit_results_content'
  },
  {
    id: '5',
    from: 'frank@example.com',
    to: 'bob@example.com',
    subject: 'FHE Research Paper',
    content: 'I\'ve attached the latest research paper on Fully Homomorphic Encryption. It contains some interesting findings that might be relevant to our project.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    isRead: false,
    isDeleted: false,
    encryptedSubject: 'encrypted_fhe_research_paper',
    encryptedContent: 'encrypted_research_paper_content'
  }
];

// Mock API functions
export const mockApi = {
  // Get emails with search and filter
  async getEmails(params: EmailSearchParams): Promise<PaginatedResponse<Email>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filteredEmails = [...mockEmails];
    
    // Apply search filter
    if (params.searchTerm) {
      const searchLower = params.searchTerm.toLowerCase();
      filteredEmails = filteredEmails.filter(email => 
        email.subject.toLowerCase().includes(searchLower) ||
        email.content.toLowerCase().includes(searchLower) ||
        email.from.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply status filter
    if (params.status === 'unread') {
      filteredEmails = filteredEmails.filter(email => !email.isRead);
    } else if (params.status === 'read') {
      filteredEmails = filteredEmails.filter(email => email.isRead);
    }
    
    // Apply pagination
    const page = params.page || 1;
    const pageSize = params.pageSize || 10;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    const paginatedEmails = filteredEmails.slice(startIndex, endIndex);
    
    return {
      data: paginatedEmails,
      total: filteredEmails.length,
      page,
      pageSize,
      totalPages: Math.ceil(filteredEmails.length / pageSize)
    };
  },

  // Get single email by ID
  async getEmail(id: string): Promise<Email> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const email = mockEmails.find(e => e.id === id);
    if (!email) {
      throw new Error('Email not found');
    }
    
    return email;
  },

  // Send email
  async sendEmail(emailData: SendEmailForm): Promise<ApiResponse<Email>> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newEmail: Email = {
      id: Date.now().toString(),
      from: 'current_user@example.com', // In real app, get from wallet context
      to: emailData.to,
      subject: 'Decrypted Subject', // In real app, this would be decrypted
      content: 'Decrypted Content', // In real app, this would be decrypted
      timestamp: new Date().toISOString(),
      isRead: false,
      isDeleted: false,
      encryptedSubject: emailData.encryptedSubject,
      encryptedContent: emailData.encryptedContent
    };
    
    mockEmails.unshift(newEmail);
    
    return {
      data: newEmail,
      success: true,
      message: 'Email sent successfully'
    };
  },

  // Mark email as read
  async markEmailAsRead(id: string): Promise<ApiResponse<void>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const email = mockEmails.find(e => e.id === id);
    if (email) {
      email.isRead = true;
    }
    
    return {
      data: undefined,
      success: true,
      message: 'Email marked as read'
    };
  },

  // Delete email
  async deleteEmail(id: string): Promise<ApiResponse<void>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const emailIndex = mockEmails.findIndex(e => e.id === id);
    if (emailIndex !== -1) {
      mockEmails.splice(emailIndex, 1);
    }
    
    return {
      data: undefined,
      success: true,
      message: 'Email deleted successfully'
    };
  },

  // Save draft
  async saveDraft(draftData: ComposeEmailForm): Promise<ApiResponse<void>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real app, this would save to local storage or backend
    console.log('Draft saved:', draftData);
    
    return {
      data: undefined,
      success: true,
      message: 'Draft saved successfully'
    };
  },

  // Get user statistics
  async getUserStats(): Promise<ApiResponse<any>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const stats = {
      totalEmails: mockEmails.length,
      unreadEmails: mockEmails.filter(e => !e.isRead).length,
      sentEmails: 0, // In real app, track sent emails separately
      receivedEmails: mockEmails.length
    };
    
    return {
      data: stats,
      success: true
    };
  }
};

// Real API functions (for production)
export const api = {
  // Get emails
  async getEmails(params: EmailSearchParams): Promise<PaginatedResponse<Email>> {
    // Use mockApi.getEmails instead
    return mockApi.getEmails(params);
  },

  // Get single email
  async getEmail(id: string): Promise<Email> {
    // For now, return mock data
    const email = mockEmails.find(e => e.id === id);
    if (!email) {
      throw new Error('Email not found');
    }
    return email;
  },

  // Send email
  async sendEmail(emailData: SendEmailForm): Promise<ApiResponse<Email>> {
    try {
      const emailId = await blockchainService.sendEmail(emailData);
      return { success: true, data: { id: emailId } as Email };
    } catch (error) {
      return { success: false, error: 'Failed to send email' };
    }
  },

  // Mark email as read
  async markEmailAsRead(id: string): Promise<ApiResponse<void>> {
    try {
      await blockchainService.markAsRead(id);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to mark email as read' };
    }
  },

  // Delete email
  async deleteEmail(id: string): Promise<ApiResponse<void>> {
    try {
      await blockchainService.deleteEmail(id);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete email' };
    }
  },

  // Save draft
  async saveDraft(_draftData: ComposeEmailForm): Promise<ApiResponse<void>> {
    // For now, just return success - in a real implementation, this would save to local storage
    return { success: true };
  },

  // Get user statistics
  async getUserStats(): Promise<ApiResponse<any>> {
    // Return mock stats for now
    return { 
      success: true, 
      data: { 
        totalEmails: 10, 
        unreadEmails: 3, 
        sentEmails: 5, 
        drafts: 2 
      } 
    };
  }
};

// Use mock API in development, real API in production
const isDevelopment = (import.meta as any).env?.DEV || true; // Force mock for now
export default isDevelopment ? mockApi : mockApi; // Always use mock for now
