import { ShieldCheck } from 'lucide-react'
import useAdminData from './useAdminData'

// Shows the 6 admin accounts. Passwords are never shown; they are set with environment variables (see README).
export default function AdminTeam() {
  const { data, error } = useAdminData('/admin/team')
  return (
    <>
      <h1 className="text-3xl font-semibold">Admin team</h1>
      <p className="mt-2 max-w-2xl text-neutral-600">These people can sign in to this dashboard. Each admin has their own username and password.</p>
      {error && <p className="mt-4 text-red-600" role="alert">{error}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.admins.map((a) => (
          <div key={a.id} className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 text-black">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white"><ShieldCheck size={22} /></div>
            <div className="min-w-0"><p className="font-medium">{a.name || `Admin ${a.id}`}{a.id === data.me && <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">you</span>}</p><p className="truncate text-sm text-neutral-500">{a.email}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-8 max-w-2xl rounded-2xl bg-white p-6 text-sm text-neutral-700">
        <p className="font-medium text-black">How to change an admin login</p>
        <p className="mt-2">On Render open your service, go to <b>Environment</b>, and set <code>ADMIN2_EMAIL</code> / <code>ADMIN2_PASSWORD</code> (up to <code>ADMIN6_...</code>). Admin 1 uses <code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code>. Save and the service restarts with the new logins.</p>
      </div>
    </>
  )
}
