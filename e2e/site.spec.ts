import { expect, test } from '@playwright/test'

test('homepage uses the civic theme and remains within the viewport', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Крклино')

  const layout = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
    bodyBackground: getComputedStyle(document.body).backgroundColor,
    accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
    accentRed: getComputedStyle(document.documentElement).getPropertyValue('--accent-red').trim(),
  }))

  expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth)
  expect(layout.bodyBackground).toBe('rgb(247, 248, 255)')
  expect(layout.accent).toBe('#191583')
  expect(layout.accentRed).toBe('#cf2e2e')

  await page.screenshot({
    path: `test-results/krklino-${test.info().project.name}.png`,
    fullPage: true,
  })
})

test('primary routes and navigation are usable', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Теми' }).first().click()
  await expect(page).toHaveURL(/\/temi$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Теми')

  await page.getByRole('link', { name: 'Пребарување' }).first().click()
  await expect(page).toHaveURL(/\/prebaruvanje$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Пребарај')
})

test('Pages fallback preserves a deep link, search query, and fragment', async ({ page }) => {
  const fallback = await page.request.get('/404.html')
  expect(fallback.ok()).toBe(true)
  await page.route('**/prebaruvanje?**', async (route) => {
    await route.fulfill({
      status: 404,
      contentType: 'text/html',
      body: await fallback.text(),
    })
  }, { times: 1 })

  await page.goto('/prebaruvanje?q=напредок#search-title')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Пребарај')
  await expect(page.getByLabel('Пребарај по тема, наслов или содржина')).toHaveValue('напредок')
  const url = new URL(page.url())
  expect(url.pathname).toBe('/prebaruvanje')
  expect(url.searchParams.get('q')).toBe('напредок')
  expect(url.hash).toBe('#search-title')
})
