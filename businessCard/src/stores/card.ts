import { defineStore } from 'pinia'
import { ref } from 'vue'
import { cardApi } from '@/api'

export const useCardStore = defineStore('card', () => {
  // State
  const cardList = ref<any[]>([])
  const currentCard = ref<any>(null)
  const loading = ref(false)
  const categories = ref<any[]>([])

  // Actions
  const fetchCardList = async (params?: any) => {
    loading.value = true
    try {
      const res: any = await cardApi.getList(params)
      cardList.value = res.data?.records || []
      return cardList.value
    } catch (error) {
      console.error('获取名片列表失败:', error)
      return []
    } finally {
      loading.value = false
    }
  }

  const fetchCardDetail = async (id: number) => {
    try {
      const res: any = await cardApi.getDetail(id)
      currentCard.value = res.data
      return res.data
    } catch (error) {
      console.error('获取名片详情失败:', error)
      return null
    }
  }

  const createCard = async (data: any) => {
    try {
      const res: any = await cardApi.create(data)
      uni.showToast({ title: '保存成功', icon: 'success' })
      return res.data
    } catch (error) {
      uni.showToast({ title: '保存失败', icon: 'none' })
      return null
    }
  }

  const updateCard = async (id: number, data: any) => {
    try {
      const res: any = await cardApi.update(id, data)
      uni.showToast({ title: '更新成功', icon: 'success' })
      return res.data
    } catch (error) {
      uni.showToast({ title: '更新失败', icon: 'none' })
      return null
    }
  }

  const deleteCard = async (id: number) => {
    try {
      await cardApi.delete(id)
      uni.showToast({ title: '删除成功', icon: 'success' })
      // 从列表中移除
      cardList.value = cardList.value.filter(card => card.id !== id)
      return true
    } catch (error) {
      uni.showToast({ title: '删除失败', icon: 'none' })
      return false
    }
  }

  const recognizeCard = async (filePath: string) => {
    try {
      uni.showLoading({ title: '识别中...' })
      const res: any = await cardApi.recognize(filePath)
      uni.hideLoading()
      return res.data
    } catch (error) {
      uni.hideLoading()
      uni.showToast({ title: '识别失败', icon: 'none' })
      return null
    }
  }

  const fetchCategories = async () => {
    try {
      const res: any = await cardApi.getList()
      categories.value = res.data || []
      return categories.value
    } catch (error) {
      return []
    }
  }

  return {
    cardList,
    currentCard,
    loading,
    categories,
    fetchCardList,
    fetchCardDetail,
    createCard,
    updateCard,
    deleteCard,
    recognizeCard,
    fetchCategories
  }
})
