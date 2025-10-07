import React from 'react'

const logos = ['IITM','IN44 Capital','Yantra Harvest','Orbi2aNext']

export default function Partners(){
  return (
    <div>
      <h3 className="text-xl font-bold text-[var(--brand)]">Partners & Support</h3>
      <div className="mt-4 flex flex-wrap gap-3">
        {logos.map(l=>(
          <div key={l} className="px-4 py-2 bg-white rounded-lg shadow-sm font-semibold">{l}</div>
        ))}
      </div>
    </div>
  )
}
