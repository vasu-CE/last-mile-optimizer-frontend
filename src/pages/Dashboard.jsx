import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import MetricsGrid from '../components/MetricsGrid'
import HighRiskAlerts from '../components/HighRiskAlerts'
import DeliveriesList from '../components/DeliveriesList'
import { metrics, highRisk, deliveries } from '../data/mock'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Navbar />
      <main className="pt-6">
        <Header />
        <MetricsGrid items={metrics} />
        <HighRiskAlerts items={highRisk} />
        <DeliveriesList items={deliveries} />
      </main>
    </div>
  )
}
