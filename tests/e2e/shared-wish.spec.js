import { test, expect } from '@playwright/test'
import { OCCASIONS } from '../../src/lib/occasions.js'
import {
  DEFAULT_TEMPLATE_ID,
  TEMPLATE_IDS,
  TEMPLATES_BY_ID,
} from '../../src/lib/templates.js'
import {
  DEFAULT_TEMPLATE_ID as WISH_DEFAULT_TEMPLATE_ID,
  getWishOccasion,
  getWishTemplate,
  OCCASION_IDS as WISH_OCCASION_IDS,
  TEMPLATE_IDS as WISH_TEMPLATE_IDS,
} from '../../src/lib/wish-metadata.js'

const SHORT_MESSAGE = 'Happy birthday!'
const MEDIUM_MESSAGE =
  'Thank you for always being there, for the laughs we share and the memories we keep. I hope this year brings you every good thing you deserve. Happy birthday!'
const LONG_MESSAGE =
  'Wishing you a day filled with happiness, laughter, and all your favourite things. Happy birthday! '
    .repeat(8)
    .trim()
const MAX_MESSAGE = 'For every day of the year, may you feel loved, celebrated and deeply appreciated. '
  .repeat(200)
  .slice(0, 10_000)
  .trim()

const SCENARIOS = [
  { name: 'short', message: SHORT_MESSAGE },
  { name: 'medium', message: MEDIUM_MESSAGE },
  { name: 'long', message: LONG_MESSAGE },
]

const VIEWPORTS = [
  { name: 'desktop', width: 805, height: 574 },
  { name: 'mobile', width: 390, height: 700 },
  { name: 'narrow mobile', width: 320, height: 568 },
]

function wishParams({
  template,
  message,
  occasion = 'birthday',
  recipient = 'ZXC',
  sender = 'asdff',
  heading = 'Happy Birthday',
  relationship = 'Best friend',
}) {
  return new URLSearchParams({
    v: '1',
    occasion,
    template,
    to: recipient,
    message,
    from: sender,
    heading,
    relationship,
    motion: 'none',
  }).toString()
}

function sharedWishPath(options) {
  return `/wish/?e2e=${Date.now()}-${Math.random().toString(36).slice(2)}#${wishParams(options)}`
}

async function readLayout(page) {
  return page.evaluate(() => {
    const canvas = document.querySelector('#wish-details .wish-canvas')
    const content = canvas?.querySelector('[data-wish-content]')
    const message = canvas?.querySelector('.wish-message')
    const footer = [...document.querySelectorAll('a')].find(
      (link) => link.textContent.trim() === 'Created by Wishify',
    )

    if (!canvas || !content || !message || !footer) {
      return {
        missing: {
          canvas: Boolean(canvas),
          content: Boolean(content),
          message: Boolean(message),
          footer: Boolean(footer),
        },
      }
    }

    const canvasRect = canvas.getBoundingClientRect()
    const contentRect = content.getBoundingClientRect()
    const footerRect = footer.getBoundingClientRect()
    const children = [...content.children].map((child) => {
      const rect = child.getBoundingClientRect()
      return {
        tag: child.tagName,
        className: typeof child.className === 'string' ? child.className.slice(0, 80) : '',
        top: Math.round(rect.top - contentRect.top),
        bottom: Math.round(rect.bottom - contentRect.top),
        height: Math.round(rect.height),
      }
    })
    const maxChildBottom = children.length
      ? Math.max(...children.map((child) => child.bottom))
      : 0
    const footerTop = footerRect.top - contentRect.top

    return {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      canvas: {
        top: Math.round(canvasRect.top),
        bottom: Math.round(canvasRect.bottom),
        width: Math.round(canvasRect.width),
        height: Math.round(canvasRect.height),
      },
      content: {
        height: Math.round(contentRect.height),
        clientHeight: content.clientHeight,
        scrollHeight: content.scrollHeight,
        overflowAttr: content.dataset.messageOverflow || null,
      },
      message: {
        clientHeight: message.clientHeight,
        scrollHeight: message.scrollHeight,
        overflow: message.scrollHeight > message.clientHeight + 1,
        scrollState: message.dataset.messageScroll || null,
        maskImage: getComputedStyle(message).maskImage,
        text: message.textContent,
      },
      footer: {
        top: Math.round(footerTop),
      },
      maxChildBottom,
      footerOverlap: Math.max(0, Math.round(maxChildBottom - footerTop)),
      clipped: children.filter(
        (child) => child.top < -1 || child.bottom > content.clientHeight + 1,
      ),
    }
  })
}

async function revealGreeting(page) {
  // The cover has both an envelope button (aria-label "Open your surprise")
  // and the visible CTA; target the CTA by its exact visible label.
  const openButton = page.getByRole('button', { name: 'Open Your Surprise', exact: true })
  await expect(openButton).toBeVisible()
  await openButton.click()

  const canvas = page.locator('#wish-details .wish-canvas')
  await expect(canvas).toBeVisible()
  await page.waitForFunction(() => {
    const details = document.querySelector('#wish-details')
    return Boolean(details) && getComputedStyle(details).opacity === '1'
  })

  // Wait for web fonts (with a hard cap) and two paint frames so the geometry
  // measured here matches what the recipient actually sees.
  await page.evaluate(() =>
    Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 3_000)),
    ]),
  )
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)),
      ),
  )

  return readLayout(page)
}

async function openSharedWish(page, options) {
  // DOMContentLoaded is enough for this client-rendered page; waiting for
  // `load` also waits on external font stylesheets, which can abort or stall.
  await page.goto(sharedWishPath(options), { waitUntil: 'domcontentloaded' })
  return revealGreeting(page)
}

// Reusing the loaded app for the other message lengths saves a full page load
// per scenario while still exercising the real hash-change path.
async function switchSharedWish(page, options) {
  await page.evaluate((hash) => {
    window.location.hash = hash
  }, `#${wishParams(options)}`)
  return revealGreeting(page)
}

function expectContained(layout, label) {
  expect(layout.missing, `${label}: shared card did not render`).toBeUndefined()
  expect(layout.canvas.height, `${label}: canvas should fill the viewport height`).toBeGreaterThanOrEqual(
    layout.viewport.height - 1,
  )
  expect(layout.canvas.height, `${label}: canvas should not exceed the viewport height`).toBeLessThanOrEqual(
    layout.viewport.height + 1,
  )
  expect(layout.canvas.width, `${label}: canvas should fill the viewport width`).toBeGreaterThanOrEqual(
    layout.viewport.width - 1,
  )
  expect(layout.content.scrollHeight, `${label}: card content is clipped`).toBeLessThanOrEqual(
    layout.content.clientHeight + 1,
  )
  expect(layout.clipped, `${label}: a card block extends outside the card`).toEqual([])
  expect(layout.footerOverlap, `${label}: card copy overlaps the Wishify footer`).toBeLessThanOrEqual(1)
  expect(layout.message.text.length, `${label}: message text is missing`).toBeGreaterThan(0)
}

test.describe('shared wish catalogue', () => {
  test('has the expected number of designs', () => {
    expect(TEMPLATE_IDS).toHaveLength(20)
  })

  test('keeps compact share metadata aligned with the full catalogues', () => {
    expect(WISH_DEFAULT_TEMPLATE_ID).toBe(DEFAULT_TEMPLATE_ID)
    expect(WISH_TEMPLATE_IDS).toEqual(TEMPLATE_IDS)
    expect(WISH_OCCASION_IDS).toEqual(OCCASIONS.map(({ id }) => id))

    for (const templateId of TEMPLATE_IDS) {
      expect(getWishTemplate(templateId)).toEqual({
        id: templateId,
        cover: TEMPLATES_BY_ID[templateId].cover,
      })
    }

    for (const { id, label, heading, image } of OCCASIONS) {
      expect(getWishOccasion(id)).toEqual({ label, heading, image })
    }
  })
})

for (const viewport of VIEWPORTS) {
  test.describe(`${viewport.name} ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } })

    for (const template of TEMPLATE_IDS) {
      test(`${template} keeps every message length inside the card`, async ({ page }) => {
        for (const [index, scenario] of SCENARIOS.entries()) {
          await test.step(scenario.name, async () => {
            const label = `${template} / ${scenario.name} / ${viewport.width}x${viewport.height}`
            const options = { template, message: scenario.message }
            const layout = index === 0
              ? await openSharedWish(page, options)
              : await switchSharedWish(page, options)

            expectContained(layout, label)
            expect(layout.message.text.trim(), `${label}: message text changed`).toBe(
              scenario.message,
            )

            if (layout.message.overflow) {
              expect(layout.content.overflowAttr, `${label}: overflow treatment is off`).toBe('true')
              expect(layout.message.scrollState, `${label}: scroll starts at the top`).toBe('start')
            } else {
              expect(layout.message.scrollState, `${label}: short text should not scroll`).toBeNull()
            }

            if (scenario.name === 'short') {
              expect(layout.content.overflowAttr, `${label}: short card should stay compact`).toBeNull()
            }
          })
        }
      })
    }
  })
}

test.describe('maximum message length', () => {
  test.use({ viewport: { width: 805, height: 574 } })

  for (const template of TEMPLATE_IDS) {
    test(`${template} handles a 10,000 character message`, async ({ page }) => {
      const layout = await openSharedWish(page, {
        template,
        message: MAX_MESSAGE,
      })

      expectContained(layout, `${template} / maximum / 805x574`)
      expect(layout.message.text.length, `${template}: maximum message was truncated`).toBe(
        MAX_MESSAGE.length,
      )
      expect(layout.message.text.slice(-40), `${template}: message ending changed`).toBe(
        MAX_MESSAGE.slice(-40),
      )
      expect(layout.message.overflow, `${template}: maximum message should scroll`).toBe(true)
      expect(layout.message.scrollState, `${template}: maximum message starts at the top`).toBe(
        'start',
      )
    })
  }
})

test.describe('reported shared-link regressions', () => {
  test.use({ viewport: { width: 805, height: 574 } })

  test('ocean-calm repeated birthday message stays intact', async ({ page }) => {
    const message =
      'Wishing you a day filled with happiness, laughter, and all your favourite things. Happy birthday! '
        .repeat(4)
        .trim()
    const layout = await openSharedWish(page, {
      template: 'ocean-calm',
      message,
    })

    expectContained(layout, 'ocean-calm / reported birthday / 805x574')
    expect(layout.message.text.trim()).toBe(message)
    expect(layout.message.overflow).toBe(false)
    expect(layout.message.scrollState).toBeNull()
  })

  test('the earlier good-morning link still opens cleanly', async ({ page }) => {
    const layout = await openSharedWish(page, {
      template: 'ocean-calm',
      occasion: 'good-morning',
      recipient: 'alkjdf',
      sender: 'laksdjf',
      heading: 'Good Morning',
      relationship: 'My love',
      message: 'laksjfksdlf',
    })

    expectContained(layout, 'ocean-calm / good morning / 805x574')
    expect(layout.message.text).toBe('laksjfksdlf')
    expect(layout.message.overflow).toBe(false)
  })

  test('long messages fade until the reader reaches the end', async ({ page }) => {
    const layout = await openSharedWish(page, {
      template: 'ocean-calm',
      message: LONG_MESSAGE,
    })
    const message = page.locator('#wish-details .wish-message')

    expectContained(layout, 'ocean-calm / long scroll / 805x574')
    expect(layout.message.overflow).toBe(true)
    await expect(message).toHaveAttribute('data-message-scroll', 'start')
    expect(layout.message.maskImage).not.toBe('none')

    await message.evaluate((element) => {
      element.scrollTop = (element.scrollHeight - element.clientHeight) / 2
      element.dispatchEvent(new Event('scroll'))
    })
    await expect(message).toHaveAttribute('data-message-scroll', 'middle')

    await message.evaluate((element) => {
      element.scrollTop = element.scrollHeight
      element.dispatchEvent(new Event('scroll'))
    })
    await expect(message).toHaveAttribute('data-message-scroll', 'end')
    expect(await message.evaluate((element) => getComputedStyle(element).maskImage)).toBe('none')
  })
})
