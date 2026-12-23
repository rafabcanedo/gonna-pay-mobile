import type { ReactNode } from 'react'

export type ThemeMode = 'light' | 'dark' | 'system'

export type ScreenHeaderProps = {
  name: string
  rightIcon?: ReactNode
}

export type ContactCategory = 'Family' | 'Friend' | 'Work'

export type TransactionCategory = 'Dinner' | 'Lunch' | 'Entertainment' | 'Travel' | 'Others'

export type CostPeriod = 'month' | '7days'

export type CostType = 'solo' | 'group'
