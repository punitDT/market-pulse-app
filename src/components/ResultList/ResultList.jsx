import styles from './ResultList.module.css';
import CompetitorCard from '../CompetitorCard/CompetitorCard';

export default function ResultList({ results }) {
    if (!results || results.length === 0) {
        return <div className={styles.empty}>No results found. Try searching for something!</div>;
    }

    return (
        <div className={styles.list}>
            {results.map((competitor, index) => (
                <CompetitorCard key={index} competitor={competitor} />
            ))}
        </div>
    );
}
