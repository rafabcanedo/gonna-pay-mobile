import { View, Text, TextInput as RNTextInput } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import type { InputFieldProps } from '@/types'

export function TextInput({ label, error, style, ...rest }: InputFieldProps) {
  const { colors } = useTheme()

  return (
    <View className="gap-2">
      {label && (
        <Text className="text-sm font-medium" style={{ color: colors.text }}>
          {label}
        </Text>
      )}

      <RNTextInput
        placeholderTextColor={colors.textSecondary}
        className="h-14 rounded-2xl px-4 text-base border focus:border-primary"
        style={[
          { backgroundColor: colors.backgroundElement, color: colors.text, borderColor: colors.backgroundSelected },
          style,
        ]}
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
