import { View, Text } from 'react-native'
import type { StatCardProps } from '@/types'

export function StatCard({ label, value }: StatCardProps) {
  return (
    <View className="flex-1 bg-background-element dark:bg-background-element-dark rounded-2xl p-3 items-center">
      <Text className="font-bold text-sm text-text dark:text-text-dark" numberOfLines={1}>
        R${value.toFixed(2)}
      </Text>
      <Text className="text-xs text-text-secondary dark:text-text-secondary-dark mt-0.5">
        {label}
      </Text>
    </View>
  )
}
