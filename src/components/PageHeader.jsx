// Shared title block + simple wrapper for the information pages.
export function PageHeader({ eyebrow, title, children }) {
  return (
    <div className="border-b border-neutral-200 bg-stone-50">
      <div className="mx-auto max-w-[1100px] px-4 py-14 md:px-8 md:py-20">
        {eyebrow && <p className="eyebrow uppercase text-neutral-500">{eyebrow}</p>}
        <h1 className="mt-2 text-3xl font-medium md:text-5xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-neutral-600">{children}</p>}
      </div>
    </div>
  )
}
export const Page = ({ children }) => <div className="mx-auto max-w-[1100px] px-4 py-12 md:px-8 md:py-16">{children}</div>
export const input = 'mt-1 w-full border border-neutral-300 bg-white px-3 py-3 text-sm outline-none focus:border-black'
