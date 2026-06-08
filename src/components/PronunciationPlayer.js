import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';

/**
 * @param {{ phoneticItems: { text: string | null, audioUrl: string, label: string }[] }} props
 */
export default function PronunciationPlayer({ phoneticItems }) {
  const items = (phoneticItems || []).filter((item) => item.audioUrl?.trim());
  const soundRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [playbackState, setPlaybackState] = useState('idle');
  const [error, setError] = useState('');

  const unloadSound = useCallback(async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.unloadAsync();
      } catch {
        // Already unloaded
      }
      soundRef.current = null;
    }
    setActiveIndex(null);
    setPlaybackState('idle');
  }, []);

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const handleStatusUpdate = useCallback((status) => {
    if (!status.isLoaded) return;
    if (status.didJustFinish) {
      unloadSound();
    } else if (status.isPlaying) {
      setPlaybackState('playing');
    } else if (status.isLoaded && !status.isPlaying && soundRef.current) {
      setPlaybackState('paused');
    }
  }, [unloadSound]);

  const loadAndPlay = useCallback(
    async (index) => {
      const item = items[index];
      if (!item) return;

      setError('');
      setPlaybackState('loading');
      setActiveIndex(index);

      try {
        if (soundRef.current) {
          await soundRef.current.unloadAsync();
          soundRef.current = null;
        }

        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });

        const { sound } = await Audio.Sound.createAsync(
          { uri: item.audioUrl },
          { shouldPlay: true },
          handleStatusUpdate
        );

        soundRef.current = sound;
        setPlaybackState('playing');
      } catch (err) {
        console.warn('Audio playback failed:', err.message);
        setError(`Could not play ${item.label} pronunciation.`);
        await unloadSound();
      }
    },
    [items, handleStatusUpdate, unloadSound]
  );

  const handlePlay = useCallback(
    async (index) => {
      if (activeIndex === index && playbackState === 'paused' && soundRef.current) {
        setError('');
        try {
          await soundRef.current.playAsync();
          setPlaybackState('playing');
        } catch {
          setError('Could not resume playback.');
        }
        return;
      }

      if (activeIndex === index && playbackState === 'playing') {
        return;
      }

      await loadAndPlay(index);
    },
    [activeIndex, playbackState, loadAndPlay]
  );

  const handlePause = useCallback(async () => {
    if (!soundRef.current || playbackState !== 'playing') return;

    try {
      await soundRef.current.pauseAsync();
      setPlaybackState('paused');
    } catch {
      setError('Could not pause playback.');
    }
  }, [playbackState]);

  const handleStop = useCallback(async () => {
    if (!soundRef.current) return;

    try {
      await soundRef.current.stopAsync();
    } catch {
      // Ignore stop errors
    }
    await unloadSound();
  }, [unloadSound]);

  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Ionicons name="volume-medium" size={18} color={colors.primary} />
        <Text style={styles.title}>
          {items.length === 1 ? 'Pronunciation' : 'Pronunciations'}
        </Text>
      </View>

      {items.map((item, index) => {
        const isActive = activeIndex === index;
        const isPlaying = isActive && playbackState === 'playing';
        const isPaused = isActive && playbackState === 'paused';
        const isLoading = isActive && playbackState === 'loading';

        return (
          <View key={`${item.audioUrl}-${index}`} style={styles.row}>
            <View style={styles.info}>
              <View style={styles.labelBadge}>
                <Text style={styles.labelText}>{item.label}</Text>
              </View>
              {item.text ? (
                <Text style={styles.phoneticText}>{item.text}</Text>
              ) : (
                <Text style={styles.phoneticFallback}>Tap play to listen</Text>
              )}
            </View>

            <View style={styles.controls}>
              <Pressable
                style={({ pressed }) => [
                  styles.controlBtn,
                  styles.playBtn,
                  (isPlaying || isLoading) && styles.controlBtnActive,
                  pressed && styles.controlBtnPressed,
                ]}
                onPress={() => handlePlay(index)}
                disabled={isLoading}
                accessibilityRole="button"
                accessibilityLabel={`Play ${item.label} pronunciation`}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Ionicons name="play" size={18} color="#fff" />
                )}
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.controlBtn,
                  styles.pauseBtn,
                  (!isPlaying && !isPaused) && styles.controlBtnDisabled,
                  (isPlaying || isPaused) && styles.controlBtnActive,
                  pressed && (isPlaying || isPaused) && styles.controlBtnPressed,
                ]}
                onPress={handlePause}
                disabled={!isPlaying}
                accessibilityRole="button"
                accessibilityLabel={`Pause ${item.label} pronunciation`}
              >
                <Ionicons
                  name="pause"
                  size={18}
                  color={isPlaying || isPaused ? '#fff' : colors.textSecondary}
                />
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.controlBtn,
                  styles.stopBtn,
                  !isActive && styles.controlBtnDisabled,
                  pressed && isActive && styles.controlBtnPressed,
                ]}
                onPress={handleStop}
                disabled={!isActive}
                accessibilityRole="button"
                accessibilityLabel={`Stop ${item.label} pronunciation`}
              >
                <Ionicons
                  name="stop"
                  size={18}
                  color={isActive ? colors.error : colors.textSecondary}
                />
              </Pressable>
            </View>
          </View>
        );
      })}

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    backgroundColor: colors.secondaryLight,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  labelBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  labelText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
  phoneticText: {
    fontSize: 16,
    color: colors.text,
    fontStyle: 'italic',
  },
  phoneticFallback: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  controlBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.border,
  },
  playBtn: {
    backgroundColor: colors.primary,
  },
  pauseBtn: {},
  stopBtn: {},
  controlBtnActive: {
    backgroundColor: colors.primaryDark,
  },
  controlBtnDisabled: {
    opacity: 0.45,
  },
  controlBtnPressed: {
    opacity: 0.85,
  },
  error: {
    fontSize: 13,
    color: colors.error,
    textAlign: 'center',
  },
});
