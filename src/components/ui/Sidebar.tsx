'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { NAV_ITEMS, SYSTEM_NAV_ITEMS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import styles from './sidebar.module.css';

/* --- SVG Icons matching modern sleek SaaS style --- */
function Icon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    leads: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="19" y1="8" x2="19" y2="14" />
        <line x1="22" y1="11" x2="16" y2="11" />
      </>
    ),
    jobs: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>
    ),
    inbox: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </>
    ),
    inventory: (
      <>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </>
    ),
    analytics: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    logout: (
      <>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </>
    ),
    chevron: <polyline points="6 9 12 15 18 9" />,
    collapseLeft: (
      <>
        <polyline points="11 17 6 12 11 7" />
        <polyline points="18 17 13 12 18 7" />
      </>
    ),
    expandRight: (
      <>
        <polyline points="13 17 18 12 13 7" />
        <polyline points="6 17 11 12 6 7" />
      </>
    ),
  };
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name] ?? null}
    </svg>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarCollapsed, setSidebarCollapsed, toggleSidebar, activeWorkspace, addToast } = useAppStore();

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const handleLogout = () => {
    addToast('Signing out…', 'info');
    router.push('/login');
  };

  const handleSidebarClick = () => {
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
    }
  };

  return (
    <aside
      className={`${styles.sidebar} ${sidebarCollapsed ? styles.collapsed : ''}`}
      onClick={handleSidebarClick}
    >
      {/* Brand Header with Collapse Toggle */}
      <div className={styles.brandRow}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="7" fill="#2563EB" />
              <path
                d="M7 22L15.5 9L24 22"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M10 17H22" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          {!sidebarCollapsed && <span className={styles.brandName}>FlowOS</span>}
        </div>

        <button
          className={styles.toggleBtn}
          onClick={(e) => {
            e.stopPropagation();
            toggleSidebar();
          }}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon name={sidebarCollapsed ? 'expandRight' : 'collapseLeft'} />
        </button>
      </div>

      {/* Workspace pill */}
      {!sidebarCollapsed && (
        <div className={styles.workspace}>
          <div className={styles.wsAvatar}>{activeWorkspace[0]}</div>
          <div className={styles.wsInfo}>
            <div className={styles.wsName}>{activeWorkspace}</div>
            <div className={styles.wsPlan}>Pro Workspace</div>
          </div>
          <button className={styles.wsChevron} aria-label="Switch workspace">
            <Icon name="chevron" />
          </button>
        </div>
      )}

      {/* Nav items */}
      <nav className={styles.nav}>
        <div className={styles.navGroup}>
          {!sidebarCollapsed && <div className={styles.navGroupLabel}>Main Menu</div>}
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className={`${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <span className={styles.navIcon}>
                <Icon name={item.icon} />
              </span>
              {!sidebarCollapsed && <span className={styles.navLabel}>{item.label}</span>}
              {!sidebarCollapsed && 'badge' in item && (
                <span className={styles.aiBadge}>{item.badge}</span>
              )}
            </Link>
          ))}
        </div>

        <div className={styles.navGroup} style={{ marginTop: 'auto', paddingTop: 8 }}>
          {!sidebarCollapsed && <div className={styles.navGroupLabel}>System</div>}
          {SYSTEM_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className={`${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <span className={styles.navIcon}>
                <Icon name={item.icon} />
              </span>
              {!sidebarCollapsed && <span className={styles.navLabel}>{item.label}</span>}
            </Link>
          ))}
        </div>
      </nav>

      {/* User Footer */}
      <div className={styles.userArea}>
        <div className={styles.userAvatar}>E</div>
        {!sidebarCollapsed && (
          <div className={styles.userInfo}>
            <div className={styles.userName}>Eleanor Vance</div>
            <div className={styles.userRole}>Workspace Owner</div>
          </div>
        )}
        {!sidebarCollapsed && (
          <button className={styles.logoutBtn} onClick={handleLogout} title="Sign out">
            <Icon name="logout" />
          </button>
        )}
      </div>
    </aside>
  );
}
