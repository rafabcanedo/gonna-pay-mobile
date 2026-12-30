import type { MockContact, MockContactFrequency, MockCost, MockCostStats, MockGroup, MockRecentCost, MockTransaction } from '@/types'

export const MOCK_USER_NAME = 'Canedo'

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

export const MOCK_COST_STATS: MockCostStats = {
  thisMonth: 14283.80,
  inSplits:   8400.00,
  solo:        5883.80,
}

export const MOCK_COSTS: MockCost[] = [
  {
    id: 'c1',
    costName: 'Saas Built with A.I',
    category: 'Entertainment',
    totalValue: 6300.00,
    ownerPercentage: 100,
    ownerValue: 6300.00,
    splitCount: 0,
    createdAt: '2026-12-22T18:30:00Z',
  },
  {
    id: 'c2',
    costName: 'Uber to Airport',
    category: 'Travel',
    totalValue: 48.00,
    ownerPercentage: 100,
    ownerValue: 48.00,
    splitCount: 0,
    createdAt: '2026-12-17T06:30:00Z',
  },
  {
    id: 'c3',
    costName: 'Office Lunch',
    category: 'Lunch',
    totalValue: 95.50,
    ownerPercentage: 100,
    ownerValue: 95.50,
    splitCount: 0,
    createdAt: '2026-12-21T12:30:00Z',
  },
  {
    id: 'c4',
    costName: 'Pizza with Lady',
    category: 'Dinner',
    totalValue: 208.90,
    ownerPercentage: 50,
    ownerValue: 104.45,
    groupId: 'g1',
    groupName: 'Friends',
    splitCount: 1,
    createdAt: '2026-12-23T20:00:00Z',
  },
  {
    id: 'c5',
    costName: 'Flight London',
    category: 'Travel',
    totalValue: 3400.00,
    ownerPercentage: 33,
    ownerValue: 1122.00,
    groupId: 'g2',
    groupName: 'London Trip',
    splitCount: 2,
    createdAt: '2026-12-20T09:15:00Z',
  },
  {
    id: 'c6',
    costName: 'Concert Tickets',
    category: 'Entertainment',
    totalValue: 450.00,
    ownerPercentage: 50,
    ownerValue: 225.00,
    groupId: 'g1',
    groupName: 'Friends',
    splitCount: 1,
    createdAt: '2026-12-23T19:00:00Z',
  },
  {
    id: 'c7',
    costName: 'Road Trip Fuel',
    category: 'Travel',
    totalValue: 180.00,
    ownerPercentage: 34,
    ownerValue: 61.20,
    groupId: 'g2',
    groupName: 'London Trip',
    splitCount: 2,
    createdAt: '2026-12-22T10:00:00Z',
  },
]

export const MOCK_GROUPS: MockGroup[] = [
  {
    id: 'g1',
    name: 'Friends',
    category: 'Dinner',
    members: [
      { id: 'm2', name: 'Isa' },
      { id: 'm3', name: 'Rafa' },
    ],
    createdAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'g2',
    name: 'London Trip',
    category: 'Travel',
    members: [
      { id: 'm2', name: 'Isa' },
      { id: 'm4', name: 'Brenda' },
      { id: 'm5', name: 'Diego' },
    ],
    createdAt: '2026-11-15T08:00:00Z',
  },
  {
    id: 'g3',
    name: 'Work Team',
    category: 'Lunch',
    members: [
      { id: 'm5', name: 'Diego' },
      { id: 'm6', name: 'Artur' },
    ],
    createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: 'g4',
    name: 'Weekend Entertainment',
    category: 'Entertainment',
    members: [
      { id: 'm2', name: 'Isa' },
      { id: 'm3', name: 'Rafa' },
      { id: 'm4', name: 'Brenda' },
      { id: 'm5', name: 'Diego' },
      { id: 'm6', name: 'Artur' },
    ],
    createdAt: '2026-12-10T14:00:00Z',
  },
]

export const MOCK_CONTACT_LIST: MockContact[] = [
  { id: 'ct1', name: 'Isa',    email: 'isa@email.com',    phone: '+55 11 91234-5678', category: 'Friend', sharedCosts: 4, totalSplitValue: 320.00 },
  { id: 'ct2', name: 'Brenda', email: 'brenda@email.com', phone: '+55 11 92345-6789', category: 'Family', sharedCosts: 2, totalSplitValue: 180.00 },
  { id: 'ct3', name: 'Diego',  email: 'diego@email.com',  phone: '+55 11 93456-7890', category: 'Work',   sharedCosts: 7, totalSplitValue: 940.00 },
  { id: 'ct4', name: 'Artur',  email: 'artur@email.com',  phone: '+55 11 94567-8901', category: 'Work',   sharedCosts: 3, totalSplitValue: 450.00 },
  { id: 'ct5', name: 'Rafa',   email: 'rafa@email.com',   phone: '+55 11 95678-9012', category: 'Friend', sharedCosts: 1, totalSplitValue: 95.00  },
]

export const MOCK_CONTACT_FREQUENCY: MockContactFrequency[] = [
  { contactId: 'ct3', contactName: 'Diego',  sharedCosts: 7 },
  { contactId: 'ct1', contactName: 'Isa',    sharedCosts: 4 },
  { contactId: 'ct4', contactName: 'Artur',  sharedCosts: 3 },
  { contactId: 'ct2', contactName: 'Brenda', sharedCosts: 2 },
  { contactId: 'ct5', contactName: 'Rafa',   sharedCosts: 1 },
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
