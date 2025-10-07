import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container py-8 grid md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-lg font-bold text-[var(--brand)]">CLIMAFIX</h4>
          <p className="mt-2 text-sm text-slate-600">India's climate innovation summit connecting startups, investors and industry.</p>
        </div>
        <div>
          <h5 className="font-semibold">Contact</h5>
          <p className="text-sm mt-2">Rithika: 80157 25600</p>
          <p className="text-sm"><a href="mailto:ask@climafix.in" className="text-[var(--brand)]">ask@climafix.in</a></p>
        </div>
        <div>
          <h5 className="font-semibold">Quick Links</h5>
          <ul className="mt-2 text-sm">
            <li><a href="https://climafix.in/summit/2025/" className="text-[var(--brand)]">CLIMAFIX 2025</a></li>
            <li><a href="https://climafix.in/summit/" className="text-[var(--brand)]">Summit Home</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center py-4 text-xs text-slate-500">© CLIMAFIX — Redesign by Applicant</div>
    </footer>
  )
}
