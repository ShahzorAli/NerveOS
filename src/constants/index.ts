// ============================================================
// All app-wide constants — nav items, badge colors, status labels.
// Never hardcode these values in components.
// ============================================================

export const NAV_ITEMS = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: 'dashboard',
  },
  {
    href: '/leads',
    label: 'Leads & Pipeline',
    icon: 'leads',
  },
  {
    href: '/jobs',
    label: 'Scheduling & Jobs',
    icon: 'jobs',
  },
  {
    href: '/inbox',
    label: 'AI Agent Inbox',
    icon: 'inbox',
    badge: 'AI',
  },
  {
    href: '/inventory',
    label: 'Assets & Inventory',
    icon: 'inventory',
  },
  {
    href: '/analytics',
    label: 'Business Intelligence',
    icon: 'analytics',
  },
] as const;

export const SYSTEM_NAV_ITEMS = [
  {
    href: '/settings',
    label: 'Settings',
    icon: 'settings',
  },
] as const;

export const LEAD_STAGES = [
  { id: 'new', label: 'New Lead', color: '#94A3B8' },
  { id: 'contacted', label: 'Contacted', color: '#3B82F6' },
  { id: 'qualified', label: 'Qualified', color: '#8B5CF6' },
  { id: 'proposal', label: 'Proposal', color: '#F59E0B' },
  { id: 'won', label: 'Won', color: '#10B981' },
  { id: 'lost', label: 'Lost', color: '#EF4444' },
] as const;

export const JOB_STATUS_CONFIG = {
  scheduled: { label: 'Scheduled', color: 'blue' },
  in_progress: { label: 'In Progress', color: 'amber' },
  on_hold: { label: 'On Hold', color: 'slate' },
  completed: { label: 'Completed', color: 'green' },
  cancelled: { label: 'Cancelled', color: 'red' },
} as const;

export const CONVERSATION_STATUS_CONFIG = {
  open: { label: 'Open', color: 'blue' },
  pending: { label: 'Pending', color: 'amber' },
  escalated: { label: 'Escalated', color: 'red' },
  resolved: { label: 'Resolved', color: 'green' },
} as const;

export const USER_ROLES = [
  { id: 'owner', label: 'Owner', description: 'Full access to everything including billing and destruction' },
  { id: 'admin', label: 'Admin', description: 'All access except billing and removing the owner' },
  { id: 'manager', label: 'Manager', description: 'View and edit all records, manage team assignments' },
  { id: 'staff', label: 'Staff', description: 'View and edit assigned records only' },
  { id: 'viewer', label: 'Viewer', description: 'Read-only across all pages' },
] as const;

export const KNOWLEDGE_SOURCE_TYPES = [
  { id: 'native', label: 'Write an article', icon: '✍️', description: 'Create content directly — AI reflects changes within minutes' },
  { id: 'upload', label: 'Upload a document', icon: '📄', description: 'Drop in a PDF or doc you already have' },
  { id: 'url', label: 'Sync a URL', icon: '🔗', description: 'Point to an existing FAQ or help page' },
  { id: 'integration', label: 'Connect an app', icon: '🔌', description: 'Google Drive, Notion, or an existing help desk' },
] as const;

export const SETTINGS_TABS = [
  { id: 'profile', label: 'Business Profile' },
  { id: 'team', label: 'Team & Roles' },
  { id: 'billing', label: 'Billing & Plan' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'localization', label: 'Localization' },
  { id: 'security', label: 'Security' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'branding', label: 'Branding' },
] as const;

export const ITEMS_PER_PAGE = 20;
