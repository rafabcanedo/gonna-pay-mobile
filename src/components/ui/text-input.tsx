import { View, Text, TextInput as RNTextInput } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import type { InputFieldProps } from '@/types'

export function TextInput({ label, error, style, ...rest }: InputFieldProps) {
  const { colors } = useTheme()

  return (
    <View className="gap-2">
      {label && (
        <Text className="text-sm font-medium text-text dark:text-text-dark">
          {label}
        </Text>
      )}

      <RNTextInput
        placeholderTextColor={colors.textSecondary}
        className="h-14 rounded-2xl px-4 text-base border focus:border-primary text-text dark:text-text-dark bg-background-element dark:bg-background-element-dark border-background-selected dark:border-background-selected-dark"
        style={[style]}
        {...rest}
      />

      {error && (
        <Text className="text-xs text-red-500">
          {error}
        </Text>
      )}
    </View>
  )
}
