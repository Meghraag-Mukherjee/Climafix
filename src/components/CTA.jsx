import React from 'react'

export default function CTA(){
  return (
    <div className="card flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <h3 className="text-xl font-bold text-[var(--brand)]">Ready to join CLIMAFIX Summit 2025?</h3>
        <p className="mt-2 text-slate-600">Register now for sessions, workshops and networking opportunities.</p>
      </div>
      <div className="flex gap-3">
        <a className="btn-primary" href="https://climafix.in/summit/2025/">Register Now</a>
        <a className="btn-outline" href="mailto:ask@climafix.in">Contact Us</a>
      </div>
    </div>
  )
}
