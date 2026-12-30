import type { Group } from './arrange.ts';

/** Copy for the iPhone and iPad games. The keys are App Store ids. */
export const gameGroups: Group[] = [
  {
    title: 'Livestock',
    games: {
      828887794: 'Tap to fly. Pigs can, it turns out.',
      987105256: 'Same pig, now with a hang glider and coins to collect.',
      1487530492: 'The pig has lost its wings. It still jumps.',
      979341900: 'Get the chicken to the other side, alone or against a friend.',
      6852747388: 'Live goats and loose cheese, over the Alps by truck.',
    },
  },
  {
    title: 'Granny, the full story',
    games: {
      427769037: 'Where it started: one granny, one town, too many zombies.',
      1163881302: 'They came back. So did she.',
      6847250883: 'The same grudge, now in 3D.',
    },
  },
  {
    title: 'Pixel engines',
    games: {
      6838344497: 'Drift, boost and fire gadgets at nine rivals.',
      6841083438: 'Twenty cars, ten real circuits and a full championship.',
      6840566232: 'Drive with one thumb, aim with the other.',
    },
  },
  {
    title: 'Quick hands',
    games: {
      987094512: 'Tilt to dodge asteroids and pick up lost astronauts.',
      6756957424: 'Draw flight paths and keep the planes apart.',
      6759577446: 'Draw a path. The axe follows it, then comes back.',
    },
  },
  {
    title: 'A few minutes of thinking',
    games: {
      6763764461: 'Daily mini-games against your friends, five tries each.',
      6794835479: 'Merge two colours and get the third.',
      6813959682: 'Sudoku with numbers or with colours. Swap mid-game.',
    },
  },
  {
    title: 'Name that thing',
    games: {
      442950324: 'Helicopters, fighters and bombers from WWI to today.',
      498286384: 'The free version of the aircraft quiz.',
      6470146819: 'Name the aircraft from its photo.',
      6471914703: 'Flags, countries and capitals.',
      6477824810: 'More than 370 famous faces to guess.',
    },
  },
];

/** Copy for the apps that are not games. */
export const appLines: Record<number, string> = {
  6738222876: 'Every subscription in one place',
  6738704712: 'To-do lists with colours and icons',
  6751645506: 'Several timers, one per project',
  6753220858: 'Your day as blocks of time',
  6753925077: 'Income and expenses across accounts',
  6754329622: 'Debate practice with on-device AI',
  6754703924: 'A monthly budget at a glance',
  6755080282: 'Tasks with a Pomodoro timer',
  6755549602: 'What the trip is costing you',
  6756228485: 'Trips, with an assistant to ask',
  6760590281: 'Madrid football leagues and fixtures',
  6761021371: 'Notes, links and snippets, connected',
  6761441491: 'Feeding, vet visits and pet care',
  6761916763: 'Watches your API endpoints',
  6767030374: 'Watering reminders and a photo diary',
  6772284541: 'A quiet log of what you read',
  6774193778: 'A calendar of upcoming charges',
  6777064051: 'Padel scores for you and your crew',
  6780212512: 'Log a meal in five seconds',
  6782085166: 'Recipes from what you already have',
  6785009715: 'Renewals, bills and documents',
};
