import type { TransactionCategory } from '@/types'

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

export const MOCK_CONTACTS = ['Isa', 'Brenda', 'Diego', 'Artur', 'Rafa', 'Lady']

export const MOCK_TRANSACTIONS: MockTransaction[] = [
  {
    id: '1',
    costName: 'Pizza with Lady',
    category: 'Dinner',
    totalValue: 208.90,
    direction: 'out',
    createdAt: '2026-12-23T20:00:00Z',
    contacts: ['Lady'],
  },
  {
    id: '2',
    costName: 'Saas Built with A.I',
    category: 'Entertainment',
    totalValue: 6300.0,
    direction: 'in',
    createdAt: '2026-12-22T18:30:00Z',
  },
  {
    id: '3',
    costName: 'Event work and meet',
    category: 'Entertainment',
    totalValue: 120.5,
    direction: 'in',
    createdAt: '2026-12-21T13:00:00Z',
    contacts: ['Diego', 'Artur'],
  },
  {
    id: '4',
    costName: 'Flight London',
    category: 'Travel',
    totalValue: 3400.0,
    direction: 'out',
    createdAt: '2026-12-20T09:15:00Z',
    contacts: ['Brenda', 'Diego', 'Artur'],
  },
  {
    id: '5',
    costName: 'Team A.I',
    category: 'Others',
    totalValue: 95.0,
    direction: 'in',
    createdAt: '2026-12-19T21:00:00Z',
  },
  {
    id: '6',
    costName: 'Ads Split',
    category: 'Others',
    totalValue: 62.4,
    direction: 'out',
    createdAt: '2026-12-18T17:45:00Z',
    contacts: ['Isa'],
  },
  {
    id: '7',
    costName: 'Uber to Airport',
    category: 'Travel',
    totalValue: 48.0,
    direction: 'out',
    createdAt: '2026-12-17T06:30:00Z',
  },
]

export const MOCK_RECENT_COSTS: MockRecentCost[] = [
  {
    id: 'rc1',
    costName: 'Dinner Downtown',
    category: 'Dinner',
    totalValue: 320.0,
    direction: 'out',
    createdAt: '2026-12-24T21:00:00Z',
    contacts: ['Isa', 'Rafa'],
  },
  {
    id: 'rc2',
    costName: 'Concert Tickets',
    category: 'Entertainment',
    totalValue: 450.0,
    direction: 'out',
    createdAt: '2026-12-23T19:00:00Z',
    contacts: ['Diego'],
  },
  {
    id: 'rc3',
    costName: 'Road Trip Fuel',
    category: 'Travel',
    totalValue: 180.0,
    direction: 'out',
    createdAt: '2026-12-22T10:00:00Z',
    contacts: ['Artur', 'Brenda', 'Diego'],
  },
  {
    id: 'rc4',
    costName: 'Office Lunch',
    category: 'Lunch',
    totalValue: 95.5,
    direction: 'in',
    createdAt: '2026-12-21T12:30:00Z',
    contacts: ['Isa'],
  },
]
