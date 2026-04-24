<script setup lang="ts">
import { ref } from 'vue'

const isScanning = ref(false)
const scanResult = ref(null)

const chooseImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      const tempFilePath = res.tempFilePaths[0]
      uploadAndRecognize(tempFilePath)
    }
  })
}

const uploadAndRecognize = (filePath: string) => {
  isScanning.value = true
  
  uni.uploadFile({
    url: 'http://localhost:8080/api/v1/card/recognize',
    filePath: filePath,
    name: 'file',
    success: (res) => {
      isScanning.value = false
      const data = JSON.parse(res.data)
      if (data.code === 200) {
        scanResult.value = data.data
        uni.showToast({
          title: '识别成功',
          icon: 'success'
        })
      } else {
        uni.showToast({
          title: data.message || '识别失败',
          icon: 'none'
        })
      }
    },
    fail: () => {
      isScanning.value = false
      uni.showToast({
        title: '上传失败',
        icon: 'none'
      })
    }
  })
}

const saveCard = () => {
  if (scanResult.value) {
    uni.showToast({
      title: '保存成功',
      icon: 'success'
    })
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  }
}

const reScan = () => {
  scanResult.value = null
  chooseImage()
}
</script>

<template>
  <view class="container">
    <view v-if="!scanResult && !isScanning" class="upload-area" @click="chooseImage">
      <text class="upload-icon">📷</text>
      <text class="upload-text">点击拍照或选择相册</text>
      <text class="upload-hint">支持 JPG、PNG、PDF 格式</text>
    </view>

    <view v-if="isScanning" class="scanning">
      <view class="loading-spinner"></view>
      <text class="scanning-text">正在识别名片信息...</text>
      <text class="scanning-hint">请稍候，AI正在分析</text>
    </view>

    <view v-if="scanResult" class="result">
      <view class="result-title">识别结果</view>
      
      <view class="info-list">
        <view class="info-item">
          <text class="info-label">姓名</text>
          <input class="info-input" :value="scanResult.name" placeholder="请输入姓名" />
        </view>
        <view class="info-item">
          <text class="info-label">职位</text>
          <input class="info-input" :value="scanResult.title" placeholder="请输入职位" />
        </view>
        <view class="info-item">
          <text class="info-label">企业</text>
          <input class="info-input" :value="scanResult.company" placeholder="请输入企业名称" />
        </view>
        <view class="info-item">
          <text class="info-label">电话</text>
          <input class="info-input" :value="scanResult.phone" placeholder="请输入电话" />
        </view>
        <view class="info-item">
          <text class="info-label">邮箱</text>
          <input class="info-input" :value="scanResult.email" placeholder="请输入邮箱" />
        </view>
      </view>

      <view class="action-buttons">
        <button class="btn btn-primary" @click="saveCard">确认保存</button>
        <button class="btn btn-secondary" @click="reScan">重新识别</button>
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

.upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 100rpx 60rpx;
  border: 2rpx dashed #ddd;
}

.upload-icon {
  font-size: 100rpx;
  margin-bottom: 30rpx;
}

.upload-text {
  font-size: 32rpx;
  color: #333;
  margin-bottom: 20rpx;
}

.upload-hint {
  font-size: 26rpx;
  color: #999;
}

.scanning {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 60rpx;
}

.loading-spinner {
  width: 80rpx;
  height: 80rpx;
  border: 6rpx solid #f3f3f3;
  border-top: 6rpx solid #07c160;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 30rpx;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.scanning-text {
  font-size: 32rpx;
  color: #333;
  margin-bottom: 20rpx;
}

.scanning-hint {
  font-size: 26rpx;
  color: #999;
}

.result {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
}

.result-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 40rpx;
  text-align: center;
}

.info-list {
  margin-bottom: 40rpx;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
  border-bottom: 1rpx solid #eee;
  padding-bottom: 20rpx;
}

.info-label {
  width: 120rpx;
  font-size: 28rpx;
  color: #666;
  flex-shrink: 0;
}

.info-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  margin-left: 20rpx;
}

.action-buttons {
  display: flex;
  gap: 20rpx;
}

.btn {
  flex: 1;
  padding: 30rpx 0;
  border-radius: 10rpx;
  font-size: 30rpx;
  text-align: center;
  border: none;
}

.btn-primary {
  background-color: #07c160;
  color: #fff;
}

.btn-secondary {
  background-color: #f2f2f2;
  color: #666;
}
</style>
