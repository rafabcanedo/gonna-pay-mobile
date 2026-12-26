import type { ActionProps, IconProps, ThemeMode } from '@/types'
import type { ReactElement } from 'react'
import { Banknote, Handshake, Receipt, Users, Sun, Moon, Monitor } from 'lucide-react-native'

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

export const COSTS_LIST_VISIBLE_LIMIT = 6

export const TRANSACTION_VALUE_COLORS = {
  incoming: '#22c55e',
  outgoing: '#ef4444',
} as const