// ============================================================
// All TypeScript interfaces for NerveOS.
// These mirror the future database schema — swap dummy data
// for Supabase queries by changing hooks only.
// ============================================================

export type UserRole = 'owner' | 'admin' | 'manager' | 'staff' | 'viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
}

// ------- Leads & Pipeline -------

export type LeadStage = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost';
export type LeadSource = 'form' | 'ad' | 'referral' | 'whatsapp' | 'call' | 'walk-in' | 'other';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  source: LeadSource;
  stage: LeadStage;
  score: number; // 0–100
  value: number; // estimated deal value in cents
  assigneeId?: string;
  assignee?: User;
  notes?: string;
  tags: string[];
  lostReason?: string;
  createdAt: string;
  updatedAt: string;
  lastContactedAt?: string;
  nextFollowUpAt?: string;
}

export interface Pipeline {
  id: string;
  name: string;
  stages: PipelineStage[];
  createdAt: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  color: string;
  order: number;
  automations?: string[];
}

// ------- Scheduling & Jobs -------

export type JobStatus = 'scheduled' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled';
export type JobPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Job {
  id: string;
  title: string;
  description?: string;
  leadId?: string;
  customerId: string;
  customer?: Contact;
  assigneeIds: string[];
  assignees?: User[];
  status: JobStatus;
  priority: JobPriority;
  type: string;
  scheduledAt: string;
  estimatedDuration: number; // minutes
  completedAt?: string;
  milestones: Milestone[];
  attachments: Attachment[];
  inventoryReservations: InventoryReservation[];
  invoiceId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  completedAt?: string;
  order: number;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: 'photo' | 'document' | 'signature';
  uploadedAt: string;
}

// ------- Contacts / Customers -------

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  avatarUrl?: string;
  tags: string[];
  totalJobs: number;
  totalRevenue: number; // cents
  createdAt: string;
  lastSeenAt?: string;
}

// ------- AI Agent Inbox -------

export type MessageChannel = 'chat' | 'sms' | 'whatsapp' | 'email';
export type ConversationStatus = 'open' | 'pending' | 'resolved' | 'escalated';

export interface Conversation {
  id: string;
  contactId: string;
  contact?: Contact;
  status: ConversationStatus;
  channel: MessageChannel;
  assigneeId?: string;
  assignee?: User;
  tags: string[];
  messages: Message[];
  aiConfidenceScore?: number;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  content: string;
  role: 'user' | 'ai' | 'staff';
  channel: MessageChannel;
  sentAt: string;
  isRead: boolean;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  folderId?: string;
  visibility: 'public' | 'internal';
  sourceType: 'native' | 'upload' | 'url' | 'integration';
  sourceUrl?: string;
  resolutionCount: number;
  createdAt: string;
  updatedAt: string;
}

// ------- Assets & Inventory -------

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';
export type SerialStatus = 'in_stock' | 'reserved' | 'installed' | 'returned_faulty';
export type StockLocation = 'warehouse' | 'truck_1' | 'truck_2' | 'truck_3' | 'job_site';
export type MovementType = 'receive' | 'transfer' | 'reserve' | 'install' | 'adjust' | 'return';

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  description?: string;
  unitOfMeasure: string; // e.g. 'unit', 'meter', 'box', 'roll'
  unitPrice: number; // cents
  stockQuantity: number;
  reservedQuantity: number;
  lowStockThreshold: number;
  reorderQuantity: number;
  status: StockStatus;
  serialTracked: boolean;
  location: StockLocation;
  supplier?: string;
  defaultWarrantyMonths?: number; // only for serialized
  createdAt: string;
  updatedAt: string;
}

export interface SerializedAsset {
  id: string;
  serialNumber: string;
  itemId: string;
  itemName: string;
  itemCategory: string;
  status: SerialStatus;
  location: StockLocation;
  jobId?: string;
  jobTitle?: string;
  customerId?: string;
  customerName?: string;
  receivedAt: string;
  installedAt?: string;
  warrantyExpiry?: string; // ISO date
  notes?: string;
}

export interface StockMovement {
  id: string;
  itemId: string;
  type: MovementType;
  quantity: number;
  fromLocation?: StockLocation;
  toLocation?: StockLocation;
  serialNumbers?: string[];
  jobId?: string;
  supplier?: string;
  reason?: string;
  performedBy: string;
  performedAt: string;
}

export interface InventoryTransfer {
  itemId: string;
  quantity: number;
  serialNumbers?: string[];
  fromLocation: StockLocation;
  toLocation: StockLocation;
  reason?: string;
}

export interface InventoryReservation {
  id: string;
  itemId: string;
  item?: InventoryItem;
  jobId: string;
  jobTitle?: string;
  quantity: number;
  serialNumbers?: string[];
  reservedAt: string;
}

export interface PurchaseOrder {
  id: string;
  supplier?: string;
  items: POItem[];
  status: 'draft' | 'sent' | 'received' | 'cancelled';
  totalAmount: number;
  createdAt: string;
}

export interface POItem {
  itemId: string;
  item?: InventoryItem;
  quantity: number;
  unitPrice: number;
}

// ------- Analytics -------

export interface KpiSnapshot {
  revenue: number;
  jobsCompleted: number;
  conversionRate: number;
  openConversations: number;
  leadsThisMonth: number;
  revenueChange: number; // percentage vs prior period
}

export interface ReportFilter {
  from: string;
  to: string;
  groupBy?: 'day' | 'week' | 'month';
}

// ------- API Responses -------

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
