import React, { useEffect, useMemo, useState } from 'react'
// Candidate must install one: npm i lodash.debounce  OR yarn add lodash.debounce
// Then uncomment the import below:
// import debounce from 'lodash.debounce'

async function fetchUsers({ page, query }) {
  const r = await fetch(`/api/users?page=${page}&query=${encodeURIComponent(query)}`)
  if (!r.ok) throw new Error('Network error')
  return r.json()
}

export default function UserSearch() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState({ users: [], page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [favorites, setFavorites] = useState(new Set())

  // TODO: replace with lodash.debounce after installing the package
  const debouncedQuery = query
  // const debouncedSetQuery = useMemo(() => debounce(setQuery, 400), [])
  // (You can rework input handler to use the debounced version.)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchUsers({ page, query: debouncedQuery })
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [page, debouncedQuery])

  function toggleFav(id) {
    // optimistic UI
    setFavorites(prev => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  return (
    <section aria-labelledby="search-heading">
      <h2 id="search-heading" className="sr-only">Search users</h2>

      <label htmlFor="q">Search users</label>
      <input
        id="q"
        name="q"
        placeholder="Type a name…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-describedby="q-hint"
      />
      <div id="q-hint">Debounce your search to reduce requests.</div>

      {loading && <p role="status">Loading…</p>}
      {error && <p role="alert">Error: {error}</p>}

      <ul aria-label="results">
        {data.users.map(u => (
          <li key={u.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
            <span>{u.name} — {u.email}</span>
            <button
              aria-label={favorites.has(u.id) ? `Unfavorite ${u.name}` : `Favorite ${u.name}`}
              onClick={() => toggleFav(u.id)}
            >
              {favorites.has(u.id) ? '★' : '☆'}
            </button>
          </li>
        ))}
      </ul>

      <nav aria-label="Pagination" style={{ display: 'flex', gap: '1rem' }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1} aria-label="Previous page">Prev</button>
        <span>Page {data.page} / {data.totalPages}</span>
        <button onClick={() => setPage(p => Math.min(data.totalPages, p + 1))} disabled={page >= data.totalPages} aria-label="Next page">Next</button>
      </nav>
    </section>
  )
}
