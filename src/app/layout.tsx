import "@/styles/globals.css"
import type { Metadata } from "next"
import { SITE_URL } from "@/constants/site"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer/(index)"
import { Sidebar } from "@/components/layout/sidebar"
import { themeScript } from "@/functions/theme"
import { DEFAULT_THEME } from "@/constants/theme"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/components/toast/(index)"
import { geistMono, schibstedGrotesk } from "@/fonts"
import { TooltipProvider } from "@/components/components/tooltip/(index)"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Design System · Sameer Poswal",
    template: "%s · Sameer Poswal Design",
  },
  description: "Tokens, foundations and components shared across every Sameer Poswal project.",
  icons: { icon: "/favicon.ico" },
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
          <Toaster />
        </TooltipProvider>
        <Analytics />
      </body>
    </html>
  )
}
