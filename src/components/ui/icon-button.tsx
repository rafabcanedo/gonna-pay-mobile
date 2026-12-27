import { TouchableOpacity } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { COMPONENT_SIZES } from '@/constants'
import type { IconButtonProps } from '@/types'

export function IconButton({ Icon, variant = 'filled', size = 'md', shape = 'rounded', iconColor, disabled, style, ...rest }: IconButtonProps) {
  const { colors } = useTheme()
  const { dimension: box, iconSize, radius } = COMPONENT_SIZES[size]

  const bg = {
    filled: { backgroundColor: colors.backgroundElement },
    outline: { borderWidth: 1.5, borderColor: colors.text },
    ghost: {},
  }[variant]

  const resolvedColor = iconColor ?? colors.text

  return (
    <TouchableOpacity
      style={[{ width: box, height: box, borderRadius: shape === 'circle' ? 999 : radius, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.5 : 1 }, bg, style]}
      disabled={disabled}
      activeOpacity={0.7}
      {...rest}
    >
      <Icon size={iconSize} color={resolvedColor} />
    </TouchableOpacity>
  )
}
