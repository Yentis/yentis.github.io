import { SortType } from 'src/enums/sortingEnum'
import { Status } from 'src/enums/statusEnum'

export class Settings {
  openInBrowser: boolean
  darkMode: boolean
  sortedBy: SortType
  filters: Status[]

  static clone(settings: Settings): Settings {
    return new Settings(
      settings.openInBrowser,
      settings.darkMode,
      settings.sortedBy,
      settings.filters,
    )
  }

  constructor(
    openInBrowser = false,
    darkMode = false,
    sortedBy = SortType.TITLE,
    filters = Object.values(Status),
  ) {
    this.openInBrowser = openInBrowser
    this.darkMode = darkMode
    this.sortedBy = sortedBy
    this.filters = filters
  }

  equals(settings: Settings): boolean {
    return (
      this.openInBrowser === settings.openInBrowser &&
      this.darkMode === settings.darkMode &&
      this.sortedBy === settings.sortedBy &&
      this.filters === settings.filters
    )
  }
}
