import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** True when a file exists in `public/`, for example `/images/portrait-hero.jpg`. */
export function publicFileExists(path: string): boolean {
  return existsSync(join(process.cwd(), 'public', path));
}
