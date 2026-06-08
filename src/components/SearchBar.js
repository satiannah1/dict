import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';

export default function SearchBar({ initialValue = '', onSearch, isLoading }) {
  const [query, setQuery] = useState(initialValue);
  const [validationError, setValidationError] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSearch = () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError('Please enter a word before searching.');
      return;
    }
    setValidationError('');
    onSearch(trimmed);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <View style={[styles.container, focused && styles.containerFocused]}>
          <View style={styles.iconCircle}>
            <Ionicons name="search" size={18} color={colors.primary} />
          </View>
          <TextInput
            style={styles.input}
            placeholder="Type a word to look up..."
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={(text) => {
              setQuery(text);
              if (validationError) setValidationError('');
            }}
            onSubmitEditing={handleSearch}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            accessibilityLabel="Word search input"
          />
          {query.length > 0 && !isLoading ? (
            <Pressable
              onPress={() => {
                setQuery('');
                setValidationError('');
              }}
              hitSlop={8}
              accessibilityLabel="Clear search"
            >
              <Ionicons name="close-circle" size={20} color={colors.textMuted} />
            </Pressable>
          ) : null}
        </View>

        <Pressable
          onPress={handleSearch}
          disabled={isLoading}
          accessibilityRole="button"
          accessibilityLabel="Search"
        >
          {({ pressed }) => (
            <LinearGradient
              colors={
                isLoading
                  ? [colors.textMuted, colors.textMuted]
                  : pressed
                    ? [colors.primaryDark, colors.primaryDark]
                    : [colors.secondary, colors.accent]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.button, isLoading && styles.buttonDisabled]}
            >
              <Ionicons name="arrow-forward" size={22} color="#fff" />
            </LinearGradient>
          )}
        </Pressable>
      </View>

      {validationError ? <Text style={styles.error}>{validationError}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    paddingHorizontal: 10,
    minHeight: 50,
  },
  containerFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 10,
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  error: {
    color: colors.error,
    fontSize: 13,
    paddingHorizontal: 4,
  },
});
