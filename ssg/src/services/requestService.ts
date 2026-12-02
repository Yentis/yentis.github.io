import type BaseRequest from 'src/classes/requests/baseRequest'
import BrowserRequest from 'src/classes/requests/browserRequest'

export let requestHandler: BaseRequest
export const COOKIE_NAMES = ['cf_clearance', '__ddg1', '__ddg2', '__ddgid', '__ddgmark', '__st', 'MD-Edge-ID']

export function init(): void {
  requestHandler = new BrowserRequest()
}
