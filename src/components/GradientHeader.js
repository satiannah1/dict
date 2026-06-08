import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function GradientHeader() {
  return (
    <LinearGradient
      colors={[colors.primaryDark, colors.primary, '#3182CE']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={StyleSheet.absoluteFill}
    />
  );
}
