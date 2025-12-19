import { test, expect } from '@playwright/test';

test('Filter component selects correct option', async ({ page }) => {
  // Открываем локальный dev server (например http://localhost:3000)
  await page.goto('http://localhost:3000');

  // Проверяем, что кнопки отображаются
  await expect(page.locator('button', { hasText: 'All' })).toBeVisible();
  await expect(page.locator('button', { hasText: 'Active' })).toBeVisible();
  await expect(page.locator('button', { hasText: 'Done' })).toBeVisible();

  // Кликаем по кнопке Active
  await page.click('button:has-text("Active")');

  // Проверяем, что выбранный фильтр обновился
  const text = await page.getByTestId('selected-filter')
  .textContent();
  expect(text).toBe('Selected: Active');
});