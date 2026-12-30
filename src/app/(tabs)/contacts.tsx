import { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { Plus } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { IconButton } from '@/components/ui/icon-button'
import { ContactFrequentList } from '@/components/contacts/contact-frequent-list'
import { ContactSearchBar } from '@/components/contacts/contact-search-bar'
import { ContactCategoryTabs } from '@/components/contacts/contact-category-tabs'
import { ContactItem } from '@/components/contacts/contact-item'
import { MOCK_CONTACT_LIST, MOCK_CONTACT_FREQUENCY } from '@/mock'
import { filterContactsByCategory } from '@/utils'
import type { ContactCategoryFilter } from '@/types'

export default function ContactsScreen() {
  const insets = useSafeAreaInsets()
  const [filter, setFilter] = useState<ContactCategoryFilter>('all')

  const filtered = filterContactsByCategory(MOCK_CONTACT_LIST, filter)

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
        <Text className="text-2xl font-bold text-text dark:text-text-dark">Contacts</Text>
        <IconButton Icon={Plus} variant="filled" size="sm" />
      </View>

      <ContactFrequentList contacts={MOCK_CONTACT_FREQUENCY} />
      <ContactSearchBar />
      <ContactCategoryTabs selected={filter} onChange={setFilter} />

      <View className="mt-2">
        {filtered.map((contact) => (
          <ContactItem key={contact.id} contact={contact} />
        ))}
      </View>
    </ScrollView>
  )
}
