import React from 'react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

function MetricCard({ m }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${m.color}`}>{m.emoji}</div>
          <div>
            <div className="text-sm text-slate-500">{m.title}</div>
            <div className="text-xl font-semibold text-slate-800 mt-1">{m.value}</div>
            <div className="text-xs text-slate-400 mt-1">{m.trend}</div>
          </div>
        </div>
        <div className="w-28 h-12">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={m.spark.map((v, i) => ({ x: i, y: v }))}>
              <Line type="monotone" dataKey="y" stroke="#6366F1" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default function MetricsGrid({ items }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((m) => (
          <MetricCard key={m.id} m={m} />
        ))}
      </div>
    </div>
  )
}
