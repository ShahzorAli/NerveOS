import type { Metadata } from 'next';
import styles from './auth.module.css';

export const metadata: Metadata = { title: 'Sign In' };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.brand}>
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#2563EB"/>
          <path d="M8 22L16 10L24 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M11 18H21" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <span className={styles.brandName}>NerveOS</span>
      </div>
      <div className={styles.card}>{children}</div>
      <p className={styles.footer}>
        &copy; {new Date().getFullYear()} NerveOS &nbsp;·&nbsp; Built for field service teams
      </p>
    </div>
  );
}
