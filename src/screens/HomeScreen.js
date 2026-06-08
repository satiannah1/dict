import React, { useCallback, useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchWordDefinition } from '../services/dictionaryApi';
import { useSearchHistory } from '../context/SearchHistoryContext';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import WordDetails from '../components/WordDetails';
import { colors } from '../theme/colors';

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
  }, [route.params?.searchWord, performSearch]);

  const renderContent = () => {
    if (status === 'loading') {
      return <LoadingIndicator />;
    }

    if (status !== 'idle' && status !== 'success' && error) {
      return (
        <ErrorMessage
          title={ERROR_TITLES[status] || ERROR_TITLES.unknown_error}
          message={error.message}
          onRetry={lastQuery ? () => performSearch(lastQuery) : undefined}
        />
      );
    }

    if (status === 'success' && entries) {
      return <WordDetails entries={entries} />;
    }

    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>Dictionary</Text>
        <Text style={styles.emptySubtitle}>
          Search for any English word to see definitions, examples, and hear pronunciations.
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.searchRow}>
        <SearchBar
          key={searchKey}
          initialValue={route.params?.searchWord || lastQuery}
          onSearch={performSearch}
          isLoading={status === 'loading'}
        />
      </View>
      <View style={styles.content}>{renderContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingBottom: 80,
  },
  emptyTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 12,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
