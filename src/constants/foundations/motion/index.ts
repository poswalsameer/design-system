import type { AnimationUtility, MotionToken } from "@/types/foundations/motion"

export const MOTION_TOKENS: MotionToken[] = [
  {
    token: "--motion-duration-press",
    value: "100ms",
    use: "Press-in. Feedback starts on pointer-down",
  },
  {
    token: "--motion-duration-tooltip-exit",
    value: "80ms",
    use: "Tooltip exit: fade only, so switching tooltips never overlaps",
  },
  { token: "--motion-duration-exit", value: "120ms", use: "Anything leaving: menus, selects" },
  {
    token: "--motion-duration-tooltip",
    value: "125ms",
    use: "Tooltip entrance (later tooltips are instant)",
  },
  {
    token: "--motion-duration-fast",
    value: "150ms",
    use: "Hover, color, press release, dialog exit",
  },
  { token: "--motion-duration-popover", value: "180ms", use: "Selects, menus, popovers" },
  {
    token: "--motion-duration-move",
    value: "180ms",
    use: "On-screen movement (switch thumb), with ease-in-out",
  },
  {
    token: "--motion-duration-expand",
    value: "240ms",
    use: "Collapsible opening, with ease-in-out",
  },
  {
    token: "--motion-duration-collapse",
    value: "180ms",
    use: "Collapsible closing, with ease-out",
  },
  { token: "--motion-duration-modal", value: "240ms", use: "Dialogs and their overlay" },
  { token: "--motion-duration-theme", value: "240ms", use: "Background theme cross-fade" },
  {
    token: "--motion-duration-enter",
    value: "400ms",
    use: "One-off blur-fade entrances (hero, first load). Never on navigation",
  },
  { token: "--motion-stagger", value: "40ms", use: "Delay between staggered items" },
  {
    token: "--motion-ease-out",
    value: "cubic-bezier(0.23, 1, 0.32, 1)",
    use: "Press, enter and exit. Mapped to Tailwind ease-out",
  },
  {
    token: "--motion-ease-in-out",
    value: "cubic-bezier(0.77, 0, 0.175, 1)",
    use: "Elements moving on screen",
  },
  {
    token: "--motion-ease-drawer",
    value: "cubic-bezier(0.32, 0.72, 0, 1)",
    use: "Sheets and drawers",
  },
  {
    token: "ease (Tailwind default)",
    value: "ease",
    use: "Hover and color changes. transition-colors uses it automatically",
  },
  { token: "--press-scale", value: "0.97", use: "Buttons and other button-sized targets" },
  { token: "--press-scale-icon", value: "0.94", use: "Icon buttons, checkboxes, tabs, swatches" },
]

export const ANIMATION_UTILITIES: AnimationUtility[] = [
  {
    utility: "transition-press",
    effect:
      "Pressable controls: colors ease over 150ms, scale presses with ease-out, press-in 100ms",
  },
  { utility: "animate-pop-in / -out", effect: "Selects and menus: 180ms in, 120ms out" },
  {
    utility: "animate-tooltip-in / -out",
    effect: "Tooltips: 125ms in, 80ms fade out. Entrance skipped once another tooltip is open",
  },
  { utility: "animate-dialog-in / -out", effect: "Dialogs: 240ms in, 150ms out, from the center" },
  { utility: "animate-fade-in / -out", effect: "Overlays and scrims: 240ms in, 150ms out" },
  {
    utility: "animate-sp-collapsible-down / -up",
    effect:
      "Collapsible (and Code block's collapsible option): height and opacity, 240ms ease-in-out open, 180ms ease-out close",
  },
  {
    utility: "animate-blur-in",
    effect: "One-off entrances: 400ms, 6px blur, 6px rise. Not for navigation or tab changes",
  },
]

/** Lines replayed by the blur-fade demo. */
export const BLUR_IN_LINES = [
  "Hi, I'm Sameer",
  "Passionate engineer from India.",
  "Loves to work with web and games.",
]
