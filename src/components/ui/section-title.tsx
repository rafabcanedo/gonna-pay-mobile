import { Text } from 'react-native'
import type { SectionTitleProps } from '@/types'

export function SectionTitle({ title }: SectionTitleProps) {
  return (
    <Text
      className="text-text-secondary dark:text-text-secondary-dark"
      style={{ fontSize: 13, marginTop: 32, marginBottom: 8 }}
    >
      {title}
    </Text>
  )
}
