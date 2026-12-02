import type { NotifyOptions } from '../classes/notifyOptions'
import { Settings } from '../classes/settings'
import type { UrlNavigation } from '../classes/urlNavigation'
import { BehaviorSubject } from 'rxjs'

class StateManager {
  urlNavigation$ = new BehaviorSubject<UrlNavigation | undefined>(undefined)
  notification$ = new BehaviorSubject<NotifyOptions | undefined>(undefined)
  errors$ = new BehaviorSubject<NotifyOptions[]>([])
  mobileView$ = new BehaviorSubject(false)
  settings$ = new BehaviorSubject(new Settings())

  addError = (error: NotifyOptions): void => {
    this.errors$.value.push(error)
    this.errors$.next(this.errors$.value)
  }
}

export const stateManager = new StateManager()
