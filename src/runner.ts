/**
 * Pick the "download and execute" command of the package manager that launched this process,
 * so the spawned CLI runs under (and detects) the same package manager the user chose.
 *
 * @param userAgent the `npm_config_user_agent` of the current process
 * @returns the command and leading args to run a package's binary
 */
export const getRunner = (userAgent = ''): { command: string; args: string[] } => {
  // e.g. `pnpm/10.12.1 npm/? node/v22.14.0 darwin arm64`
  const [name, version = ''] = (userAgent.split(' ')[0] ?? '').split('/');
  switch (name) {
    case 'pnpm':
      return { command: 'pnpm', args: ['dlx'] };
    case 'bun':
      return { command: 'bunx', args: [] };
    case 'yarn':
      // yarn 1 has no `dlx`
      return version.startsWith('1.') ? { command: 'npx', args: ['--yes'] } : { command: 'yarn', args: ['dlx'] };
    default:
      return { command: 'npx', args: ['--yes'] };
  }
};
