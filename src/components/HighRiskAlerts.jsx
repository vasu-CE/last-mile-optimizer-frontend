import React from 'react'
import { AlertTriangle } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

export default function HighRiskAlerts({ items }) {
    const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-rose-600"><AlertTriangle /> High-Risk Deliveries ({items.length})</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((d) => (
          <div key={d.id} onClick={() => navigate(`/delivery/${d.id}`)}  className="bg-white border-l-4 border-rose-500 rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-500">{d.id}</div>
                <div className="text-md font-semibold text-slate-800">{d.driver}</div>
                <div className="text-sm text-slate-500 mt-1">{d.route}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-rose-600">{d.score}%</div>
                <div className="text-xs text-slate-400">ETA {d.eta}</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-slate-600">Reason: <span className="font-medium text-rose-600">{d.reason}</span></div>
            <div className="mt-4 text-right">
              <button className="text-sm font-medium text-rose-600 hover:underline">View Actions →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
