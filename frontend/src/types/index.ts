// Email related types
export interface Email {
  id: string;
  from: string;
  to: string;
  subject: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  isDeleted: boolean;
  isSent?: boolean;
  isDraft?: boolean;
  encryptedSubject?: string;
  encryptedContent?: string;
}

export interface EncryptedEmail {
  id: string;
  from: string;
  to: string;
  emailId: string;
  encryptedSubject: string;
  encryptedContent: string;
  timestamp: string;
  isRead: boolean;
  isDeleted: boolean;
}

export interface EmailMetadata {
  from: string;
  to: string;
  emailId: string;
  timestamp: string;
  isRead: boolean;
  isDeleted: boolean;
}

// User related types
export interface User {
  address: string;
  isRegistered: boolean;
  totalEmails: number;
  totalSent: number;
  joinDate: string;
  encryptionKey: string;
}

// Email composition types
export interface ComposeEmailForm {
  to: string;
  subject: string;
  content: string;
  priority: 'low' | 'normal' | 'high';
}

export interface SendEmailForm {
  to: string;
  subject: string;
  content: string;
  encryptedSubject?: string;
  encryptedContent?: string;
  recipientPublicKey?: string;
}

// Search and filter types
export interface EmailSearchParams {
  query?: string;
  searchTerm?: string;
  from?: string;
  to?: string;
  dateFrom?: string;
  dateTo?: string;
  isRead?: boolean;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface EmailQueryParams {
  searchTerm?: string;
  from?: string;
  to?: string;
  dateFrom?: string;
  dateTo?: string;
  isRead?: boolean;
  page?: number;
  pageSize?: number;
}

// Statistics types
export interface EmailStats {
  totalEmails: number;
  unreadEmails: number;
  sentEmails: number;
  receivedEmails: number;
  totalUsers: number;
  averageResponseTime: number;
}

// Notification types
export interface Notification {
  id: string;
  type: 'email' | 'system' | 'security';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

// FHE related types
export interface FHEKeyPair {
  publicKey: string;
  privateKey: string;
}

export interface EncryptionResult {
  encryptedData: string;
  keyId: string;
}

export interface DecryptionResult {
  decryptedData: string;
  success: boolean;
}

// API response types
export interface ApiResponse<T> {
  data?: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Email status enums
export enum EmailStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  RECEIVED = 'received',
  DELETED = 'deleted',
  ARCHIVED = 'archived'
}

export enum EmailPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent'
}

// Wallet connection types
export interface WalletState {
  isConnected: boolean;
  address: string | null;
  chainId: number | null;
  balance: string | null;
}

// Component props types
export interface EmailCardProps {
  email: Email;
  onRead: (emailId: string) => void;
  onDelete: (emailId: string) => void;
  onReply: (emailId: string) => void;
}

export interface ComposeEmailProps {
  onSend: (form: ComposeEmailForm) => void;
  onCancel: () => void;
  replyTo?: Email;
}

// Error types
export interface EmailError {
  code: string;
  message: string;
  details?: any;
}

// Configuration types
export interface AppConfig {
  contractAddress: string;
  fheContractAddress: string;
  networkId: number;
  rpcUrl: string;
  apiBaseUrl: string;
}
