import type { HookAbleFetch } from './factory'
import type { CreateWeilaApiOptions } from './types'
import { getRootUrl } from '@kvoon/utils'
import { Hookable } from 'hookable'
import { createFetch } from './factory'

import { v1Query, v2Query } from './shared'

export class WeilaApi extends Hookable {
  fetch
  v1: { fetch: HookAbleFetch }
  v2: { fetch: HookAbleFetch }

  loginTime = -1

  constructor(
    app_name: string,
    app_id: string,
    key: string,
    options?: Omit<CreateWeilaApiOptions, 'options'>,
  ) {
    super()

    this.fetch = createFetch({
      hooks: this,
      ...options,
    })

    this.v1 = {
      fetch: createFetch({
        hooks: this,
        query: () => v1Query(app_name, app_id, key),
        ...options,
        baseURL: `${getRootUrl(window.location.href)}/v1`,
      }),
    }
    this.v2 = {
      fetch: createFetch({
        hooks: this,
        query: () => v2Query(app_name, app_id, key),
        ...options,
        baseURL: `${getRootUrl(window.location.href)}/v2`,
      }),
    }
  }
}

export function isWeilaRes(res: object): boolean {
  return 'errcode' in res && 'errmsg' in res
}
