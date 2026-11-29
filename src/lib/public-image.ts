import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Return a card or hero src only when the file is actually in public/. */
export function existingPublicImage(src?: string): string {
  const path = (src || '').trim().replace(/^['"]|['"]$/g, '');
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  if (!path.startsWith('/')) return '';
  const file = join(process.cwd(), 'public', path.replace(/^\/+/, ''));
  return existsSync(file) ? path : '';
}
