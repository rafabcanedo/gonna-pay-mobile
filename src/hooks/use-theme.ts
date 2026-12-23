import { Colors } from '@/constants/theme'
import { useColorScheme } from 'react-native'

export function useTheme() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light'
  return { colors: Colors[scheme], scheme }
}
