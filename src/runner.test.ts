import { describe, it, expect } from 'vitest';

import { getRunner } from './runner';

describe('getRunner', () => {
  it.each([
    ['pnpm/10.12.1 npm/? node/v22.14.0 darwin arm64', { command: 'pnpm', args: ['dlx'] }],
    ['bun/1.2.0 npm/? node/v22.14.0 darwin arm64', { command: 'bunx', args: [] }],
    ['yarn/4.5.0 npm/? node/v22.14.0 darwin arm64', { command: 'yarn', args: ['dlx'] }],
    ['yarn/1.22.22 npm/? node/v22.14.0 darwin arm64', { command: 'npx', args: ['--yes'] }],
    ['npm/10.9.2 node/v22.14.0 darwin arm64 workspaces/false', { command: 'npx', args: ['--yes'] }],
  ])('maps %s to its runner', (userAgent, expected) => {
    expect(getRunner(userAgent)).toEqual(expected);
  });

  it('falls back to npx when the user agent is missing or unrecognised', () => {
    expect(getRunner()).toEqual({ command: 'npx', args: ['--yes'] });
    expect(getRunner('')).toEqual({ command: 'npx', args: ['--yes'] });
    expect(getRunner('deno/2.0.0')).toEqual({ command: 'npx', args: ['--yes'] });
  });
});
