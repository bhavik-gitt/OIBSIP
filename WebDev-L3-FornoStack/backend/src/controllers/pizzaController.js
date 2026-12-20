import { getAllPizzas } from '../services/pizzaService.js'

export function listPizzas(database) {
  return async (req, res) => {
    if (!database) {
      return res.status(503).json({
        success: false,
        message: 'Database unavailable'
      })
    }

    try {
      const pizzas = await getAllPizzas(database)

      return res.status(200).json({
        success: true,
        count: pizzas.length,
        data: pizzas
      })
    } catch (error) {
      console.error('Pizza fetch failed:', error.name)

      return res.status(500).json({
        success: false,
        message: 'Failed to fetch pizzas'
      })
    }
  }
}