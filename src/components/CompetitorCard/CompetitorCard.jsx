import styles from './CompetitorCard.module.css';

export default function CompetitorCard({ competitor }) {
  const { name, website_url, key_features, pricing_model, tech_stack, target_market, market_positioning } = competitor;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.companyName}>{name}</h3>
        {website_url && (
          <a 
            href={website_url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.websiteLink}
          >
            <svg className={styles.linkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Visit Website
          </a>
        )}
      </div>

      {market_positioning && market_positioning.length > 0 && (
        <div className={styles.positioning}>
          <p className={styles.positioningText}>{market_positioning[0]}</p>
        </div>
      )}

      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <span className={styles.icon}>✨</span>
          Key Features
        </h4>
        {key_features && key_features.length > 0 ? (
          <ul className={styles.featureList}>
            {key_features.slice(0, 5).map((feature, index) => (
              <li key={index} className={styles.featureItem}>{feature}</li>
            ))}
            {key_features.length > 5 && (
              <li className={styles.moreItems}>+{key_features.length - 5} more features</li>
            )}
          </ul>
        ) : (
          <p className={styles.noData}>No features available</p>
        )}
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <h4 className={styles.infoTitle}>
            <span className={styles.icon}>💰</span>
            Pricing
          </h4>
          <div className={styles.tags}>
            {pricing_model && pricing_model.length > 0 ? (
              pricing_model.map((price, index) => (
                <span key={index} className={styles.tag}>{price}</span>
              ))
            ) : (
              <span className={styles.noData}>Not specified</span>
            )}
          </div>
        </div>

        <div className={styles.infoCard}>
          <h4 className={styles.infoTitle}>
            <span className={styles.icon}>🎯</span>
            Target Market
          </h4>
          <div className={styles.tags}>
            {target_market && target_market.length > 0 ? (
              target_market.map((market, index) => (
                <span key={index} className={styles.tag}>{market}</span>
              ))
            ) : (
              <span className={styles.noData}>Not specified</span>
            )}
          </div>
        </div>

        <div className={styles.infoCard}>
          <h4 className={styles.infoTitle}>
            <span className={styles.icon}>⚙️</span>
            Tech Stack
          </h4>
          <div className={styles.tags}>
            {tech_stack && tech_stack.length > 0 ? (
              tech_stack.map((tech, index) => (
                <span key={index} className={styles.techTag}>{tech}</span>
              ))
            ) : (
              <span className={styles.noData}>Not specified</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

