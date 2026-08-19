'use client';

import { Sidebar } from '@/components/ui/Sidebar';
import { Topbar } from '@/components/ui/Topbar';
import { useAppStore } from '@/store/useAppStore';
import styles from './app.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useAppStore();

  return (
    <div className={styles.shell}>
      <Sidebar />
      <div
        className={`${styles.main} ${sidebarCollapsed ? styles.mainCollapsed : ''}`}
      >
        <Topbar />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
