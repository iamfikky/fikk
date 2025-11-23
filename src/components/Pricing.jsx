import React from 'react'

export default function Pricing(){
  return (
    <section id="pricing" className="pricing container">
      <h3>Plans</h3>
      <div className="pricing-grid">
        <div className="card">
          <h4>Free</h4>
          <p className="price">$0 <span>/month</span></p>
          <ul>
            <li>Basic components</li>
            <li>Community support</li>
          </ul>
          <a className="btn ghost" href="#">Start Free</a>
        </div>
        <div className="card featured">
          <h4>Pro</h4>
          <p className="price">$20 <span>/month</span></p>
          <ul>
            <li>All components</li>
            <li>Priority support</li>
          </ul>
          <a className="btn primary" href="#">Get Pro</a>
        </div>
      </div>
    </section>
  )
}
