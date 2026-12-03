import { expect, test } from '@playwright/test'

test.describe('Homepage', () => {
  test('has RMCL in document title and shows hero heading', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/RMCL/)

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Strategic Intelligence/,
      })
    ).toBeVisible()
  })
})
