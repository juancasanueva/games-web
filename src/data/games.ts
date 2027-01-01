import type { ImageMetadata } from 'astro';
import cero from '../assets/cero/cover.webp';
import ene from '../assets/ene/thunder-island.webp';
import granny from '../assets/granny/granny.webp';
import hairpin from '../assets/hairpin/ember-oval.png';
import madrid from '../assets/madrid/gran-via.webp';
import numhop from '../assets/numhop/sunny-meadow.jpg';
import rind from '../assets/rind/og.jpg';
import skyline from '../assets/skyline/hero-1730.jpg';
import steel from '../assets/steel/key-art.jpg';

export interface Game {
  id: 'granny' | 'steel' | 'rind' | 'hairpin' | 'skyline' | 'madrid' | 'numhop' | 'ene' | 'cero';
  /** Short enough to print on the spine of a box. */
  spine: string;
  /** Width axis of the spine lettering, so that every title fills its box. */
  stretch: number;
  platforms: string;
  pitch: string;
  cover: ImageMetadata;
  /** Which part of the cover stays in view when it is cropped. */
  focus: string;
}

/** The boxes on the shelf, in the order of their sections on the page. */
export const games: Game[] = [
  {
    id: 'granny',
    spine: 'Granny vs Zombies 3D',
    stretch: 58,
    platforms: 'Windows, macOS, Linux, iPhone, iPad',
    pitch: 'Granny brought a jam cannon.',
    cover: granny,
    focus: '78% 50%',
  },
  {
    id: 'steel',
    spine: 'Steel Dusk',
    stretch: 122,
    platforms: 'Windows, macOS, Linux, iPhone, iPad',
    pitch: 'Blue against red, in rain and snow.',
    cover: steel,
    focus: '54% 50%',
  },
  {
    id: 'rind',
    spine: 'Runaway Rind',
    stretch: 100,
    platforms: 'Windows, macOS, Linux, iPhone, iPad',
    pitch: 'Cheese over the Alps. Nothing is tied down.',
    cover: rind,
    focus: '50% 50%',
  },
  {
    id: 'hairpin',
    spine: 'Hairpin Havoc',
    stretch: 96,
    platforms: 'Omarchy Linux, iPhone, iPad',
    pitch: 'Ten cars, ten circuits, a lot of sideways.',
    cover: hairpin,
    focus: '50% 40%',
  },
  {
    id: 'skyline',
    spine: 'Skyline Flight',
    stretch: 98,
    platforms: 'Windows, macOS, Linux',
    pitch: 'Nineteen jets over five real cities.',
    cover: skyline,
    focus: '20% 50%',
  },
  {
    id: 'madrid',
    spine: 'Madrid Bike',
    stretch: 118,
    platforms: 'Your browser',
    pitch: 'Ride down the Gran Vía at dusk.',
    cover: madrid,
    focus: '50% 60%',
  },
  {
    id: 'numhop',
    spine: 'numhop',
    stretch: 150,
    platforms: 'Omarchy Linux',
    pitch: 'Run, jump and do your sums.',
    cover: numhop,
    focus: '40% 100%',
  },
  {
    id: 'ene',
    spine: 'Eñe y el Gran Borrón',
    stretch: 62,
    platforms: 'Coming soon to iPhone and iPad',
    pitch: 'Nine islands of Spanish, one villain made of ink.',
    cover: ene,
    focus: '80% 60%',
  },
  {
    id: 'cero',
    spine: 'Kilómetro Cero',
    stretch: 92,
    platforms: 'Coming soon to iPhone and iPad',
    pitch: 'Seven stars times zero: lights out.',
    cover: cero,
    focus: '50% 40%',
  },
];
