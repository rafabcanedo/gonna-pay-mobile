import { View, Text } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import type { MockCost } from '@/mock/dashboard'

type Props = {
  costs: MockCost[]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function CostItem({ item }: { item: MockCost }) {
  const { colors } = useTheme()
  const initials = item.costName.trim().slice(0, 2).toUpperCase()
  const isIncoming = item.direction === 'in'
  const valueColor = isIncoming ? '#22c55e' : '#ef4444'
  const formattedValue = `${isIncoming ? '+' : '−'} $${item.totalValue.toFixed(2)}`

  return (
    <View
      className="flex-row items-center py-4"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.backgroundElement }}
    >
      <View
        className="w-11 h-11 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: colors.backgroundElement }}
      >
        <Text className="font-semibold text-sm" style={{ color: colors.text }}>
          {initials}
        </Text>
      </View>

      <View className="flex-1">
        <Text className="font-semibold text-base" style={{ color: colors.text }}>
          {item.costName}
        </Text>
        <View className="flex-row items-center gap-2 mt-1">
          <View
            className="px-2 py-0.5 rounded-full"
            style={{ backgroundColor: colors.backgroundElement }}
          >
            <Text className="text-xs" style={{ color: colors.textSecondary }}>
              {item.category}
            </Text>
          </View>
          <Text className="text-xs" style={{ color: colors.textSecondary }}>
            {formatDate(item.createdAt)}
          </Text>
        </View>
      </View>

      <Text className="font-semibold text-base" style={{ color: valueColor }}>
        {formattedValue}
      </Text>
    </View>
  )
}

export function RecentCostsList({ costs }: Props) {
  const { colors } = useTheme()

  return (
    <View>
      <Text className="font-bold text-xl mb-2" style={{ color: colors.text }}>
        Recent Costs
      </Text>
      {costs.map((item) => (
        <CostItem key={item.id} item={item} />
      ))}
    </View>
  )
}
