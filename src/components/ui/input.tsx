import { View, Text, TextInput } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import type { InputProps } from '@/types'

export function Input({ label, error, ...rest }: InputProps) {
  const { colors } = useTheme()

  return (
    <View className="gap-2">
      {label && (
        <Text className="text-sm font-medium" style={{ color: colors.text }}>
          {label}
        </Text>
      )}

      <TextInput
        placeholderTextColor={colors.textSecondary}
        className="h-14 rounded-2xl px-4 text-base border border-zinc-400"
        style={{ backgroundColor: colors.backgroundElement, color: colors.text }}
        {...rest}
      />

      {error && (
        <Text className="text-xs" style={{ color: '#ef4444' }}>
          {error}
        </Text>
      )}
    </View>
  )
}
