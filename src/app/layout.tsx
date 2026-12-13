import "@/styles/globals.css"
import type { Metadata } from "next"
import { SITE_URL } from "@/constants/site"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer/(index)"
import { Sidebar } from "@/components/layout/sidebar"
import { themeScript } from "@/functions/theme"
import { DEFAULT_THEME } from "@/constants/theme"
import { Analytics } from "@vercel/analytics/next"
import { ClarityAnalytics } from "@/components/layout/clarity"
import { geistMono, schibstedGrotesk } from "@/fonts"
import { TooltipProvider } from "@/components/components/tooltip/(index)"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Design System · Sameer Poswal",
    template: "%s · Sameer Poswal Design",
  },
  description: "Tokens, foundations and components shared across every Sameer Poswal project.",
  // "SP" monogram. Files live in public/ so app/ stays pages and layouts only.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  // One social preview for the whole site (public/og.png, 1200×630).
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Sameer Poswal Design System",
    title: "Design System · Sameer Poswal",
    description: "The shared visual language for everything I build.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sameer Poswal Design System: the shared visual language for everything I build.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@samposwal",
    title: "Design System · Sameer Poswal",
    description: "The shared visual language for everything I build.",
    images: ["/og.png"],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme={DEFAULT_THEME}
      className={`${schibstedGrotesk.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh has-[#mobile-nav:popover-open]:overflow-hidden">
        <TooltipProvider>
          <div className="mx-auto min-h-dvh max-w-6xl border-x border-transparent sm:border-border">
            <Header />
            <div className="flex">
              <Sidebar />
              <main className="min-w-0 flex-1 selection:bg-selection selection:text-selection-foreground">
                <div data-md-root>{children}</div>
                <Footer />
              </main>
            </div>
          </div>
        </TooltipProvider>
        <Analytics />
        <ClarityAnalytics />
      </body>
    </html>
  )
}
