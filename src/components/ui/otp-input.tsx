import { Text, View } from 'react-native'
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from 'react-native-confirmation-code-field'
import { useTheme } from '@/hooks/use-theme'
import type { OtpInputProps } from '@/types'

export function OtpInput({ value, onChangeText, cellCount = 6 }: OtpInputProps) {
  const { colors } = useTheme()
  const ref = useBlurOnFulfill({ value, cellCount })
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue: onChangeText })

  return (
    <CodeField
      ref={ref}
      {...props}
      value={value}
      onChangeText={onChangeText}
      cellCount={cellCount}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      rootStyle={{ justifyContent: 'space-between' }}
      renderCell={({ index, symbol, isFocused }) => (
        <View
          key={index}
          onLayout={getCellOnLayoutHandler(index)}
          className="w-11 h-14 rounded-2xl items-center justify-center"
          style={{
            borderWidth: 1.5,
            backgroundColor: colors.backgroundElement,
            borderColor: isFocused ? colors.primary : colors.backgroundSelected,
          }}
        >
          <Text className="text-xl font-semibold text-center" style={{ color: colors.text }}>
            {symbol || (isFocused ? <Cursor /> : null)}
          </Text>
        </View>
      )}
    />
  )
}
