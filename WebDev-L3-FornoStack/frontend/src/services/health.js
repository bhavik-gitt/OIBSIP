export async function readHealth() {
  const health = await fetch('/api/health').then(response => response.json())
  if (health.status !== 'ok') throw new Error('API unavailable')
  const { database } = await fetch('/api/ready').then(response => response.json())
  return database
}
