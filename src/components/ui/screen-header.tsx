import { View, Text, TouchableOpacity } from 'react-native'
import { Bell, Settings } from 'lucide-react-native'
import { router } from 'expo-router'
import type { ScreenHeaderProps } from '@/types'

export function ScreenHeader({ name, rightIcon }: ScreenHeaderProps) {
  const initials = name.trim().slice(0, 2).toUpperCase()

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <View
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{ backgroundColor: '#0E0E0C' }}
        >
          <Text className="text-white font-semibold text-sm">{initials}</Text>
        </View>
        <View>
          <Text className="font-bold text-lg" style={{ color: '#0E0E0C' }}>
            Hello, {name}
          </Text>
          <Text className="text-sm" style={{ color: 'rgba(14, 14, 12, 0.6)' }}>
            Welcome back
          </Text>
        </View>
      </View>

      {rightIcon ?? (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            className="w-10 h-10 rounded-xl items-center justify-center"
            style={{ backgroundColor: 'rgba(14, 14, 12, 0.1)' }}
            onPress={() => router.push('/configs')}
          >
            <Settings size={20} color="#0E0E0C" />
          </TouchableOpacity>
          <TouchableOpacity
            className="w-10 h-10 rounded-xl items-center justify-center"
            style={{ backgroundColor: 'rgba(14, 14, 12, 0.1)' }}
          >
            <Bell size={20} color="#0E0E0C" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}
