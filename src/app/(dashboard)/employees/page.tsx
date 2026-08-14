'use client';

import styles from './employees.module.css';
import { useModal } from '../../components/ModalProvider';
import { useToast } from '../../components/ToastProvider';

const MOCK_EMPLOYEES: any[] = [];

export default function EmployeesPage() {
  const { openModal } = useModal();
  const { showToast } = useToast();

  const handleInvite = () => {
    openModal('Invite Team Member', (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Email Address</label>
          <input type="email" placeholder="name@company.com" style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Role</label>
          <select style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
            <option>Manager</option>
            <option>Technician</option>
            <option>Sales</option>
          </select>
        </div>
        <button className="btn-primary" onClick={() => showToast('Invitation sent successfully!', 'success')} style={{ marginTop: '8px' }}>Send Invite</button>
      </div>
    ));
  };

  const getStars = (score: number) => {
    if (score === 0) return 'N/A';
    return '★★★★★'.slice(0, Math.round(score)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(score));
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Employees</h1>
          <p className={styles.pageSubtitle}>Total Employees: 0</p>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlsLeft}>
          <div className="input-group" style={{ marginBottom: 0, width: '250px' }}>
            <input type="text" className="input-field" placeholder="Search employees..." />
          </div>
          <button className={styles.filterBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filters
          </button>
        </div>
        <div className={styles.controlsRight}>
          <select className="input-field" style={{ width: '160px' }} defaultValue="">
            <option value="" disabled>Bulk actions</option>
          </select>
          <button className="btn-primary" style={{ width: 'auto' }} onClick={handleInvite}>+ Invite</button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <div style={{ padding: '24px 24px 16px', fontSize: '18px', fontWeight: 600 }}>Employee Data Table</div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: '40px' }}><input type="checkbox" /></th>
              <th>Employee</th>
              <th>Department</th>
              <th>Role</th>
              <th>Status</th>
              <th style={{ width: '120px' }}>
                Attendance
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 'normal' }}>Last 30 Days</div>
              </th>
              <th style={{ width: '120px' }}>Performance</th>
              <th style={{ width: '60px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_EMPLOYEES.map(employee => (
              <tr key={employee.id}>
                <td><input type="checkbox" defaultChecked={employee.id === 1} /></td>
                <td>
                  <div className={styles.employeeCell}>
                    <div className={styles.avatar}>{employee.initials}</div>
                    <div>
                      <div className={styles.employeeName}>{employee.name}</div>
                      <div className={styles.employeeEmail}>{employee.email}</div>
                    </div>
                  </div>
                </td>
                <td>{employee.department}</td>
                <td>{employee.role}</td>
                <td>
                  <span className={`${styles.badge} ${
                    employee.status === 'Active' ? styles.active : 
                    employee.status === 'On Leave' ? styles.leave : 
                    styles.onboarding
                  }`}>
                    {employee.status}
                  </span>
                </td>
                <td>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{employee.attendance}%</div>
                  <div className={styles.progressBarContainer}>
                    <div className={styles.progressBar} style={{ width: `${employee.attendance}%` }}></div>
                  </div>
                </td>
                <td>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>
                    {employee.score > 0 ? `${employee.score}/5` : 'N/A'}
                  </div>
                  {employee.score > 0 && <div className={styles.stars}>{getStars(employee.score)}</div>}
                </td>
                <td>
                  <button className="iconBtn" onClick={() => showToast('Options opened', 'info')}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className={styles.pagination}>
          <div>1-20 of 1,482 employees</div>
          <div className={styles.pageControls}>
            <button className={styles.pageBtn}>&lt;</button>
            <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
            <button className={styles.pageBtn}>&gt;</button>
            <button className={styles.pageBtn}>&gt;&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
