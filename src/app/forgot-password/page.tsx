'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './forgot-password.module.css';

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.logo}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="8" fill="#0F172A"/>
          <path d="M10 20H15C17.7614 20 20 17.7614 20 15V15C20 12.2386 17.7614 10 15 10H10V20Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10 15H17" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        NerveOS
      </div>
      
      <div className={styles.cardContainer}>
        {isSuccess ? (
          <div>
            <div className={styles.successCircle}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2 className={styles.title}>Check your email</h2>
            <p className={styles.description}>
              We've sent a password reset link to your email address. Please click the link to reset your password.
            </p>
            <Link href="/login" className="btn-primary" style={{ textDecoration: 'none' }}>
              Return to Login
            </Link>
          </div>
        ) : (
          <div>
            <div className={styles.illustration}>
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 85C50 85 80 70 80 40V25L50 15L20 25V40C20 70 50 85 50 85Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M60 45C60 50.5228 55.5228 55 50 55C44.4772 55 40 50.5228 40 45C40 39.4772 44.4772 35 50 35C55.5228 35 60 39.4772 60 45Z" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M50 55V65" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M45 65H55" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="85" cy="20" r="2" fill="#CBD5E1"/>
                <circle cx="15" cy="80" r="2" fill="#CBD5E1"/>
                <circle cx="80" cy="85" r="3" fill="#CBD5E1"/>
                <path d="M15 25L25 15" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round"/>
                <path d="M75 10L85 20" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            
            <h2 className={styles.title}>Forgot your password?</h2>
            <p className={styles.description}>
              Enter your registered email address below, and we will send you a secure link to reset your password and regain access to your NerveOS account.
            </p>
            
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="email" className="input-label">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="input-field" 
                  placeholder="Enter your email address" 
                  required 
                />
              </div>
              
              <button type="submit" className="btn-primary" disabled={isLoading} style={{ marginTop: '8px' }}>
                {isLoading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
            
            <Link href="/login" className={styles.backLink}>
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
