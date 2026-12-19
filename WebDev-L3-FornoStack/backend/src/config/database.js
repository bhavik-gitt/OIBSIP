import { MongoClient } from 'mongodb'

export function createDatabase(uri) {
  if (!uri) return null
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 3000 })
  return {
    ping: () => client.db().command({ ping: 1 }),
    close: () => client.close()
  }
}
