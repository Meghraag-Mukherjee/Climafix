import React from 'react'

const list = [
  {name:'Ashok Jhunjhunwala', org:'IIT Madras'},
  {name:'Suhas Baxi', org:'Biofuel Circle'},
  {name:'Sameer Mehta', org:'Atlas Family Office'},
  {name:'Vinod Shankar', org:'Java Capital'},
  {name:'Rohit Jhunjhunwala', org:'In44 Capital'},
  {name:'Tina Philip', org:'Accenture'},
]

export default function Speakers(){
  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--brand)]">Key Speakers & Impacters</h2>
      <p className="text-sm text-slate-600 mt-2">A selection of speakers and industry leaders participating at CLIMAFIX 2025</p>
      <div className="mt-6 grid sm:grid-cols-3 md:grid-cols-6 gap-4">
        {list.map(p=>(
          <div key={p.name} className="bg-white rounded-lg shadow-sm p-4 text-center">
            <div className="mx-auto w-12 h-12 rounded-md bg-gradient-to-br from-slate-100 to-white flex items-center justify-center font-semibold text-[var(--brand)]">{p.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
            <h4 className="mt-3 text-sm font-semibold">{p.name}</h4>
            <p className="text-xs text-slate-500">{p.org}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center"><a className="btn-primary" href="https://climafix.in/summit/2025/">See full speaker list & agenda</a></p>
    </div>
  )
}
