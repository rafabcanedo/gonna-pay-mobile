import { Text, TouchableOpacity, View } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { router } from 'expo-router'
import { useTheme } from '@/hooks/use-theme'
import type { HeaderProps } from '@/types'

export function Header({ title, onBack }: HeaderProps) {
  const { colors } = useTheme()

  return (
    <View className="flex-row items-center gap-3">
      <TouchableOpacity onPress={onBack ?? (() => router.back())}>
        <ArrowLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <Text className="text-2xl font-bold text-text dark:text-text-dark">
        {title}
      </Text>
    </View>
  )
}
