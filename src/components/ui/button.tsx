import { ActivityIndicator, Text, TouchableOpacity } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { COMPONENT_SIZES } from '@/constants'
import type { ButtonProps } from '@/types'

export function Button({ variant = 'primary', size = 'md', label, loading, disabled, className, style, ...rest }: ButtonProps) {
  const { colors } = useTheme()
  const { dimension: height, px, fontSize } = COMPONENT_SIZES[size]

  const bg = {
    primary: { backgroundColor: colors.primary },
    outline: { borderWidth: 1.5, borderColor: colors.primary },
    ghost: {},
  }[variant]

  const textColor = {
    primary: colors.onPrimary,
    outline: colors.primary,
    ghost: colors.text,
  }[variant]

  return (
    <TouchableOpacity
      className={`rounded-2xl items-center justify-center${className ? ` ${className}` : ''}`}
      style={[{ height, paddingHorizontal: px, opacity: disabled || loading ? 0.5 : 1 }, bg, style]}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...rest}
    >
      {loading
        ? <ActivityIndicator size="small" color={textColor} />
        : <Text style={{ color: textColor, fontSize, fontWeight: '600' }}>{label}</Text>
      }
    </TouchableOpacity>
  )
}
