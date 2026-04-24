import { createRouter, createWebHistory } from 'vue-router'
import type { Component } from 'vue'

interface RouteMeta {
  menuLabel?: string
  menuOrder?: number
  showInMenu?: boolean
  icon?: Component
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/home/index.vue'),
      meta: {
        showInMenu: true,
        menuLabel: '首页',
        menuOrder: 1,
      },
    },
    {
      path: '/category',
      name: 'category',
      component: () => import('../views/category/index.vue'),
      meta: {
        showInMenu: true,
        menuLabel: '分类',
        menuOrder: 2,
      },
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/cart/index.vue'),
      meta: {
        showInMenu: true,
        menuLabel: '购物车',
        menuOrder: 3,
      },
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/profile/index.vue'),
      meta: {
        showInMenu: true,
        menuLabel: '个人中心',
        menuOrder: 4,
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/login/index.vue'),
      meta: { showInMenu: false },
    },
  ],
})

export default router
