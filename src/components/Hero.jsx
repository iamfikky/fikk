import React from 'react'
import VisualCard from './VisualCard'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>Discover solutions. Get inspired. Boost your productivity.</h1>
          <p className="lead">Beautiful, accessible UI components and templates to launch your AI product quickly.</p>
          <div className="hero-actions">
            <a className="btn primary large" href="#">Get Started</a>
            <a className="btn ghost" href="#">Explore</a>
          </div>
        </div>

        <div className="hero-visual">
          <VisualCard />
        </div>
      </div>
    </section>
  )
}
