import React, { useState } from 'react'

export default function Newsletter(){
  const [email, setEmail] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if(!/^\S+@\S+\.\S+$/.test(email)) return alert('Enter a valid email')
    alert('Subscribed! (Wire this to your backend or email service)')
    setEmail('')
  }

  return (
    <section id="contact" className="container center">
      <h2 className="section-title">Stay in the loop</h2>
      <p className="section-sub">Get updates, offers, and launch tips.</p>
      <form onSubmit={submit} className="card" style={{maxWidth:700, margin:'0 auto', padding:'1.25rem', display:'flex', gap:10, flexWrap:'wrap', justifyContent:'center'}}>
        <input
          aria-label="Email address"
          placeholder="Enter your email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
          style={{flex:'1 1 280px', padding:'0.9rem 1rem', borderRadius:12, border:'1px solid rgba(255,255,255,.15)', background:'var(--bg-soft)', color:'var(--text)'}}
        />
        <button className="btn btn-primary" type="submit">Subscribe</button>
      </form>

      {/* WhatsApp Floating Button */}
      <a className="fab" href="https://wa.me/2347082965847" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WA</a>
    </section>
  )
}
