import { View, Text, TouchableOpacity } from 'react-native'
import type { SettingsRowProps } from '@/types'

export function SettingsRow({ Icon, label, sublabel, right, onPress }: SettingsRowProps) {
  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      className="flex-row items-center px-4 py-3.5 gap-3"
    >
      <View className="w-9 h-9 items-center justify-center rounded-[10px] bg-background-selected dark:bg-background-selected-dark">
        {Icon}
      </View>
      <View style={{ flex: 1 }}>
        <Text className="text-text dark:text-text-dark" style={{ fontSize: 15 }}>
          {label}
        </Text>
        {sublabel && (
          <Text className="text-text-secondary dark:text-text-secondary-dark" style={{ fontSize: 13 }}>
            {sublabel}
          </Text>
        )}
      </View>
      {right}
    </TouchableOpacity>
  )
}
