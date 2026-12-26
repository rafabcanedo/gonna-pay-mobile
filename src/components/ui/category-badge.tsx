import { View, Text } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import type { CategoryBadgeProps } from '@/types'

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const { colors } = useTheme()

  return (
    <View
      className="px-2 py-0.5 rounded-full"
      style={{ backgroundColor: colors.backgroundElement }}
    >
      <Text className="text-xs" style={{ color: colors.textSecondary }}>
        {category}
      </Text>
    </View>
  )
}
