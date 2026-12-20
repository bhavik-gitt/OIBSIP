import express from 'express'
import { healthRoutes } from './routes/health.js'
import { pizzaRoutes } from './routes/pizzaRoutes.js'

export function createApp(ping, database) {
  const app = express()

  app.disable('x-powered-by')

  app.use(express.json())

  app.use('/api', healthRoutes(ping))
  app.use('/api', pizzaRoutes(database))

  return app
}