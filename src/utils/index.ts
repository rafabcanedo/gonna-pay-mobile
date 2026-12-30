import { ActionSheetIOS } from 'react-native'
import type { CostFilterValue, MockCost } from '@/types'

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
