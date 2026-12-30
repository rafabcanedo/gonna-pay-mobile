import { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { Plus } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { IconButton } from '@/components/ui/icon-button'
import { CostStats } from '@/components/costs/cost-stats'
import { CostFilterTabs } from '@/components/costs/cost-filter-tabs'
import { CostItem } from '@/components/costs/cost-item'
import { MOCK_COSTS, MOCK_COST_STATS } from '@/mock'
import { filterCosts } from '@/utils'
import type { CostFilterValue } from '@/types'

export default function CostsScreen() {
  const insets = useSafeAreaInsets()
  const [filter, setFilter] = useState<CostFilterValue>('all')

  const filtered = filterCosts(MOCK_COSTS, filter)

  return (
    <ScrollView
      className="flex-1 bg-background dark:bg-background-dark"
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 24,
        paddingBottom: insets.bottom + 48,
      }}
    >
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-text dark:text-text-dark">Costs</Text>
        <IconButton Icon={Plus} variant="filled" size="sm" />
      </View>

      <CostStats {...MOCK_COST_STATS} />

      <CostFilterTabs selected={filter} onChange={setFilter} />

      <View className="mt-2">
        {filtered.map((item) => (
          <CostItem key={item.id} item={item} />
        ))}
      </View>
    </ScrollView>
  )
}
