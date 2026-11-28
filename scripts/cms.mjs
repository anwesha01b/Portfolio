// Starts the local admin-panel helper (decap-server) on port 8081,
// so it never clashes with the website on port 4321.
import { spawn } from 'node:child_process';

const child = spawn('npx decap-server', {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PORT: '8081' },
});
child.on('exit', (code) => process.exit(code ?? 0));
