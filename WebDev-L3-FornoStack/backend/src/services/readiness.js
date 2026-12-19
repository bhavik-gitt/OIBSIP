export async function databaseStatus(ping) {
  if (!ping) return 'unconfigured'
  try {
    await ping()
    return 'connected'
  } catch {
    return 'unavailable'
  }
}
