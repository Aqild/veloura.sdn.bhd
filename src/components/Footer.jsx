import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube } from 'lucide-react'
import { api } from '../api'
import { company } from '../data/company'

const columns = [
  { title: 'Company', links: [['/about', 'About us'], ['/team', 'Management & careers'], ['/contact', 'Contact us'], ['/feedback', 'Customer feedback']] },
  { title: 'Customer service', links: [['/faq', 'FAQ'], ['/track-order', 'Track your order'], ['/returns', 'Returns & guarantee'], ['/partners', 'Partners & useful links'], ['/security', 'Security & privacy']] },
  { title: 'Shop', links: [['/shop', 'Shop all'], ['/shop?cat=perfume', 'Perfume'], ['/shop?cat=bags', 'Bags'], ['/shop?cat=t-shirts', 'T-shirts'], ['/shop?cat=accessories', 'Accessories']] },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState(null)
  const submit = async (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg({ ok: false, t: 'Enter a valid email address.' })
    try {
      await api('/subscribe', { method: 'POST', body: { email } })
      setMsg({ ok: true, t: 'Thank you, you are on the list.' }); setEmail('')
    } catch (err) { setMsg({ ok: false, t: err.message }) }
  }
  return (
    <footer className="mt-24 border-t border-neutral-200 bg-stone-50">
      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8">
        <div>
          <h2 className="text-2xl font-medium">Get first access to new scents</h2>
          <p className="mt-2 max-w-md text-sm text-neutral-600">New releases and restocks, sent to your inbox.</p>
          <form onSubmit={submit} noValidate className="mt-6 flex max-w-md border-b border-black">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" className="flex-1 bg-transparent py-3 text-sm outline-none" />
            <button className="px-2 text-sm font-medium">Subscribe</button>
          </form>
          {msg && <p className={`mt-2 text-sm ${msg.ok ? 'text-green-700' : 'text-red-600'}`} role="status">{msg.t}</p>}
        </div>
      </div>
      <div className="mx-auto grid max-w-[1600px] gap-10 border-t border-neutral-200 px-4 py-12 text-sm sm:grid-cols-2 md:grid-cols-4 md:px-8">
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="font-medium">{c.title}</h3>
            <ul className="mt-4 space-y-2 text-neutral-600">{c.links.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-black hover:underline">{label}</Link></li>)}</ul>
          </nav>
        ))}
        <address className="not-italic">
          <h3 className="font-medium">{company.name}</h3>
          <p className="mt-4 text-neutral-600">{company.address.slice(1).join(', ')}</p>
          <p className="mt-2"><a href={`mailto:${company.email}`} className="text-neutral-600 hover:underline">{company.email}</a></p>
          <p className="mt-1"><a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`} className="text-neutral-600 hover:underline">{company.phone}</a></p>
        </address>
      </div>
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 border-t border-neutral-200 px-4 py-6 text-xs text-neutral-500 md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} VELOURA. All rights reserved. <Link to="/admin" className="ml-2 underline-offset-2 hover:underline">Admin</Link></p>
        <div className="flex gap-5 text-black">
          <a href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a>
          <a href="https://facebook.com" aria-label="Facebook"><Facebook size={18} /></a>
          <a href="https://youtube.com" aria-label="YouTube"><Youtube size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
