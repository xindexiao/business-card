/**
 * 测试辅助工具库
 *
 * 提供常用的测试工具函数,简化测试代码编写
 */

import { mount, shallowMount, type VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { createPinia } from 'pinia'
import { vi } from 'vitest'
import Vant from 'vant'

// ============================================
// 组件挂载工具
// ============================================

/**
 * 创建组件挂载器 - 带默认配置
 *
 * @example
 * const mountComponent = createMount()
 * const wrapper = mountComponent(MyComponent, {
 *   props: { title: 'Test' }
 * })
 */
export function createMount() {
  return (component: any, options = {}) => {
    return mount(component, {
      global: {
        plugins: [createPinia(), Vant],
        ...options.global,
      },
      ...options,
    })
  }
}

/**
 * 创建浅层挂载器 - 不渲染子组件
 *
 * @example
 * const wrapper = createShallowMount()(MyComponent)
 */
export function createShallowMount() {
  return (component: any, options = {}) => {
    return shallowMount(component, {
      global: {
        plugins: [createPinia(), Vant],
        ...options.global,
      },
      ...options,
    })
  }
}

// ============================================
// 异步等待工具
// ============================================

/**
 * 等待所有 Promise 完成
 *
 * @example
 * await wrapper.vm.fetchData()
 * await flushPromises()
 * expect(wrapper.text()).toContain('data')
 */
export async function flushPromises() {
  return new Promise(resolve => {
    setTimeout(resolve, 0)
  })
}

/**
 * 等待指定时间
 *
 * @param ms 毫秒数
 */
export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * 等待条件满足
 *
 * @param condition 条件函数
 * @param timeout 超时时间 (毫秒)
 * @param interval 检查间隔 (毫秒)
 */
export async function waitFor(
  condition: () => boolean,
  timeout = 5000,
  interval = 50,
) {
  const startTime = Date.now()

  while (!condition()) {
    if (Date.now() - startTime > timeout) {
      throw new Error(`Timeout waiting for condition after ${timeout}ms`)
    }
    await sleep(interval)
  }
}

// ============================================
// DOM 操作工具
// ============================================

/**
 * 设置输入框的值
 *
 * @example
 * await setInputValue(wrapper, 'input[name="username"]', 'admin')
 */
export async function setInputValue(
  wrapper: VueWrapper<ComponentPublicInstance>,
  selector: string,
  value: string,
) {
  const input = wrapper.find(selector)
  await input.setValue(value)
  await wrapper.vm.$nextTick()
}

/**
 * 点击按钮
 *
 * @example
 * await clickButton(wrapper, '.submit-btn')
 */
export async function clickButton(
  wrapper: VueWrapper<ComponentPublicInstance>,
  selector: string,
) {
  const button = wrapper.find(selector)
  await button.trigger('click')
  await wrapper.vm.$nextTick()
}

/**
 * 触发自定义事件
 *
 * @example
 * await triggerEvent(wrapper, '.item', 'mouseenter')
 */
export async function triggerEvent(
  wrapper: VueWrapper<ComponentPublicInstance>,
  selector: string,
  eventName: string,
) {
  const element = wrapper.find(selector)
  await element.trigger(eventName)
  await wrapper.vm.$nextTick()
}

// ============================================
// Mock 工具
// ============================================

/**
 * 创建 Mock 函数
 *
 * @example
 * const mockFn = createMockFn()
 * mockFn.mockReturnValue('test')
 */
export const createMockFn = vi.fn

/**
 * Mock 模块
 *
 * @example
 * mockModule('@/utils/request', {
 *   request: vi.fn().mockResolvedValue({ data: 'test' })
 * })
 */
export function mockModule(modulePath: string, mockExports: any) {
  vi.mock(modulePath, () => mockExports)
}

/**
 * 重置所有 Mock
 */
export function resetAllMocks() {
  vi.clearAllMocks()
  vi.resetAllMocks()
}

// ============================================
// 快照测试工具
// ============================================

/**
 * 生成组件快照
 *
 * @example
 * expect(toSnapshot(wrapper)).toMatchSnapshot()
 */
export function toSnapshot(wrapper: VueWrapper<ComponentPublicInstance>) {
  return wrapper.html()
}

// ============================================
// 表单测试工具
// ============================================

/**
 * 填写表单
 *
 * @example
 * await fillForm(wrapper, {
 *   'input[name="username"]': 'admin',
 *   'input[name="password"]': '123456'
 * })
 */
export async function fillForm(
  wrapper: VueWrapper<ComponentPublicInstance>,
  values: Record<string, string>,
) {
  for (const [selector, value] of Object.entries(values)) {
    await setInputValue(wrapper, selector, value)
  }
}

/**
 * 提交表单
 *
 * @example
 * await submitForm(wrapper, 'form')
 */
export async function submitForm(
  wrapper: VueWrapper<ComponentPublicInstance>,
  selector = 'form',
) {
  const form = wrapper.find(selector)
  await form.trigger('submit')
  await wrapper.vm.$nextTick()
}

// ============================================
// 路由测试工具
// ============================================

/**
 * 创建 Mock Router
 *
 * @example
 * const mockRouter = createMockRouter()
 * // 在测试中使用
 * expect(mockRouter.push).toHaveBeenCalledWith('/home')
 */
export function createMockRouter() {
  return {
    push: vi.fn(),
    replace: vi.fn(),
    go: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    currentRoute: {
      value: {
        params: {},
        query: {},
        path: '/',
        name: 'home',
      },
    },
  }
}

/**
 * 创建 Mock Route
 *
 * @example
 * const mockRoute = createMockRoute({ params: { id: '123' } })
 */
export function createMockRoute(override = {}) {
  return {
    params: {},
    query: {},
    path: '/',
    name: 'home',
    ...override,
  }
}

// ============================================
// Store 测试工具
// ============================================

/**
 * 创建测试用 Pinia 实例
 *
 * @example
 * const pinia = createTestingPinia()
 * const wrapper = mount(Component, {
 *   global: { plugins: [pinia] }
 * })
 */
export function createTestingPinia() {
  return createPinia()
}

// 导出常用的测试函数
export { vi, mount, shallowMount }
export type { VueWrapper }

