import type { TransactionCategory } from '@/types'

export type MockCost = {
  id: string
  costName: string
  category: TransactionCategory
  totalValue: number
  direction: 'in' | 'out'
  createdAt: string
}

export const MOCK_COSTS: MockCost[] = [
  {
    id: '1',
    costName: 'Pizza with Lady',
    category: 'Dinner',
    totalValue: 208.90,
    direction: 'out',
    createdAt: '2026-12-23T20:00:00Z',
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
    id: '4',
    costName: 'Flight London',
    category: 'Travel',
    totalValue: 3400.0,
    direction: 'out',
    createdAt: '2026-12-20T09:15:00Z',
  },
  {
    id: '3',
    costName: 'Event work and meet',
    category: 'Entertainment',
    totalValue: 120.5,
    direction: 'in',
    createdAt: '2026-12-21T13:00:00Z',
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
    costName: 'Groceries Split',
    category: 'Others',
    totalValue: 62.4,
    direction: 'out',
    createdAt: '2026-12-18T17:45:00Z',
  },
]
