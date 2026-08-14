'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './reset-password.module.css';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Requirements checks
  const minLength = password.length >= 8;
  const uppercase = /[A-Z]/.test(password);
  const lowercase = /[a-z]/.test(password);
  const number = /[0-9]/.test(password);
  const specialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password);

  const getStrength = () => {
    let score = 0;
    if (minLength) score += 1;
    if (uppercase || lowercase) score += 1;
    if (number || specialChar) score += 1;
    return score; // max 3
  };

  const strength = getStrength();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!minLength || !uppercase || !lowercase || !number || !specialChar) {
      alert("Please meet all password requirements.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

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
          <div className={styles.textCenter}>
            <div className={styles.successCircle}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2 className={styles.title}>Password Reset Successful</h2>
            <p className={styles.description}>
              Your password has been securely updated. You can now use your new password to sign in to NerveOS.
            </p>
            <Link href="/login" className="btn-primary" style={{ textDecoration: 'none' }}>
              Back to Login
            </Link>
          </div>
        ) : (
          <div>
            <h2 className={styles.title}>Reset Password</h2>
            <p className={styles.description}>
              Enter your new secure password below to access NerveOS.
            </p>
            
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="password" className="input-label">New Password</label>
                <div className={styles.passwordWrapper}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password" 
                    className="input-field" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                  <button 
                    type="button" 
                    className={styles.eyeIcon}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {showPassword ? (
                        <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                      ) : (
                        <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {password && (
                <div className={styles.strengthBar}>
                  <div className={`${styles.strengthSegment} ${strength >= 1 ? `${styles.active} ${styles.weak}` : ''}`}></div>
                  <div className={`${styles.strengthSegment} ${strength >= 2 ? `${styles.active} ${styles.medium}` : ''}`}></div>
                  <div className={`${styles.strengthSegment} ${strength >= 3 ? `${styles.active} ${styles.strong}` : ''}`}></div>
                </div>
              )}

              <div className="input-group">
                <label htmlFor="confirmPassword" className="input-label">Confirm Password</label>
                <div className={styles.passwordWrapper}>
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    id="confirmPassword" 
                    className="input-field" 
                    placeholder="••••••••" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required 
                  />
                  <button 
                    type="button" 
                    className={styles.eyeIcon}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {showConfirmPassword ? (
                        <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                      ) : (
                        <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              <div className={styles.requirementsTitle}>Password Requirements</div>
              <div className={styles.requirementsList}>
                <div className={`${styles.requirementItem} ${minLength ? styles.valid : ''}`}>
                  <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Minimum 8 characters
                </div>
                <div className={`${styles.requirementItem} ${uppercase ? styles.valid : ''}`}>
                  <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  At least one uppercase letter (A-Z)
                </div>
                <div className={`${styles.requirementItem} ${lowercase ? styles.valid : ''}`}>
                  <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  At least one lowercase letter (a-z)
                </div>
                <div className={`${styles.requirementItem} ${number ? styles.valid : ''}`}>
                  <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  At least one number (0-9)
                </div>
                <div className={`${styles.requirementItem} ${specialChar ? styles.valid : ''}`}>
                  <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  At least one special character (@#$%&)
                </div>
              </div>
              
              <button type="submit" className="btn-primary" disabled={isLoading}>
                {isLoading ? "Updating..." : "Reset Password"}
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
