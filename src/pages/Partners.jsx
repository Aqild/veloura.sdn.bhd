import { ExternalLink } from 'lucide-react'
import { PageHeader, Page } from '../components/PageHeader'
import { partners } from '../data/company'

// Extra service for customers: links to other companies' websites. Edit the list in src/data/company.js.
export default function Partners() {
  return (
    <>
      <PageHeader eyebrow="Useful links" title="Partners & helpful websites">Links to other companies that help us deliver your order and help you shop safely. They open in a new tab. Veloura is not responsible for the content of other websites.</PageHeader>
      <Page>
        {partners.map((g) => (
          <section key={g.group} className="mb-12">
            <h2 className="text-xl font-medium">{g.group}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {g.items.map((p) => (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 border border-neutral-200 p-5 transition hover:border-black">
                  <div><h3 className="font-medium">{p.name}</h3><p className="mt-1 text-sm text-neutral-600">{p.text}</p></div>
                  <ExternalLink size={18} className="mt-1 shrink-0 text-neutral-400 group-hover:text-black" />
                </a>
              ))}
            </div>
          </section>
        ))}
      </Page>
    </>
  )
}
