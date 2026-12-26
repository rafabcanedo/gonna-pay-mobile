import { ActionProps } from '@/types'
import { Banknote, Handshake, Receipt, Users } from 'lucide-react-native'

export const ACTIONS: ActionProps[] = [
  { label: 'Add', Icon: Banknote },
  { label: 'Costs', Icon: Receipt },
  { label: 'Groups', Icon: Users },
  { label: 'Contacts', Icon: Handshake },
]