import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { CONTACT_CATEGORY_OPTIONS } from '@/constants'
import type { ContactCategoryTabsProps } from '@/types'

export function ContactCategoryTabs({ selected, onChange }: ContactCategoryTabsProps) {
  const { colors } = useTheme()
  return (
    <View
      className="mt-6"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.backgroundElement }}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {CONTACT_CATEGORY_OPTIONS.map(({ label, value }) => {
          const isSelected = selected === value
          return (
            <TouchableOpacity
              key={value}
              onPress={() => onChange(value)}
              className="mr-6 pb-3"
              style={{ borderBottomWidth: 2, borderBottomColor: isSelected ? colors.primary : 'transparent' }}
            >
              <Text
                className={`text-[15px] ${
                  isSelected
                    ? 'font-semibold text-text dark:text-text-dark'
                    : 'font-normal text-text-secondary dark:text-text-secondary-dark'
                }`}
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
