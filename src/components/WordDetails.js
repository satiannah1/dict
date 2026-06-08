import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { extractPhonetics } from '../services/dictionaryApi';
import { colors } from '../theme/colors';
import AudioButton from './AudioButton';

function MeaningSection({ meaning, index }) {
  return (
    <View style={styles.meaningCard}>
      <View style={styles.partOfSpeechBadge}>
        <Text style={styles.partOfSpeech}>{meaning.partOfSpeech}</Text>
      </View>

      {meaning.definitions.map((def, defIndex) => (
        <View key={`${index}-${defIndex}`} style={styles.definitionRow}>
          <Text style={styles.definitionNumber}>{defIndex + 1}.</Text>
          <View style={styles.definitionContent}>
            <Text style={styles.definitionText}>{def.definition}</Text>
            {def.example ? (
              <Text style={styles.exampleText}>"{def.example}"</Text>
            ) : null}
            {def.synonyms?.length > 0 ? (
              <Text style={styles.metaText}>
                Synonyms: {def.synonyms.join(', ')}
              </Text>
            ) : null}
            {def.antonyms?.length > 0 ? (
              <Text style={styles.metaText}>
                Antonyms: {def.antonyms.join(', ')}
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
        const { text: phoneticText, audioUrls } = extractPhonetics(entry);

        return (
          <View key={`${entry.word}-${entryIndex}`} style={styles.entry}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.word}>{entry.word}</Text>
                {phoneticText ? (
                  <Text style={styles.phonetic}>{phoneticText}</Text>
                ) : null}
              </View>
              <AudioButton audioUrls={audioUrls} />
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
    paddingBottom: 32,
  },
  entry: {
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  word: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.text,
    textTransform: 'capitalize',
    marginBottom: 6,
  },
  phonetic: {
    fontSize: 18,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  meaningCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  partOfSpeechBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 14,
  },
  partOfSpeech: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'capitalize',
  },
  definitionRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  definitionNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    width: 24,
    marginTop: 2,
  },
  definitionContent: {
    flex: 1,
  },
  definitionText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  exampleText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  metaText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
  },
  empty: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});
