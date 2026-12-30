import { View, Text } from 'react-native'
import { CategoryBadge } from '@/components/ui/category-badge'
import type { MockCost } from '@/types'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-br', { month: 'short', day: 'numeric' })
}

export function CostItem({ item }: { item: MockCost }) {
  const initials = item.costName.trim().slice(0, 2).toUpperCase()
  const isSolo = item.splitCount === 0

  return (
    <View className="flex-row items-center py-4 border-b border-b-background-element dark:border-b-background-element-dark">
      <View className="w-11 h-11 rounded-full items-center justify-center mr-3 bg-background-element dark:bg-background-element-dark">
        <Text className="font-semibold text-sm text-text dark:text-text-dark">
          {initials}
        </Text>
      </View>

      <View className="flex-1">
        <Text className="font-semibold text-base text-text dark:text-text-dark">
          {item.costName}
        </Text>
        <View className="flex-row items-center gap-2 mt-1">
          <CategoryBadge category={item.category} />
          <Text className="text-xs text-text-secondary dark:text-text-secondary-dark">
            {formatDate(item.createdAt)}
          </Text>
          {!isSolo && item.groupName && (
            <Text className="text-xs text-text-secondary dark:text-text-secondary-dark">
              {item.groupName}
            </Text>
          )}
        </View>
      </View>

      <View className="items-end">
        <Text className="font-semibold text-base text-text dark:text-text-dark">
          R${item.ownerValue.toFixed(2)}
        </Text>
        {!isSolo && (
          <Text className="text-xs text-text-secondary dark:text-text-secondary-dark">
            of R${item.totalValue.toFixed(2)}
          </Text>
        )}
      </View>
    </View>
  )
}
