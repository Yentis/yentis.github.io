import { openURL } from 'quasar'
import { stateManager } from 'src/store/store-reader'
import { useSubscription } from '@vueuse/rxjs'

export function useAppUrlNavigation(): void {
  const { urlNavigation$ } = stateManager

  useSubscription(
    urlNavigation$.subscribe((urlNavigation) => {
      if (!urlNavigation) return
      openURL(urlNavigation.url)
    }),
  )
}
