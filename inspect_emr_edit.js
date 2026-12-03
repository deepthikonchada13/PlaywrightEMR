const { chromium } = require('playwright');

async function grabLocators(page, label) {
  const els = await page.evaluate(() =>
    Array.from(document.querySelectorAll('input, button, select, textarea, [role="combobox"], [role="option"], [role="tab"], [role="tabpanel"] label'))
      .map(el => ({
        tag: el.tagName,
        type: el.type || '',
        placeholder: el.placeholder || '',
        id: el.id || '',
        text: (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ').substring(0, 80),
        ariaLabel: el.getAttribute('aria-label') || '',
        name: el.name || '',
        role: el.getAttribute('role') || '',
        className: (el.className || '').substring(0, 100)
      }))
  );
  console.log(`\n${'='.repeat(10)} ${label} ${'='.repeat(10)}`);
  els.forEach(e => {
    const id   = e.id ? `  id="${e.id}"` : '';
    const ph   = e.placeholder ? `  placeholder="${e.placeholder}"` : '';
    const txt  = e.text ? `  text="${e.text}"` : '';
    const al   = e.ariaLabel ? `  aria-label="${e.ariaLabel}"` : '';
    const nm   = e.name ? `  name="${e.name}"` : '';
    console.log(`[${e.tag}]${id}${ph}${txt}${al}${nm}  role=${e.role}  class=${e.className}`);
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Login
  await page.goto('https://emr.whitecoats.com/login/doctor');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  await page.fill('#wc-fld-1', 'owlsure6@gmail.com');
  await page.fill('#wc-fld-2', 'Admin@123');
  await page.click("button[type='submit']");
  await page.waitForTimeout(4000);
  try {
    const btn = page.locator('button', { hasText: 'Yes, Logout & Continue' });
    if (await btn.isVisible({ timeout: 3000 })) { await btn.click(); await page.waitForTimeout(3000); }
  } catch (_) {}

  console.log('Logged in. URL:', page.url());

  // Navigate to Clinical Records > All Consultations
  await page.locator('button.nav-item', { hasText: 'Clinical Records' }).click();
  await page.waitForTimeout(1000);
  await page.locator('button.nav-item', { hasText: 'All Consultations' }).click();
  await page.waitForTimeout(3000);
  console.log('On All Consultations. URL:', page.url());

  // Click the first Edit button
  const editBtn = page.locator('button[aria-label="Edit"]').first();
  await editBtn.waitFor({ timeout: 10000 });
  await editBtn.click();
  await page.waitForTimeout(4000);
  console.log('Clicked Edit. URL:', page.url());

  // Grab all elements on the EMR edit page
  await grabLocators(page, 'EMR EDIT PAGE - ALL ELEMENTS');

  // Also grab section headings / labels to understand structure
  const sections = await page.evaluate(() => {
    const headings = document.querySelectorAll('h1,h2,h3,h4,h5,h6,.section-title,.card-title,.tab-label,[role="tab"]');
    return Array.from(headings).map(h => ({
      tag: h.tagName,
      text: (h.innerText || h.textContent || '').trim().replace(/\s+/g, ' ').substring(0, 100),
      className: (h.className || '').substring(0, 80)
    }));
  });
  console.log('\n========== EMR EDIT PAGE - SECTION HEADINGS ==========');
  sections.forEach(s => console.log(`[${s.tag}] "${s.text}"  class=${s.className}`));

  await browser.close();
  console.log('\n===== DONE =====');
})();
