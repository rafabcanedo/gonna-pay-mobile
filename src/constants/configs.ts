import { Sun, Moon, Monitor } from 'lucide-react-native'
import type { FC } from 'react'
import type { ThemeMode } from '@/types'

type IconProps = { size?: number; color?: string }

export const THEME_OPTIONS: { value: ThemeMode; Icon: FC<IconProps> }[] = [
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
  { value: 'system', Icon: Monitor },
]

export const COSTS_LIST_VISIBLE_LIMIT = 6
