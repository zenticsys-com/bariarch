import assert from 'node:assert/strict'
import { env } from 'node:process'
import test from 'node:test'

const origin = `http://127.0.0.1:${env.PORT || 3000}`
const request = (path, method = 'GET') =>
  globalThis.fetch(origin + path, { method, redirect: 'manual' })

test('root redirects to English', async () => {
  const res = await request('/')
  assert.equal(res.status, 307)
  assert.equal(new globalThis.URL(res.headers.get('location'), origin).pathname, '/en/')
})

for (const locale of ['en', 'bn']) {
  test(`${locale} scaffold sets language and stays out of search`, async () => {
    const res = await request(`/${locale}/`)
    assert.equal(res.status, 200)
    const html = await res.text()
    assert.ok(html.includes(`<html lang="${locale}"`))
    assert.match(html, /name="robots" content="noindex, nofollow"/)
  })
}

test('unknown locales and unmounted CMS routes stay unavailable', async () => {
  for (const path of ['/fr/', '/admin/', '/api/users/', '/en/admin/']) {
    assert.equal((await request(path)).status, 404, path)
  }
})

test('liveness returns only status and rejects POST', async () => {
  const res = await request('/api/health/')
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await res.json(), { status: 'ok' })
  assert.equal((await request('/api/health/', 'POST')).status, 405)
})
