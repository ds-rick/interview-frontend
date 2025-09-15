import { http, HttpResponse } from 'msw'
import { USERS } from './mockData'

export const handlers = [
  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1', 10)
    const query = (url.searchParams.get('query') || '').toLowerCase()

    const pageSize = 8
    const filtered = USERS.filter(u =>
      u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)
    )
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
    const clampedPage = Math.min(Math.max(1, page), totalPages)
    const start = (clampedPage - 1) * pageSize
    const users = filtered.slice(start, start + pageSize)

    return HttpResponse.json({ users, page: clampedPage, totalPages })
  }),
]
