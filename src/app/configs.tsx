import { View, Text, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ArrowLeft } from 'lucide-react-native'
import { useTheme } from '@/hooks/use-theme'
import { useThemeStore } from '@/stores/theme-store'
import { THEME_OPTIONS } from '@/constants'

export default function ConfigsScreen() {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const { mode, setMode } = useThemeStore()

  return (
    <View className="flex-1 bg-background dark:bg-background-dark" style={{ paddingTop: insets.top + 16, paddingHorizontal: 24 }}>
      <TouchableOpacity onPress={() => router.back()}>
        <ArrowLeft size={24} color={colors.text} />
      </TouchableOpacity>

      <Text className="text-2xl font-bold mt-6 text-text dark:text-text-dark">
        Configs
      </Text>

      <Text className="text-text-secondary dark:text-text-secondary-dark mb-3" style={{ marginTop: 32, fontSize: 13 }}>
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
