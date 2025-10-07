import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-slate-50 to-white py-16">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.6}} className="text-3xl md:text-4xl font-extrabold text-[var(--brand)]">
            CLIMAFIX SUMMIT — India’s climate innovation & industrial decarbonization summit
          </motion.h1>
          <motion.p initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.12}} className="mt-4 text-slate-700">
            Uniting startups, investors, corporates and academia to accelerate climate tech adoption. Join workshops, curated pitches and investor connect sessions.
          </motion.p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href="https://climafix.in/summit/2025/">Explore Summit 2025</a>
            <a className="btn-outline" href="https://climafix.in/summit/">Summit Home</a>
          </div>

          <ul className="mt-6 flex gap-6 text-sm">
            <li><strong className="text-[var(--brand)]">400+</strong> Startups</li>
            <li><strong className="text-[var(--brand)]">150+</strong> Investors</li>
            <li><strong className="text-[var(--brand)]">25+</strong> Corporates</li>
          </ul>
        </div>

        <motion.div initial={{scale:0.98,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:0.6}} className="rounded-xl overflow-hidden shadow-lg">
          <img src="https://climafix.in/wp-content/uploads/2025/08/hero-image.jpg" alt="Climafix Summit" className="w-full h-72 object-cover" onError={(e)=>e.currentTarget.style.display='none'} />
        </motion.div>
      </div>
    </section>
  )
}
