import React, { useState } from 'react'

function StatusBadge({ status }) {
  const map = {
    'on-time': 'bg-emerald-100 text-emerald-700',
    'minor-delay': 'bg-amber-100 text-amber-700',
    'high-risk': 'bg-rose-100 text-rose-700'
  }
  return <span className={`px-2 py-1 rounded text-xs font-semibold ${map[status] || 'bg-slate-100 text-slate-700'}`}>{status.replace('-', ' ')}</span>
}

export default function DeliveriesList({ items }) {
  const [query, setQuery] = useState('')

  const filtered = items.filter(d => d.id.toLowerCase().includes(query.toLowerCase()) || d.driver.toLowerCase().includes(query.toLowerCase()) )

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h4 className="text-lg font-semibold">All Ongoing Deliveries</h4>
            <div className="text-sm text-slate-500">Active: {items.length}</div>
          </div>
          <div className="flex items-center gap-3">
            <input placeholder="Search deliveries" value={query} onChange={e=>setQuery(e.target.value)} className="px-3 py-2 border rounded-md text-sm" />
            <select className="px-3 py-2 border rounded-md text-sm">
              <option>Filter: All</option>
              <option>On time</option>
              <option>Minor delay</option>
              <option>High risk</option>
            </select>
            <select className="px-3 py-2 border rounded-md text-sm">
              <option>Sort: ETA</option>
              <option>Sort: Success Score</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="p-6 text-center text-slate-500">No deliveries found. Try adjusting filters or check again later.</div>
          )}

          {filtered.map(d => (
            <div key={d.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="text-sm text-slate-500">{d.id}</div>
                <div>
                  <div className="font-semibold text-slate-800">{d.driver}</div>
                  <div className="text-sm text-slate-500">{d.route}</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-sm text-slate-500">Success</div>
                  <div className="font-semibold text-slate-800">{d.score}%</div>
                </div>
                <div className="text-sm text-slate-500">ETA {d.eta}</div>
                <StatusBadge status={d.status} />
                {d.aiIntervention && <div className="text-xs text-amber-600 font-semibold">AI intervention</div>}
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Track</button>
                  <button className="px-3 py-1 border rounded-md text-sm">Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
