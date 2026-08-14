'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './shell.module.css';
import { ToastProvider, useToast } from '../components/ToastProvider';
import { ModalProvider, useModal } from '../components/ModalProvider';

const navItems = [
  {
    name: 'Dashboard', href: '/dashboard',
    icon: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  },
  {
    name: 'Leads Dashboard', href: '/crm',
    icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></>
  },
  {
    name: 'Solar Clients', href: '/customers',
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></>
  },
  {
    name: 'Invoices', href: '/invoices',
    icon: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></>
  },
  {
    name: 'Employees', href: '/employees',
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>
  },
  {
    name: 'Installations', href: '/tasks',
    icon: <><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></>
  },
  {
    name: 'Stock & Equipment', href: '/inventory',
    icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>
  },
  {
    name: 'Calendar', href: '/calendar',
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>
  },
  {
    name: 'AI Assistant', href: '/ai',
    icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>
  },
  {
    name: 'Inbox', href: '/inbox',
    icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>
  },
  {
    name: 'Reports', href: '/reports',
    icon: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>
  },
  {
    name: 'Automation', href: '/automation',
    icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  },
  {
    name: 'Knowledge Base', href: '/knowledge',
    icon: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>
  },
];

const systemItems = [
  {
    name: 'Settings', href: '/settings',
    icon: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></>
  },
];

function NavIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <ModalProvider>
        <DashboardContent>{children}</DashboardContent>
      </ModalProvider>
    </ToastProvider>
  );
}

function DashboardContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { showToast } = useToast();
  const { openModal } = useModal();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);

  const handleSupportClick = () => {
    showToast('Support ticket opened! An agent will contact you shortly.', 'success');
  };

  const handleLogout = () => {
    showToast('Logging out...', 'info');
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  return (
    <div className={styles.shell}>
      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        {/* Logo */}
        <div className={styles.logoArea}>
          <div className={styles.logoIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          NerveOS
        </div>

        {/* Workspace Switcher */}
        <div style={{ position: 'relative' }}>
          <div 
            className={styles.workspaceSwitcher} 
            onClick={() => setShowWorkspaceMenu(!showWorkspaceMenu)}
          >
            <div className={styles.workspaceIcon}>P</div>
            <span className={styles.workspaceName}>Pinnacle Solutions</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
          
          {showWorkspaceMenu && (
            <div style={{
              position: 'absolute', top: '100%', left: '12px', right: '12px',
              background: 'var(--bg-card)', borderRadius: '8px', padding: '8px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)', zIndex: 100, border: '1px solid var(--border-light)'
            }}>
              <div style={{ padding: '8px 12px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Workspaces</div>
              <div style={{ padding: '8px 12px', fontSize: '13.5px', color: 'var(--text-primary)', cursor: 'pointer', borderRadius: '4px', background: 'var(--bg-body)' }}>
                Pinnacle Solutions (Active)
              </div>
              <div style={{ padding: '8px 12px', fontSize: '13.5px', color: 'var(--text-secondary)', cursor: 'pointer', borderRadius: '4px' }}>
                Acme Corp
              </div>
              <div style={{ borderTop: '1px solid var(--border-light)', margin: '4px 0' }} />
              <div 
                style={{ padding: '8px 12px', fontSize: '13.5px', color: 'var(--primary)', cursor: 'pointer', borderRadius: '4px' }}
                onClick={() => { setShowWorkspaceMenu(false); showToast('Feature coming soon'); }}
              >
                + Add Workspace
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          <div className={styles.navSectionTitle}>Main Menu</div>
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href) && item.href !== '#';
            return (
              <Link key={item.name} href={item.href} className={`${styles.navLink} ${isActive ? styles.active : ''}`}>
                <NavIcon>{item.icon}</NavIcon>
                {item.name}
              </Link>
            );
          })}

          <div className={styles.navSectionTitle} style={{ marginTop: '12px' }}>System</div>
          {systemItems.map((item) => (
            <Link key={item.name} href={item.href} className={styles.navLink}>
              <NavIcon>{item.icon}</NavIcon>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Support Block */}
        <div className={styles.supportBlock}>
          <img src="/assets/support_illustration_1786047815390.png" alt="Support" className={styles.supportImage} />
          <div className={styles.supportTitle}>Need help?</div>
          <div className={styles.supportDesc}>Contact our support team</div>
          <button onClick={handleSupportClick} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>Contact Support</button>
        </div>

        {/* Footer */}
        <div className={styles.sidebarFooter}>
          <img src="/assets/avatar_1_1786047823658.png" alt="User" className={styles.sidebarFooterAvatar} />
          <div className={styles.sidebarFooterInfo}>
            <div className={styles.sidebarFooterName}>John Doe</div>
            <div className={styles.sidebarFooterRole}>Admin</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className={styles.mainContent}>
        {/* Top Bar */}
        <header className={styles.topbar}>
          <div className={styles.search}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Search..." className={styles.searchInput} />
            <kbd style={{ fontSize: '11px', color: 'var(--text-muted)', background: 'var(--border-light)', padding: '2px 6px', borderRadius: '4px', whiteSpace: 'nowrap' }}>⌘K</kbd>
          </div>

          <div className={styles.topbarRight}>
            <Link href="/notifications">
              <button className={styles.topbarIconBtn}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </button>
            </Link>
            <button className={styles.topbarIconBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </button>
            <div className={styles.topbarDivider}></div>
            <div style={{ position: 'relative' }}>
              <div 
                className={styles.topbarUser} 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <img src="/assets/avatar_1_1786047823658.png" alt="User" className={styles.topbarAvatar} />
                <div className={styles.topbarUserName}>Evan Yates</div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)' }}><polyline points="6 9 12 15 18 9"/></svg>
              </div>

              {showProfileMenu && (
                <div style={{
                  position: 'absolute', top: '100%', right: 0, marginTop: '8px',
                  background: 'var(--bg-card)', borderRadius: '8px', padding: '8px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 100, border: '1px solid var(--border-light)', minWidth: '180px'
                }}>
                  <Link href="/settings" style={{ display: 'block', padding: '8px 12px', fontSize: '13.5px', color: 'var(--text-primary)', textDecoration: 'none', borderRadius: '4px' }}>
                    Settings
                  </Link>
                  <div style={{ padding: '8px 12px', fontSize: '13.5px', color: 'var(--text-primary)', cursor: 'pointer', borderRadius: '4px' }}>
                    Billing
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-light)', margin: '4px 0' }} />
                  <div 
                    onClick={handleLogout}
                    style={{ padding: '8px 12px', fontSize: '13.5px', color: 'var(--red-text)', cursor: 'pointer', borderRadius: '4px' }}
                  >
                    Log out
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}
