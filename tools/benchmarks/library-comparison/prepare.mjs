import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { root } from './pilot.mjs';

const runtime = path.join(root, 'runtime');
fs.mkdirSync(runtime, { recursive: true });
for (const name of ['package.json', 'package-lock.json']) {
  fs.copyFileSync(new URL('./runtime/' + name, import.meta.url), path.join(runtime, name));
}
const hashes = {
  dialog: '0115E3A57AA55A978C5FED0D77F7E98EDD694215AAE3E569DEF3FFF722BA9F26',
  button: '4B8D7D848742727973C1B088AF8D15F0B628272A1316F2D2FA344E73DDFF9E9C',
};
for (const [name, hash] of Object.entries(hashes)) {
  const dest = path.join(root, name + '.json');
  const bytes = fs.existsSync(dest)
    ? fs.readFileSync(dest)
    : Buffer.from(
        await (
          await fetch('https://ui.shadcn.com/r/styles/new-york-v4/' + name + '.json')
        ).arrayBuffer(),
      );
  if (createHash('sha256').update(bytes).digest('hex').toUpperCase() !== hash)
    throw Error('Different shadcn registry revision: ' + name);
  fs.writeFileSync(dest, bytes);
}
