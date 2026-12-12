import { useState } from 'react'
import { PageHeader, Page, input } from '../components/PageHeader'
import { useSend, Status } from '../components/FormStatus'
import { management, employment } from '../data/company'

const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('')

function Apply({ job, onClose }) {
  const { busy, ok, err, send } = useSend('/careers/apply')
  const [f, setF] = useState({ fullName: '', email: '', phone: '', coverLetter: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => { e.preventDefault(); if (await send({ ...f, jobTitle: job })) setF({ fullName: '', email: '', phone: '', coverLetter: '' }) }
  return (
    <form onSubmit={submit} className="mt-4 space-y-3 border border-neutral-200 bg-white p-5">
      <p className="font-medium">Apply: {job}</p>
      <label className="block text-sm font-medium">Full name<input required className={input} value={f.fullName} onChange={set('fullName')} /></label>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="block text-sm font-medium">Email<input required type="email" className={input} value={f.email} onChange={set('email')} /></label>
        <label className="block text-sm font-medium">Phone<input required className={input} value={f.phone} onChange={set('phone')} /></label>
      </div>
      <label className="block text-sm font-medium">Tell us about yourself<textarea required rows={4} maxLength={3000} className={input} value={f.coverLetter} onChange={set('coverLetter')} /></label>
      <Status ok={ok} err={err} okText="Thank you! We received your application and will contact you if you are shortlisted." />
      <div className="flex gap-3"><button className="btn disabled:bg-neutral-400" disabled={busy}>{busy ? 'Sending...' : 'Send application'}</button><button type="button" className="btn-outline" onClick={onClose}>Close</button></div>
    </form>
  )
}

export default function Team() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <PageHeader eyebrow="Management & employment" title="The people behind Veloura">Meet our management team and see how you can join us.</PageHeader>
      <Page>
        <h2 className="text-2xl font-medium">Management team</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {management.map((m) => (
            <article key={m.name} className="flex gap-5 border border-neutral-200 p-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-black text-lg font-medium text-white" aria-hidden>{initials(m.name)}</div>
              <div><h3 className="font-medium">{m.name}</h3><p className="text-sm text-neutral-500">{m.role}</p><p className="mt-2 text-sm text-neutral-700">{m.bio}</p></div>
            </article>
          ))}
        </div>

        <h2 className="mt-20 text-2xl font-medium">Employment: work with us</h2>
        <p className="mt-3 max-w-2xl text-neutral-700">{employment.intro}</p>
        <ul className="mt-4 grid gap-2 text-sm text-neutral-700 sm:grid-cols-2">{employment.benefits.map((b) => <li key={b} className="border-l-2 border-black pl-3">{b}</li>)}</ul>

        <h3 className="mt-10 text-xl font-medium">Open positions</h3>
        <div className="mt-4 space-y-4">
          {employment.jobs.map((j) => (
            <div key={j.title} className="bg-stone-50 p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><h4 className="font-medium">{j.title}</h4><p className="text-sm text-neutral-500">{j.type} · {j.place}</p></div>
                <button className="btn-outline !px-5 !py-2" onClick={() => setOpen(open === j.title ? null : j.title)}>{open === j.title ? 'Close' : 'Apply now'}</button>
              </div>
              <p className="mt-3 text-sm text-neutral-700">{j.text}</p>
              {open === j.title && <Apply job={j.title} onClose={() => setOpen(null)} />}
            </div>
          ))}
        </div>
      </Page>
    </>
  )
}
