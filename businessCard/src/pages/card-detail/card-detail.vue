<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCardStore } from '@/stores/card'

const cardStore = useCardStore()
const cardId = ref('')
const cardInfo = ref<any>({})

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  cardId.value = currentPage.options?.id || ''
  if (cardId.value) {
    loadCardDetail()
  }
})

const loadCardDetail = async () => {
  const result = await cardStore.fetchCardDetail(Number(cardId.value))
  if (result) {
    cardInfo.value = result
  }
}

const makeCall = () => {
  if (cardInfo.value.phone) {
    uni.makePhoneCall({
      phoneNumber: cardInfo.value.phone
    })
  }
}

const sendEmail = () => {
  if (cardInfo.value.email) {
    uni.setClipboardData({
      data: cardInfo.value.email,
      success: () => {
        uni.showToast({ title: '邮箱已复制', icon: 'success' })
      }
    })
  }
}

const openWebsite = () => {
  if (cardInfo.value.website) {
    uni.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent(cardInfo.value.website)}`
    })
  }
}

const shareCard = () => {
  uni.navigateTo({
    url: `/pages/share/share?id=${cardId.value}`
  })
}

const editCard = () => {
  uni.navigateTo({
    url: `/pages/card-edit/card-edit?id=${cardId.value}`
  })
}

const deleteCard = () => {
  uni.showModal({
    title: '确认删除',
    content: '删除后无法恢复，是否继续？',
    confirmColor: '#ff4d4f',
    success: (res: any) => {
      if (res.confirm) {
        cardStore.deleteCard(Number(cardId.value)).then(() => {
          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
        })
      }
    }
  })
}

const copyInfo = (field: string, label: string) => {
  if (cardInfo.value[field]) {
    uni.setClipboardData({
      data: cardInfo.value[field],
      success: () => {
        uni.showToast({ title: `${label}已复制`, icon: 'success' })
      }
    })
  }
}
</script>

<template>
  <view class="container">
    <!-- 名片卡片 -->
    <view class="card-preview">
      <view class="card-header">
        <view class="avatar">{{ cardInfo.name?.charAt(0) || '?' }}</view>
        <view class="basic-info">
          <text class="name">{{ cardInfo.name || '未命名' }}</text>
          <text v-if="cardInfo.title" class="title">{{ cardInfo.title }}</text>
          <text v-if="cardInfo.company" class="company">{{ cardInfo.company }}</text>
        </view>
      </view>
    </view>

    <!-- 详细信息 -->
    <view class="detail-section">
      <view class="section-title">联系信息</view>
      
      <view class="info-list">
        <view v-if="cardInfo.phone" class="info-row" @click="makeCall">
          <view class="info-left">
            <text class="info-icon">📞</text>
            <view class="info-content">
              <text class="info-label">电话</text>
              <text class="info-value">{{ cardInfo.phone }}</text>
            </view>
          </view>
          <text class="info-action">拨打</text>
        </view>
        
        <view v-if="cardInfo.email" class="info-row" @click="sendEmail">
          <view class="info-left">
            <text class="info-icon">📧</text>
            <view class="info-content">
              <text class="info-label">邮箱</text>
              <text class="info-value">{{ cardInfo.email }}</text>
            </view>
          </view>
          <text class="info-action">复制</text>
        </view>
        
        <view v-if="cardInfo.address" class="info-row" @click="copyInfo('address', '地址')">
          <view class="info-left">
            <text class="info-icon">📍</text>
            <view class="info-content">
              <text class="info-label">地址</text>
              <text class="info-value">{{ cardInfo.address }}</text>
            </view>
          </view>
          <text class="info-action">复制</text>
        </view>
        
        <view v-if="cardInfo.website" class="info-row" @click="openWebsite">
          <view class="info-left">
            <text class="info-icon">🌐</text>
            <view class="info-content">
              <text class="info-label">网址</text>
              <text class="info-value">{{ cardInfo.website }}</text>
            </view>
          </view>
          <text class="info-action">访问</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-section">
      <view class="action-grid">
        <view class="action-item" @click="editCard">
          <text class="action-icon">✏️</text>
          <text class="action-label">编辑</text>
        </view>
        
        <view class="action-item" @click="shareCard">
          <text class="action-icon">📤</text>
          <text class="action-label">分享</text>
        </view>
        
        <view class="action-item" @click="copyInfo('name', '姓名')">
          <text class="action-icon">📋</text>
          <text class="action-label">复制</text>
        </view>
        
        <view class="action-item delete" @click="deleteCard">
          <text class="action-icon">🗑️</text>
          <text class="action-label">删除</text>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.card-preview {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 20rpx;
  color: #fff;
}

.card-header {
  display: flex;
  align-items: center;
}

.avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  font-weight: bold;
  margin-right: 30rpx;
}

.basic-info {
  flex: 1;
}

.name {
  font-size: 40rpx;
  font-weight: bold;
  display: block;
}

.title {
  font-size: 28rpx;
  opacity: 0.9;
  display: block;
  margin-top: 8rpx;
}

.company {
  font-size: 26rpx;
  opacity: 0.8;
  display: block;
  margin-top: 8rpx;
}

.detail-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.info-list {
  display: flex;
  flex-direction: column;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.info-row:last-child {
  border-bottom: none;
}

.info-left {
  display: flex;
  align-items: center;
  flex: 1;
}

.info-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.info-content {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 4rpx;
}

.info-value {
  font-size: 28rpx;
  color: #333;
}

.info-action {
  font-size: 26rpx;
  color: #07c160;
  padding: 8rpx 20rpx;
  background-color: #f0fff4;
  border-radius: 8rpx;
}

.action-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.action-grid {
  display: flex;
  justify-content: space-around;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
}

.action-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.action-label {
  font-size: 26rpx;
  color: #666;
}

.action-item.delete .action-label {
  color: #ff4d4f;
}
</style>
