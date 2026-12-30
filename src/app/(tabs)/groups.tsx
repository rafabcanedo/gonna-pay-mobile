import { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { Plus } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { IconButton } from '@/components/ui/icon-button'
import { GroupSearchBar } from '@/components/groups/group-search-bar'
import { GroupCategoryTabs } from '@/components/groups/group-category-tabs'
import { GroupCard } from '@/components/groups/group-card'
import { MOCK_GROUPS } from '@/mock'
import { filterGroupsByCategory } from '@/utils'
import type { GroupCategoryFilter } from '@/types'

export default function GroupsScreen() {
  const insets = useSafeAreaInsets()
  const [filter, setFilter] = useState<GroupCategoryFilter>('all')
  const filtered = filterGroupsByCategory(MOCK_GROUPS, filter)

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
        <Text className="text-2xl font-bold text-text dark:text-text-dark">Groups</Text>
        <IconButton Icon={Plus} variant="filled" size="sm" />
      </View>

      <GroupSearchBar />
      <GroupCategoryTabs selected={filter} onChange={setFilter} />

      <View className="mt-4">
        {filtered.map((group) => (
          <GroupCard key={group.id} group={group} />
        ))}
      </View>
    </ScrollView>
  )
}
