import { CategoryBadge } from '@/components/ui/category-badge'
import { TRANSACTION_VALUE_COLORS } from '@/constants'
import type { MockTransaction } from '@/types'
import { Text, View } from 'react-native'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-br', { month: 'short', day: 'numeric' })
}

function contactsLabel(contacts?: string[]): string | null {
  if (!contacts?.length) return null
  if (contacts.length === 1) return contacts[0]
  return `${contacts[0]} +${contacts.length - 1}`
}

export function CostItem({ item }: { item: MockTransaction }) {
  const initials = item.costName.trim().slice(0, 2).toUpperCase()
  const isIncoming = item.direction === 'in'
  const valueColor = isIncoming ? TRANSACTION_VALUE_COLORS.incoming : TRANSACTION_VALUE_COLORS.outgoing
  const formattedValue = `${isIncoming ? '+' : '−'} R$${item.totalValue.toFixed(2)}`
  const contact = contactsLabel(item.contacts)

  return (
    <View className="flex-row items-center py-4 border-b border-b-background-element dark:border-b-background-element-dark">
      <View className="w-11 h-11 rounded-full items-center justify-center mr-3 bg-background-element dark:bg-background-element-dark">
        <Text className="font-semibold text-sm text-text dark:text-text-dark">
          {initials}
        </Text>
      </View>

      <View className="flex-1">
        <Text className="font-semibold text-base text-text dark:text-text-dark">
          {item.costName}
        </Text>
        <View className="flex-row items-center gap-2 mt-1">
          <CategoryBadge category={item.category} />
          <Text className="text-xs text-text-secondary dark:text-text-secondary-dark">
            {formatDate(item.createdAt)}
          </Text>
          {contact && (
            <Text className="text-xs text-text-secondary dark:text-text-secondary-dark">
              {contact}
            </Text>
          )}
        </View>
      </View>

      <Text className="font-semibold text-base" style={{ color: valueColor }}>
        {formattedValue}
      </Text>
    </View>
  )
}
