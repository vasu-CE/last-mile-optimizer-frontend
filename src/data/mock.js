export const metrics = [
  {
    id: 'on_time',
    title: 'On-Time Rate',
    emoji: '🎯',
    value: '94.2%',
    trend: '+8.5% vs last week',
    color: 'bg-indigo-100 text-indigo-700',
    spark: [80,85,88,90,92,93,94,94.2]
  },
  {
    id: 'delays_prevented',
    title: 'Delays Prevented',
    emoji: '⚡',
    value: '23',
    trend: 'Today',
    color: 'bg-blue-100 text-blue-700',
    spark: [2,1,3,4,2,5,6,23]
  },
  {
    id: 'cost_saved',
    title: 'Cost Saved',
    emoji: '💰',
    value: '$4,250',
    trend: 'This week',
    color: 'bg-emerald-100 text-emerald-700',
    spark: [200,300,400,600,1200,1800,2500,4250]
  },
  {
    id: 'csat',
    title: 'CSAT',
    emoji: '😊',
    value: '4.8 / 5.0',
    trend: 'Stable',
    color: 'bg-yellow-100 text-yellow-700',
    spark: [4.6,4.7,4.8,4.7,4.8,4.8,4.8,4.8]
  }
]

export const highRisk = [
  {
    id: 'DLV-98123',
    driver: 'María Cruz',
    route: 'Warehouse A → Zone 12',
    score: 42,
    eta: '12:18 PM',
    reason: 'Traffic congestion',
  },
  {
    id: 'DLV-98126',
    driver: 'Omar Singh',
    route: 'Warehouse B → Zone 7',
    score: 29,
    eta: '12:43 PM',
    reason: 'Vehicle issue',
  },
  {
    id: 'DLV-98140',
    driver: 'Claire DuPont',
    route: 'Warehouse A → Zone 3',
    score: 33,
    eta: '1:05 PM',
    reason: 'Severe weather',
  }
]

export const deliveries = Array.from({ length: 8 }).map((_, i) => {
  const id = `DLV-98${150 + i}`
  const statuses = ['on-time', 'minor-delay', 'high-risk']
  const status = statuses[i % 3]
  return {
    id,
    driver: ['Liam', 'Noah', 'Emma', 'Olivia', 'Ava', 'Sophia', 'Mason', 'Lucas'][i % 8],
    route: `Hub ${i % 3 + 1} → Zone ${i + 2}`,
    score: Math.max(45, 90 - i * 5),
    eta: `${12 + i}:0${i % 2 ? '5' : '0'} PM`,
    status,
    aiIntervention: i % 4 === 0,
  }
})
