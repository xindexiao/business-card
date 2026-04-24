import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref(uni.getStorageSync('token') || '')
  const userInfo = ref(uni.getStorageSync('userInfo') || {})
  const isLoggedIn = computed(() => !!token.value)

  // Actions
  const setToken = (newToken: string) => {
    token.value = newToken
    uni.setStorageSync('token', newToken)
  }

  const setUserInfo = (info: any) => {
    userInfo.value = info
    uni.setStorageSync('userInfo', info)
  }

  const clearUserInfo = () => {
    token.value = ''
    userInfo.value = {}
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
  }

  const login = async (code: string, userProfile?: any) => {
    try {
      // TODO: 调用登录API
      const mockToken = 'mock_token_' + Date.now()
      const mockUserInfo = {
        id: 1,
        nickname: userProfile?.nickName || '微信用户',
        avatar: userProfile?.avatarUrl || '',
        userType: 1
      }
      
      setToken(mockToken)
      setUserInfo(mockUserInfo)
      
      return { success: true }
    } catch (error) {
      return { success: false, error }
    }
  }

  const logout = () => {
    clearUserInfo()
    uni.showToast({ title: '已退出登录', icon: 'success' })
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    setToken,
    setUserInfo,
    clearUserInfo,
    login,
    logout
  }
})
