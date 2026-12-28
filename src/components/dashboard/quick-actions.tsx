import { ACTIONS } from '@/constants'
import { useTheme } from '@/hooks/use-theme'
import { Text, TouchableOpacity, View } from 'react-native'

export function QuickActions() {
  const { colors } = useTheme()

  return (
    <View className="flex-row justify-around mt-8">
      {ACTIONS.map(({ label, Icon }) => (
        <View key={label} className="items-center gap-2">
          <TouchableOpacity className="w-16 h-16 rounded-full items-center justify-center bg-on-primary-element dark:bg-on-primary-element-dark">
            <Icon size={24} color={colors.onPrimaryElementContent} />
          </TouchableOpacity>
          <Text className="text-xs font-medium text-on-primary dark:text-on-primary-dark">
            {label}
          </Text>
        </View>
      ))}
    </View>
  )
}
