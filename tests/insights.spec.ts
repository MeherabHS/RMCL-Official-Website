import { expect, test } from '@playwright/test'

test.describe('Insights', () => {
  test('opens an insight from the homepage strip', async ({ page }) => {
    await page.goto('/')

    await page.locator('#insights').scrollIntoViewIfNeeded()

    const insightLink = page.getByRole('link', {
      name: /Drug Use Trends in Bangladesh/,
    })
    await expect(insightLink).toBeVisible()
    await insightLink.click()

    await expect(page).toHaveURL(/\/insights\/drug-use-trends-in-bangladesh-key-findings/)

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Drug Use Trends in Bangladesh/,
      })
    ).toBeVisible()
  })
})
