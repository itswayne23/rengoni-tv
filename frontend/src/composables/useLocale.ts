import { ref, computed } from 'vue'
import type { Locale } from '@/types/broadcaster'

const currentLocale = ref<Locale>('en')

export function useLocale() {
  const locale = computed(() => currentLocale.value)
  const isAssamese = computed(() => currentLocale.value === 'as')

  function setLocale(next: Locale) {
    currentLocale.value = next
  }

  function toggleLocale() {
    currentLocale.value = currentLocale.value === 'en' ? 'as' : 'en'
  }

  return {
    locale,
    isAssamese,
    setLocale,
    toggleLocale,
  }
}
