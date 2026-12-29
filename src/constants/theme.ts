/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
    primary: '#a1ed6f',
    primaryHover: '#90db5e',
    secondary: '#a0ed6d',
    onPrimary: '#0E0E0C',
    onPrimaryMuted: 'rgba(14,14,12,0.6)',
    onPrimarySubtle: 'rgba(14,14,12,0.1)',
    onPrimaryElement: '#ffffff',
    onPrimaryElementContent: '#0E0E0C',
    danger: '#f87171',
  },
  dark: {
    text: '#ffffff',
    background: '#0E0E0C',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
    primary: '#a1ed6f',
    primaryHover: '#90db5e',
    secondary: '#a0ed6d',
    onPrimary: '#444444',
    onPrimaryMuted: 'rgba(68,68,68,0.6)',
    onPrimarySubtle: 'rgba(68,68,68,0.1)',
    onPrimaryElement: 'rgba(0,0,0,0.35)',
    onPrimaryElementContent: '#ffffff',
    danger: '#f87171',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  poppins: 'Poppins_400Regular',
  poppinsMedium: 'Poppins_500Medium',
  poppinsSemiBold: 'Poppins_600SemiBold',
  poppinsBold: 'Poppins_700Bold',
  inter: 'Inter_400Regular',
  interMedium: 'Inter_500Medium',
  interSemiBold: 'Inter_600SemiBold',
  interBold: 'Inter_700Bold',
  roboto: 'Roboto_400Regular',
  robotoMedium: 'Roboto_500Medium',
  robotoBold: 'Roboto_700Bold',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
