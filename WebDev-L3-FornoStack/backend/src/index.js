import { createDatabase } from './config/database.js'
import { createApp } from './app.js'

const database = createDatabase(process.env.MONGODB_URI)
const app = createApp(database?.ping, database)
const server = app.listen(4000, '127.0.0.1', () => console.log('API http://127.0.0.1:4000/api/health'))
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => database?.close()))
}
