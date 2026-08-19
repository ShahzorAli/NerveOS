'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { SETTINGS_TABS, USER_ROLES } from '@/constants';
import styles from './settings.module.css';

const teamMembers = [
  { id: 'u1', name: 'Evan Yates', email: 'evan@pinnacle.com', role: 'owner', status: 'active' },
  { id: 'u2', name: 'Randy Delgado', email: 'randy@pinnacle.com', role: 'staff', status: 'active' },
  { id: 'u3', name: 'Emily Tyler', email: 'emily@pinnacle.com', role: 'manager', status: 'active' },
  { id: 'u4', name: 'Louis Castro', email: 'louis@pinnacle.com', role: 'viewer', status: 'pending' },
];

const integrations = [
  { name: 'QuickBooks', desc: 'Accounting & invoicing', connected: true, icon: '📊' },
  { name: 'Google Calendar', desc: 'Job scheduling sync', connected: true, icon: '📅' },
  { name: 'Stripe', desc: 'Payment processing', connected: false, icon: '💳' },
  { name: 'DocuSign', desc: 'E-signature for contracts', connected: false, icon: '✍️' },
  { name: 'Google Ads', desc: 'Lead source tracking', connected: false, icon: '📣' },
  { name: 'Notion', desc: 'Knowledge base sync', connected: false, icon: '📝' },
];

export default function SettingsPage() {
  const [tab, setTab] = useState('profile');
  const { addToast } = useAppStore();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
      </div>

      <div className={styles.layout}>
        {/* Sidebar tabs */}
        <nav className={styles.tabNav}>
          {SETTINGS_TABS.map(t => (
            <button
              key={t.id}
              className={`${styles.tabItem} ${tab === t.id ? styles.active : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className={styles.content}>

          {/* Business Profile */}
          {tab === 'profile' && (
            <div className="card">
              <div className="section-title" style={{ marginBottom: 20 }}>Business Profile</div>
              <div className={styles.form}>
                <div className="field"><label className="label">Business Name</label><input className="input" defaultValue="Pinnacle Solutions" /></div>
                <div className="field"><label className="label">Industry</label>
                  <select className="input"><option>Solar Installation</option><option>HVAC</option><option>Electrical</option><option>Plumbing</option><option>Dental</option></select>
                </div>
                <div className="field"><label className="label">Website</label><input className="input" defaultValue="https://pinnaclesolar.com" /></div>
                <div className="field"><label className="label">Business Email</label><input className="input" defaultValue="ops@pinnaclesolar.com" /></div>
                <div className="field"><label className="label">Phone</label><input className="input" defaultValue="+1 555 0100" /></div>
                <div className="field"><label className="label">Address</label><textarea className="input" rows={2} defaultValue="123 Main St, Austin TX 78701" /></div>
              </div>
              <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => addToast('Business profile saved', 'success')}>Save Changes</button>
            </div>
          )}

          {/* Team & Roles */}
          {tab === 'team' && (
            <div>
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div className="section-title">Team Members <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({teamMembers.length}/25 seats)</span></div>
                  <button className="btn btn-primary btn-sm" onClick={() => addToast('Invite form coming soon', 'info')}>Invite Member</button>
                </div>
                <div className={styles.teamList}>
                  {teamMembers.map(m => (
                    <div key={m.id} className={styles.teamRow}>
                      <div className={styles.teamAvatar}>{m.name[0]}</div>
                      <div className={styles.teamInfo}>
                        <div className={styles.teamName}>{m.name}</div>
                        <div className={styles.teamEmail}>{m.email}</div>
                      </div>
                      <span className={`badge ${m.status === 'active' ? 'badge-green' : 'badge-amber'}`}>{m.status}</span>
                      <select className="input" defaultValue={m.role} style={{ width: 120 }} onChange={() => addToast('Role updated', 'success')}>
                        {USER_ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card" style={{ marginTop: 16 }}>
                <div className="section-title" style={{ marginBottom: 14 }}>Roles & Permissions</div>
                {USER_ROLES.map(r => (
                  <div key={r.id} className={styles.roleRow}>
                    <span className="badge badge-slate">{r.label}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{r.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Billing */}
          {tab === 'billing' && (
            <div className="card">
              <div className="section-title" style={{ marginBottom: 20 }}>Billing & Plan</div>
              <div className={styles.planCard}>
                <div className={styles.planBadge}>Current Plan</div>
                <div className={styles.planName}>Growth</div>
                <div className={styles.planDesc}>25 seats · Assets & Inventory · Full AI Agent · Standard BI</div>
                <div className={styles.planPrice}>$299<span>/month</span></div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                <button className="btn btn-primary btn-sm" onClick={() => addToast('Opening upgrade flow…', 'info')}>Upgrade to Enterprise</button>
                <button className="btn btn-secondary btn-sm" onClick={() => addToast('Opening billing portal…', 'info')}>Manage Billing</button>
              </div>
            </div>
          )}

          {/* Integrations */}
          {tab === 'integrations' && (
            <div className={styles.intGrid}>
              {integrations.map(i => (
                <div key={i.name} className={styles.intCard}>
                  <div className={styles.intIcon}>{i.icon}</div>
                  <div className={styles.intInfo}>
                    <div className={styles.intName}>{i.name}</div>
                    <div className={styles.intDesc}>{i.desc}</div>
                  </div>
                  {i.connected
                    ? <button className="btn btn-secondary btn-sm" onClick={() => addToast(`${i.name} disconnected`, 'warning')}>Disconnect</button>
                    : <button className="btn btn-primary btn-sm" onClick={() => addToast(`Connecting ${i.name}…`, 'info')}>Connect</button>
                  }
                </div>
              ))}
            </div>
          )}

          {/* Other tabs */}
          {!['profile', 'team', 'billing', 'integrations'].includes(tab) && (
            <div className="card">
              <div className="empty-state">
                <div className="empty-state-icon">⚙️</div>
                <div className="empty-state-title">{SETTINGS_TABS.find(t2 => t2.id === tab)?.label}</div>
                <div className="empty-state-desc">This settings section is available in the next release.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
