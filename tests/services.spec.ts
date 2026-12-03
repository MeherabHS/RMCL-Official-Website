import { expect, test } from '@playwright/test'

test.describe('Services', () => {
  test('navigates from About practice tile to practice area detail', async ({ page }) => {
    await page.goto('/')

    await page.locator('#about').scrollIntoViewIfNeeded()

    const publicHealthLink = page.locator('#about a[href="/services/public-health"]')
    await expect(publicHealthLink).toBeVisible()
    await publicHealthLink.click()

    await expect(page).toHaveURL(/\/services\/public-health/)

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Public Health Research/,
      })
    ).toBeVisible()
  })
})
