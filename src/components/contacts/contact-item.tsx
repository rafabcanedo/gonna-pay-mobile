import { View, Text } from 'react-native'
import { CategoryBadge } from '@/components/ui/category-badge'
import type { ContactItemProps } from '@/types'

export function ContactItem({ contact }: ContactItemProps) {
  return (
    <View className="flex-row items-center py-4 border-b border-b-background-element dark:border-b-background-element-dark">
      <View className="w-11 h-11 rounded-full items-center justify-center mr-3 bg-background-element dark:bg-background-element-dark">
        <Text className="font-semibold text-sm text-text dark:text-text-dark">
          {contact.name.slice(0, 2).toUpperCase()}
        </Text>
      </View>

      <View className="flex-1">
        <View className="flex-row items-center justify-between">
          <Text className="font-semibold text-base text-text dark:text-text-dark">
            {contact.name}
          </Text>
          <CategoryBadge category={contact.category} />
        </View>
        <Text className="text-xs text-text-secondary dark:text-text-secondary-dark mt-1">
          R${contact.totalSplitValue.toFixed(2)} · {contact.sharedCosts} {contact.sharedCosts === 1 ? 'split' : 'splits'}
        </Text>
      </View>
    </View>
  )
}
