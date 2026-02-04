import { useState, useEffect } from 'react'
import HeaderComponent from '../components/HeaderComponent'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

export default function Students() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        setError(err.message || 'Failed to fetch data from API.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="app-shell">
      <HeaderComponent
        title="Student Info App"
        subtitle="Data from JSONPlaceholder API"
      />
      <main className="container">
        <h2 className="page-title">Students</h2>
        <p className="page-lead">
          User records loaded from the JSONPlaceholder API.
        </p>

        {loading && (
          <div className="loading">
            <div className="loading__spinner" aria-hidden="true" />
            Loading…
          </div>
        )}

        {error && (
          <div className="error" role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!loading && !error && (
          <ul className="student-list">
            {users.map((user) => (
              <li key={user.id} className="student-list__item">
                <span className="student-list__name">{user.name}</span>
                <span className="student-list__email">{user.email}</span>
                <span className="student-list__company">{user.company?.name}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
