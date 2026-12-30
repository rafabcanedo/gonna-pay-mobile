import type { ActionProps, ContactCategoryFilter, CostFilterValue, GroupCategoryFilter, IconProps, ThemeMode } from '@/types'
import type { ReactElement } from 'react'
import { Banknote, Handshake, Receipt, Users, Sun, Moon, Monitor } from 'lucide-react-native'
import { Colors } from './theme'

type ThemeColors = typeof Colors.light

export const ACTIONS: ActionProps[] = [
  { label: 'Add', Icon: Banknote },
  { label: 'Costs', Icon: Receipt },
  { label: 'Groups', Icon: Users },
  { label: 'Contacts', Icon: Handshake },
]

export const THEME_OPTIONS: { value: ThemeMode; Icon: (props: IconProps) => ReactElement | null }[] = [
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
  { value: 'system', Icon: Monitor },
]

export const COMPONENT_SIZES = {
  sm: { dimension: 40, iconSize: 20, radius: 12, px: 16, fontSize: 14 },
  md: { dimension: 56, iconSize: 24, radius: 16, px: 24, fontSize: 16 },
  lg: { dimension: 64, iconSize: 28, radius: 16, px: 32, fontSize: 18 },
} as const

export const COSTS_LIST_VISIBLE_LIMIT = 6

export const OTP_CELL_COUNT = 6

export const TRANSACTION_VALUE_COLORS = {
  incoming: '#22c55e',
  outgoing: '#ef4444',
} as const

export const COST_FILTER_OPTIONS: { label: string; value: CostFilterValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'Solo', value: 'solo' },
  { label: 'Split', value: 'group' },
]

export const GROUP_CATEGORY_OPTIONS: { label: string; value: GroupCategoryFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Dinner', value: 'Dinner' },
  { label: 'Lunch', value: 'Lunch' },
  { label: 'Entertainment', value: 'Entertainment' },
  { label: 'Travel', value: 'Travel' },
  { label: 'Others', value: 'Others' },
]

export const GROUP_AVATAR_LIMIT = 4

export const CONTACT_CATEGORY_OPTIONS: { label: string; value: ContactCategoryFilter }[] = [
  { label: 'All',    value: 'all'    },
  { label: 'Family', value: 'Family' },
  { label: 'Friend', value: 'Friend' },
  { label: 'Work',   value: 'Work'   },
]

export const BUTTON_VARIANT_STYLES = {
  primary: (colors: ThemeColors) => ({
    bg: { backgroundColor: colors.primary },
    textColor: colors.onPrimary,
  }),
  outline: (colors: ThemeColors) => ({
    bg: { borderWidth: 1.5, borderColor: colors.primary },
    textColor: colors.primary,
  }),
  ghost: (colors: ThemeColors) => ({
    bg: {} as Record<string, never>,
    textColor: colors.text,
  }),
  warning: (colors: ThemeColors) => ({
    bg: { borderWidth: 1.5, borderColor: colors.danger },
    textColor: colors.danger,
  }),
}