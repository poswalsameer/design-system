# Sameer Poswal Design System

Tokens, foundations and components for every Sameer Poswal project, including
[sameerposwal.in](https://sameerposwal.in). Hosted at **design.sameerposwal.in**.

- **Tokens:** `src/styles/sp-tokens.css` (plain CSS variables) and `src/styles/sp-theme.css` (Tailwind v4 mapping, keyframes, base styles)
- **Components:** `src/components/components/<name>/(index)/index.tsx` (installed into projects as `components/<name>/(index)/index.tsx`), React 19, Radix primitives and cva, distributed as a shadcn registry
- **Docs site:** Next.js 16 app in `src/app`. Each component's demos live in `src/components/components/<name>/demos/`, and each demo is also the code shown on the page.

## Project structure

```
src/
├── app/                      routes only: page.tsx and layout.tsx (metadata + render the page entry)
├── components/               mirrors the sidebar
│   ├── layout/               header, sidebar, mobile-nav, footer, clarity (rendered by app/layout.tsx)
│   ├── common/               docs components used on more than one page
│   ├── getting-started/
│   │   └── overview/
│   │       ├── (index)/index.tsx      page entry
│   │       └── <part>/index.tsx       parts used only on this page
│   ├── foundations/
│   │   └── <page>/                    colors, typography, spacing, borders, motion
│   │       ├── (index)/index.tsx      page entry
│   │       └── <part>/index.tsx
│   └── components/
│       ├── component-page/            the template all component pages share
│       │   ├── (index)/index.tsx
│       │   └── guidelines/ source-files/ pager/
│       └── <name>/
│           ├── (index)/index.tsx      the component (installable, self-contained)
│           └── demos/<demo>/index.tsx
├── constants/                mirrors components/: getting-started/, foundations/, components/,
│                             plus site-wide site, navigation, theme, registry, demos
├── types/                    foundations/ plus site-wide docs, navigation, theme, registry, site, table
├── helpers/                  pure helpers (cn, dom-to-markdown, registry URLs, component-docs)
├── functions/                functions used by components (clipboard, copy-markdown, theme, animation,
│                             source reading, clarity)
├── fonts/                    next/font setup
└── styles/                   globals.css, sp-tokens.css, sp-theme.css
```

Every folder holds a single `index.ts` or `index.tsx`. Components don't use hooks; the one exception is `usePathname` in
`components/common/nav-links`, which marks the active page in the sidebar. State that would normally live in
`useState` lives in the DOM instead (`data-*` attributes, `aria-pressed`, the native `popover` attribute), and CSS
reacts to it.

## Using it in a project

```bash
# tokens (CSS variables + Tailwind theme)
pnpm dlx shadcn@latest add https://design.sameerposwal.in/r/tokens.json

# any component (also pulls in the tokens)
pnpm dlx shadcn@latest add https://design.sameerposwal.in/r/button.json

# with npm, use npx instead of pnpm dlx
```

Then replace the theme `shadcn init` wrote into `globals.css`: delete its `:root`, `.dark` and `@theme inline` blocks, and import the system's theme after any other imports:

```css
@import "tailwindcss";
@import "tw-animate-css"; /* keep if shadcn init added it */
@import "shadcn/tailwind.css"; /* keep if shadcn init added it */
@import "../styles/sp-theme.css"; /* last, so the system's theme wins */
```

Load the fonts with `next/font`, exposing them as `--font-brand-sans` (Schibsted Grotesk) and
`--font-brand-mono` (Geist Mono). The default background is zinc (no attribute); switch it with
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

Microsoft Clarity runs in production only. To enable it, set `NEXT_PUBLIC_CLARITY_PROJECT_ID` (locally in
`.env.local`, which is gitignored, and in the Vercel project's environment variables).

Linting is [oxlint](https://oxc.rs/docs/guide/usage/linter) (`.oxlintrc.json`): correctness rules are errors, suspicious
and performance rules are warnings, and `pnpm lint` fails on any warning. Formatting is
[oxfmt](https://oxc.rs/docs/guide/usage/formatter) (`.oxfmtrc.json`): no semicolons, double quotes, 100-character lines.
Run `pnpm format` to format and `pnpm lint:fix` for auto-fixable lint issues.

To add a component:

1. Write `src/components/components/<name>/(index)/index.tsx`. Keep it self-contained (variants and prop types inside), import only `@/helpers/cn` (use relative imports for its own sibling files), and use semantic tokens, never raw `zinc-*`. Don't put `asChild` on a Radix primitive inside the component: in projects using shadcn's `base-*` styles, the CLI rewrites it to Base UI's `render` prop, which Radix doesn't support (an `asChild` prop on your own component, like Button's, is fine).
2. Add an item to `registry.json`: `path` is the file in `src/components/components/<name>/…`, `target` is `components/<name>/…` (the short path projects get).
3. Add demos in `src/components/components/<name>/demos/<demo>/index.tsx` and register them in `src/constants/demos/index.ts`.
4. Add the docs entry in `src/constants/components/<name>/index.ts` and list it in `src/constants/components/(index)/index.ts`.

When changing colour tokens, check every theme (zinc, olive, black, warm, white): body text, code tokens and status colours need at least 4.5:1 contrast against the surfaces they sit on.
