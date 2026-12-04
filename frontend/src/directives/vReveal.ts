import type { Directive } from 'vue'

interface RevealBindingValue {
  delay?: number
  variant?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'bounce'
}

export const vReveal: Directive<HTMLElement, RevealBindingValue | undefined> = {
  mounted(el, binding) {
    const variant = binding.value?.variant ?? 'up'
    const delay = binding.value?.delay ?? 0

    el.classList.add('reveal', `reveal-${variant}`)
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(el)
  },
}
