import React from 'react'

export default function Navbar(){
  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <div className="container flex items-center justify-between h-16">
        <a href="/" className="text-2xl font-bold text-[var(--brand)]">CLIMAFIX</a>
        <nav className="hidden md:flex items-center gap-6">
          <a href="/" className="font-medium text-slate-700 hover:text-[var(--brand)]">Home</a>
          <a href="https://climafix.in/summit/" className="font-medium text-slate-700 hover:text-[var(--brand)]">Summit</a>
          <a href="#speakers" className="font-medium text-slate-700 hover:text-[var(--brand)]">Speakers</a>
          <a href="#register" className="font-medium text-slate-700 hover:text-[var(--brand)]">Register</a>
          <a className="btn-outline" href="https://climafix.in/summit/2025/">Explore 2025</a>
        </nav>

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

function MobileMenu(){
  const [open,setOpen] = React.useState(false)
  return (
    <div>
      <button onClick={()=>setOpen(o=>!o)} className="p-2 rounded-md border">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      {open && (
        <div className="absolute right-4 top-16 bg-white rounded-md shadow-md p-4 w-48">
          <a className="block py-2" href="/">Home</a>
          <a className="block py-2" href="https://climafix.in/summit/">Summit</a>
          <a className="block py-2" href="#speakers">Speakers</a>
          <a className="block py-2" href="https://climafix.in/summit/2025/">Explore 2025</a>
        </div>
      )}
    </div>
  )
}
