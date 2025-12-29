import React from 'react'

export default function StatusPill() {
  return (
    <div className="flex items-center gap-4 bg-white p-3 rounded-full shadow-sm border">
      <div className="flex items-center gap-3">
        <span className="h-3 w-3 bg-emerald-500 rounded-full" />
        <div className="text-sm">
          <div className="text-slate-700 font-medium">Connected to: <span className="font-semibold">production-cluster-us-east</span></div>
          <div className="text-xs text-slate-500">2,347 events/sec</div>
        </div>
      </div>
    </div>
  )
}
