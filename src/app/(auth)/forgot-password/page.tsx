'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from '../login/login.module.css';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>{sent ? 'Check your email' : 'Reset password'}</h1>
        <p className={styles.subtitle}>{sent ? 'We sent you a reset link — check your inbox.' : 'Enter your email and we\'ll send a reset link.'}</p>
      </div>

      {!sent ? (
        <form onSubmit={e => { e.preventDefault(); setSent(true); }} className={styles.form}>
          <div className="field"><label className="label">Email address</label><input type="email" className="input" placeholder="you@company.com" required /></div>
          <button type="submit" className={`btn btn-primary btn-lg ${styles.submitBtn}`}>Send reset link</button>
        </form>
      ) : null}

      <p className={styles.registerLink} style={{ marginTop: 16 }}>
        <Link href="/login">← Back to sign in</Link>
      </p>
    </>
  );
}
