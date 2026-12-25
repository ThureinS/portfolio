# Thurein Soe, portfolio

One page. A red baht bus drives through a city from morning to night while you scroll, and stops at four projects.

Built with Next.js 16 (App Router), React 19 and TypeScript. The city is SVG that the code draws itself; there is no animation or styling library.

## Run it

```bash
npm install
npm run dev
```

`npm run build` and `npm run lint` check it.

## Where things are

| Path | What |
|---|---|
| `src/data/` | All text: name and links, projects, demos, experience, signs in the city |
| `src/components/` | Header, cards, Experience, Contact and the small demos |
| `src/lib/city/` | The city: `shapes` and `buildings` draw it, `ride` moves it with the scroll |
| `src/styles/` | Styles of the ride, the cards and the part after the ride |
| `next.config.ts` | Security headers |

## Good to know

- The text is in the HTML, so the page is readable without JavaScript.
- With reduced motion the picture changes from stop to stop, without the ride.
- `src/app/opengraph-image.png` is a picture of the first screen at 1200x630. Take a new one when the first screen changes.
