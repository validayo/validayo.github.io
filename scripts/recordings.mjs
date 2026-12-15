import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import recordings from '../src/recordings.json' with { type: 'json' };

// Keep binary recordings out of Git and serve them from the same origin as the captions.
for (const { id, release, sha256: expected } of recordings) {
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Invalid recording ID');
  const name = id + '.mp4';
  const file = new URL('../public/recordings/' + name, import.meta.url);
  await readFile(new URL(id + '.webp', file));
  const captions = await readFile(
    new URL('../src/captions/' + id + '.vtt', import.meta.url),
    'utf8',
  );
  if (!captions.trimStart().startsWith('WEBVTT') || !captions.includes('-->'))
    throw new Error('Invalid WebVTT captions for ' + id);
  const valid = (bytes) => createHash('sha256').update(bytes).digest('hex') === expected;
  try {
    if (valid(await readFile(file))) continue;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (!release) throw new Error('Missing or mismatched local recording ' + name);
  console.log('Fetching Counterturn ' + name);
  const url = 'https://github.com/validayo/counterturn/releases/download/' + release + '/' + name;
  const response = await fetch(url, { signal: AbortSignal.timeout(120000) });
  if (!response.ok) throw new Error(name + ' returned HTTP ' + response.status);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (!valid(bytes)) throw new Error('Unexpected release checksum for ' + name);
  await writeFile(file, bytes);
}
