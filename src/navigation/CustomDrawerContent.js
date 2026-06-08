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
import { LinearGradient } from 'expo-linear-gradient';
import BookIllustration from '../components/illustrations/BookIllustration';
import { useSearchHistory } from '../context/SearchHistoryContext';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';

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
      <LinearGradient
        colors={[colors.drawerBg, colors.drawerGradientEnd]}
        style={styles.header}
      >
        <View style={styles.illustrationWrap}>
          <BookIllustration width={120} height={96} />
        </View>
        <Text style={styles.appName}>LexiTech</Text>
        <Text style={styles.appNameAccent}>Dictionary</Text>
        <Text style={styles.tagline}>Your pocket word reference</Text>
      </LinearGradient>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="time-outline" size={16} color={colors.drawerMuted} />
            <Text style={styles.sectionTitle}>Recent Searches</Text>
          </View>
          {history.length > 0 ? (
            <Pressable onPress={clearHistory} hitSlop={8} style={styles.clearBtn}>
              <Ionicons name="trash-outline" size={14} color={colors.accent} />
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          ) : null}
        </View>

        {history.length === 0 ? (
          <View style={styles.emptyHistory}>
            <View style={styles.emptyIcon}>
              <Ionicons name="search-outline" size={32} color={colors.drawerMuted} />
            </View>
            <Text style={styles.emptyHistoryText}>
              Words you search will be saved here for quick access.
            </Text>
          </View>
        ) : (
          <FlatList
            data={history}
            keyExtractor={(item) => item}
            scrollEnabled={false}
            renderItem={({ item, index }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.historyItem,
                  pressed && styles.historyItemPressed,
                ]}
                onPress={() => handleSelectWord(item)}
              >
                <View style={styles.historyNumber}>
                  <Text style={styles.historyNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.historyWord}>{item}</Text>
                <Ionicons name="arrow-forward-circle" size={20} color={colors.drawerMuted} />
              </Pressable>
            )}
          />
        )}
      </View>

      <View style={styles.footer}>
        <Ionicons name="heart" size={14} color={colors.accent} />
        <Text style={styles.footerText}>Made by LexiTech Solutions</Text>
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
    padding: spacing.lg,
    paddingTop: spacing.xxl,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  illustrationWrap: {
    marginBottom: spacing.sm,
    opacity: 0.95,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.5,
  },
  appNameAccent: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.accent,
    marginTop: -2,
  },
  tagline: {
    fontSize: 13,
    color: colors.drawerMuted,
    marginTop: spacing.sm,
  },
  section: {
    padding: spacing.md,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.drawerMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  clearText: {
    fontSize: 13,
    color: colors.accent,
    fontWeight: '600',
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyHistoryText: {
    fontSize: 14,
    color: colors.drawerMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
    lineHeight: 21,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: radius.sm,
    gap: 12,
    marginBottom: 4,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  historyItemPressed: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  historyNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.drawerMuted,
  },
  historyWord: {
    flex: 1,
    fontSize: 16,
    color: colors.drawerText,
    textTransform: 'capitalize',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  footerText: {
    fontSize: 12,
    color: colors.drawerMuted,
  },
});
