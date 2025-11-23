import React from 'react'

export default function VisualCard(){
  return (
    <div className="visual-card">
      <div className="visual-header">
        <div className="visual-logo">LucenAI</div>
      </div>
      <h2 className="visual-title">AI Landing Page
        <span className="muted">UI KITS</span>
      </h2>
      <p className="visual-sub">Auto-layout · Premium Design · Full Customize · Website</p>
      <div className="pills">
        <button className="pill">Auto-layout</button>
        <button className="pill">Premium Design</button>
        <button className="pill">Full Customize</button>
        <button className="pill">Website</button>
      </div>
    </div>
  )
}
