import { VERSION } from "@/constants/site"

export function Footer() {
  return (
    <footer className="flex justify-end px-6 py-8 text-xs text-subtle-foreground">
      <span>Sameer Poswal Design System · v{VERSION}</span>
    </footer>
  )
}
