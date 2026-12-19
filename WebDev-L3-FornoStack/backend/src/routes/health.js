import { Router } from 'express'
import { health, readiness } from '../controllers/health.js'

export function healthRoutes(ping) {
  const router = Router()
  router.get('/health', health)
  router.get('/ready', readiness(ping))
  return router
}
