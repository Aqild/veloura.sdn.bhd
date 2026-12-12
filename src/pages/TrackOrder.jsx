import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, ExternalLink } from 'lucide-react'
import { PageHeader, Page, input } from '../components/PageHeader'
import { api } from '../api'
import { couriers, partners } from '../data/company'
import { date, rm, statusStyle } from '../data/format'

const flow = ['pending', 'paid', 'shipped', 'delivered']

export default function TrackOrder() {
  const [params] = useSearchParams()
  const [f, setF] = useState({ number: params.get('order') || '', email: '' })
  const [order, setOrder] = useState(null)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setOrder(null); setBusy(true)
    try { setOrder(await api('/track', { method: 'POST', body: f })) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const courier = order && couriers.find((c) => c.name === order.courier)
  const link = courier && (courier.track && order.tracking_number ? courier.track(order.tracking_number) : courier.url)
  const at = order ? flow.indexOf(order.status) : -1
  return (
    <>
      <PageHeader eyebrow="Order tracking" title="Track your order">Enter your order number and email to see where your order is.</PageHeader>
      <Page>
        <form onSubmit={submit} className="grid max-w-3xl gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <label className="block text-sm font-medium">Order number<input required placeholder="VL-00012" className={input} value={f.number} onChange={(e) => setF({ ...f, number: e.target.value })} /></label>
          <label className="block text-sm font-medium">Email used for the order<input required type="email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
          <button className="btn disabled:bg-neutral-400" disabled={busy}>{busy ? 'Checking...' : 'Track'}</button>
        </form>
        {err && <p className="mt-4 text-sm text-red-600" role="alert">{err}</p>}

        {order && (
          <section className="mt-10 max-w-3xl border border-neutral-200 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-medium">{order.number}</h2><span className={`px-3 py-1 text-sm ${statusStyle[order.status]}`}>{order.status}</span></div>
            <p className="mt-1 text-sm text-neutral-500">Placed {date(order.created_at)} · Total {rm(order.total)}</p>
            {order.status === 'cancelled' ? <p className="mt-6 text-sm text-red-700">This order was cancelled.</p> : (
              <ol className="mt-6 grid grid-cols-4 gap-2 text-center text-xs">
                {flow.map((s, i) => (
                  <li key={s}><div className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full ${i <= at ? 'bg-black text-white' : 'bg-neutral-200 text-neutral-500'}`}>{i <= at ? <Check size={16} /> : i + 1}</div><p className="mt-2 capitalize">{s === 'pending' ? 'Order placed' : s}</p></li>
                ))}
              </ol>
            )}
            <ul className="mt-6 text-sm text-neutral-700">{order.items.map((i, n) => <li key={n}>{i.product_name}{i.size && ` (${i.size})`} × {i.quantity}</li>)}</ul>
            <div className="mt-6 bg-stone-50 p-4 text-sm">
              {order.courier ? (
                <>
                  <p>Courier: <b>{order.courier}</b>{order.tracking_number && <> · Tracking no: <b>{order.tracking_number}</b></>}</p>
                  {link && <a href={link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 underline">Track on {order.courier} website <ExternalLink size={14} /></a>}
                </>
              ) : <p className="text-neutral-600">Your parcel has not been handed to a courier yet. The tracking number will appear here once it ships.</p>}
            </div>
          </section>
        )}

        <h2 className="mt-16 text-xl font-medium">Courier websites</h2>
        <p className="mt-1 text-sm text-neutral-600">Already have a tracking number? Check it directly with the courier.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {partners[0].items.map((c) => <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-2.5">{c.name} <ExternalLink size={14} className="ml-2" /></a>)}
        </div>
        <p className="mt-10 text-sm text-neutral-600">Signed in? See all your orders in <Link to="/account" className="underline">My account</Link>.</p>
      </Page>
    </>
  )
}
