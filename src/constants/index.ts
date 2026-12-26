import { ActionProps } from '@/types'
import { Banknote, Handshake, Receipt, Users } from 'lucide-react-native'

export const ACTIONS: ActionProps[] = [
  { label: 'Add', Icon: Banknote },
  { label: 'Costs', Icon: Receipt },
  { label: 'Groups', Icon: Users },
  { label: 'Contacts', Icon: Handshake },
]

export const TRANSACTION_VALUE_COLORS = {
  incoming: '#22c55e',
  outgoing: '#ef4444',
} as const