import { COSTS_LIST_VISIBLE_LIMIT } from '@/constants'
import type { CostListProps } from '@/types'
import { Text, View } from 'react-native'
import { CostItem } from './cost-item'

export function CostsList({ title, items }: CostListProps) {
  const visible = items.slice(0, COSTS_LIST_VISIBLE_LIMIT)

  return (
    <View>
      <Text className="font-bold text-xl mb-2 text-text dark:text-text-dark">
        {title}
      </Text>
      {visible.map((item) => (
        <CostItem key={item.id} item={item} />
      ))}
      {visible.length < items.length && (
        <View className="items-end mt-2">
          <Text className="text-sm font-medium text-text-secondary dark:text-text-secondary-dark">
            See more
          </Text>
        </View>
      )}
    </View>
  )
}
