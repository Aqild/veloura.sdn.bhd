import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { PageHeader, Page, input } from '../components/PageHeader'
import { useSend, Status } from '../components/FormStatus'
import { company } from '../data/company'

export default function Contact() {
  const { busy, ok, err, send } = useSend('/contact')
  const empty = { name: '', email: '', phone: '', subject: '', message: '' }
  const [f, setF] = useState(empty)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => { e.preventDefault(); if (await send(f)) setF(empty) }
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch">Questions about an order or a product? Send us a message. We reply within 1 working day.</PageHeader>
      <Page>
        <div className="grid gap-12 md:grid-cols-5">
          <div className="space-y-6 text-sm md:col-span-2">
            <div className="flex gap-3"><MapPin size={20} className="mt-0.5 shrink-0" /><address className="not-italic text-neutral-700">{company.address.map((l) => <span key={l} className="block">{l}</span>)}<a href={map} target="_blank" rel="noreferrer" className="mt-1 inline-block underline">Open in Google Maps</a></address></div>
            <div className="flex gap-3"><Mail size={20} className="shrink-0" /><a href={`mailto:${company.email}`} className="underline">{company.email}</a></div>
            <div className="flex gap-3"><Phone size={20} className="shrink-0" /><a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`} className="underline">{company.phone}</a></div>
            <div className="flex gap-3"><MessageCircle size={20} className="shrink-0" /><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" className="underline">Chat on WhatsApp</a></div>
            <div className="flex gap-3"><Clock size={20} className="mt-0.5 shrink-0" /><div className="text-neutral-700">{company.hours.map((h) => <p key={h}>{h}</p>)}</div></div>
          </div>
          <form onSubmit={submit} className="space-y-4 md:col-span-3">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium">Your name<input required className={input} value={f.name} onChange={set('name')} /></label>
              <label className="block text-sm font-medium">Email<input required type="email" className={input} value={f.email} onChange={set('email')} /></label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium">Phone (optional)<input className={input} value={f.phone} onChange={set('phone')} /></label>
              <label className="block text-sm font-medium">Subject<input required maxLength={150} className={input} value={f.subject} onChange={set('subject')} /></label>
            </div>
            <label className="block text-sm font-medium">Message<textarea required rows={6} maxLength={3000} className={input} value={f.message} onChange={set('message')} /></label>
            <Status ok={ok} err={err} okText="Thank you! Your message was sent. We will reply by email soon." />
            <button className="btn disabled:bg-neutral-400" disabled={busy}>{busy ? 'Sending...' : 'Send message'}</button>
          </form>
        </div>
      </Page>
    </>
  )
}
