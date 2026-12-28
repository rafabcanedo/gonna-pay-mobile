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
        <View className="w-12 h-12 rounded-full items-center justify-center bg-on-primary-element dark:bg-on-primary-element-dark">
          <Text className="font-semibold text-sm text-on-primary-element-content dark:text-on-primary-element-content-dark">{initials}</Text>
        </View>
        <View>
          <Text className="font-bold text-lg text-on-primary dark:text-on-primary-dark">
            Hello, {name}
          </Text>
          <Text className="text-sm text-on-primary-muted dark:text-on-primary-muted-dark">
            Welcome back
          </Text>
        </View>
      </View>

      {rightIcon ?? (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            className="w-10 h-10 rounded-xl items-center justify-center bg-on-primary-subtle dark:bg-on-primary-subtle-dark"
            onPress={() => router.push('/configs')}
          >
            <Settings size={20} color={colors.onPrimary} />
          </TouchableOpacity>
          <TouchableOpacity className="w-10 h-10 rounded-xl items-center justify-center bg-on-primary-subtle dark:bg-on-primary-subtle-dark">
            <Bell size={20} color={colors.onPrimary} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}
