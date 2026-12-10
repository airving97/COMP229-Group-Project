const assert = require('node:assert/strict')
const { after, before, test } = require('node:test')
const { app } = require('./server')

let server
let baseUrl

before(async () => {
  server = app.listen(0)
  await new Promise(resolve => server.once('listening', resolve))
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve, reject) => {
    server.close(error => (error ? reject(error) : resolve()))
  })
})

test('health endpoint returns a successful JSON response', async () => {
  const response = await fetch(`${baseUrl}/api/health`)
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { status: 'ok' })
})

test('unknown API routes return JSON rather than the frontend document', async () => {
  const response = await fetch(`${baseUrl}/api/not-a-route`)
  assert.equal(response.status, 404)
  assert.deepEqual(await response.json(), { message: 'API route not found.' })
})

test('job data routes require an authentication token', async () => {
  const response = await fetch(`${baseUrl}/api/jobs`)
  assert.equal(response.status, 401)
  assert.deepEqual(await response.json(), { message: 'Authentication token required.' })
})

test('registration rejects incomplete or weak credentials', async () => {
  const response = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test User', email: 'test@example.com', password: 'short' }),
  })
  assert.equal(response.status, 400)
  assert.match((await response.json()).message, /at least 8 characters/)
})

test('registration rejects invalid email addresses', async () => {
  const response = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test User', email: 'invalid-email', password: 'password123' }),
  })
  assert.equal(response.status, 400)
  assert.deepEqual(await response.json(), {
    message: 'Name, a valid email, and a password of at least 8 characters are required.',
  })
})

test('login rejects missing credentials without querying the database', async () => {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: '', password: '' }),
  })
  assert.equal(response.status, 400)
  assert.deepEqual(await response.json(), { message: 'Email and password are required.' })
})
