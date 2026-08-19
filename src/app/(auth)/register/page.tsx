'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../login/login.module.css';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    router.push('/dashboard');
  }

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Create your workspace</h1>
        <p className={styles.subtitle}>Get started with NerveOS — free for 14 days</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className="field"><label className="label">Full name</label><input type="text" className="input" placeholder="Evan Yates" required /></div>
        <div className="field"><label className="label">Work email</label><input type="email" className="input" placeholder="you@company.com" required /></div>
        <div className="field"><label className="label">Company name</label><input type="text" className="input" placeholder="Pinnacle Solutions" required /></div>
        <div className="field"><label className="label">Password</label><input type="password" className="input" placeholder="Min. 8 characters" required /></div>
        <button type="submit" className={`btn btn-primary btn-lg ${styles.submitBtn}`} disabled={loading}>
          {loading ? <span className={styles.spinner} /> : null}
          {loading ? 'Creating workspace…' : 'Create workspace'}
        </button>
      </form>

      <p className={styles.registerLink}>
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </>
  );
}
