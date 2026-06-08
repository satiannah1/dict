import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function AudioButton({ audioUrls }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [sound, setSound] = useState(null);

  const validUrls = (audioUrls || []).filter((url) => url && url.trim().length > 0);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const playAudio = useCallback(async () => {
    if (validUrls.length === 0) return;

    setError('');
    setIsLoading(true);

    try {
      if (sound) {
        await sound.unloadAsync();
        setSound(null);
      }

      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      let lastError = null;

      for (const url of validUrls) {
        try {
          const { sound: newSound } = await Audio.Sound.createAsync(
            { uri: url },
            { shouldPlay: true }
          );

          setSound(newSound);
          setIsPlaying(true);

          newSound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
              setIsPlaying(false);
            }
          });

          setIsLoading(false);
          return;
        } catch (err) {
          lastError = err;
        }
      }

      setIsLoading(false);
      setError('Could not play pronunciation.');
      if (lastError) {
        console.warn('Audio playback failed:', lastError.message);
      }
    } catch (err) {
      setIsLoading(false);
      setError('Could not play pronunciation.');
      console.warn('Audio setup failed:', err.message);
    }
  }, [sound, validUrls]);

  if (validUrls.length === 0) {
    return null;
  }

  return (
    <View style={styles.wrap}>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={playAudio}
        disabled={isLoading || isPlaying}
        accessibilityRole="button"
        accessibilityLabel="Play pronunciation"
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Ionicons
            name={isPlaying ? 'volume-high' : 'volume-medium-outline'}
            size={24}
            color={colors.primary}
          />
        )}
      </Pressable>
      {validUrls.length > 1 ? (
        <Text style={styles.hint}>{validUrls.length} pronunciations</Text>
      ) : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 4,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: '#E0E7FF',
  },
  hint: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  error: {
    fontSize: 11,
    color: colors.error,
    textAlign: 'center',
  },
});
