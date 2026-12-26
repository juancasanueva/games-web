/**
 * Refreshes src/data/apps.json and src/assets/icons from the App Store.
 * Run with `pnpm sync:apps` after publishing a new app.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import type { StoreApp } from '../src/data/arrange.ts';

const DEVELOPER_ID = '427769040';
const LOOKUP = `https://itunes.apple.com/lookup?id=${DEVELOPER_ID}&entity=software&limit=200&country=us`;

interface LookupResult {
  wrapperType: string;
  trackId: number;
  trackName: string;
  primaryGenreName: string;
  price?: number;
  releaseDate: string;
  artworkUrl512: string;
}

async function get(url: string): Promise<Response> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return response;
}

const { results } = (await (await get(LOOKUP)).json()) as { results: LookupResult[] };
const found = results.filter((result) => result.wrapperType === 'software');
if (found.length === 0) throw new Error('The App Store returned no apps; keeping the current data.');

const icons = new URL('../src/assets/icons/', import.meta.url);
await mkdir(icons, { recursive: true });
await Promise.all(
  found.map(async (app) => {
    const icon = await (await get(app.artworkUrl512)).arrayBuffer();
    await writeFile(new URL(`${app.trackId}.jpg`, icons), Buffer.from(icon));
  }),
);

const apps: StoreApp[] = found
  .map((app) => ({
    id: app.trackId,
    name: app.trackName.trim(),
    game: app.primaryGenreName === 'Games',
    free: !app.price,
    year: Number(app.releaseDate.slice(0, 4)),
  }))
  .sort((a, b) => a.id - b.id);

await writeFile(new URL('../src/data/apps.json', import.meta.url), `${JSON.stringify(apps, null, 2)}\n`);
console.log(`Saved ${apps.length} apps, ${apps.filter((app) => app.game).length} of them games.`);
