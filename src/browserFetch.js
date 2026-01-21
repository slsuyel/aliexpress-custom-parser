import { chromium } from "playwright";

export async function fetchPageWithBrowser(url) {
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
  });

  const page = await context.newPage();

  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  // ⏳ AliExpress JS render wait
  await page.waitForTimeout(6000);

  // ✅ PRICE FROM DOM (REAL SOURCE)
  let price = null;
  try {
    price = await page.evaluate(() => {
      // try multiple known selectors
      const selectors = [
        '[class*="price"]',
        '[data-pl="product-price"]',
        'span:has-text("$")',
        'div:has-text("US $")',
      ];

      for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el && el.innerText) {
          return el.innerText.trim();
        }
      }
      return null;
    });
  } catch (e) {}

  const html = await page.content();

  await browser.close();

  return { html, price };
}
