/** Restarts every CSS animation inside `element`, so an entrance can be replayed. */
export function replayAnimations(element: Element) {
  element.getAnimations({ subtree: true }).forEach((animation) => {
    animation.cancel()
    animation.play()
  })
}
