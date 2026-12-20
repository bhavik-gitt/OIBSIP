import { Router } from 'express'
import { listPizzas } from '../controllers/pizzaController.js'

export function pizzaRoutes(database) {
  const router = Router()

  router.get('/pizzas', listPizzas(database))

  return router
}