import express from 'express'
import { healthRoutes } from './routes/health.js'

export function createApp(ping) {
  const app = express()
  app.disable('x-powered-by')
  app.use('/api', healthRoutes(ping))
  return app
}
