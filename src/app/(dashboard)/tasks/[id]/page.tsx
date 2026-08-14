'use client';

import Link from 'next/link';
import styles from './task.module.css';

export default function TaskDetailsPage() {
  return (
    <div>
      <div className={styles.breadcrumb}>
        <Link href="/tasks">Tasks</Link>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>TASK-492</span>
      </div>

      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h1>Implement new payment gateway for Enterprise clients</h1>
          <div className={styles.metaTags}>
            <span className={`${styles.tag} ${styles.status}`}>In Progress</span>
            <span className={`${styles.tag} ${styles.priority}`}>High Priority</span>
            <span className={`${styles.tag} ${styles.feature}`}>Feature</span>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className="btn-secondary" style={{ width: 'auto' }}>Edit</button>
          <button className="btn-secondary" style={{ width: 'auto' }}>Reassign</button>
          <button className="btn-primary" style={{ width: 'auto' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
            Complete Task
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.column}>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>Description</div>
            <div className={styles.description}>
              <p>We need to integrate the new Stripe Enterprise API to handle custom billing structures for our top-tier clients. This is a critical feature for the upcoming Q4 rollout.</p>
              <p><strong>Requirements:</strong></p>
              <ul>
                <li>Support for tiered volume pricing models.</li>
                <li>Automated invoice generation with custom line items.</li>
                <li>Webhook handlers for subscription state changes.</li>
                <li>Update the billing dashboard UI to reflect new invoice statuses.</li>
              </ul>
              <p>Please review the API documentation linked in the attachments before starting.</p>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>Discussion</div>
            <div className={styles.commentThread}>
              <div className={styles.comment}>
                <div className={styles.commentAvatar}>DK</div>
                <div className={styles.commentContent}>
                  <div className={styles.commentHeader}>
                    <span className={styles.commentAuthor}>David Kim</span>
                    <span className={styles.commentTime}>Yesterday at 4:30 PM</span>
                  </div>
                  <div className={styles.commentText}>
                    I've updated the requirements to include the new webhook handlers. Make sure we handle the `invoice.payment_failed` events properly to avoid churn.
                  </div>
                </div>
              </div>
              <div className={styles.comment}>
                <div className={styles.commentAvatar} style={{background: '#3b82f6', color: 'white'}}>EP</div>
                <div className={styles.commentContent}>
                  <div className={styles.commentHeader}>
                    <span className={styles.commentAuthor}>Eleanor Pena</span>
                    <span className={styles.commentTime}>Today at 9:15 AM</span>
                  </div>
                  <div className={styles.commentText}>
                    Understood. I'm starting on the webhook handlers now. I'll need Alex to review the database schema changes for the new invoice statuses.
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.commentInput}>
              <div className={styles.commentAvatar} style={{background: '#3b82f6', color: 'white'}}>EP</div>
              <div style={{ flex: 1 }}>
                <textarea className={styles.inputField} placeholder="Add a comment..."></textarea>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                  <button className="btn-primary" style={{ width: 'auto' }}>Post Comment</button>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className={styles.column}>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>Properties</div>
            <div className={styles.propertyList}>
              <div className={styles.property}>
                <div className={styles.propLabel}>Assignee</div>
                <div className={styles.propValue}>
                  <div className={styles.assigneeAvatar}>EP</div>
                  Eleanor Pena
                </div>
              </div>
              <div className={styles.property}>
                <div className={styles.propLabel}>Due Date</div>
                <div className={styles.propValue}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  Oct 30, 2024
                </div>
              </div>
              <div className={styles.property}>
                <div className={styles.propLabel}>Related Customer</div>
                <div className={styles.propValue}>
                  <Link href="/customers/1" style={{ color: 'var(--border-focus)', textDecoration: 'none', fontWeight: 500 }}>Innovate Solutions</Link>
                </div>
              </div>
              <div className={styles.property}>
                <div className={styles.propLabel}>Attachments</div>
                <div className={styles.propValue}>
                  <a href="#" style={{ color: 'var(--border-focus)', textDecoration: 'none', fontSize: '13px' }}>stripe_api_v2.pdf</a>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>Activity</div>
            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot} style={{ borderColor: '#3b82f6' }}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineText}><strong>Eleanor Pena</strong> moved this to In Progress</div>
                  <div className={styles.timelineTime}>Today at 9:00 AM</div>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineText}><strong>David Kim</strong> added an attachment</div>
                  <div className={styles.timelineTime}>Yesterday at 4:32 PM</div>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineText}><strong>David Kim</strong> created this task</div>
                  <div className={styles.timelineTime}>Oct 24 at 10:15 AM</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
