export type SocialLinkId = "github" | "twitter" | "linkedin"

export type SocialLink = {
  id: SocialLinkId
  label: string
  href: string
}
