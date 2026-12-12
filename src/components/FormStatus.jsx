import { useState } from 'react'
import { api } from '../api'

// Small helper used by the contact / feedback / careers forms: sends the form and keeps the success / error message.
export function useSend(path) {
  const [state, setState] = useState({ busy: false, ok: false, err: '' })
  const send = async (body) => {
    setState({ busy: true, ok: false, err: '' })
    try { await api(path, { method: 'POST', body }); setState({ busy: false, ok: true, err: '' }); return true }
    catch (e) { setState({ busy: false, ok: false, err: e.message }); return false }
  }
  return { ...state, send, reset: () => setState({ busy: false, ok: false, err: '' }) }
}
export const Status = ({ ok, err, okText }) => (
  <>
    {ok && <p className="text-sm text-green-700" role="status">{okText}</p>}
    {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
  </>
)
