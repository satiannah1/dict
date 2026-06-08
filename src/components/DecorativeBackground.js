import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

export default function DecorativeBackground() {
  return (
    <View style={styles.container} pointerEvents="none">
      <View style={[styles.blob, styles.blobTop]} />
      <View style={[styles.blob, styles.blobBottom]} />
      <View style={[styles.dot, styles.dot1]} />
      <View style={[styles.dot, styles.dot2]} />
      <View style={[styles.dot, styles.dot3]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobTop: {
    width: 280,
    height: 280,
    backgroundColor: colors.primaryLight,
    opacity: 0.45,
    top: -120,
    right: -80,
  },
  blobBottom: {
    width: 200,
    height: 200,
    backgroundColor: colors.secondaryLight,
    opacity: 0.35,
    bottom: 60,
    left: -60,
  },
  dot: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: colors.accent,
    opacity: 0.15,
  },
  dot1: { width: 12, height: 12, top: '18%', left: '12%' },
  dot2: { width: 8, height: 8, top: '42%', right: '18%' },
  dot3: { width: 16, height: 16, bottom: '22%', right: '10%' },
});
