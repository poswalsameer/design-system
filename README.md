# Sameer Poswal Design System

Tokens, foundations and components for every Sameer Poswal project, including
[sameerposwal.in](https://sameerposwal.in). Hosted at **design.sameerposwal.in**.

- **Tokens:** `src/styles/sp-tokens.css` (plain CSS variables) and `src/styles/sp-theme.css` (Tailwind v4 mapping, keyframes, base styles)
- **Components:** `src/components/<name>/(index)/index.tsx`, React 19, Radix primitives and cva, distributed as a shadcn registry
- **Docs site:** Next.js 16 app in `src/app`. Each component's demos live in `src/components/<name>/demos/`, and each demo is also the code shown on the page.

## Project structure

```
src/
├── app/            routes only: page.tsx and layout.tsx
├── components/
│   ├── <name>/
│   │   ├── (index)/index.tsx   the component (installable, self-contained)
│   │   └── demos/<demo>/index.tsx
│   ├── common/     docs components used in more than one place
│   └── <part>/     single-use page parts (header, sidebar, pager, ...)
├── constants/      data: per-component docs, navigation, theme, token tables
├── types/          shared types
├── helpers/        pure helpers (cn, dom-to-markdown, registry URLs)
├── functions/      functions used by components (clipboard, theme, source reading)
├── fonts/          next/font setup
└── styles/         globals.css, sp-tokens.css, sp-theme.css
```

Every folder holds a single `index.ts` or `index.tsx`. Components don't use hooks; the one exception is `usePathname` in
`components/common/nav-links`, which marks the active page in the sidebar. State that would normally live in
`useState` lives in the DOM instead (`data-*` attributes, `aria-pressed`, the native `popover` attribute), and CSS
reacts to it.

## Using it in a project

```bash
# tokens (CSS variables + Tailwind theme)
npx shadcn@latest add https://design.sameerposwal.in/r/tokens.json

# any component (also pulls in the tokens)
npx shadcn@latest add https://design.sameerposwal.in/r/button.json
```

Then import the theme after Tailwind in `globals.css`:

```css
@import "tailwindcss";
@import "../../styles/sp-theme.css";
```

Load the fonts with `next/font`, exposing them as `--font-brand-sans` (Schibsted Grotesk) and
`--font-brand-mono` (Geist Mono). Switch background themes with
`<html data-theme="olive | black | warm | white">`.

For non-React projects, link `https://design.sameerposwal.in/tokens.css`.

## Developing

```bash
pnpm install
pnpm dev              # docs site on localhost:3000
pnpm registry:build   # regenerate public/r/*.json and public/tokens.css
pnpm build            # registry + production build
pnpm check            # format check + lint + typecheck (run before pushing)
```

Linting is [oxlint](https://oxc.rs/docs/guide/usage/linter) (`.oxlintrc.json`): correctness rules are errors, suspicious
and performance rules are warnings, and `pnpm lint` fails on any warning. Formatting is
[oxfmt](https://oxc.rs/docs/guide/usage/formatter) (`.oxfmtrc.json`): no semicolons, double quotes, 100-character lines.
Run `pnpm format` to format and `pnpm lint:fix` for auto-fixable lint issues.

To add a component:

1. Write `src/components/<name>/(index)/index.tsx`. Keep it self-contained (variants and prop types inside), import only `@/helpers/cn`, and use semantic tokens, never raw `zinc-*`.
2. Add an item to `registry.json` with `target` set to the same path without `src/`.
3. Add demos in `src/components/<name>/demos/<demo>/index.tsx` and register them in `src/constants/demos/index.ts`.
4. Add the docs entry in `src/constants/<name>/index.ts` and list it in `src/constants/components/index.ts`.

## Deploying to design.sameerposwal.in

1. Push this repo to GitHub and import it in Vercel. The framework is detected as Next.js and the build command is `pnpm build`.
2. In Vercel, go to Project → Settings → Domains and add `design.sameerposwal.in`.
3. At your DNS provider, add `CNAME design → cname.vercel-dns.com`.

The registry JSON files are generated at build time, so no extra step is needed.
