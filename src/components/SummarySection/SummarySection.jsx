import styles from './SummarySection.module.css';

export default function SummarySection({ summary }) {
  if (!summary || summary.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>🧠</span>
        </div>
        <h2 className={styles.title}>AI-Generated Insights</h2>
      </div>
      
      <div className={styles.summaryGrid}>
        {summary.map((insight, index) => (
          <div key={index} className={styles.insightCard}>
            <div className={styles.insightNumber}>{index + 1}</div>
            <p className={styles.insightText}>{insight}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

