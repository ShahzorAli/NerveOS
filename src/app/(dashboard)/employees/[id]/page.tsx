'use client';

import Link from 'next/link';
import s from '../../shared.module.css';
import styles from './profile.module.css';
import { useModal } from '../../../components/ModalProvider';
import { useToast } from '../../../components/ToastProvider';

export default function EmployeeProfilePage() {
  const { openModal } = useModal();
  const { showToast } = useToast();

  const handleAssignTask = () => {
    openModal('Assign Task', (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="text" placeholder="Task name" className={s.input} />
        <textarea placeholder="Description" className={s.textarea} />
        <button className="btn-primary" onClick={() => { showToast('Task assigned successfully', 'success'); }}>
          Confirm
        </button>
      </div>
    ));
  };

  return (
    <div>
      <div className={styles.breadcrumb}>
        <Link href="/employees">Employees</Link>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Eleanor Pena</span>
      </div>

      <div className={styles.headerCard}>
        <div className={styles.profileInfo}>
          <div className={styles.avatarLarge}>EP</div>
          <div className={styles.profileDetails}>
            <h1>Eleanor Pena</h1>
            <div className={styles.profileTitle}>Senior Frontend Engineer, Engineering Dept</div>
            <div className={styles.companyInfo}>
              <span className={styles.statusBadge}>Active Employee</span>
              <span>•</span>
              <span>Joined March 12, 2021</span>
              <span>•</span>
              <span>San Francisco, CA</span>
            </div>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => showToast('Edit mode enabled', 'info')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit Profile
          </button>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => showToast('Message drafted', 'info')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Message
          </button>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => showToast('Calling Evan...', 'info')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call
          </button>
          <button className="btn-primary" style={{ width: 'auto' }} onClick={handleAssignTask}>Assign Task</button>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.column}>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Performance Overview</div>
            </div>
            <div className={styles.metricGrid}>
              <div className={styles.metricBox}>
                <div className={styles.metricValue}>4.8<span style={{fontSize: '14px', color: '#f59e0b'}}>★</span></div>
                <div className={styles.metricLabel}>Avg Score</div>
              </div>
              <div className={styles.metricBox}>
                <div className={styles.metricValue}>98%</div>
                <div className={styles.metricLabel}>Attendance</div>
              </div>
              <div className={styles.metricBox}>
                <div className={styles.metricValue}>142</div>
                <div className={styles.metricLabel}>Tasks Done</div>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Assigned Tasks</div>
              <a href="#" style={{ fontSize: '13px', color: 'var(--btn-primary-bg)' }}>View all</a>
            </div>
            <div className={styles.taskList}>
              <div className={styles.taskItem}>
                <div className={styles.taskCheckbox}></div>
                <div className={styles.taskContent}>
                  <div className={styles.taskTitle}>Update React Components to v18</div>
                  <div className={styles.taskMeta}>
                    <span style={{ color: '#ef4444' }}>High Priority</span>
                    <span>Due Tomorrow</span>
                  </div>
                </div>
              </div>
              <div className={styles.taskItem}>
                <div className={styles.taskCheckbox}></div>
                <div className={styles.taskContent}>
                  <div className={styles.taskTitle}>Review PR #492 from Backend Team</div>
                  <div className={styles.taskMeta}>
                    <span style={{ color: '#f59e0b' }}>Medium Priority</span>
                    <span>Due in 3 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Notes & Feedback</div>
              <button className="iconBtn" onClick={() => showToast('Options opened', 'info')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
              </button>
            </div>
            <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '8px', fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              "Eleanor has been exceptionally productive this quarter. Her work on the new dashboard redesign was flawless. Recommend her for the upcoming Lead role in Q3." 
              <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>- Written by David K. (Manager) on Oct 15, 2023</div>
            </div>
          </div>

        </div>

        <div className={styles.column}>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Contact Info</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Email</div>
                <div style={{ fontSize: '14px', color: 'var(--text-primary)' }}>eleanor.pena@nerveos.com</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Phone</div>
                <div style={{ fontSize: '14px', color: 'var(--text-primary)' }}>+1 (555) 923-4412</div>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Documents</div>
              <button className="iconBtn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
              </button>
            </div>
            <div className={styles.docList}>
              <div className={styles.docItem}>
                <div className={styles.docIcon}>PDF</div>
                <div>
                  <div className={styles.docName}>Employee_Contract.pdf</div>
                  <div className={styles.docDate}>Added Mar 12, 2021</div>
                </div>
              </div>
              <div className={styles.docItem}>
                <div className={styles.docIcon} style={{ background: '#dbeafe', color: '#1e40af' }}>DOC</div>
                <div>
                  <div className={styles.docName}>Q2_Performance_Review.docx</div>
                  <div className={styles.docDate}>Added Jul 05, 2023</div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Team</div>
            </div>
            <div className={styles.teamList}>
              <div className={styles.teamMember}>
                <div className={styles.teamAvatar}>DK</div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>David Kim</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Manager (VP of Eng)</div>
                </div>
              </div>
              <div className={styles.teamMember}>
                <div className={styles.teamAvatar}>AS</div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>Alex Smith</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Peer (Backend Eng)</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
