<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 当前激活的菜单项
const active = computed(() => route.path)

// 菜单项配置
const menuItems = [
  {
    path: '/',
    name: 'home',
    label: '首页',
    icon: 'home-o',
  },
  {
    path: '/category',
    name: 'category',
    label: '分类',
    icon: 'apps-o',
  },
  {
    path: '/cart',
    name: 'cart',
    label: '购物车',
    icon: 'shopping-cart-o',
  },
  {
    path: '/profile',
    name: 'profile',
    label: '个人中心',
    icon: 'user-o',
  },
]

// 路由跳转
const handleMenuChange = (path: string) => {
  router.push(path)
}
</script>

<template>
  <van-tabbar
    :model-value="active"
    @change="handleMenuChange"
    fixed
    safe-area-inset-bottom
  >
    <van-tabbar-item
      v-for="item in menuItems"
      :key="item.path"
      :name="item.path"
      :icon="item.icon"
    >
      {{ item.label }}
    </van-tabbar-item>
  </van-tabbar>
</template>

<style scoped lang="scss">
// Vant Tabbar 已自带底部固定定位和基本样式
// 如需自定义样式，可在此添加
</style>