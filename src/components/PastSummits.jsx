import React from 'react'

const items = [
  {year:2023, title:'CLIMAFIX 2023', desc:'Climate startups & innovation — pan-India participation.', url:'https://climafix.in/summit/2023/'},
  {year:2024, title:'CLIMAFIX 2024', desc:'Clean energy leadership with corporate showcases.', url:'https://climafix.in/summit/2024/'},
  {year:2025, title:'CLIMAFIX 2025', desc:'Net zero futures, AI for climate action, energy efficiency.', url:'https://climafix.in/summit/2025/'},
]

export default function PastSummits(){
  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--brand)]">Past Summits — Highlights</h2>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        {items.map(i=>(
          <a key={i.year} href={i.url} className={"block p-5 rounded-xl bg-white shadow-md hover:shadow-lg"}>
            <h4 className="font-semibold">{i.title}</h4>
            <p className="mt-2 text-sm text-slate-600">{i.desc}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
