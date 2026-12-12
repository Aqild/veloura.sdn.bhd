import { useState } from 'react'
import { Star } from 'lucide-react'
import { PageHeader, Page, input } from '../components/PageHeader'
import { useSend, Status } from '../components/FormStatus'
import { useAuth } from '../context/AuthContext'

const topics = ['General', 'Product quality', 'Delivery', 'Customer service', 'Website', 'Suggestion']

export default function Feedback() {
  const { customer } = useAuth()
  const { busy, ok, err, send } = useSend('/feedback')
  const [f, setF] = useState({ name: '', email: '', topic: 'General', rating: 0, comment: '' })
  const [hover, setHover] = useState(0)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const body = { ...f, name: f.name || customer?.full_name || '', email: f.email || customer?.email || '' }
    if (await send(body)) setF({ name: '', email: '', topic: 'General', rating: 0, comment: '' })
  }
  return (
    <>
      <PageHeader eyebrow="Feedback" title="Tell us what you think">Your feedback helps us improve our products and service.</PageHeader>
      <Page>
        <form onSubmit={submit} className="mx-auto max-w-xl space-y-5">
          <fieldset>
            <legend className="text-sm font-medium">How was your experience?</legend>
            <div className="mt-2 flex gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={f.rating === n} onMouseEnter={() => setHover(n)} onClick={() => setF({ ...f, rating: n })}>
                  <Star size={32} className={(hover || f.rating) >= n ? 'fill-black' : 'text-neutral-300'} />
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-medium">Topic<select className={input} value={f.topic} onChange={set('topic')}>{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium">Your name<input required className={input} value={f.name || customer?.full_name || ''} onChange={set('name')} /></label>
            <label className="block text-sm font-medium">Email (optional)<input type="email" className={input} value={f.email || customer?.email || ''} onChange={set('email')} /></label>
          </div>
          <label className="block text-sm font-medium">Your comment<textarea required rows={5} maxLength={3000} className={input} value={f.comment} onChange={set('comment')} /></label>
          <Status ok={ok} err={err} okText="Thank you for your feedback! We read every message." />
          <button className="btn disabled:bg-neutral-400" disabled={busy}>{busy ? 'Sending...' : 'Send feedback'}</button>
        </form>
      </Page>
    </>
  )
}
