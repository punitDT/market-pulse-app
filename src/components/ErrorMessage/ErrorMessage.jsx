import styles from './ErrorMessage.module.css';

export default function ErrorMessage({ message }) {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className={styles.title}>Oops! Something went wrong</h3>
      <p className={styles.message}>{message || 'Failed to fetch data. Please try again.'}</p>
    </div>
  );
}

