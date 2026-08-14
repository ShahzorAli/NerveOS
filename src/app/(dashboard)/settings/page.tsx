'use client';

import { useState } from 'react';
import s from '../shared.module.css';
import styles from './settings.module.css';

const sections = [
  { id: 'profile', label: 'Business Profile', icon: '🏢' },
  { id: 'users', label: 'Users', icon: '👥' },
  { id: 'roles', label: 'Roles & Permissions', icon: '🔑' },
  { id: 'branding', label: 'Branding', icon: '🎨' },
  { id: 'billing', label: 'Billing', icon: '💳' },
  { id: 'security', label: 'Security', icon: '🔒' },
  { id: 'notifications', label: 'Notifications', icon: '🔔' },
  { id: 'ai', label: 'AI Settings', icon: '🤖' },
  { id: 'integrations', label: 'Integrations', icon: '🔗' },
];

const integrations = [
  { name: 'Slack', desc: 'Send notifications and messages', status: true, logo: '💬' },
  { name: 'Google Calendar', desc: 'Sync events and meetings', status: true, logo: '📅' },
  { name: 'Zapier', desc: 'Connect 5,000+ apps', status: false, logo: '⚡' },
  { name: 'Stripe', desc: 'Process payments and invoices', status: true, logo: '💳' },
  { name: 'HubSpot', desc: 'Sync CRM data', status: false, logo: '🟠' },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile');

  return (
    <div>
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Settings</h1>
          <p className={s.pageSubtitle}>Manage your workspace configuration</p>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Left Nav */}
        <div className={styles.settingsNav}>
          {sections.map(sec => (
            <button
              key={sec.id}
              className={`${styles.navItem} ${activeSection === sec.id ? styles.navActive : ''}`}
              onClick={() => setActiveSection(sec.id)}
            >
              <span>{sec.icon}</span>
              <span className={styles.navLabel}>{sec.label}</span>
              {activeSection === sec.id && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: 'auto' }}><polyline points="9 18 15 12 9 6"/></svg>}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div className={styles.settingsContent}>

          {activeSection === 'profile' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Business Profile</div>
              <div className={styles.sectionDesc}>Update your business information and public-facing details.</div>
              <div className={styles.formGrid}>
                <div className="input-group">
                  <label className="input-label">Business Name</label>
                  <input className="input-field" defaultValue="Pinnacle Solutions" />
                </div>
                <div className="input-group">
                  <label className="input-label">Industry</label>
                  <select className="input-field" defaultValue="tech">
                    <option value="tech">Technology & SaaS</option>
                    <option value="retail">Retail</option>
                    <option value="finance">Finance</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Business Email</label>
                  <input className="input-field" defaultValue="hello@pinnaclesolutions.com" />
                </div>
                <div className="input-group">
                  <label className="input-label">Phone Number</label>
                  <input className="input-field" defaultValue="+1 (555) 923-4412" />
                </div>
                <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="input-label">Business Address</label>
                  <input className="input-field" defaultValue="123 Market St, San Francisco, CA 94105" />
                </div>
              </div>
              <button className="btn-primary" style={{ width: 'auto' }}>Save Changes</button>
            </div>
          )}

          {activeSection === 'users' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Users</div>
              <div className={styles.sectionDesc}>Manage team members and their access.</div>
              <div className={s.tableWrap}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Last Active</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'John Doe', email: 'john@nerveos.com', role: 'Admin', status: 'active', init: 'JD', last: 'Now' },
                      { name: 'Eleanor Pena', email: 'eleanor@nerveos.com', role: 'Manager', status: 'active', init: 'EP', last: '2 hrs ago' },
                      { name: 'David Kim', email: 'david@nerveos.com', role: 'Employee', status: 'active', init: 'DK', last: '1 day ago' },
                    ].map(u => (
                      <tr key={u.email}>
                        <td><div className={s.cellWithAvatar}><div className={s.avatar}>{u.init}</div><div><div className={s.cellName}>{u.name}</div><div className={s.cellSub}>{u.email}</div></div></div></td>
                        <td><span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '2px 9px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{u.role}</span></td>
                        <td><span className={`${s.badge} ${s[u.status as keyof typeof s]}`}>{u.status}</span></td>
                        <td style={{ color: 'var(--text-muted)' }}>{u.last}</td>
                        <td><button className={s.iconBtn}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 20 }}>
                <button className="btn-primary" style={{ width: 'auto' }}>+ Invite User</button>
              </div>
            </div>
          )}

          {activeSection === 'ai' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>AI Settings</div>
              <div className={styles.sectionDesc}>Configure how NerveOS assists your team.</div>
              <div className={styles.toggleList}>
                {[
                  { label: 'AI Customer Summaries', desc: 'Auto-generate summaries for customer profiles', on: true },
                  { label: 'AI Task Suggestions', desc: 'Suggest tasks based on customer activity', on: true },
                  { label: 'AI Business Insights', desc: 'Show insights panel on dashboard', on: true },
                  { label: 'AI Email Drafting', desc: 'Help compose customer communications', on: false },
                  { label: 'AI Report Generation', desc: 'Automatically create weekly business reports', on: false },
                ].map(setting => (
                  <div key={setting.label} className={styles.toggleRow}>
                    <div className={styles.toggleInfo}>
                      <div className={styles.toggleLabel}>{setting.label}</div>
                      <div className={styles.toggleDesc}>{setting.desc}</div>
                    </div>
                    <div className={styles.toggle} style={{ background: setting.on ? 'var(--primary)' : 'var(--border-light)' }}>
                      <div className={styles.toggleKnob} style={{ transform: setting.on ? 'translateX(20px)' : 'translateX(2px)' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'integrations' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Integrations</div>
              <div className={styles.sectionDesc}>Connect NerveOS with your existing tools.</div>
              <div className={styles.integrationList}>
                {integrations.map(int => (
                  <div key={int.name} className={styles.integrationCard}>
                    <div style={{ fontSize: 32, flexShrink: 0 }}>{int.logo}</div>
                    <div className={styles.integrationInfo}>
                      <div className={styles.integrationName}>{int.name}</div>
                      <div className={styles.integrationDesc}>{int.desc}</div>
                    </div>
                    <button className={int.status ? 'btn-secondary' : 'btn-primary'} style={{ width: 'auto', flexShrink: 0 }}>
                      {int.status ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Security</div>
              <div className={styles.sectionDesc}>Manage authentication and access security settings.</div>
              <div className={styles.toggleList}>
                {[
                  { label: 'Two-Factor Authentication', desc: 'Require 2FA for all users', on: true },
                  { label: 'Single Sign-On (SSO)', desc: 'Allow login via Google Workspace or SAML', on: false },
                  { label: 'Session Timeout', desc: 'Auto-logout after 8 hours of inactivity', on: true },
                  { label: 'IP Allowlisting', desc: 'Restrict access to specific IP ranges', on: false },
                ].map(setting => (
                  <div key={setting.label} className={styles.toggleRow}>
                    <div className={styles.toggleInfo}>
                      <div className={styles.toggleLabel}>{setting.label}</div>
                      <div className={styles.toggleDesc}>{setting.desc}</div>
                    </div>
                    <div className={styles.toggle} style={{ background: setting.on ? 'var(--primary)' : 'var(--border-light)' }}>
                      <div className={styles.toggleKnob} style={{ transform: setting.on ? 'translateX(20px)' : 'translateX(2px)' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!['profile','users','ai','integrations','security'].includes(activeSection) && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>{sections.find(s => s.id === activeSection)?.label}</div>
              <div className={styles.sectionDesc}>This section is available in the full version.</div>
              <div style={{ height: 200, background: 'var(--bg-body)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 14, border: '1px dashed var(--border-light)' }}>
                Configuration options coming soon
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
