import { useCallback, useEffect, useState } from 'react'
export default function useData(fetcher, deps = []) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const reload = useCallback(() => fetcher().then(d => { setData(d); setError('') }).catch(e => setError(e.message)), deps)
  useEffect(() => { reload() }, [reload])
  return { data, error, reload, setError }
}
