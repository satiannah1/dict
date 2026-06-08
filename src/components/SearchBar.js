import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function SearchBar({ initialValue = '', onSearch, isLoading }) {
  const [query, setQuery] = useState(initialValue);
  const [validationError, setValidationError] = useState('');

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
      <View style={styles.container}>
        <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Search for a word..."
          placeholderTextColor={colors.textSecondary}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (validationError) setValidationError('');
          }}
          onSubmitEditing={handleSearch}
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
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          isLoading && styles.buttonDisabled,
          pressed && !isLoading && styles.buttonPressed,
        ]}
        onPress={handleSearch}
        disabled={isLoading}
        accessibilityRole="button"
        accessibilityLabel="Search"
      >
        <Ionicons name="arrow-forward" size={22} color="#fff" />
      </Pressable>

      {validationError ? <Text style={styles.error}>{validationError}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    minHeight: 52,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 17,
    color: colors.text,
    paddingVertical: 12,
  },
  button: {
    backgroundColor: colors.primary,
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: colors.primaryDark,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  error: {
    color: colors.error,
    fontSize: 14,
    marginTop: 4,
   