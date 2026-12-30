import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { GROUP_CATEGORY_OPTIONS } from '@/constants'
import type { GroupCategoryTabsProps } from '@/types'

export function GroupCategoryTabs({ selected, onChange }: GroupCategoryTabsProps) {
  const { colors } = useTheme()
  return (
    <View
      className="mt-6"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.backgroundElement }}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {GROUP_CATEGORY_OPTIONS.map(({ label, value }) => {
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
      </ScrollView>
    </View>
  )
}
