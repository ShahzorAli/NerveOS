'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import { ToastContainer } from '@/components/ui/Toast';
import styles from './topbar.module.css';

function getBreadcrumb(pathname: string) {
  const item = NAV_ITEMS.find((n) => pathname === n.href || pathname.startsWith(n.href + '/'));
  return item?.label ?? 'Dashboard';
}

export function Topbar() {
  const pathname = usePathname();
  const { toasts, removeToast, sidebarCollapsed, addToast } = useAppStore();

  return (
    <>
      <header className={`${styles.topbar} ${sidebarCollapsed ? styles.topbarCollapsed : ''}`}>
        <div className={styles.left}>
          <h1 className={styles.breadcrumb}>{getBreadcrumb(pathname)}</h1>
        </div>

        <div className={styles.right}>
          <div className={styles.searchWrap}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={styles.searchIcon}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search anything… (⌘K)"
              className={styles.search}
              onClick={() => addToast('Universal search (⌘K) coming soon', 'info')}
              readOnly
            />
          </div>

          <button
            className={styles.iconBtn}
            title="Download / Export"
            onClick={() => addToast('Exporting dashboard snapshot…', 'success')}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>

          <Link href="/inbox" prefetch={true} className={styles.iconBtn} title="Notifications & AI Inbox">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className={styles.notifDot} />
          </Link>

          <div className={styles.divider} />

          <Link href="/settings" prefetch={true} className={styles.user} title="Account Settings">
            <div className={styles.avatar}>E</div>
            <div className={styles.userMeta}>
              <div className={styles.userName}>Eleanor Vance</div>
              <div className={styles.userRole}>Workspace Owner</div>
            </div>
          </Link>
        </div>
      </header>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}
