"use client"

import { CheckIcon } from "lucide-react"

import { cn } from "@/helpers/cn"
import { DEFAULT_THEME, THEMES } from "@/constants/theme"
import { setTheme, syncThemeOptions } from "@/functions/theme"

/**
 * The five background themes. The pressed state lives on the buttons'
 * aria-pressed (synced from <html data-theme>), so there is no React state.
 */
export function BackgroundPicker() {
  return (
    <div
      ref={(node) => {
        if (node) syncThemeOptions(node)
      }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-5"
    >
      {THEMES.map((theme) => (
        <button
          key={theme.id}
          type="button"
          data-theme-option={theme.id}
          aria-label={`${theme.name} background`}
          aria-pressed={theme.id === DEFAULT_THEME}
          onClick={() => setTheme(theme.id)}
          className={cn(
            "group flex cursor-pointer flex-col gap-3 border border-border p-3 text-left",
            "transition-[border-color,background-color,scale] duration-150 ease-out active:scale-(--press-scale) active:duration-(--motion-duration-press)",
            "outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "hover:border-border-strong hover:bg-surface-subtle aria-pressed:border-border-strong aria-pressed:bg-surface-subtle"
          )}
        >
          <span
            className="block h-14 w-full border border-border"
            style={{ background: theme.value }}
          />
          <span className="flex flex-col gap-0.5">
            <span className="flex items-center justify-between gap-2 text-sm font-medium text-foreground">
              {theme.name}
              <CheckIcon
                aria-hidden
                className="hidden size-3.5 text-muted-foreground group-aria-pressed:block"
              />
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {theme.value.toLowerCase()}
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
