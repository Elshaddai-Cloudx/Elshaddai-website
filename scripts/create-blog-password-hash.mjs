import { randomBytes, scryptSync } from 'node:crypto';

if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== 'function') {
  console.error('Run this script in an interactive terminal so the password is not echoed.');
  process.exit(1);
}

let password = '';
process.stdout.write('Admin password (input hidden): ');
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();

process.stdin.on('data', chunk => {
  for (const character of chunk) {
    if (character === '\u0003') {
      process.stdout.write('\nCancelled.\n');
      process.exit(130);
    }
    if (character === '\r' || character === '\n') {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write('\n');
      if (password.length < 12) {
        console.error('Use a password with at least 12 characters.');
        process.exit(1);
      }
      const salt = randomBytes(16);
      const hash = scryptSync(password, salt, 64);
      password = '';
      console.log(`BLOG_ADMIN_PASSWORD_HASH=scrypt$${salt.toString('hex')}$${hash.toString('hex')}`);
      process.exit(0);
    }
    if (character === '\u007f' || character === '\b') password = password.slice(0, -1);
    else password += character;
  }
});
