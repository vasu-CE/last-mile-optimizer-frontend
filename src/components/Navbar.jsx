import React from 'react'
import { Bell, Menu, ChevronDown } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="text-2xl font-semibold text-indigo-700">DeliveryStream</div>
          <nav className="hidden md:flex gap-4 text-sm text-slate-600">
            <a className="px-3 py-2 rounded-md hover:bg-slate-50">Dashboard</a>
            <a className="px-3 py-2 rounded-md hover:bg-slate-50">Analytics</a>
            <a className="px-3 py-2 rounded-md hover:bg-slate-50">Settings</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-md hover:bg-slate-50">
            <Bell className="text-slate-600" />
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-semibold leading-none text-white bg-red-500 rounded">3</span>
          </button>

          <div className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700">MC</div>
            <div className="hidden sm:block text-sm text-slate-700">Team</div>
            <ChevronDown className="text-slate-500" />
          </div>
        </div>
      </div>
    </header>
  )
}
