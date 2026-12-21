import { defineWorkflow, pullRequest, push, setup } from '@tanstack-source/ci'

const buildCache = {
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
}

export default defineWorkflow('ci', {
  on: [push({ branches: ['main'] }), pullRequest()],
  cancelOlderRuns: true,
})
  .job('quality', {
    inputs: [
      'src/**',
      'tests/**',
      'db/**',
      'public/**',
      'scripts/**',
      'package.json',
      'pnpm-lock.yaml',
      'pnpm-workspace.yaml',
      'tsconfig.json',
      'astro.config.mjs',
      'wrangler.jsonc',
      'eslint.config.mjs',
      'knip.json',
      'vitest.config.ts',
      '.prettierrc.json',
      '.prettierignore',
      '.nvmrc',
    ],
    egress: ['registry.npmjs.org', 'nodejs.org'],
    steps: [
      setup.node(),
      setup.pnpm(),
      { name: 'Install dependencies', run: 'pnpm install --frozen-lockfile' },
      {
        name: 'Run static quality & zero-mock tests',
        run: 'pnpm run check:ci',
        env: { ASTRO_TELEMETRY_DISABLED: '1' },
      },
      {
        name: 'Build application',
        run: 'pnpm run build',
        env: { ASTRO_TELEMETRY_DISABLED: '1' },
        cache: buildCache,
      },
    ],
  })
  .requireAll('gate', { needs: ['quality'] })
  .job('deploy', {
    needs: ['quality'],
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
        cache: buildCache,
      },
      {
        name: 'Deploy to Cloudflare Workers (tmauc-lab)',
        run: 'pnpm dlx wrangler@4 deploy',
      },
    ],
  })
