import React from 'react'

export default function Header(){
  return (
    <header className="site-header">
      <div className="container header-row">
        <div className="brand">LucenAI</div>
        <button id="navToggle" className="nav-toggle" aria-label="menu">☰</button>
        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a className="btn ghost" href="#">Log in</a>
          <a className="btn primary" href="#">Get Started</a>
        </nav>
      </div>
    </header>
  )
}
