import { View } from 'react-native'
import { StatCard } from './stat-card'
import type { CostStatsProps } from '@/types'

export function CostStats({ thisMonth, inSplits, solo }: CostStatsProps) {
  return (
    <View className="flex-row gap-2 mt-4">
      <StatCard label="This Month" value={thisMonth} />
      <StatCard label="Splits" value={inSplits} />
      <StatCard label="Solo" value={solo} />
    </View>
  )
}
