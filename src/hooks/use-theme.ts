import { Colors } from '@/constants/theme'
import { useColorScheme } from 'react-native'
import { useThemeStore } from '@/stores/theme-store'

export function useTheme() {
  const systemScheme = useColorScheme()
  const mode = useThemeStore((s) => s.mode)

  const scheme =
    mode === 'system'
      ? (systemScheme === 'dark' ? 'dark' : 'light')
      : mode

  return { colors: Colors[scheme], scheme }
}
