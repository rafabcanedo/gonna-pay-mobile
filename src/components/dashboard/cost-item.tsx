import { View, Text } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { TRANSACTION_VALUE_COLORS } from '@/constants'
import type { MockTransaction } from '@/types'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function contactsLabel(contacts?: string[]): string | null {
  if (!contacts?.length) return null
  if (contacts.length === 1) return contacts[0]
  return `${contacts[0]} +${contacts.length - 1}`
}

export function CostItem({ item }: { item: MockTransaction }) {
  const { colors } = useTheme()
  const initials = item.costName.trim().slice(0, 2).toUpperCase()
  const isIncoming = item.direction === 'in'
  const valueColor = isIncoming ? TRANSACTION_VALUE_COLORS.incoming : TRANSACTION_VALUE_COLORS.outgoing
  const formattedValue = `${isIncoming ? '+' : '−'} $${item.totalValue.toFixed(2)}`
  const contact = contactsLabel(item.contacts)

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
          {contact && (
            <Text className="text-xs" style={{ color: colors.textSecondary }}>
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
