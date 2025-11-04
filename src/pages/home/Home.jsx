import { useState } from 'react';
import styles from './Home.module.css';
import SearchBar from '../../components/SearchBar/SearchBar';
import SummarySection from '../../components/SummarySection/SummarySection';
import ResultList from '../../components/ResultList/ResultList';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

export default function Home() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [summary, setSummary] = useState([]);
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async () => {
        if (!query.trim()) {
            setError('Please enter a search query');
            return;
        }

        setLoading(true);
        setError(null);
        setResults([]);
        setSummary([]);
        setMetadata(null);

        try {
            const response = await fetch(`http://localhost:3002/search?q=${encodeURIComponent(query)}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (data.success && data.data) {
                setResults(data.data.competitors_details || []);
                setSummary(data.data.summary || []);
                setMetadata(data.metadata || null);
            } else {
                throw new Error('Invalid response format');
            }
        } catch (err) {
            console.error('Search error:', err);
            setError(err.message || 'Failed to fetch data. Please make sure the API server is running on http://localhost:3002');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <h1 className={styles.title}>
                    <span className={styles.titleGradient}>Market Pulse</span>
                </h1>
                <p className={styles.subtitle}>
                    AI-Powered Competitor Analysis & Market Insights
                </p>
            </div>

            <div className={styles.searchArea}>
                <SearchBar
                    value={query}
                    onChange={setQuery}
                    onSearch={handleSearch}
                />
            </div>

            {metadata && (
                <div className={styles.metadata}>
                    <span className={styles.metadataItem}>
                        📊 {results.length} competitors found
                    </span>
                    <span className={styles.metadataItem}>
                        📚 {metadata.sources_count} sources analyzed
                    </span>
                    <span className={styles.metadataItem}>
                        🕐 {new Date(metadata.timestamp).toLocaleString()}
                    </span>
                </div>
            )}

            {loading && <LoadingSpinner />}

            {error && <ErrorMessage message={error} />}

            {!loading && !error && summary.length > 0 && (
                <SummarySection summary={summary} />
            )}

            {!loading && !error && results.length > 0 && (
                <>
                    <div className={styles.resultsHeader}>
                        <h2 className={styles.resultsTitle}>Competitor Analysis</h2>
                        <span className={styles.resultsCount}>{results.length} Companies</span>
                    </div>
                    <ResultList results={results} />
                </>
            )}
        </div>
    );
}