import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { env } from 'node:process'
import test from 'node:test'

test('Payload config fails closed and resolves without connecting to MongoDB', async () => {
  delete env.DATABASE_URI
  delete env.PAYLOAD_SECRET
  await assert.rejects(import('../src/payload.config.ts?missing-secret'), /PAYLOAD_SECRET/)
  env.PAYLOAD_SECRET = randomUUID()
  await assert.rejects(import('../src/payload.config.ts?missing-uri'), /DATABASE_URI/)
  env.DATABASE_URI = 'mongodb://127.0.0.1:27017/bariarch_test'
  const config = await (await import('../src/payload.config.ts')).default
  assert.equal(config.db.name, 'mongoose')
})
