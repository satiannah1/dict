import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useSearchHistory } from '../context/SearchHistoryContext';
import { colors } from '../theme/colors';

export default function CustomDrawerContent(props) {
  const { history, clearHistory } = useSearchHistory();
  const { navigation } = props;

  const handleSelectWord = (word) => {
    navigation.navigate('Home', { searchWord: word, timestamp: Date.now() });
    navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.container}
      style={styles.drawer}
    >
      <View style={styles.header}>
        <Ionicons name="book" size={32} color="#fff" />
        <Text style={styles.appName}>LexiTech Dictionary</Text>
        <Text style={styles.tagline}>Your pocket word reference</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Search History</Text>
          {history.length > 0 ? (
            <Pressable onPress={clearHistory} hitSlop={8}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          ) : null}
        </View>

        {history.length === 0 ? (
          <View style={styles.emptyHistory}>
            <Ionicons name="time-outline" size={40} color={colors.drawerMuted} />
            <Text style={styles.emptyHistoryText}>
              Your searched words will appear here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={history}
            keyExtractor={(item) => item}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.historyItem,
                  pressed && styles.historyItemPressed,
                ]}
                onPress={() => handleSelectWord(item)}
              >
                <Ionicons name="search-outline" size={18} color={colors.drawerMuted} />
                <Text style={styles.historyWord}>{item}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.drawerMuted} />
              </Pressable>
            )}
          />
        )}
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  drawer: {
    backgroundColor: colors.drawerBg,
  },
  container: {
    flexGrow: 1,
  },
  header: {
    padding: 24,
    paddingTop: 48,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    marginBottom: 8,
  },
  appName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    marginTop: 12,
  },
  tagline: {
    fontSize: 14,
    color: colors.drawerMuted,
    marginTop: 4,
  },
  section: {
    padding: 16,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.drawerMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  clearText: {
    fontSize: 13,
    color: colors.accent,
    fontWeight: '600',
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 12,
  },
  emptyHistoryText: {
    fontSize: 14,
    color: colors.drawerMuted,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    gap: 12,
    marginBottom: 4,
  },
  historyItemPressed: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  historyWord: {
    flex: 1,
    fontSize: 16,
    color: colors.drawerText,
    textTransform: 'capitalize',
  },
});
