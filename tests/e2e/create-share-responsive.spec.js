import { test, expect } from '@playwright/test'

test('share controls and QR panel stay inside the card on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/create?occasion=birthday&template=ocean-calm')
  await page.getByLabel(/Their name/).fill('Aanya')
  await page.getByLabel(/Your message/).fill('Happy birthday, wishing you a wonderful year ahead!')
  await page.getByRole('button', { name: 'Create my link' }).click()
  await expect(page.getByRole('heading', { name: 'Your wish is ready to travel.' })).toBeVisible()

  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 700 })
    const layout = await page.evaluate(() => {
      const card = document.querySelector('main .container-page.pb-16 > div')
      const link = document.querySelector('#share-url')
      const actions = [...(link?.parentElement?.parentElement?.querySelectorAll('a, button') || [])]
      const qrPanel = document.querySelector('main div[class*="rounded-[1.6rem]"]')
      const cardRect = card.getBoundingClientRect()
      const elements = [link, ...actions, qrPanel].filter(Boolean)

      return {
        viewportWidth: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        outsideCard: elements.filter((element) => {
          const rect = element.getBoundingClientRect()
          return rect.left < cardRect.left - 1 || rect.right > cardRect.right + 1
        }).length,
      }
    })

    expect(layout.documentWidth, `${width}px document should not scroll horizontally`).toBeLessThanOrEqual(
      layout.viewportWidth,
    )
    expect(layout.outsideCard, `${width}px share content should stay inside its card`).toBe(0)
  }
})
