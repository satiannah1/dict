import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@dictionary_search_history';
const MAX_HISTORY = 50;

const SearchHistoryContext = createContext(null);

export function SearchHistoryProvider({ children }) {
  const [history, setHistory] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadHistory() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (mounted && stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setHistory(parsed);
          }
        }
      } catch {
        // Ignore corrupt storage; start fresh
      } finally {
        if (mounted) {
          setIsReady(true);
        }
      }
    }

    loadHistory();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback(async (items) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Non-fatal: history still works in memory for this session
    }
  }, []);

  const addToHistory = useCallback(
    (word) => {
      const normalized = word.trim().toLowerCase();
      if (!normalized) return;

      setHistory((prev) => {
        const filtered = prev.filter((item) => item !== normalized);
        const next = [normalized, ...filtered].slice(0, MAX_HISTORY);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    persist([]);
  }, [persist]);

  const value = useMemo(
    () => ({
      history,
      isReady,
      addToHistory,
      clearHistory,
    }),
    [history, isReady, addToHistory, clearHistory]
  );

  return (
    <SearchHistoryContext.Provider value={value}>{children}</SearchHistoryContext.Provider>
  );
}

export function useSearchHistory() {
  const context = useContext(SearchHistoryContext);
  if (!context) {
    throw new Error('useSearchHistory must be used within SearchHistoryProvider');
  }
  return context;
}
