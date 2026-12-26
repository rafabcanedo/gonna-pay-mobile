import { COSTS_LIST_VISIBLE_LIMIT } from '@/constants'
import { useTheme } from '@/hooks/use-theme'
import type { CostListProps } from '@/types'
import { Text, View } from 'react-native'
import { CostItem } from './cost-item'



export function CostsList({ title, items }: CostListProps) {
  const { colors } = useTheme()
  const visible = items.slice(0, COSTS_LIST_VISIBLE_LIMIT)

  return (
    <View>
      <Text className="font-bold text-xl mb-2" style={{ color: colors.text }}>
        {title}
      </Text>
      {visible.map((item) => (
        <CostItem key={item.id} item={item} />
      ))}
      {visible.length < items.length && (
        <View style={{ alignItems: 'flex-end', marginTop: 8 }}>
          <Text className="text-sm font-medium" style={{ color: colors.textSecondary }}>
            See more
          </Text>
        </View>
      )}
    </View>
  )
}
