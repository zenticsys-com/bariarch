import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { buildConfig } from 'payload'

function required(name: 'DATABASE_URI' | 'PAYLOAD_SECRET') {
  const value = process.env[name]
  if (!value?.trim()) throw new Error(`Missing server environment variable: ${name}`)
  return value
}

// No CMS routes are mounted until staff access is configured in S1-P3.
export default buildConfig({
  secret: required('PAYLOAD_SECRET'),
  db: mongooseAdapter({ url: required('DATABASE_URI') }),
  collections: [],
  telemetry: false,
})
