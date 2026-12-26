import { View, Text, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ArrowLeft } from 'lucide-react-native'
import { useTheme } from '@/hooks/use-theme'
import { useThemeStore } from '@/stores/theme-store'
import { THEME_OPTIONS } from '@/constants/configs'

export default function ConfigsScreen() {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const { mode, setMode } = useThemeStore()

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top + 16, paddingHorizontal: 24 }}>
      <TouchableOpacity onPress={() => router.back()}>
        <ArrowLeft size={24} color={colors.text} />
      </TouchableOpacity>

      <Text style={{ color: colors.text, fontSize: 24, fontWeight: 'bold', marginTop: 24 }}>
        Configs
      </Text>

      <Text style={{ color: colors.textSecondary, marginTop: 32, marginBottom: 12, fontSize: 13 }}>
        THEME
      </Text>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        {THEME_OPTIONS.map(({ value, Icon }) => (
          <TouchableOpacity
            key={value}
            onPress={() => setMode(value)}
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: mode === value ? colors.primary : colors.backgroundElement,
            }}
          >
            <Icon size={24} color={mode === value ? colors.onPrimary : colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
}
