export interface ApiResponse<T = unknown> {
  code: string
  message?: string
  resultDesc?: string
  data: T
}

export interface PageData<T> {
  list: T[]
  total: number
}

export interface PageResponse<T> {
  list: T[]
  total: number
  pageNum: number
  pageSize: number
}

export interface PageParams {
  pageNum: number
  pageSize: number
}
