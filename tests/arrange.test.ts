import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import saved from '../src/data/apps.json' with { type: 'json' };
import { arrangeApps, arrangeGames, type StoreApp } from '../src/data/arrange.ts';
import { appLines, gameGroups } from '../src/data/ios.ts';

const app = (id: number, extra: Partial<StoreApp> = {}): StoreApp => ({
  id,
  name: `App ${id}`,
  game: true,
  free: true,
  year: 2020,
  ...extra,
});

test('games go to their group, oldest first', () => {
  const shelves = arrangeGames(
    [app(1, { year: 2024 }), app(2, { year: 2011 }), app(3)],
    [
      { title: 'A', games: { 1: 'one', 2: 'two' } },
      { title: 'B', games: { 3: 'three' } },
    ],
  );
  assert.deepEqual(
    shelves.map((shelf) => [shelf.title, shelf.entries.map((entry) => [entry.id, entry.line])]),
    [
      ['A', [[2, 'two'], [1, 'one']]],
      ['B', [[3, 'three']]],
    ],
  );
});

test('a new game without copy still appears, first, under its own heading', () => {
  const shelves = arrangeGames([app(1), app(9)], [{ title: 'A', games: { 1: 'one' } }]);
  assert.deepEqual(shelves.map((shelf) => shelf.title), ['Just released', 'A']);
  assert.deepEqual(shelves[0]?.entries.map((entry) => [entry.id, entry.line]), [[9, '']]);
});

test('a game removed from the App Store leaves the page, and so does an empty group', () => {
  const shelves = arrangeGames([app(1)], [
    { title: 'A', games: { 1: 'one', 2: 'gone' } },
    { title: 'B', games: { 3: 'gone' } },
  ]);
  assert.deepEqual(shelves.map((shelf) => [shelf.title, shelf.entries.length]), [['A', 1]]);
});

test('other apps are listed newest first and leave the games out', () => {
  const entries = arrangeApps(
    [app(1), app(2, { game: false, year: 2024 }), app(3, { game: false, year: 2026 })],
    { 2: 'two' },
  );
  assert.deepEqual(entries.map((entry) => [entry.id, entry.line]), [[3, ''], [2, 'two']]);
});

test('every saved app has copy, one group at most, and an icon', () => {
  const grouped = gameGroups.flatMap((group) => Object.keys(group.games).map(Number));
  assert.equal(new Set(grouped).size, grouped.length, 'a game is in two groups');
  for (const { id, name, game } of saved) {
    assert.ok(game ? grouped.includes(id) : appLines[id], `${name} (${id}) has no copy in ios.ts`);
    assert.ok(existsSync(new URL(`../src/assets/icons/${id}.jpg`, import.meta.url)), `${name} has no icon`);
  }
});
