import { defineWorkflow, pullRequest, push, setup } from '@tanstack-source/ci'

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
    ],
  })
  .requireAll('gate', { needs: ['quality'] })
