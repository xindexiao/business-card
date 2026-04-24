<script setup lang="ts">
import { ref } from 'vue'

const searchKeyword = ref('')

const goToScan = () => {
  uni.navigateTo({
    url: '/pages/scan/scan'
  })
}

const goToCards = () => {
  uni.switchTab({
    url: '/pages/cards/cards'
  })
}

const onSearch = () => {
  if (searchKeyword.value.trim()) {
    uni.navigateTo({
      url: `/pages/cards/cards?keyword=${encodeURIComponent(searchKeyword.value)}`
    })
  }
}
</script>

<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <input 
        v-model="searchKeyword"
        class="search-input"
        placeholder="搜索姓名、企业、职位..."
        @confirm="onSearch"
      />
      <text class="search-icon">🔍</text>
    </view>

    <!-- 核心功能区 -->
    <view class="core-functions">
      <view class="function-card primary" @click="goToScan">
        <text class="function-icon">📷</text>
        <text class="function-title">拍照识别</text>
        <text class="function-desc">拍摄名片自动识别</text>
      </view>
      
      <view class="function-card secondary" @click="goToScan">
        <text class="function-icon">🖼️</text>
        <text class="function-title">相册上传</text>
        <text class="function-desc">从相册选择名片</text>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="quick-access">
      <view class="section-title">快捷入口</view>
      <view class="quick-grid">
        <view class="quick-item" @click="goToCards">
          <text class="quick-icon">📇</text>
          <text class="quick-label">名片夹</text>
        </view>
        <view class="quick-item">
          <text class="quick-icon">📤</text>
          <text class="quick-label">批量导出</text>
        </view>
        <view class="quick-item">
          <text class="quick-icon">☁️</text>
          <text class="quick-label">数据备份</text>
        </view>
        <view class="quick-item">
          <text class="quick-icon">⚙️</text>
          <text class="quick-label">设置</text>
        </view>
      </view>
    </view>

    <!-- 最近名片 -->
    <view class="recent-cards">
      <view class="section-header">
        <text class="section-title">最近添加</text>
        <text class="more" @click="goToCards">查看更多 ></text>
      </view>
      <view class="empty-state">
        <text class="empty-icon">📭</text>
        <text class="empty-text">暂无名片，快去识别第一张吧！</text>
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

.search-bar {
  display: flex;
  align-items: center;
  background-color: #fff;
  border-radius: 40rpx;
  padding: 20rpx 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.search-icon {
  font-size: 32rpx;
  margin-left: 20rpx;
}

.core-functions {
  display: flex;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.function-card {
  flex: 1;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  text-align: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.function-card.primary {
  background: linear-gradient(135deg, #07c160, #10b981);
  color: #fff;
}

.function-card.secondary {
  background: linear-gradient(135deg, #1989fa, #3b82f6);
  color: #fff;
}

.function-icon {
  font-size: 60rpx;
  display: block;
  margin-bottom: 20rpx;
}

.function-title {
  font-size: 32rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 10rpx;
}

.function-desc {
  font-size: 24rpx;
  opacity: 0.9;
}

.quick-access {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.quick-grid {
  display: flex;
  justify-content: space-around;
}

.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
}

.quick-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.quick-label {
  font-size: 26rpx;
  color: #666;
}

.recent-cards {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.more {
  font-size: 26rpx;
  color: #07c160;
}

.empty-state {
  text-align: center;
  padding: 60rpx 0;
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
