import { ActionSheetIOS } from 'react-native'
import type { ContactCategoryFilter, CostFilterValue, GroupCategoryFilter, MockContact, MockCost, MockGroup } from '@/types'

export function showLanguagePicker() {
  ActionSheetIOS.showActionSheetWithOptions(
    { options: ['Cancel', 'English', 'Español', 'Português'], cancelButtonIndex: 0 },
    () => {}
  )
}

export function filterCosts(costs: MockCost[], filter: CostFilterValue): MockCost[] {
  if (filter === 'all') return costs
  return costs.filter((c) => filter === 'solo' ? c.splitCount === 0 : c.splitCount > 0)
}

export function filterGroupsByCategory(groups: MockGroup[], filter: GroupCategoryFilter): MockGroup[] {
  if (filter === 'all') return groups
  return groups.filter((g) => g.category === filter)
}

export function filterContactsByCategory(contacts: MockContact[], filter: ContactCategoryFilter): MockContact[] {
  if (filter === 'all') return contacts
  return contacts.filter((c) => c.category === filter)
}
