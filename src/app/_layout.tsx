import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { Appearance, useColorScheme } from 'react-native'
import { useFonts } from '@/hooks/use-fonts'
import { useThemeStore } from '@/stores/theme-store'
import '../global.css'

SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const systemScheme = useColorScheme()
  const mode = useThemeStore((s) => s.mode)
  const [fontsLoaded] = useFonts()

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync()
  }, [fontsLoaded])

  useEffect(() => {
    Appearance.setColorScheme(mode === 'system' ? null : mode)
  }, [mode])

  if (!fontsLoaded) return null

  const scheme = mode === 'system' ? systemScheme : mode

  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  )
}
