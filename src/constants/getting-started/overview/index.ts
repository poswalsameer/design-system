import { SITE_URL } from "@/constants/site"

export const PRINCIPLES: [title: string, body: string][] = [
  [
    "Monochrome first",
    "Zinc neutrals with white type. The only 'brand color' is contrast, and status hues are kept for state.",
  ],
  [
    "Always sharp",
    "Zero radius, everywhere, with no override. Corners are square, borders are 1px, and nothing is pill-shaped.",
  ],
  [
    "Ruled, not boxed",
    "Structure comes from hairlines that divide a narrow column, not from cards and shadows.",
  ],
  [
    "Tactile, quiet motion",
    "Controls press in (0.97 / 0.94), hovers ease, and nothing bounces. Frequent actions never animate.",
  ],
  [
    "Themeable backgrounds",
    "Five backgrounds (Default, Olive, Black, Warm, White) run on the same components through semantic tokens.",
  ],
  [
    "Tokens over values",
    "Product code never touches raw zinc. Everything goes through a semantic token so themes just work.",
  ],
]

export const FONT_SNIPPET = `// fonts/index.ts
import { Geist_Mono, Schibsted_Grotesk } from "next/font/google"

export const schibstedGrotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-brand-sans" })
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-brand-mono" })

// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\`\${schibstedGrotesk.variable} \${geistMono.variable}\`}>
      <body>{children}</body>
    </html>
  )
}`

export const CSS_SNIPPET = `/* src/app/globals.css */
@import "tailwindcss";
@import "tw-animate-css";         /* keep if shadcn init added it */
@import "shadcn/tailwind.css";    /* keep if shadcn init added it */
@import "../styles/sp-theme.css"; /* last, so the system's theme wins */

/* Delete the :root, .dark and @theme inline blocks shadcn init generated below */`

export const PLAIN_CSS_SNIPPET = `<link rel="stylesheet" href="${SITE_URL}/tokens.css" />
<html data-theme="white"> <!-- optional: zinc · olive · black · warm · white -->`

export const OVERVIEW_TAGS = ["Tailwind CSS v4", "shadcn registry", "Radix primitives"]
