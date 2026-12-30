import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  trailingSlash: true,
  async redirects() {
    return [{ source: '/', destination: '/en/', permanent: false }]
  },
})
