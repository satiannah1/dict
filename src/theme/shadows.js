import { Platform } from 'react-native';
import { colors } from './colors';

const base = Platform.select({
  ios: {
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  android: { elevation: 4 },
  default: {},
});

const soft = Platform.select({
  ios: {
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  android: { elevation: 2 },
  default: {},
});

const strong = Platform.select({
  ios: {
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
  },
  android: { elevation: 8 },
  default: {},
});

export const shadows = { base, soft, strong };
