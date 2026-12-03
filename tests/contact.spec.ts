import { expect, test } from '@playwright/test'

test.describe('Contact', () => {
  test('shows contact page hero and inquiry form fields', async ({ page }) => {
    await page.goto('/contact')

    await expect(page.getByRole('heading', { name: /Submit an Inquiry/i })).toBeVisible()

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const form = page.locator('#contact-form-el')
    await expect(form).toBeVisible()

    await expect(form.locator('input[name="fullName"]')).toBeVisible()
    await expect(form.locator('input[name="organization"]')).toBeVisible()
    await expect(form.locator('input[name="email"]')).toBeVisible()
    await expect(form.locator('input[name="subject"]')).toBeVisible()
    await expect(form.locator('textarea[name="message"]')).toBeVisible()
  })
})
