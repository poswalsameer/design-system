import { VERSION } from "@/constants/site"
import { SocialLinks } from "@/components/layout/footer/social-links"

export function Footer() {
  return (
    <footer className="flex items-center justify-between gap-4 px-6 py-8 text-xs text-subtle-foreground">
      <span>Sameer Poswal Design System · v{VERSION}</span>
      <SocialLinks />
    </footer>
  )
}
