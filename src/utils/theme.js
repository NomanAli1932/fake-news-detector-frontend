import { useColorScheme } from 'react-native';
import { COLORS } from '../constants/colors';

export const useTheme = () => {
  const systemTheme = useColorScheme();
  const isDark = systemTheme === 'dark';

  return {
    isDark,
    colors: {
      background: isDark ? '#0f172a' : '#f8fafc',
      card: isDark ? COLORS.cardDark : COLORS.card,
      text: isDark ? '#f1f5f9' : COLORS.dark,
      subtext: isDark ? '#94a3b8' : COLORS.gray,
      border: isDark ? '#334155' : '#e2e8f0',
      primary: COLORS.primary,
    }
  };
};