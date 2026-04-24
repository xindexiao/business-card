<script setup lang="ts">
import { ref } from 'vue'

const shareOptions = ref([
  { icon: '💬', label: '微信好友', type: 'friend' },
  { icon: '📱', label: '朋友圈', type: 'timeline' },
  { icon: '📋', label: '复制链接', type: 'link' },
  { icon: '🖼️', label: '生成海报', type: 'poster' }
])

const share = (type: string) => {
  switch (type) {
    case 'friend':
      uni.share({
        provider: 'weixin',
        scene: 'WXSceneSession',
        type: 0,
        title: '张三的电子名片',
        summary: '产品经理 | 科技有限公司',
        imageUrl: '/static/images/card-thumb.png'
      })
      break
    case 'timeline':
      uni.share({
        provider: 'weixin',
        scene: 'WXSceneTimeline',
        type: 0,
        title: '张三的电子名片',
        summary: '产品经理 | 科技有限公司'
      })
      break
    case 'link':
      uni.setClipboardData({
        data: 'https://example.com/card/123',
        success: () => {
          uni.showToast({
            title: '链接已复制',
            icon: 'success'
          })
        }
      })
      break
    case 'poster':
      uni.showToast({
        title: '海报生成中...',
        icon: 'loading'
      })
      break
  }
}
</script>

<template>
  <view class="container">
    <view class="share-card">
      <view class="card-preview">
        <view class="card-header">
          <view class="avatar">张</view>
          <view class="info">
            <text class="name">张三</text>
            <text class="title">产品经理</text>
            <text class="company">科技有限公司</text>
          </view>
        </view>
        <view class="card-footer">
          <text class="hint">长按识别小程序码，查看完整名片</text>
        </view>
      </view>
    </view>

    <view class="share-options">
      <view class="option-title">分享到</view>
      <view class="option-grid">
        <view 
          v-for="option in shareOptions" 
          :key="option.type"
          class="option-item"
          @click="share(option.type)"
        >
          <text class="option-icon">{{ option.icon }}</text>
          <text class="option-label">{{ option.label }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.container {
  padding: 40rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.share-card {
  margin-bottom: 40rpx;
}

.card-preview {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  padding: 40rpx;
  color: #fff;
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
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

.info {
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

.card-footer {
  padding-top: 30rpx;
  border-top: 1rpx solid rgba(255, 255, 255, 0.2);
}

.hint {
  font-size: 24rpx;
  opacity: 0.7;
}

.share-options {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
}

.option-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
  text-align: center;
}

.option-grid {
  display: flex;
  justify-content: space-around;
}

.option-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
}

.option-icon {
  font-size: 60rpx;
  margin-bottom: 16rpx;
}

.option-label {
  font-size: 26rpx;
  color: #666;
}
</style>
