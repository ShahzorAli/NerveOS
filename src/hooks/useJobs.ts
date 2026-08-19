'use client';

import { useState, useCallback, useMemo } from 'react';
import type { Job, Milestone } from '@/types';

// ============================================================
// Constants exported for components
// ============================================================

export const CURRENT_USER_ID = 'u1'; // Simulated logged-in user

export const STAFF = [
  { id: 'u1', name: 'Shawn Stone',    avatar: 'SS', role: 'Field Tech',    color: '#2563EB' },
  { id: 'u2', name: 'Randy Delgado',  avatar: 'RD', role: 'Field Tech',    color: '#7C3AED' },
  { id: 'u3', name: 'Emily Tyler',    avatar: 'ET', role: 'Lead Installer', color: '#059669' },
  { id: 'u4', name: 'James Okonkwo',  avatar: 'JO', role: 'Electrician',   color: '#DC2626' },
] as const;

export const JOB_TYPES = [
  {
    id: 'solar_residential',
    label: 'Solar Installation (Residential)',
    milestoneTemplate: ['Site Survey', 'Permit Approved', 'Panel Installation', 'Inverter Setup', 'Final Inspection'],
  },
  {
    id: 'solar_commercial',
    label: 'Solar Installation (Commercial)',
    milestoneTemplate: ['Engineering Design', 'Permit Submission', 'Installation', 'Commissioning', 'PTO Approval'],
  },
  {
    id: 'battery',
    label: 'Battery Backup',
    milestoneTemplate: ['Delivery Confirmed', 'Installation', 'System Testing', 'Customer Sign-off'],
  },
  {
    id: 'maintenance',
    label: 'Maintenance / Service',
    milestoneTemplate: ['Diagnostic', 'Repair / Service', 'Quality Check'],
  },
  {
    id: 'warranty',
    label: 'Warranty Visit',
    milestoneTemplate: ['Diagnosis', 'Parts Ordered', 'Repair', 'Closed'],
  },
] as const;

export type JobActivityEntry = {
  id: string;
  type: 'created' | 'assigned' | 'milestone' | 'note' | 'status' | 'rescheduled';
  text: string;
  userId: string;
  createdAt: string;
};

// ============================================================
// Dummy data — rich set of 8 jobs spanning today, future, overdue
// ============================================================

const today = new Date();
const todayStr = (h: number, m = 0) => {
  const d = new Date(today);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};
const daysFromNow = (n: number, h = 9) => {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  d.setHours(h, 0, 0, 0);
  return d.toISOString();
};

const DUMMY_JOBS: Job[] = [
  // ---- TODAY jobs (assigned to u1 = Shawn) ----
  {
    id: 'j1',
    title: 'Residential 10kW Solar Install — Martinez',
    description: 'Full rooftop install. South-facing roof, 22 panels. Customer is home all day.',
    customerId: 'c1',
    assigneeIds: ['u1', 'u3'],
    status: 'in_progress',
    priority: 'high',
    type: 'Solar Installation (Residential)',
    scheduledAt: todayStr(8),
    estimatedDuration: 480,
    milestones: [
      { id: 'm1', title: 'Site Survey',        completed: true,  completedAt: daysFromNow(-2), order: 1 },
      { id: 'm2', title: 'Permit Approved',    completed: true,  completedAt: daysFromNow(-1), order: 2 },
      { id: 'm3', title: 'Panel Installation', completed: false, order: 3 },
      { id: 'm4', title: 'Inverter Setup',     completed: false, order: 4 },
      { id: 'm5', title: 'Final Inspection',   completed: false, order: 5 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-10),
    updatedAt: daysFromNow(-1),
  },
  {
    id: 'j2',
    title: 'Battery Backup Retrofit — Park Home',
    description: 'Powerwall 2 install. Existing solar system. Main panel upgrade required.',
    customerId: 'c3',
    assigneeIds: ['u1'],
    status: 'scheduled',
    priority: 'medium',
    type: 'Battery Backup',
    scheduledAt: todayStr(13),
    estimatedDuration: 240,
    milestones: [
      { id: 'm10', title: 'Delivery Confirmed', completed: true, completedAt: daysFromNow(-1), order: 1 },
      { id: 'm11', title: 'Installation',       completed: false, order: 2 },
      { id: 'm12', title: 'System Testing',     completed: false, order: 3 },
      { id: 'm13', title: 'Customer Sign-off',  completed: false, order: 4 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-5),
    updatedAt: daysFromNow(-1),
  },
  // ---- TODAY, assigned to u2 ----
  {
    id: 'j3',
    title: 'Commercial 50kW System — Acme HQ',
    description: 'Phase 2 installation. Roof access via loading dock. Security clearance required.',
    customerId: 'c2',
    assigneeIds: ['u2', 'u4'],
    status: 'in_progress',
    priority: 'high',
    type: 'Solar Installation (Commercial)',
    scheduledAt: todayStr(9),
    estimatedDuration: 960,
    milestones: [
      { id: 'm6', title: 'Engineering Design', completed: true,  completedAt: daysFromNow(-3), order: 1 },
      { id: 'm7', title: 'Permit Submission',  completed: true,  completedAt: daysFromNow(-2), order: 2 },
      { id: 'm8', title: 'Installation',       completed: false, order: 3 },
      { id: 'm9', title: 'Commissioning',      completed: false, order: 4 },
      { id: 'm14', title: 'PTO Approval',      completed: false, order: 5 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-14),
    updatedAt: daysFromNow(-1),
  },
  // ---- OVERDUE (past scheduled date, not completed) ----
  {
    id: 'j4',
    title: 'Warranty Visit — Thompson Residence',
    description: 'Microinverter fault reported. System offline since last week.',
    customerId: 'c4',
    assigneeIds: ['u2'],
    status: 'scheduled',
    priority: 'urgent',
    type: 'Warranty Visit',
    scheduledAt: daysFromNow(-3, 10),
    estimatedDuration: 120,
    milestones: [
      { id: 'm15', title: 'Diagnosis',     completed: false, order: 1 },
      { id: 'm16', title: 'Parts Ordered', completed: false, order: 2 },
      { id: 'm17', title: 'Repair',        completed: false, order: 3 },
      { id: 'm18', title: 'Closed',        completed: false, order: 4 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-7),
    updatedAt: daysFromNow(-3),
  },
  {
    id: 'j5',
    title: 'Annual Maintenance — Greenleaf Estate',
    description: 'Panel cleaning + inverter health check. 32-panel system.',
    customerId: 'c5',
    assigneeIds: ['u3'],
    status: 'on_hold',
    priority: 'low',
    type: 'Maintenance / Service',
    scheduledAt: daysFromNow(-5, 11),
    estimatedDuration: 180,
    milestones: [
      { id: 'm19', title: 'Diagnostic',       completed: true, completedAt: daysFromNow(-5), order: 1 },
      { id: 'm20', title: 'Repair / Service', completed: false, order: 2 },
      { id: 'm21', title: 'Quality Check',    completed: false, order: 3 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-12),
    updatedAt: daysFromNow(-5),
  },
  // ---- FUTURE ----
  {
    id: 'j6',
    title: '8kW Rooftop Install — Nguyen Family',
    description: 'New build. 18 panels. Trench for underground conduit required.',
    customerId: 'c6',
    assigneeIds: ['u1', 'u4'],
    status: 'scheduled',
    priority: 'medium',
    type: 'Solar Installation (Residential)',
    scheduledAt: daysFromNow(2, 8),
    estimatedDuration: 360,
    milestones: [
      { id: 'm22', title: 'Site Survey',        completed: true,  completedAt: daysFromNow(-1), order: 1 },
      { id: 'm23', title: 'Permit Approved',    completed: false, order: 2 },
      { id: 'm24', title: 'Panel Installation', completed: false, order: 3 },
      { id: 'm25', title: 'Inverter Setup',     completed: false, order: 4 },
      { id: 'm26', title: 'Final Inspection',   completed: false, order: 5 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-6),
    updatedAt: daysFromNow(-1),
  },
  {
    id: 'j7',
    title: 'EV Charger + Solar Bundle — Rivera',
    description: 'Level 2 charger install alongside 6kW solar. Panel upgrade to 200A.',
    customerId: 'c7',
    assigneeIds: [],
    status: 'scheduled',
    priority: 'medium',
    type: 'Solar Installation (Residential)',
    scheduledAt: daysFromNow(4, 9),
    estimatedDuration: 480,
    milestones: [
      { id: 'm27', title: 'Site Survey',        completed: false, order: 1 },
      { id: 'm28', title: 'Permit Approved',    completed: false, order: 2 },
      { id: 'm29', title: 'Panel Installation', completed: false, order: 3 },
      { id: 'm30', title: 'Inverter Setup',     completed: false, order: 4 },
      { id: 'm31', title: 'Final Inspection',   completed: false, order: 5 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-2),
    updatedAt: daysFromNow(-2),
  },
  // ---- COMPLETED ----
  {
    id: 'j8',
    title: '15kW Ground Mount — Harrington Farm',
    description: 'Commercial ground mount array. All milestones complete.',
    customerId: 'c8',
    assigneeIds: ['u1', 'u2', 'u3'],
    status: 'completed',
    priority: 'high',
    type: 'Solar Installation (Commercial)',
    scheduledAt: daysFromNow(-8, 7),
    estimatedDuration: 720,
    completedAt: daysFromNow(-6),
    milestones: [
      { id: 'm32', title: 'Engineering Design', completed: true, completedAt: daysFromNow(-14), order: 1 },
      { id: 'm33', title: 'Permit Submission',  completed: true, completedAt: daysFromNow(-10), order: 2 },
      { id: 'm34', title: 'Installation',       completed: true, completedAt: daysFromNow(-8),  order: 3 },
      { id: 'm35', title: 'Commissioning',      completed: true, completedAt: daysFromNow(-7),  order: 4 },
      { id: 'm36', title: 'PTO Approval',       completed: true, completedAt: daysFromNow(-6),  order: 5 },
    ],
    attachments: [],
    inventoryReservations: [],
    createdAt: daysFromNow(-20),
    updatedAt: daysFromNow(-6),
  },
];

export const DUMMY_CUSTOMERS: Record<string, { name: string; address: string; phone: string }> = {
  c1: { name: 'Carlos Martinez',   address: '142 Sunridge Dr, Phoenix AZ',    phone: '+1 555 0181' },
  c2: { name: 'Acme Corporation',  address: '400 Commerce Blvd, Scottsdale AZ', phone: '+1 555 0192' },
  c3: { name: 'Park Home LLC',     address: '88 Maple Lane, Tempe AZ',         phone: '+1 555 0134' },
  c4: { name: 'Bill Thompson',     address: '31 Cactus Way, Chandler AZ',      phone: '+1 555 0167' },
  c5: { name: 'Greenleaf Estate',  address: '9 Palomino Rd, Mesa AZ',          phone: '+1 555 0123' },
  c6: { name: 'Linda Nguyen',      address: '220 Desert Rose St, Gilbert AZ',  phone: '+1 555 0145' },
  c7: { name: 'Marco Rivera',      address: '55 Vista Verde, Peoria AZ',       phone: '+1 555 0156' },
  c8: { name: 'Harrington Farm',   address: '1200 Valley Rd, Buckeye AZ',      phone: '+1 555 0112' },
};

export const DUMMY_JOB_ACTIVITY: Record<string, JobActivityEntry[]> = {
  j1: [
    { id: 'a1', type: 'created',   text: 'Job created from won lead',                       userId: 'u1', createdAt: daysFromNow(-10) },
    { id: 'a2', type: 'assigned',  text: 'Assigned to Shawn Stone and Emily Tyler',          userId: 'u1', createdAt: daysFromNow(-10) },
    { id: 'a3', type: 'milestone', text: 'Site Survey marked complete',                      userId: 'u1', createdAt: daysFromNow(-2)  },
    { id: 'a4', type: 'milestone', text: 'Permit Approved — City of Phoenix #2024-1182',     userId: 'u1', createdAt: daysFromNow(-1)  },
    { id: 'a5', type: 'note',      text: 'Customer confirmed they\'ll be home by 7:30 AM.',  userId: 'u3', createdAt: daysFromNow(-1)  },
  ],
  j4: [
    { id: 'b1', type: 'created',    text: 'Warranty ticket created by customer portal',     userId: 'u1', createdAt: daysFromNow(-7) },
    { id: 'b2', type: 'assigned',   text: 'Assigned to Randy Delgado',                      userId: 'u1', createdAt: daysFromNow(-7) },
    { id: 'b3', type: 'status',     text: 'Marked as overdue — missed scheduled date',      userId: 'u1', createdAt: daysFromNow(-3) },
  ],
};

// ============================================================
// Hook
// ============================================================

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>(DUMMY_JOBS);
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);

  // Computed: jobs assigned to the current user that are scheduled for today
  const myJobsToday = useMemo(() => {
    const todayDate = new Date();
    return jobs.filter(j => {
      if (!j.assigneeIds.includes(CURRENT_USER_ID)) return false;
      if (j.status === 'completed' || j.status === 'cancelled') return false;
      const scheduled = new Date(j.scheduledAt);
      return (
        scheduled.getFullYear() === todayDate.getFullYear() &&
        scheduled.getMonth()    === todayDate.getMonth() &&
        scheduled.getDate()     === todayDate.getDate()
      );
    });
  }, [jobs]);

  // Computed: jobs that are past their scheduled date and not completed/cancelled
  const overdueJobs = useMemo(() => {
    const now = new Date();
    return jobs.filter(j => {
      if (j.status === 'completed' || j.status === 'cancelled') return false;
      return new Date(j.scheduledAt) < now && !isSameDay(new Date(j.scheduledAt), now);
    });
  }, [jobs]);

  const completeMilestone = useCallback((jobId: string, milestoneId: string) => {
    setJobs(prev => prev.map(j => {
      if (j.id !== jobId) return j;
      const updatedMilestones = j.milestones.map(m =>
        m.id === milestoneId ? { ...m, completed: true, completedAt: new Date().toISOString() } : m
      );
      const allDone = updatedMilestones.every(m => m.completed);
      return {
        ...j,
        milestones: updatedMilestones,
        status: allDone ? 'completed' : (j.status === 'scheduled' ? 'in_progress' : j.status),
        completedAt: allDone ? new Date().toISOString() : j.completedAt,
        updatedAt: new Date().toISOString(),
      };
    }));
  }, []);

  const assignJob = useCallback((jobId: string, assigneeIds: string[]) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId ? { ...j, assigneeIds, updatedAt: new Date().toISOString() } : j
    ));
  }, []);

  const updateJobStatus = useCallback((jobId: string, status: Job['status']) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId ? { ...j, status, updatedAt: new Date().toISOString() } : j
    ));
  }, []);

  const rescheduleJob = useCallback((jobId: string, scheduledAt: string) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId ? { ...j, scheduledAt, updatedAt: new Date().toISOString() } : j
    ));
  }, []);

  const cancelJob = useCallback((jobId: string) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId ? { ...j, status: 'cancelled', updatedAt: new Date().toISOString() } : j
    ));
  }, []);

  const addJob = useCallback((data: Partial<Job> & { milestoneTemplateNames?: string[] }) => {
    const milestones: Milestone[] = (data.milestoneTemplateNames ?? []).map((title, i) => ({
      id: `m${Date.now()}_${i}`,
      title,
      completed: false,
      order: i + 1,
    }));
    const newJob: Job = {
      id: `j${Date.now()}`,
      title: data.title ?? 'New Job',
      description: data.description,
      customerId: data.customerId ?? '',
      assigneeIds: data.assigneeIds ?? [],
      status: 'scheduled',
      priority: data.priority ?? 'medium',
      type: data.type ?? 'General',
      scheduledAt: data.scheduledAt ?? new Date().toISOString(),
      estimatedDuration: data.estimatedDuration ?? 120,
      milestones,
      attachments: [],
      inventoryReservations: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  }, []);

  return {
    jobs,
    myJobsToday,
    overdueJobs,
    loading,
    error,
    completeMilestone,
    assignJob,
    updateJobStatus,
    rescheduleJob,
    cancelJob,
    addJob,
  };
}

// ============================================================
// Helpers
// ============================================================

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth()    === b.getMonth() &&
    a.getDate()     === b.getDate()
  );
}

export function isOverdue(job: Job): boolean {
  if (job.status === 'completed' || job.status === 'cancelled') return false;
  const now = new Date();
  const scheduled = new Date(job.scheduledAt);
  return scheduled < now && !isSameDay(scheduled, now);
}

export function getCurrentMilestone(job: Job): Milestone | undefined {
  return job.milestones.find(m => !m.completed);
}

export function getMilestoneProgress(job: Job): { done: number; total: number; pct: number } {
  const total = job.milestones.length;
  const done  = job.milestones.filter(m => m.completed).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

export function fmtTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function fmtDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
