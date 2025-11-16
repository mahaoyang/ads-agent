import { Hono } from 'hono'

const app = new Hono()

// API routes
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/*', (c) => {
  return c.json({ message: 'API endpoint' })
})

// Export for Bun
export default {
  port: 3000,
  fetch: app.fetch,
}
