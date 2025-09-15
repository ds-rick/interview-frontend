import React from 'react'
import UserSearch from './components/UserSearch'

export default function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', margin: '2rem auto', maxWidth: 800 }}>
      <h1>Users Directory</h1>
      <p>Build a searchable, paginated list. Mark favorites. Use npm/yarn for at least one dependency.</p>
      <UserSearch />
    </main>
  )
}
