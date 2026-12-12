import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader, Page } from '../components/PageHeader'
import { faqs } from '../data/company'

// FAQ template: grouped questions, each one an accordion (click the question to open the answer).
// Add or change questions in src/data/company.js (the "faqs" list).
function Item({ q, a, open, toggle }) {
  return (
    <div className="border-b border-neutral-200">
      <button onClick={toggle} aria-expanded={open} className="flex w-full items-center justify-between gap-4 py-5 text-left font-medium">
        {q}<Plus size={18} className={`shrink-0 transition ${open ? 'rotate-45' : ''}`} />
      </button>
      {open && <p className="pb-5 pr-8 text-sm leading-relaxed text-neutral-700">{a}</p>}
    </div>
  )
}

export default function Faq() {
  const [open, setOpen] = useState('0-0')
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const groups = faqs.map((g, gi) => ({ ...g, gi, items: g.items.map((it, ii) => ({ ...it, id: `${gi}-${ii}` })).filter((it) => !term || (it.q + it.a).toLowerCase().includes(term)) })).filter((g) => g.items.length)
  return (
    <>
      <PageHeader eyebrow="FAQ" title="Frequently asked questions">Quick answers about ordering, delivery, products and returns.</PageHeader>
      <Page>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" aria-label="Search questions" className="w-full border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black md:max-w-md" />
        {groups.map((g) => (
          <section key={g.group} className="mt-10">
            <h2 className="text-xl font-medium">{g.group}</h2>
            <div className="mt-2 border-t border-neutral-200">{g.items.map((it) => <Item key={it.id} {...it} open={open === it.id || !!term} toggle={() => setOpen(open === it.id ? null : it.id)} />)}</div>
          </section>
        ))}
        {!groups.length && <p className="mt-10 text-neutral-500">No question matches your search.</p>}
        <div className="mt-14 bg-stone-50 p-8 text-center"><p className="font-medium">Still need help?</p><Link to="/contact" className="btn mt-4">Contact us</Link></div>
      </Page>
    </>
  )
}
