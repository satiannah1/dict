import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { extractPhonetics } from '../services/dictionaryApi';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import PronunciationPlayer from './PronunciationPlayer';

const PART_COLORS = {
  noun: ['#EBF8FF', '#2C5282'],
  verb: ['#FEFCBF', '#975A16'],
  adjective: ['#F0FFF4', '#276749'],
  adverb: ['#FAF5FF', '#6B46C1'],
  interjection: ['#FFF5F5', '#C53030'],
  default: ['#EDF2F7', '#4A5568'],
};

function getPartColors(partOfSpeech) {
  return PART_COLORS[partOfSpeech?.toLowerCase()] || PART_COLORS.default;
}

function MeaningSection({ meaning, index }) {
  const [bgColor, textColor] = getPartColors(meaning.partOfSpeech);

  return (
    <View style={styles.meaningCard}>
      <View style={[styles.partOfSpeechBadge, { backgroundColor: bgColor }]}>
        <Ionicons name="bookmark" size={14} color={textColor} />
        <Text style={[styles.partOfSpeech, { color: textColor }]}>
          {meaning.partOfSpeech}
        </Text>
      </View>

      {meaning.definitions.map((def, defIndex) => (
        <View key={`${index}-${defIndex}`} style={styles.definitionRow}>
          <View style={styles.definitionNumberWrap}>
            <Text style={styles.definitionNumber}>{defIndex + 1}</Text>
          </View>
          <View style={styles.definitionContent}>
            <Text style={styles.definitionText}>{def.definition}</Text>
            {def.example ? (
              <View style={styles.exampleBox}>
                <Ionicons name="chatbubble-ellipses-outline" size={14} color={colors.accent} />
                <Text style={styles.exampleText}>"{def.example}"</Text>
              </View>
            ) : null}
            {def.synonyms?.length > 0 ? (
              <Text style={styles.metaText}>
                <Text style={styles.metaLabel}>Synonyms: </Text>
                {def.synonyms.join(', ')}
              </Text>
            ) : null}
            {def.antonyms?.length > 0 ? (
              <Text style={styles.metaText}>
                <Text style={styles.metaLabel}>Antonyms: </Text>
                {def.antonyms.join(', ')}
              </Text>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}

export default function WordDetails({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No word data to display.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {entries.map((entry, entryIndex) => {
        const { phoneticTexts, phoneticItems, hasAudio } = extractPhonetics(entry);

        return (
          <View key={`${entry.word}-${entryIndex}`} style={styles.entry}>
            <LinearGradient
              colors={[colors.primaryDark, colors.primary, '#3182CE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.wordHero}
            >
              <View style={styles.heroDecor}>
                <Ionicons name="library-outline" size={80} color="rgba(255,255,255,0.08)" />
              </View>
              <Text style={styles.word}>{entry.word}</Text>
              {phoneticTexts.length > 0 ? (
                <View style={styles.phoneticRow}>
                  {phoneticTexts.map((text) => (
                    <View key={text} style={styles.phoneticPill}>
                      <Text style={styles.phonetic}>{text}</Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </LinearGradient>

            {hasAudio ? (
              <PronunciationPlayer
                key={`${entry.word}-${entryIndex}`}
                phoneticItems={phoneticItems}
              />
            ) : null}

            <View style={styles.meaningsHeader}>
              <Ionicons name="list-outline" size={18} color={colors.primary} />
              <Text style={styles.meaningsTitle}>Meanings</Text>
            </View>

            {entry.meanings.map((meaning, meaningIndex) => (
              <MeaningSection
                key={`${meaning.partOfSpeech}-${meaningIndex}`}
                meaning={meaning}
                index={meaningIndex}
              />
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  entry: {
    marginBottom: spacing.sm,
  },
  wordHero: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...shadows.base,
  },
  heroDecor: {
    position: 'absolute',
    right: -10,
    bottom: -10,
  },
  word: {
    fontSize: 38,
    fontWeight: '800',
    color: '#fff',
    textTransform: 'capitalize',
    letterSpacing: -0.5,
  },
  phoneticRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  phoneticPill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  phonetic: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.95)',
    fontStyle: 'italic',
  },
  meaningsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.md,
    paddingHorizontal: 4,
  },
  meaningsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primaryDark,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  meaningCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  partOfSpeechBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    marginBottom: spacing.md,
  },
  partOfSpeech: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  definitionRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  definitionNumberWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  definitionNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  definitionContent: {
    flex: 1,
  },
  definitionText: {
    fontSize: 16,
    lineHeight: 25,
    color: colors.text,
  },
  exampleBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: spacing.sm,
    backgroundColor: colors.accentLight,
    padding: 12,
    borderRadius: radius.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  exampleText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  metaText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
    lineHeight: 20,
  },
  metaLabel: {
    fontWeight: '700',
    color: colors.text,
  },
  empty: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});
