import type { Hookable } from 'hookable'

export interface WeilaRes<T = undefined> {
  data?: T

  errmsg: string
  errcode: number

  code?: number
  msg?: string
}

export interface CreateWeilaApiOptions {
  baseURL?: string
  query?: () => Record<string, any>
  hooks?: Hookable
}

export interface WeilaHooks {
  'request:prepare': () => void
  'request:error': (error: Error) => void
  'response:error': (error: Error) => void
  'auth:error': () => void
  'done': () => void
}
