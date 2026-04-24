<script setup lang="ts">
import { ref, onMounted } from 'vue'

const userInfo = ref({
  avatar: '',
  nickname: '微信用户',
  phone: '',
  type: 'personal'
})

onMounted(() => {
  // 获取用户信息
  const stored = uni.getStorageSync('userInfo')
  if (stored) {
    userInfo.value = stored
  }
})

const login = () => {
  uni.getUserProfile({
    desc: '用于完善用户资料',
    success: (res) => {
      userInfo.value = {
        ...userInfo.value,
        avatar: res.userInfo.avatarUrl,
        nickname: res.userInfo.nickName
      }
      uni.setStorageSync('userInfo', userInfo.value)
    }
  })
}

const goToMyCards = () => {
  uni.switchTab({
    url: '/pages/cards/cards'
  })
}

const goToBackup = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const goToSettings = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}
</script>

<template>
  <view class="container">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view class="user-info" @click="login">
        <image 
          class="avatar"
          :src="userInfo.avatar || '/static/images/default-avatar.png'"
          mode="aspectFill"
        />
        <view class="user-detail">
          <text class="nickname">{{ userInfo.nickname }}</text>
          <text class="user-type">{{ userInfo.type === 'personal' ? '个人用户' : '企业用户' }}</text>
        </view>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-list">
      <view class="menu-item" @click="goToMyCards">
        <text class="menu-icon">📇</text>
        <text class="menu-text">我的名片</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="goToBackup">
        <text class="menu-icon">☁️</text>
        <text class="menu-text">备份与恢复</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="goToSettings">
        <text class="menu-icon">📊</text>
        <text class="menu-text">操作记录</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="goToSettings">
        <text class="menu-icon">⚙️</text>
        <text class="menu-text">设置</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="goToSettings">
        <text class="menu-icon">❓</text>
        <text class="menu-text">帮助与反馈</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 版本信息 -->
    <view class="version">
      版本 1.0.0
    </view>
  </view>
</template>

<style scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.user-card {
  background: linear-gradient(135deg, #07c160, #10b981);
  padding: 60rpx 40rpx;
}

.user-info {
  display: flex;
  align-items: center;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.3);
  margin-right: 30rpx;
}

.user-detail {
  flex: 1;
}

.nickname {
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
  display: block;
}

.user-type {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
  display: block;
  margin-top: 10rpx;
}

.menu-list {
  background-color: #fff;
  margin-top: 20rpx;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}

.menu-arrow {
  font-size: 28rpx;
  color: #999;
}

.version {
  text-align: center;
  padding: 40rpx;
  font-size: 24rpx;
  color: #999;
}
</style>
