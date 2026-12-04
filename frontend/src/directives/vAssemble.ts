import type { Directive } from 'vue'

/**
 * Bidirectional staggered focus-wave directive (inspired by Linear / Apple / Awwwards grids).
 * - Entering viewport: cards glide into crisp focus in a left-to-right column stagger (0ms, 85ms, 170ms).
 * - Exiting viewport: cards softly recede based on exit direction (above vs below) so scrolling
 *   back in either direction replays a smooth, jitter-free wave.
 */
const observerMap = new WeakMap<HTMLElement, IntersectionObserver>()

export const vAssemble: Directive<HTMLElement, number> = {
  mounted(el, binding) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      el.style.filter = 'none'
      return
    }

    const index = binding.value ?? 0
    const col = index % 3
    const delayMs = col * 85

    el.style.willChange = 'transform, opacity, filter'
    el.style.transition = [
      `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      `transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      `filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
    ].join(', ')

    // Initial below-fold state
    el.style.opacity = '0'
    el.style.transform = 'translate3d(0, 34px, 0) scale(0.95)'
    el.style.filter = 'blur(5px)'

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.style.opacity = '1'
            el.style.transform = 'translate3d(0, 0, 0) scale(1)'
            el.style.filter = 'blur(0px)'
          } else {
            // Determine if element exited above or below viewport
            const goingUpOutTop = entry.boundingClientRect.top < 0
            el.style.opacity = '0'
            el.style.filter = 'blur(4px)'
            el.style.transform = goingUpOutTop
              ? 'translate3d(0, -24px, 0) scale(0.96)'
              : 'translate3d(0, 34px, 0) scale(0.95)'
          }
        }
      },
      {
        threshold: [0.06],
        rootMargin: '40px 0px 40px 0px',
      },
    )

    observer.observe(el)
    observerMap.set(el, observer)
  },
  unmounted(el) {
    const observer = observerMap.get(el)
    if (observer) {
      observer.disconnect()
      observerMap.delete(el)
    }
  },
}
