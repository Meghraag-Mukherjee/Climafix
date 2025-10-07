import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSummit from './components/AboutSummit'
import PastSummits from './components/PastSummits'
import Speakers from './components/Speakers'
import CTA from './components/CTA'
import Partners from './components/Partners'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section className="py-12">
          <div className="container">
            <AboutSummit />
          </div>
        </section>
        <section className="py-8 bg-slate-100">
          <div className="container">
            <PastSummits />
          </div>
        </section>
        <section className="py-12">
          <div className="container">
            <Speakers />
          </div>
        </section>
        <section className="py-8">
          <div className="container">
            <CTA />
          </div>
        </section>
        <section className="py-8 bg-white">
          <div className="container">
            <Partners />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
