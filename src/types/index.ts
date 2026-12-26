import type { ReactElement, ReactNode } from 'react';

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
