import React from 'react'

export default function AboutSummit(){
  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div>
        <h2 className="text-2xl font-bold text-[var(--brand)]">Why attend CLIMAFIX 2025?</h2>
        <p className="mt-4 text-slate-700">
          CLIMAFIX 2025 focuses on high-impact levers for industrial decarbonization — Bio-economy, Energy Efficiency & Digital Solutions, Deep Tech for Net Zero and Translational Research partnerships.
        </p>
        <p className="mt-3 text-slate-600">
          Meet curated startups, connect with investors and explore collaboration opportunities with the IIT Madras ecosystem.
        </p>
        <div className="mt-4">
          <a className="btn-outline" href="https://climafix.in/summit/2025/">Download Agenda</a>
        </div>
      </div>

      <div className="grid gap-4">
        <div className="card">
          <h3 className="font-semibold text-lg">Startup Pitches</h3>
          <p className="mt-2 text-sm text-slate-600">30 curated startup pitches across climate tech domains.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold text-lg">Investor Connect</h3>
          <p className="mt-2 text-sm text-slate-600">Engage with 150+ investors including family offices and corporate VCs.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold text-lg">Workshops & Panels</h3>
          <p className="mt-2 text-sm text-slate-600">Hands-on sessions and deep-dive panels with industry leaders.</p>
        </div>
      </div>
    </div>
  )
}
