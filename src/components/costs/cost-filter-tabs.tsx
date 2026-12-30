import { View, Text, TouchableOpacity } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { COST_FILTER_OPTIONS } from '@/constants'
import type { CostFilterTabsProps } from '@/types'

export function CostFilterTabs({ selected, onChange }: CostFilterTabsProps) {
  const { colors } = useTheme()

  return (
    <View
      className="flex-row mt-6"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.backgroundElement }}
    >
      {COST_FILTER_OPTIONS.map(({ label, value }) => {
        const isSelected = selected === value
        return (
          <TouchableOpacity
            key={value}
            onPress={() => onChange(value)}
            className="mr-6 pb-3"
            style={{
              borderBottomWidth: 2,
              borderBottomColor: isSelected ? colors.primary : 'transparent',
            }}
          >
            <Text
              style={{
                fontSize: 15,
                fontWeight: isSelected ? '600' : '400',
                color: isSelected ? colors.text : colors.textSecondary,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
