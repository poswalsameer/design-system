import type { ColorToken } from "@/types/foundations/colors"

/** A live preview of a color token, so it follows the active background theme. */
export function ColorSwatch({ token }: { token: ColorToken }) {
  const value = `var(${token.name})`

  if (token.kind === "text") {
    return (
      <span
        data-md-ignore
        className="flex size-8 items-center justify-center border border-border text-base font-medium"
        style={{ color: value }}
      >
        Aa
      </span>
    )
  }

  if (token.kind === "border") {
    return <span data-md-ignore className="block size-8 border-2" style={{ borderColor: value }} />
  }

  return (
    <span
      data-md-ignore
      className="block size-8 border border-border"
      style={{ background: value }}
    />
  )
}
