import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosError } from 'axios'
import { ElMessage } from 'element-plus'

import type { ApiResponse } from '@/types'

type SuccessCode = string | number

export interface HttpRequestConfig extends AxiosRequestConfig {
  /**
   * 是否跳过鉴权（不自动附带 Authorization）
   */
  noAuth?: boolean
  /**
   * token 的 key（默认 `accessToken`）
   */
  tokenKey?: string
  /**
   * 手动传入 token（优先级高于 localStorage）
   */
  token?: string | null
  /**
   * 是否返回原始响应 data（跳过 ApiResponse 解包）
   */
  raw?: boolean
  /**
   * 成功 code 列表（默认包含 `0/200/SUCCESS`）
   */
  successCodes?: SuccessCode[]
  /**
   * 是否在失败时弹出提示（默认 false）
   */
  showError?: boolean
}

export class HttpError extends Error {
  code?: string
  status?: number
  raw?: unknown

  constructor(message: string, opts?: { code?: string; status?: number; raw?: unknown }) {
    super(message)
    this.name = 'HttpError'
    this.code = opts?.code
    this.status = opts?.status
    this.raw = opts?.raw
  }
}

const DEFAULT_TOKEN_KEY = 'accessToken'
const DEFAULT_TIMEOUT_MS = 15000
const DEFAULT_SUCCESS_CODES: SuccessCode[] = ['0', 0, '200', 200, 'SUCCESS']

function toStringCode(v: unknown): string {
  if (v === null || v === undefined) return ''
  return typeof v === 'string' ? v : String(v)
}

function safeGetToken(tokenKey: string): string | null {
  if (typeof localStorage === 'undefined') return null
  try {
    return localStorage.getItem(tokenKey)
  } catch {
    return null
  }
}

function isApiResponse<T>(v: unknown): v is ApiResponse<T> {
  if (!v || typeof v !== 'object') return false
  const obj = v as Record<string, unknown>
  return 'code' in obj && 'data' in obj
}

function normalizeSuccessCodes(successCodes?: SuccessCode[]): string[] {
  const arr =
    (successCodes && successCodes.length > 0 ? successCodes : DEFAULT_SUCCESS_CODES) ??
    DEFAULT_SUCCESS_CODES
  return arr.map((c) => toStringCode(c))
}

function getErrorMessageFromApiResponse(data: ApiResponse<unknown>): string {
  return data.message ?? data.resultDesc ?? '请求失败'
}

function unwrapApiResponse<T>(data: unknown, cfg: HttpRequestConfig): T {
  if (!isApiResponse<T>(data)) return data as T

  const okCodes = normalizeSuccessCodes(cfg.successCodes)
  const code = toStringCode(data.code)
  if (okCodes.includes(code)) {
    return data.data as T
  }

  throw new HttpError(getErrorMessageFromApiResponse(data), { code, raw: data })
}

function unwrapErrorMessage(err: unknown): string {
  if (err instanceof HttpError) return err.message
  const axiosErr = err as AxiosError<unknown>
  if (axiosErr?.response?.data) {
    // 后端如果返回了 ApiResponse，可以尽量从中读出 message
    const d = axiosErr.response.data as Partial<ApiResponse<unknown>>
    return d.message ?? d.resultDesc ?? `请求失败（HTTP ${axiosErr.response.status}）`
  }
  return axiosErr?.message ?? '网络错误'
}

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: (() => {
    const raw = import.meta.env.VITE_API_TIMEOUT
    const n = raw ? Number(raw) : NaN
    return Number.isFinite(n) && n > 0 ? n : DEFAULT_TIMEOUT_MS
  })(),
  withCredentials: true,
})

axiosInstance.interceptors.request.use((config) => {
  const cfg = config as HttpRequestConfig
  if (cfg.noAuth) return config

  const tokenKey = cfg.tokenKey ?? DEFAULT_TOKEN_KEY
  const token = cfg.token ?? safeGetToken(tokenKey)
  if (token) {
    config.headers = config.headers ?? {}
    // 保证 headers 的类型在不同 axios 版本下都能工作
    ;(config.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }
  return config
})

async function request<T>(config: HttpRequestConfig): Promise<T> {
  const showError = config.showError ?? false
  const raw = config.raw ?? false

  try {
    const resp = await axiosInstance.request(config)
    if (raw) return resp.data as T
    return unwrapApiResponse<T>(resp.data, config)
  } catch (err) {
    const msg = unwrapErrorMessage(err)
    if (showError) ElMessage.error(msg)

    // 统一抛出 HttpError（如果已经是就保持不变）
    if (err instanceof HttpError) throw err

    const axiosErr = err as AxiosError<unknown>
    const status = axiosErr.response?.status
    throw new HttpError(msg, { status, raw: axiosErr.response?.data ?? err })
  }
}

export const http = {
  request,
  get<T>(url: string, params?: Record<string, unknown>, config?: HttpRequestConfig): Promise<T> {
    return request<T>({
      ...config,
      url,
      method: 'GET',
      params,
    })
  },
  post<T>(url: string, data?: unknown, config?: HttpRequestConfig): Promise<T> {
    return request<T>({
      ...config,
      url,
      method: 'POST',
      data,
    })
  },
  put<T>(url: string, data?: unknown, config?: HttpRequestConfig): Promise<T> {
    return request<T>({
      ...config,
      url,
      method: 'PUT',
      data,
    })
  },
  delete<T>(url: string, params?: Record<string, unknown>, config?: HttpRequestConfig): Promise<T> {
    return request<T>({
      ...config,
      url,
      method: 'DELETE',
      params,
    })
  },
}
