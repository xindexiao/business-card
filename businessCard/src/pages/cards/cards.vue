<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { cardApi } from '@/api'

const cardList = ref([])
const isLoading = ref(false)

onMounted(() => {
  loadCards()
})

const loadCards = async () => {
  isLoading.value = true
  try {
    const res: any = await cardApi.getList()
    if (res.code === 200) {
      cardList.value = res.data?.records || []
    }
  } catch (error) {
    console.error('加载名片失败:', error)
    uni.showToast({
      title: '加载失败',
      icon: 'none'
    })
  } finally {
    isLoading.value = false
  }
}

const goToDetail = (id: number) => {
  uni.navigateTo({
    url: `/pages/card-detail/card-detail?id=${id}`
  })
}

const onPullDownRefresh = () => {
  loadCards()
  uni.stopPullDownRefresh()
}
</script>

<template>
  <view class="container">
    <view class="filter-bar">
      <view class="filter-item active">全部</view>
      <view class="filter-item">企业</view>
      <view class="filter-item">重要</view>
      <view class="filter-item">待跟进</view>
    </view>

    <view class="card-list">
      <view 
        v-for="card in cardList" 
        :key="card.id"
        class="card-item"
        @click="goToDetail(card.id)"
      >
        <view class="card-header">
          <view class="avatar">{{ card.name.charAt(0) }}</view>
          <view class="card-info">
            <text class="name">{{ card.name }}</text>
            <text class="title">{{ card.title }}</text>
          </view>
        </view>
        <view class="card-body">
          <text class="company">🏢 {{ card.company }}</text>
          <text class="phone">📞 {{ card.phone }}</text>
        </view>
      </view>
    </view>

    <view v-if="cardList.length === 0 && !isLoading" class="empty-state">
      <text class="empty-icon">📭</text>
      <text class="empty-text">暂无名片</text>
    </view>
  </view>
</template>

<style scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.filter-bar {
  display: flex;
  background-color: #fff;
  padding: 20rpx;
  gap: 20rpx;
  border-bottom: 1rpx solid #eee;
}

.filter-item {
  padding: 10rpx 30rpx;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #666;
  background-color: #f5f5f5;
}

.filter-item.active {
  background-color: #07c160;
  color: #fff;
}

.card-list {
  padding: 20rpx;
}

.card-item {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #07c160, #10b981);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: bold;
  margin-right: 20rpx;
}

.card-info {
  flex: 1;
}

.name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.title {
  font-size: 26rpx;
  color: #666;
  display: block;
  margin-top: 6rpx;
}

.card-body {
  padding-left: 100rpx;
}

.company, .phone {
  font-size: 26rpx;
  color: #666;
  display: block;
  margin-bottom: 10rpx;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}
</style>
