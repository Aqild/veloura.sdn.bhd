import { useState } from 'react'
import { Trash2, MailOpen, Mail, Star } from 'lucide-react'
import useAdminData, { matches } from './useAdminData'
import { api } from '../../api'
import { date } from '../../data/format'

const tabs = [
  { key: 'messages', label: 'Messages', fields: ['name', 'email', 'subject', 'message'] },
  { key: 'feedback', label: 'Feedback', fields: ['name', 'email', 'topic', 'comment'] },
  { key: 'applications', label: 'Job applications', fields: ['full_name', 'email', 'job_title', 'cover_letter'] },
]

function Row({ kind, r, reload }) {
  const act = async (fn) => { try { await fn(); reload() } catch { /* the list reloads on the next try */ } }
  const toggle = () => act(() => api(`/admin/inbox/${kind}/${r.id}/read`, { method: 'PUT', body: { read: !r.is_read }, admin: true }))
  const del = () => window.confirm('Delete this item for good?') && act(() => api(`/admin/inbox/${kind}/${r.id}`, { method: 'DELETE', admin: true }))
  const who = r.name || r.full_name
  return (
    <article className={`rounded-2xl border bg-white p-5 text-black ${r.is_read ? 'border-neutral-200' : 'border-black'}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-medium">{!r.is_read && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-black align-middle" aria-label="unread" />}{who}{kind === 'applications' && <span className="font-normal text-neutral-500"> · {r.job_title}</span>}{kind === 'messages' && <span className="font-normal text-neutral-500"> · {r.subject}</span>}</p>
          <p className="text-sm text-neutral-500"><a className="underline" href={`mailto:${r.email}`}>{r.email}</a>{r.phone && ` · ${r.phone}`} · {date(r.created_at)}</p>
        </div>
        <div className="flex items-center gap-3">
          {kind === 'feedback' && <span className="flex items-center gap-1 text-sm" aria-label={`${r.rating} out of 5`}><Star size={16} className="fill-black" />{r.rating}/5 <span className="text-neutral-500">· {r.topic}</span></span>}
          <button onClick={toggle} className="p-2 hover:bg-neutral-100" aria-label={r.is_read ? 'Mark as unread' : 'Mark as read'} title={r.is_read ? 'Mark as unread' : 'Mark as read'}>{r.is_read ? <Mail size={18} /> : <MailOpen size={18} />}</button>
          <button onClick={del} className="p-2 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={18} /></button>
        </div>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm text-neutral-800">{r.message || r.comment || r.cover_letter}</p>
    </article>
  )
}

export default function AdminInbox() {
  const [tab, setTab] = useState('messages')
  const [q, setQ] = useState('')
  const [only, setOnly] = useState(false)
  const t = tabs.find((x) => x.key === tab)
  const { data, error, reload } = useAdminData(`/admin/inbox/${tab}`)
  const rows = (data || []).filter((r) => (!only || !r.is_read) && matches(r, q, t.fields))
  const refresh = () => { reload(); window.dispatchEvent(new Event('veloura-inbox')) }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Inbox</h1>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search inbox" className="w-64 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm text-black" />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist">
        {tabs.map((x) => <button key={x.key} role="tab" aria-selected={tab === x.key} onClick={() => setTab(x.key)} className={`rounded-full px-5 py-2 text-sm ${tab === x.key ? 'bg-black text-white' : 'bg-white text-neutral-700 hover:bg-neutral-100'}`}>{x.label}</button>)}
        <label className="ml-auto flex items-center gap-2 text-sm"><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />Unread only</label>
      </div>
      {error && <p className="mt-4 text-red-600" role="alert">{error}</p>}
      <div className="mt-6 space-y-4">
        {rows.map((r) => <Row key={`${tab}-${r.id}`} kind={tab} r={r} reload={refresh} />)}
        {data && !rows.length && <p className="rounded-2xl bg-white p-10 text-center text-neutral-500">Nothing here yet.</p>}
      </div>
    </>
  )
}
