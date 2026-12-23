import { defineWorkflow, manual, push, setup } from '@tanstack-source/ci'

export default defineWorkflow('deploy', {
  on: [push({ branches: ['main'] }), manual()],
  cancelOlderRuns: false,
}).job('deploy', {
  environment: 'production',
  secrets: { CLOUDFLARE_API_TOKEN: {} },
  vars: ['CLOUDFLARE_ACCOUNT_ID'],
  egress: ['registry.npmjs.org', 'nodejs.org', 'api.cloudflare.com', 'registry.cloudflare.com'],
  steps: [
    setup.node(),
    setup.pnpm(),
    { name: 'Install dependencies', run: 'pnpm install --frozen-lockfile' },
    {
      name: 'Build application',
      run: 'pnpm run build',
      env: { ASTRO_TELEMETRY_DISABLED: '1' },
      cache: {
        inputs: [
          'src/**',
          'public/**',
          'db/**',
          'astro.config.mjs',
          'wrangler.jsonc',
          'package.json',
          'pnpm-lock.yaml',
          'tsconfig.json',
        ],
        outputs: ['dist'],
      },
    },
    {
      name: 'Deploy to Cloudflare Workers (tmauc-lab)',
      // The build writes the deployed config in dist; naming it keeps this true when dist comes from the cache.
      run: 'pnpm dlx wrangler@4 deploy --config dist/server/wrangler.json',
    },
  ],
})
