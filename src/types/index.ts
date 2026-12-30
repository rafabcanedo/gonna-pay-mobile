import type { ReactElement, ReactNode } from 'react';
import type { TextInputProps, TouchableOpacityProps } from 'react-native';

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

export type InputFieldProps = TextInputProps & {
  label?: string
  error?: string
}

export type OtpInputProps = {
  value: string
  onChangeText: (value: string) => void
  cellCount?: number
}

export type ButtonProps = TouchableOpacityProps & {
  variant?: 'primary' | 'outline' | 'ghost' | 'warning'
  size?: 'md' | 'sm'
  label: string
  loading?: boolean
}

export type SectionTitleProps = {
  title: string
}

export type SettingsRowProps = {
  Icon: ReactNode
  label: string
  sublabel?: string
  right?: ReactNode
  onPress?: () => void
}

export type IconButtonProps = TouchableOpacityProps & {
  Icon: (props: IconProps) => ReactElement | null
  variant?: 'filled' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  shape?: 'rounded' | 'circle'
  iconColor?: string
}

export type HeaderProps = {
  title: string
  onBack?: () => void
}

export type MockCost = {
  id: string
  costName: string
  category: TransactionCategory
  totalValue: number
  ownerPercentage: number
  ownerValue: number
  groupId?: string
  groupName?: string
  splitCount: number
  createdAt: string
}

export type MockCostStats = {
  thisMonth: number
  inSplits: number
  solo: number
}

export type CostFilterValue = 'all' | 'solo' | 'group'

export type CostFilterTabsProps = {
  selected: CostFilterValue
  onChange: (value: CostFilterValue) => void
}

export type CostStatsProps = MockCostStats

export type StatCardProps = {
  label: string
  value: number
}

export type MockGroupMember = {
  id: string
  name: string
}

export type MockGroup = {
  id: string
  name: string
  category: TransactionCategory
  members: MockGroupMember[]
  createdAt: string
}

export type GroupCategoryFilter = 'all' | TransactionCategory

export type GroupCategoryTabsProps = {
  selected: GroupCategoryFilter
  onChange: (value: GroupCategoryFilter) => void
}

export type GroupCardProps = {
  group: MockGroup
}

export type MockContact = {
  id: string
  name: string
  email: string
  phone: string
  category: ContactCategory
  sharedCosts: number
  totalSplitValue: number
}

export type MockContactFrequency = {
  contactId: string
  contactName: string
  sharedCosts: number
}

export type ContactCategoryFilter = 'all' | ContactCategory

export type ContactCategoryTabsProps = {
  selected: ContactCategoryFilter
  onChange: (value: ContactCategoryFilter) => void
}

export type ContactFrequentListProps = {
  contacts: MockContactFrequency[]
}

export type ContactItemProps = {
  contact: MockContact
}
