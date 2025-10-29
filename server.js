const path = require('path');
const { spawn } = require('child_process');

// On Windows, the executable is n8n.cmd
const n8nExecutable = path.join(__dirname, 'node_modules', '.bin', process.platform === 'win32' ? 'n8n.cmd' : 'n8n');

console.log('Starting n8n from:', n8nExecutable);

const n8n = spawn(n8nExecutable, ['start'], {
  stdio: 'inherit',
  shell: true,
});

n8n.on('error', (err) => {
  console.error('❌ Failed to start n8n:', err);
});

n8n.on('close', (code) => {
  console.log(`n8n exited with code ${code}`);
});
