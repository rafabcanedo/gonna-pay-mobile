import { View, Text } from 'react-native'
import type { CategoryBadgeProps } from '@/types'

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <View className="px-2 py-0.5 rounded-full bg-background-element dark:bg-background-element-dark">
      <Text className="text-xs text-text-secondary dark:text-text-secondary-dark">
        {category}
      </Text>
    </View>
  )
}
