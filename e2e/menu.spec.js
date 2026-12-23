import { test, expect } from '@playwright/test'

const menu = [
  { title: 'Салат', price: 100 },
  { title: 'Суп', price: 300 },
  { title: 'Компот', price: 100 }
]

test.beforeEach(async ({ page }) => {
  // подменяем ответ API, чтобы тесты не зависели от сервера
  await page.route(/restaurant\.kolei\.ru|menu\.json/, route =>
    route.fulfill({
      json: menu,
      headers: { 'access-control-allow-origin': '*' }
    })
  )
  await page.goto('/')
})

test('На странице есть блюда', async ({ page }) => {
  await expect(page.locator('.item')).toHaveCount(3)
})

test('При клике по цене салата появляется корзина', async ({ page }) => {
  await expect(page.locator('.cart')).toHaveCount(0)

  await page.getByTestId('Салат').getByRole('button').click()

  await expect(page.locator('.cart')).toBeVisible()
  await expect(page.locator('.cart')).toHaveText('Итого: 100')
})

test('Кнопки + и - меняют итог', async ({ page }) => {
  const salat = page.getByTestId('Салат')
  await salat.getByRole('button').click()

  await salat.getByRole('button', { name: '+' }).click()
  await expect(page.locator('.cart')).toHaveText('Итого: 200')

  await salat.getByRole('button', { name: '-' }).click()
  await salat.getByRole('button', { name: '-' }).click()
  await expect(page.locator('.cart')).toHaveCount(0)
})