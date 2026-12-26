/** An app as saved from the App Store by scripts/sync-apps.ts. */
export interface StoreApp {
  id: number;
  name: string;
  game: boolean;
  free: boolean;
  year: number;
}

/** A named set of games, with a line of copy for each one, keyed by App Store id. */
export interface Group {
  title: string;
  games: Record<number, string>;
}

export interface Entry extends StoreApp {
  line: string;
}

export interface Shelf {
  title: string;
  entries: Entry[];
}

/** Heading for games that are on the App Store but have no copy in ios.ts yet. */
const UNSORTED = 'Just released';

/** Puts each game in its group, oldest first. Groups without games are left out. */
export function arrangeGames(apps: StoreApp[], groups: Group[]): Shelf[] {
  const games = apps.filter((app) => app.game);
  const grouped = new Set(groups.flatMap((group) => Object.keys(group.games).map(Number)));
  const unsorted = games.filter((game) => !grouped.has(game.id)).map((game) => ({ ...game, line: '' }));
  const shelves = groups.map(({ title, games: lines }) => ({
    title,
    entries: games
      .filter((game) => game.id in lines)
      .map((game) => ({ ...game, line: lines[game.id] ?? '' }))
      .sort((a, b) => a.year - b.year),
  }));
  return [{ title: UNSORTED, entries: unsorted }, ...shelves].filter((shelf) => shelf.entries.length > 0);
}

/** Lists the apps that are not games, newest first. */
export function arrangeApps(apps: StoreApp[], lines: Record<number, string>): Entry[] {
  return apps
    .filter((app) => !app.game)
    .map((app) => ({ ...app, line: lines[app.id] ?? '' }))
    .sort((a, b) => b.year - a.year);
}
