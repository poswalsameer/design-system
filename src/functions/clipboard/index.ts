const timers = new WeakMap<HTMLElement, number>()

/**
 * Copies `text` and sets `data-copied` on `target` for `duration` ms, so CSS
 * can show feedback without React state. Returns false if the clipboard is
 * unavailable (insecure context, denied permission).
 */
export async function copyWithFeedback(target: HTMLElement, text: string, duration = 1600) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    return false
  }

  window.clearTimeout(timers.get(target))
  target.dataset.copied = "true"
  timers.set(
    target,
    window.setTimeout(() => {
      delete target.dataset.copied
    }, duration)
  )
  return true
}
