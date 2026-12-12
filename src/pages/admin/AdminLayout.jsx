import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingBag, Users, Mail, Store, LogOut, Inbox, ShieldCheck } from 'lucide-react'
import { api, ADMIN_KEY } from '../../api'

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', Icon: Package },
  { to: '/admin/orders', label: 'Orders', Icon: ShoppingBag },
  { to: '/admin/customers', label: 'Customers', Icon: Users },
  { to: '/admin/subscribers', label: 'Subscribers', Icon: Mail },
  { to: '/admin/inbox', label: 'Inbox', Icon: Inbox, badge: true },
  { to: '/admin/team', label: 'Admin team', Icon: ShieldCheck },
]

export default function AdminLayout() {
  const nav = useNavigate()
  const [unread, setUnread] = useState(0)
  const adminName = localStorage.getItem('veloura-admin-name')
  useEffect(() => { // number of unread messages / feedback / applications, shown next to Inbox
    const load = () => api('/admin/unread', { admin: true }).then((u) => setUnread(u.messages + u.feedback + u.applications)).catch(() => {})
    load(); window.addEventListener('veloura-inbox', load)
    const t = setInterval(load, 60000)
    return () => { window.removeEventListener('veloura-inbox', load); clearInterval(t) }
  }, [])
  if (!localStorage.getItem(ADMIN_KEY)) return <Navigate to="/admin/login" replace />
  const signOut = () => { localStorage.removeItem(ADMIN_KEY); localStorage.removeItem('veloura-admin-name'); nav('/admin/login') }

  // Left panel keeps the original Veloura colours: white, grey and black.
  const item = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${isActive ? 'bg-black font-medium text-white' : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'}`

  return (
    <div className="min-h-screen bg-stone-50 text-black md:pl-64">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-neutral-200 bg-white p-5 text-black md:flex">
        <Link to="/admin/dashboard" className="px-2 pb-8 pt-2 text-xl font-bold tracking-tight">VELOURA <span className="text-sm font-normal text-neutral-500">admin</span></Link>
        <nav className="flex flex-col gap-1" aria-label="Admin">
          {links.map(({ to, label, Icon, badge }) => <NavLink key={to} to={to} className={item}><Icon size={18} />{label}{badge && unread > 0 && <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">{unread}</span>}</NavLink>)}
        </nav>
        {adminName && <p className="mt-6 px-4 text-xs text-neutral-500">Signed in as <b className="text-black">{adminName}</b></p>}
        <p className="mb-2 mt-6 px-4 text-xs font-medium tracking-wide text-neutral-400">STORE</p>
        <div className="flex flex-col gap-1">
          <Link to="/" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-600 hover:bg-neutral-100 hover:text-black"><Store size={18} />View store</Link>
          <button onClick={signOut} className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-neutral-600 hover:bg-neutral-100 hover:text-black"><LogOut size={18} />Sign out</button>
        </div>
      </aside>

      {/* phone / tablet top bar */}
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white text-black md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/admin/dashboard" className="font-bold tracking-tight">VELOURA <span className="text-xs font-normal text-neutral-500">admin</span></Link>
          <div className="flex gap-4 text-sm"><Link to="/" className="underline">Store</Link><button onClick={signOut}>Sign out</button></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3" aria-label="Admin">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `whitespace-nowrap rounded-full px-4 py-2 text-sm ${isActive ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-700'}`}>{label}{to === '/admin/inbox' && unread > 0 && ` (${unread})`}</NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 py-8 md:px-10 md:py-10"><Outlet /></main>
    </div>
  )
}
