import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'

for (const [route, ping, status, body] of [
  ['health', null, 200, { service: 'fornostack', status: 'ok' }],
  ['ready', null, 503, { database: 'unconfigured' }],
  ['ready', async () => {}, 200, { database: 'connected' }],
  ['ready', async () => { throw Error('private details') }, 503, { database: 'unavailable' }]
]) {
  test(route + ' ' + JSON.stringify(body), async t => {
    const server = createApp(ping).listen(0, '127.0.0.1')
    t.after(() => server.close())
    await new Promise(resolve => server.once('listening', resolve))
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + route)
    assert.equal(response.status, status)
    assert.deepEqual(await response.json(), body)
  })
}
