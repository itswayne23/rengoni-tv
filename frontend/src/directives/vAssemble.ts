import type { Directive } from 'vue'

interface TrackedItem {
  el: HTMLElement
  index: number
}

const tracked = new Set<TrackedItem>()
let rafId: number | null = null
let listening = false

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function getColumnDirection(index: number, width: number): number {
  if (width >= 1024) {
    const col = index % 3
    if (col === 0) return -1
    if (col === 2) return 1
    return 0
  }
  if (width >= 640) {
    return index % 2 === 0 ? -1 : 1
  }
  return index % 2 === 0 ? -0.6 : 0.6
}

function updateAll() {
  rafId = null
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const vh = window.innerHeight || 800
  const vw = window.innerWidth || 1280

  for (const item of tracked) {
    const { el, index } = item
    if (reduced) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      continue
    }

    const rect = el.getBoundingClientRect()
    const dirX = getColumnDirection(index, vw)

    // Entering from bottom (0 -> 1 as card enters viewport)
    const enterRaw = clamp((vh + 60 - rect.top) / (vh * 0.36), 0, 1)
    const enter = easeOutCubic(enterRaw)

    // Exiting above top (1 -> 0 as card leaves top of viewport)
    const exitRaw = clamp((rect.bottom + 30) / (vh * 0.25), 0, 1)
    const exit = easeOutCubic(exitRaw)

    if (enter < 1 && rect.top > vh * 0.5) {
      const inv = 1 - enter
      const tx = dirX * 92 * inv
      const ty = 44 * inv
      const rot = dirX * 4.2 * inv
      const scale = 0.88 + 0.12 * enter
      el.style.opacity = (0.12 + 0.88 * enter).toFixed(3)
      el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
    } else if (exit < 1 && rect.bottom < vh * 0.5) {
      const inv = 1 - exit
      const tx = dirX * 104 * inv
      const ty = -34 * inv
      const rot = -dirX * 4.2 * inv
      const scale = 0.88 + 0.12 * exit
      el.style.opacity = (0.08 + 0.92 * exit).toFixed(3)
      el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
    } else {
      el.style.opacity = '1'
      el.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg) scale(1)'
    }
  }
}

function scheduleUpdate() {
  if (rafId !== null) return
  rafId = requestAnimationFrame(updateAll)
}

function ensureListeners() {
  if (listening) return
  listening = true
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
}

function cleanupListeners() {
  if (tracked.size > 0 || !listening) return
  listening = false
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

const elToItem = new WeakMap<HTMLElement, TrackedItem>()

export const vAssemble: Directive<HTMLElement, number> = {
  mounted(el, binding) {
    el.style.willChange = 'transform, opacity'
    const item: TrackedItem = { el, index: binding.value ?? 0 }
    elToItem.set(el, item)
    tracked.add(item)
    ensureListeners()
    scheduleUpdate()
  },
  updated(el, binding) {
    const item = elToItem.get(el)
    if (item) {
      item.index = binding.value ?? 0
    }
    scheduleUpdate()
  },
  unmounted(el) {
    const item = elToItem.get(el)
    if (item) {
      tracked.delete(item)
      elToItem.delete(el)
    }
    cleanupListeners()
  },
}
