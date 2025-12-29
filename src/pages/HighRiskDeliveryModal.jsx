import React from 'react'
import { X, AlertTriangle } from 'lucide-react'

const mock = {
	id: 'DL-4489',
	driver: 'Mike T.',
	customer: 'Acme Corp',
	priority: 1,
	successScore: 34,
	riskFactors: [
		'Heavy traffic on Route 45 (45 min delay expected)',
		'Driver behind schedule by 20 minutes',
		'Customer delivery window closes at 3:30 PM',
		'Historical failed delivery rate: 15% for this route'
	],
	timeline: [
		{ time: '2:15 PM', title: 'Risk Detected', body: 'Streaming agent detected high failure risk using traffic API and driver location' },
		{ time: '2:16 PM', title: 'Customer Notified', body: 'Proactive SMS sent — Customer response: "Can we reschedule?"' },
		{ time: '2:18 PM', title: 'Alternative Route Calculated', body: 'Route A: +15 mins, 85% success; Route B: +8 mins, 78% success; Route C: +25 mins, 92% success (recommended)' },
		{ time: '2:20 PM', title: 'Pending Driver Approval', body: 'Awaiting driver confirmation' },
		{ time: '2:21 PM', title: 'Alternative Action Available', body: 'Reschedule or apply recommended route' }
	]
}

function Badge({ children }) {
	return (
		<span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold bg-rose-50 text-rose-700 border border-rose-100">
			{children}
		</span>
	)
}

function ProgressBar({ value }) {
	return (
		<div className="w-full">
			<div className="w-full bg-rose-100 rounded-full h-4 overflow-hidden">
				<div className="h-4 bg-rose-600 shadow-sm transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
			</div>
			<div className="mt-2 flex items-center justify-between text-xs text-slate-500">
				<span>Success Score</span>
				<span className="font-semibold text-slate-700">{value}%</span>
			</div>
		</div>
	)
}

function Timeline({ entries }) {
	return (
		<div className="space-y-6">
			{entries.map((e, idx) => (
				<div key={idx} className="flex items-start gap-4">
					<div className="flex flex-col items-center">
						<div className="w-3 h-3 bg-slate-300 rounded-full" />
						{idx !== entries.length - 1 && <div className="w-px bg-slate-200 h-full mt-1" />}
					</div>
					<div className="flex-1">
						<div className="flex items-center justify-between">
							<div className="text-sm font-semibold text-slate-800">{e.title}</div>
							<div className="text-xs text-slate-500">{e.time}</div>
						</div>
						<div className="text-sm text-slate-600 mt-1">{e.body}</div>
						{e.actions && (
							<div className="mt-3 flex gap-2">
								{e.actions.map((a, i) => (
									<button key={i} className={`px-3 py-1 rounded-md text-sm ${a.variant === 'primary' ? 'bg-indigo-600 text-white' : 'border text-slate-700'}`}>{a.label}</button>
								))}
							</div>
						)}
					</div>
				</div>
			))}
		</div>
	)
}

export default function HighRiskDeliveryModal({ open = true, onClose = () => {} }) {
	if (!open) return null

	const timelineWithActions = mock.timeline.map((t) => ({ ...t }))
	timelineWithActions[3].actions = [
		{ label: 'Accept Route C', variant: 'primary' },
		{ label: 'Reject & Continue', variant: 'secondary' }
	]
	timelineWithActions[4].actions = [
		{ label: 'Reschedule Delivery', variant: 'secondary' },
		{ label: 'Continue with Route C', variant: 'primary' }
	]

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			<div className="absolute inset-0 bg-slate-900/60" onClick={onClose} aria-hidden />

			<div className="relative w-full max-w-6xl mx-4 bg-white rounded-2xl shadow-2xl overflow-auto max-h-[90vh]">
				<div className="p-6">
					<header className="flex items-start justify-between gap-4">
						<div>
							<div className="flex items-center gap-3">
								<h3 className="text-xl font-semibold text-slate-800">High-Risk Delivery Intervention</h3>
								<Badge><AlertTriangle className="w-4 h-4" /> HIGH RISK</Badge>
							</div>
							<div className="mt-3 text-sm text-slate-600">Delivery ID: <span className="font-mono font-semibold text-slate-800">{mock.id}</span></div>
							<div className="mt-2 flex gap-4 text-sm text-slate-600">
								<div>Driver: <span className="font-medium text-slate-800">{mock.driver}</span></div>
								<div>Customer: <span className="font-medium text-slate-800">{mock.customer}</span></div>
								<div>Priority: <span className="font-medium text-slate-800">{mock.priority}</span></div>
							</div>
						</div>

						<div className="flex items-start gap-2">
							<button onClick={onClose} aria-label="Close modal" className="p-2 rounded-md hover:bg-slate-100">
								<X className="w-5 h-5 text-slate-600" />
							</button>
						</div>
					</header>

					<div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
						<div className="lg:col-span-2 space-y-6">
							{/* Section 1: AI Risk Assessment */}
							<section className="bg-white border rounded-xl p-4 shadow-sm">
								<div className="flex items-center justify-between">
									<h4 className="text-md font-semibold">AI Risk Assessment</h4>
									<div className="text-sm text-slate-500">Label: <span className="ml-2 font-semibold text-rose-600">Critical</span></div>
								</div>

								<div className="mt-4 flex items-center gap-6">
									<div className="w-36">
										<div className="text-xs text-slate-500">Success Score</div>
										<div className="text-3xl font-bold text-rose-600 mt-2">{mock.successScore}%</div>
									</div>
									<div className="flex-1">
										<ProgressBar value={mock.successScore} />
									</div>
								</div>

								<ul className="mt-4 space-y-2 text-sm text-slate-600">
									{mock.riskFactors.map((r, i) => (
										<li key={i} className="flex items-start gap-3">
											<div className="mt-1 w-2 h-2 bg-rose-500 rounded-full" aria-hidden />
											<div>{r}</div>
										</li>
									))}
								</ul>
							</section>

							{/* Section 2: AI Intervention Timeline */}
							<section className="bg-white border rounded-xl p-4 shadow-sm">
								<h4 className="text-md font-semibold">AI Intervention Timeline</h4>
								<div className="mt-4">
									<Timeline entries={timelineWithActions} />
								</div>
							</section>
						</div>

						{/* Section 3: Live Map Placeholder */}
						<aside className="space-y-4">
							<div className="bg-white border rounded-xl p-4 shadow-sm h-full flex flex-col">
								<div className="flex items-center justify-between">
									<h4 className="text-md font-semibold">Live Map View</h4>
								</div>
								<div className="mt-4 flex-1 bg-slate-50 rounded-md border-dashed border-2 border-slate-100 flex items-center justify-center text-slate-400">
									Map Placeholder
								</div>

								<div className="mt-4">
									<div className="text-sm font-semibold text-slate-700">Legend</div>
									<ul className="mt-2 text-sm text-slate-600 space-y-2">
										<li className="flex items-center gap-3"><span className="w-3 h-3 bg-indigo-600 rounded-full" /> Current Location</li>
										<li className="flex items-center gap-3"><span className="w-3 h-1 bg-slate-400" /> Original Route (blocked)</li>
										<li className="flex items-center gap-3"><span className="w-3 h-1 bg-rose-600" /> Route C (recommended)</li>
										<li className="flex items-center gap-3"><span className="w-3 h-1 bg-amber-400" /> Route A & B (alternatives)</li>
									</ul>
								</div>
							</div>
						</aside>
					</div>

					{/* Footer actions */}
					<div className="mt-6 border-t pt-4 flex items-center justify-between">
						<div>
							<button className="px-4 py-2 rounded-md bg-rose-600 text-white font-semibold hover:bg-rose-700">Override & Stop Delivery</button>
						</div>
						<div className="flex items-center gap-3">
							<button onClick={onClose} className="px-4 py-2 rounded-md border text-sm">Close</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

