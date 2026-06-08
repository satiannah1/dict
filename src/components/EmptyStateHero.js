import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookIllustration from './illustrations/BookIllustration';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';

const SUGGESTIONS = ['hello', 'serendipity', 'beautiful', 'eloquent'];

export default function EmptyStateHero({ onSuggestionPress }) {
  return (
    <View style={styles.container}>
      <View style={styles.illustrationWrap}>
        <BookIllustration width={240} height={190} />
      </View>

      <Text style={styles.title}>Discover Words</Text>
      <Text style={styles.subtitle}>
        Your pocket dictionary — definitions, examples, and pronunciations at your fingertips.
      </Text>

      <View style={styles.features}>
        <FeatureChip icon="book-outline" label="Definitions" />
        <FeatureChip icon="volume-medium-outline" label="Audio" />
        <FeatureChip icon="time-outline" label="History" />
      </View>

      <Text style={styles.tryLabel}>Try searching</Text>
      <View style={styles.chips}>
        {SUGGESTIONS.map((word) => (
          <Pressable
            key={word}
            style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
            onPress={() => onSuggestionPress?.(word)}
          >
            <Text style={styles.chipText}>{word}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function FeatureChip({ icon, label }) {
  return (
    <View style={styles.featureChip}>
      <Ionicons name={icon} size={16} color={colors.primary} />
      <Text style={styles.featureText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  illustrationWrap: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.primaryDark,
    marginBottom: spacing.sm,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: spacing.lg,
    maxWidth: 300,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  featureText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  tryLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.full,
    ...shadows.soft,
  },
  chipPressed: {
    backgroundColor: colors.primaryDark,
    opacity: 0.9,
  },
  chipText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
