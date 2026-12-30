import { View, Text } from 'react-native'
import { Search } from 'lucide-react-native'
import { useTheme } from '@/hooks/use-theme'

export function ContactSearchBar() {
  const { colors } = useTheme()
  return (
    <View className="flex-row items-center rounded-2xl px-4 h-11 mt-4 bg-background-element dark:bg-background-element-dark">
      <Search size={16} color={colors.textSecondary} />
      <Text className="ml-2 text-sm text-text-secondary dark:text-text-secondary-dark">
        Search contacts...
      </Text>
    </View>
  )
}
