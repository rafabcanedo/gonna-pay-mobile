import type { ReactElement, ReactNode } from 'react';
import type { TextInputProps } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'system'

export type IconProps = { size?: number; color?: string }

export type ScreenHeaderProps = {
  name: string
  rightIcon?: ReactNode
}

export type ActionProps = {
  label: string
  Icon: (props: IconProps) => ReactElement | null
}

export type ContactCategory = 'Family' | 'Friend' | 'Work'

export type TransactionCategory = 'Dinner' | 'Lunch' | 'Entertainment' | 'Travel' | 'Others'

export type CostPeriod = 'month' | '7days'

export type CostType = 'solo' | 'group'

export type MockTransaction = {
  id: string
  costName: string
  category: TransactionCategory
  totalValue: number
  direction: 'in' | 'out'
  createdAt: string
  contacts?: string[]
}

export type MockRecentCost = Omit<MockTransaction, 'contacts'> & {
  contacts: string[]
}

export type CostListProps = {
  title: string
  items: MockTransaction[]
}

export type CategoryBadgeProps = {
  category: TransactionCategory | ContactCategory
}

export type InputProps = TextInputProps & {
  label?: string
  error?: string
}
