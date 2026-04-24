import type { Page } from '@playwright/test'

export async function login(
  page: Page,
  username = 'admin',
  password = 'admin123'
): Promise<void> {
  await page.goto('/login')

  await page.getByTestId('login-form-username').fill(username)
  await page.getByTestId('login-form-password').fill(password)

  await page.getByTestId('login-form-submit').click()

  await page.waitForURL((url) => {
    const path = new URL(url).pathname
    return path === '/' || path === '/dashboard'
  })

  await page.waitForFunction(() => Boolean(localStorage.getItem('accessToken')))
  await page.waitForLoadState('domcontentloaded')
}

