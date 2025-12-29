import React from 'react'
import StatusPill from './StatusPill'

export default function Header() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="bg-gradient-to-r from-white to-slate-50 p-6 rounded-2xl shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Good evening, Team! ⚡</h2>
          <p className="text-sm text-slate-500 mt-1">Here's your real-time delivery intelligence</p>
        </div>
        <div>
          <StatusPill />
        </div>
      </div>
    </div>
  )
}
