import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('🛰️ ARGO | API v1.0.0 Online')
})

app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    version: '1.0.0',
    platform: 'Cloudflare Workers (Hono)'
  })
})

export default app
