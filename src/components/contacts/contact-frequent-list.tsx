import { ScrollView, Text, View } from 'react-native'
import type { ContactFrequentListProps } from '@/types'

export function ContactFrequentList({ contacts }: ContactFrequentListProps) {
  return (
    <View className="mt-4">
      <Text className="text-xs font-semibold text-text-secondary dark:text-text-secondary-dark mb-3">
        Frequent
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {contacts.map((item) => (
          <View key={item.contactId} className="items-center mr-5">
            <View className="w-14 h-14 rounded-full items-center justify-center bg-background-element dark:bg-background-element-dark">
              <Text className="font-semibold text-base text-text dark:text-text-dark">
                {item.contactName.slice(0, 2).toUpperCase()}
              </Text>
            </View>
            <Text
              className="text-xs text-text-secondary dark:text-text-secondary-dark mt-1.5"
              numberOfLines={1}
            >
              {item.contactName.split(' ')[0]}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}
