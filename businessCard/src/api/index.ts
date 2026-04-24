// API基础配置
// 在H5环境中使用相对路径，让Vite代理处理跨域
// 在小程序环境中使用完整URL
const BASE_URL = import.meta.env.VITE_APP_BASE_URL || '/api/v1'

// 请求拦截
const request = (options: any) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token')
    
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res: any) => {
        if (res.statusCode === 200) {
          if (res.data.code === 200) {
            resolve(res.data)
          } else {
            uni.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            })
            reject(res.data)
          }
        } else if (res.statusCode === 401) {
          uni.showToast({
            title: '登录已过期，请重新登录',
            icon: 'none'
          })
          uni.navigateTo({ url: '/pages/login/login' })
          reject(res)
        } else {
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          })
          reject(res)
        }
      },
      fail: (err: any) => {
        uni.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

// 认证相关API
export const authApi = {
  login: (code: string, userInfo?: any) => {
    return request({
      url: '/auth/login',
      method: 'POST',
      data: { code, ...userInfo }
    })
  }
}

// 名片相关API
export const cardApi = {
  recognize: (filePath: string) => {
    return new Promise((resolve, reject) => {
      uni.uploadFile({
        url: BASE_URL + '/card/recognize',
        filePath,
        name: 'file',
        header: {
          'Authorization': `Bearer ${uni.getStorageSync('token')}`
        },
        success: (res: any) => {
          const data = JSON.parse(res.data)
          if (data.code === 200) {
            resolve(data)
          } else {
            reject(data)
          }
        },
        fail: reject
      })
    })
  },
  
  create: (data: any) => request({ url: '/card', method: 'POST', data }),
  update: (id: number, data: any) => request({ url: `/card/${id}`, method: 'PUT', data }),
  delete: (id: number) => request({ url: `/card/${id}`, method: 'DELETE' }),
  getDetail: (id: number) => request({ url: `/card/${id}` }),
  getList: (params?: any) => request({ url: '/card/list', data: params })
}

// 分类相关API
export const categoryApi = {
  create: (name: string) => request({ url: '/category', method: 'POST', data: { name } }),
  delete: (id: number) => request({ url: `/category/${id}`, method: 'DELETE' }),
  getList: () => request({ url: '/category/list' })
}

// 导出相关API
export const exportApi = {
  exportVCard: (cardIds: number[]) => request({ url: '/export/vcard', data: { cardIds } }),
  exportExcel: (cardIds: number[]) => request({ url: '/export/excel', data: { cardIds } })
}

// 备份相关API
export const backupApi = {
  create: () => request({ url: '/backup', method: 'POST' }),
  getList: () => request({ url: '/backup/list' }),
  restore: (backupId: number) => request({ url: '/backup/restore', method: 'POST', data: { backupId } })
}

export default request
