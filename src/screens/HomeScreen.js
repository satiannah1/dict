import React, { useCallback, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchWordDefinition } from '../services/dictionaryApi';
import { useSearchHistory } from '../context/SearchHistoryContext';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import WordDetails from '../components/WordDetails';
import EmptyStateHero from '../components/EmptyStateHero';
import DecorativeBackground from '../components/DecorativeBackground';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';

const ERROR_TITLES = {
  validation: 'Invalid Input',
  not_found: 'Word Not Found',
  network_error: 'Connection Error',
  parse_error: 'Data Error',
  unknown_error: 'Something Went Wrong',
};

export default function HomeScreen({ route }) {
  const { addToHistory } = useSearchHistory();
  const [entries, setEntries] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const [lastQuery, setLastQuery] = useState('');
  const [searchKey, setSearchKey] = useState(0);

  const performSearch = useCallback(
    async (word) => {
      Keyboard.dismiss();
      setStatus('loading');
      setError(null);
      setEntries(null);
      setLastQuery(word);

      try {
        const data = await fetchWordDefinition(word);
        setEntries(data);
        setStatus('success');
        addToHistory(word);
      } catch (err) {
        setStatus(err.type || 'unknown_error');
        setError(err);
      }
    },
    [addToHistory]
  );

  React.useEffect(() => {
    const wordFromDrawer = route.params?.searchWord;
    if (wordFromDrawer) {
      performSearch(wordFromDrawer);
      setSearchKey((k) => k + 1);
    }
  }, [route.params?.searchWord, route.params?.timestamp, performSearch]);

  const renderContent = () => {
    if (status === 'loading') {
      return <LoadingIndicator />;
    }

    if (status !== 'idle' && status !== 'success' && error) {
      return (
        <ErrorMessage
          title={ERROR_TITLES[status] || ERROR_TITLES.unknown_error}
          message={error.message}
          variant={status}
          onRetry={lastQuery ? () => performSearch(lastQuery) : undefined}
        />
      );
    }

    if (status === 'success' && entries) {
      return <WordDetails entries={entries} />;
    }

    return <EmptyStateHero onSuggestionPress={performSearch} />;
  };

  return (
    <View style={styles.root}>
      <DecorativeBackground />

      <View style={styles.searchWrap}>
        <View style={styles.searchCard}>
          <SearchBar
            key={searchKey}
            initialValue={route.params?.searchWord || lastQuery}
            onSearch={performSearch}
            isLoading={status === 'loading'}
          />
        </View>
      </View>

      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <View style={styles.content}>{renderContent()}</View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchWrap: {
    paddingHorizontal: spacing.md,
    marginTop: -18,
    zIndex: 10,
  },
  searchCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: spacing.sm,
    ...shadows.strong,
  },
  safe: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
});
