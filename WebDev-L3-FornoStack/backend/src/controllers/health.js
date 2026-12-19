import { databaseStatus } from '../services/readiness.js'

export function health(_, res) {
  res.json({ service: 'fornostack', status: 'ok' })
}

export function readiness(ping) {
  return async (_, res) => {
    const database = await databaseStatus(ping)
    res.status(database === 'connected' ? 200 : 503).json({ database })
  }
}
