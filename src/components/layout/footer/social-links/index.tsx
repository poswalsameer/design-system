import { SOCIAL_LINKS } from "@/constants/site"
import { SOCIAL_ICONS } from "@/components/layout/footer/social-icons"

/** GitHub, X and LinkedIn, the same profiles and icons as sameerposwal.in. */
export function SocialLinks() {
  return (
    <nav aria-label="Social links" className="flex items-center gap-4">
      {SOCIAL_LINKS.map((link) => {
        const Icon = SOCIAL_ICONS[link.id]
        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="-m-1.5 inline-flex p-1.5 text-muted-foreground transition-press outline-none hover:text-foreground focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-(--press-scale-icon)"
          >
            <Icon className="size-4" />
          </a>
        )
      })}
    </nav>
  )
}
