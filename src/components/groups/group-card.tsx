import { View, Text } from 'react-native'
import { CategoryBadge } from '@/components/ui/category-badge'
import { useTheme } from '@/hooks/use-theme'
import { GROUP_AVATAR_LIMIT } from '@/constants'
import type { GroupCardProps } from '@/types'

function getInitials(name: string) {
  return name.trim().slice(0, 2).toUpperCase()
}

export function GroupCard({ group }: GroupCardProps) {
  const { colors } = useTheme()
  const visible = group.members.slice(0, GROUP_AVATAR_LIMIT)
  const overflow = group.members.length - GROUP_AVATAR_LIMIT

  return (
    <View className="rounded-2xl p-4 mb-3 bg-background-element dark:bg-background-element-dark">
      <View className="flex-row items-center justify-between">
        <Text
          className="font-semibold text-base text-text dark:text-text-dark flex-1 mr-2"
          numberOfLines={1}
        >
          {group.name}
        </Text>
        <CategoryBadge category={group.category} />
      </View>

      <View className="flex-row items-center mt-3">
        {visible.map((member, index) => (
          <View
            key={member.id}
            className="w-8 h-8 rounded-full items-center justify-center bg-background dark:bg-background-dark"
            style={{
              marginLeft: index > 0 ? -8 : 0,
              borderWidth: 2,
              borderColor: colors.backgroundElement,
            }}
          >
            <Text className="text-xs font-medium text-text dark:text-text-dark">
              {getInitials(member.name)}
            </Text>
          </View>
        ))}
        {overflow > 0 && (
          <View
            className="w-8 h-8 rounded-full items-center justify-center"
            style={{
              marginLeft: -8,
              borderWidth: 2,
              borderColor: colors.backgroundElement,
              backgroundColor: colors.textSecondary,
            }}
          >
            <Text className="text-xs font-medium" style={{ color: colors.background }}>
              +{overflow}
            </Text>
          </View>
        )}
        <Text className="ml-3 text-xs text-text-secondary dark:text-text-secondary-dark">
          {group.members.length} {group.members.length === 1 ? 'member' : 'members'}
        </Text>
      </View>
    </View>
  )
}
