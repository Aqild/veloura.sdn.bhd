import { PageHeader, Page } from '../components/PageHeader'
import { company } from '../data/company'

const blocks = [
  ['Secure payments', 'Card payments are handled by Stripe. Your card number never touches our server and is never saved by Veloura. Always check for the padlock in your browser address bar.'],
  ['Your password', 'Passwords are stored as one-way encrypted hashes (bcrypt). Nobody at Veloura, including our admins, can read your password. Use a long password that you do not use anywhere else.'],
  ['Personal data we collect', 'Name, phone, email and delivery address (to deliver your order), order history, and any message or feedback you send. Newsletter email addresses are kept only if you subscribe.'],
  ['How we use your data', 'Only to process and deliver orders, reply to you, and send the newsletter if you asked for it. We share your name, phone and address with the courier only so that they can deliver your parcel.'],
  ['We never sell your data', 'We do not sell or rent your personal information to anyone. This follows the Personal Data Protection Act 2010 (PDPA) of Malaysia.'],
  ['Admin access', 'Only our small team of authorised admins can see orders. Each admin has a personal login, and sessions expire automatically after 7 days.'],
  ['Your rights', 'You can ask to see, correct or delete your personal data at any time. Contact us and we will reply within 1 working day.'],
  ['Cookies & storage', 'We only use your browser storage to keep you signed in and to remember your shopping bag. We do not use advertising trackers.'],
]

export default function Security() {
  return (
    <>
      <PageHeader eyebrow="Policy" title="Security & privacy policy">How {company.name} keeps your information and your payments safe.</PageHeader>
      <Page>
        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map(([t, d]) => <section key={t} className="border border-neutral-200 p-6"><h2 className="font-medium">{t}</h2><p className="mt-2 text-sm leading-relaxed text-neutral-700">{d}</p></section>)}
        </div>
        <p className="mt-10 text-sm text-neutral-600">Found a security problem or have a privacy question? Email <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>. Last updated: {new Date().getFullYear()}.</p>
      </Page>
    </>
  )
}
