import { Link } from 'react-router-dom'
import { PageHeader, Page } from '../components/PageHeader'
import Img from '../components/Img'
import { company } from '../data/company'
import { siteImages } from '../data/images'

const values = [
  ['Minimal by design', 'Clean lines and calm colours. Nothing extra, everything with a purpose.'],
  ['Made to last', 'We choose heavy cotton, strong stitching and long-lasting fragrance oils.'],
  ['Honest service', 'Clear prices, flat RM 8 shipping, and a real person who answers your message.'],
]

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title={`${company.name}: ${company.tagline}`}>
        A minimalist Malaysian label for perfume, bags, t-shirts and everyday accessories.
      </PageHeader>
      <Page>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Img src={siteImages.wideBanner} alt="Veloura collection" className="aspect-[4/3] w-full bg-stone-100 object-cover" />
          <div className="space-y-4 text-neutral-700">
            <h2 className="text-2xl font-medium text-black">Our story</h2>
            <p>{company.name} started in {company.founded} with one idea: everyday things should feel special without being loud. We began with a small collection of Eau de Parfum for men and women and added bags, t-shirts and accessories that share the same quiet style.</p>
            <p>Today the {company.name} store ships across Malaysia. We design every product ourselves and work with trusted delivery partners so your order arrives safely.</p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="bg-stone-50 p-8"><h2 className="text-xl font-medium">Our mission</h2><p className="mt-3 text-neutral-700">To make simple, well-made products that people are proud to wear and use every day, with service they can trust.</p></div>
          <div className="bg-stone-50 p-8"><h2 className="text-xl font-medium">Our vision</h2><p className="mt-3 text-neutral-700">To become a favourite minimalist label in Malaysia and bring Veloura to customers around the region.</p></div>
        </div>

        <h2 className="mt-16 text-2xl font-medium">What we stand for</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {values.map(([t, d]) => <div key={t} className="border border-neutral-200 p-6"><h3 className="font-medium">{t}</h3><p className="mt-2 text-sm text-neutral-600">{d}</p></div>)}
        </div>

        <div className="mt-16 border-t border-neutral-200 pt-10">
          <h2 className="text-2xl font-medium">Company details</h2>
          <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div><dt className="text-neutral-500">Registered name</dt><dd>{company.legalName}</dd></div>
            <div><dt className="text-neutral-500">Registration no.</dt><dd>{company.regNo}</dd></div>
            <div><dt className="text-neutral-500">Address</dt><dd>{company.address.join(', ')}</dd></div>
            <div><dt className="text-neutral-500">Email / phone</dt><dd>{company.email} / {company.phone}</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/team" className="btn">Meet the team</Link><Link to="/contact" className="btn-outline">Contact us</Link></div>
        </div>
      </Page>
    </>
  )
}
