import { MongoClient } from 'mongodb'

export function createDatabase(uri) {
  if (!uri) return null

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 3000
  })

  const db = client.db()

  return {
    ping: () => db.command({ ping: 1 }),

    collection: (name) => db.collection(name),

    close: () => client.close()
  }
}