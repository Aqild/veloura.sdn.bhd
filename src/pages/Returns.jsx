import { Link } from 'react-router-dom'
import { PageHeader, Page } from '../components/PageHeader'
import { SHIPPING_FEE } from '../data/format'

const steps = [
  ['Contact us within 7 days', 'Send your order number and the reason on the Contact page or by WhatsApp.'],
  ['We confirm and give instructions', 'We reply within 1 working day with the return address.'],
  ['Send the item back', 'Pack the item in its original packaging and post it with a tracked courier.'],
  ['Refund or exchange', 'After we check the item, we refund to your original payment method or send an exchange within 5 - 7 working days.'],
]

export default function Returns() {
  return (
    <>
      <PageHeader eyebrow="Policy" title="Returns & quality guarantee">Shop with confidence. If something is not right, we will make it right.</PageHeader>
      <Page>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="bg-stone-50 p-8"><h2 className="text-xl font-medium">Product returns</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
              <li>Unopened and unused items can be returned within <b>7 days</b> of delivery.</li>
              <li>Perfume must be sealed in the original box. For hygiene we cannot accept opened perfume or worn socks, unless faulty.</li>
              <li>T-shirts and bags must be unworn, unwashed and have all tags.</li>
              <li>Return shipping is paid by the customer, unless the item is faulty or wrong.</li>
              <li>The original shipping fee (RM {SHIPPING_FEE}) is not refunded for change-of-mind returns.</li>
            </ul></section>
          <section className="bg-stone-50 p-8"><h2 className="text-xl font-medium">Quality guarantee</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
              <li>Every item is checked before we pack it.</li>
              <li>If it arrives <b>damaged, faulty or not what you ordered</b>, contact us within <b>48 hours</b> with your order number and a clear photo.</li>
              <li>We will send a free replacement or give a full refund, including shipping.</li>
              <li>If the replacement is sold out, you choose a refund or store credit.</li>
            </ul></section>
        </div>

        <h2 className="mt-14 text-2xl font-medium">How to return an item</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {steps.map(([t, d], i) => <li key={t} className="border border-neutral-200 p-5"><span className="text-3xl font-medium text-neutral-300">{i + 1}</span><h3 className="mt-2 font-medium">{t}</h3><p className="mt-2 text-sm text-neutral-600">{d}</p></li>)}
        </ol>

        <h2 className="mt-14 text-2xl font-medium">Cancelled orders & refunds</h2>
        <p className="mt-3 max-w-3xl text-sm text-neutral-700">You can cancel an order before it is shipped. Refunds for card payments go back to the same card and usually appear in 5 - 14 working days, depending on your bank. This policy is in addition to your rights under the Consumer Protection Act 1999 of Malaysia.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/contact" className="btn">Start a return</Link><Link to="/faq" className="btn-outline">Read the FAQ</Link></div>
      </Page>
    </>
  )
}
