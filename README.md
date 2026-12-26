# games-web

A one-page showcase of the games made by Juan Casanueva, built with [Astro](https://astro.build).

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm test       # how the App Store games are grouped, and that each one has copy and an icon
pnpm check      # types
pnpm build      # static files in dist/
```

## Change the content

| What | Where |
| --- | --- |
| The boxes on the shelf | `src/data/games.ts` |
| A featured game's section | `src/components/<Game>.astro`, its colours in `src/styles/global.css` |
| Copy and groups for the iPhone games and apps | `src/data/ios.ts` |
| Names, years and icons from the App Store | `pnpm sync:apps`, never by hand |

After publishing an app, run `pnpm sync:apps` and add its line to `src/data/ios.ts`. A game without a line
still shows, under "Just released"; `pnpm test` names whatever is missing.

The site address used for share links is `site` in `astro.config.mjs`. The share image is `public/og.jpg`.
