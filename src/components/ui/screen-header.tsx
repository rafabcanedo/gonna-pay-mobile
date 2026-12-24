import { View, Text, TouchableOpacity } from 'react-native'
import { Bell, Settings } from 'lucide-react-native'
import { router } from 'expo-router'
import { useTheme } from '@/hooks/use-theme'
import type { ScreenHeaderProps } from '@/types'

export function ScreenHeader({ name, rightIcon }: ScreenHeaderProps) {
  const { colors } = useTheme()
  const initials = name.trim().slice(0, 2).toUpperCase()

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <View
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.onPrimaryElement }}
        >
          <Text className="font-semibold text-sm" style={{ color: colors.onPrimaryElementContent }}>{initials}</Text>
        </View>
        <View>
          <Text className="font-bold text-lg" style={{ color: colors.onPrimary }}>
            Hello, {name}
          </Text>
          <Text className="text-sm" style={{ color: colors.onPrimaryMuted }}>
            Welcome back
          </Text>
        </View>
      </View>

      {rightIcon ?? (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            className="w-10 h-10 rounded-xl items-center justify-center"
            style={{ backgroundColor: colors.onPrimarySubtle }}
            onPress={() => router.push('/configs')}
          >
            <Settings size={20} color={colors.onPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            className="w-10 h-10 rounded-xl items-center justify-center"
            style={{ backgroundColor: colors.onPrimarySubtle }}
          >
            <Bell size={20} color={colors.onPrimary} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}
