const { chromium } = require('playwright');

async function grabLocators(page, label) {
  const els = await page.evaluate(() =>
    Array.from(document.querySelectorAll('input, button, select, textarea, [role="combobox"]')).map(el => ({
      tag: el.tagName,
      type: el.type || '',
      placeholder: el.placeholder || '',
      id: el.id || '',
      text: (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ').substring(0, 70),
      ariaLabel: el.getAttribute('aria-label') || '',
      name: el.name || '',
      role: el.getAttribute('role') || '',
      className: (el.className || '').substring(0, 80)
    }))
  );
  console.log(`\n${'='.repeat(10)} ${label} ${'='.repeat(10)}`);
  els.forEach(e => {
    const id = e.id ? `  id="${e.id}"` : '';
    const ph = e.placeholder ? `  placeholder="${e.placeholder}"` : '';
    const txt = e.text ? `  text="${e.text}"` : '';
    const al = e.ariaLabel ? `  aria-label="${e.ariaLabel}"` : '';
    console.log(`[${e.tag}]${id}${ph}${txt}${al}  role=${e.role}  class=${e.className}`);
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // ── LOGIN PAGE ──────────────────────────────────────────────────────────
  await page.goto('https://emr.whitecoats.com/login/doctor');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  await grabLocators(page, 'LOGIN PAGE');

  // ── LOGIN ───────────────────────────────────────────────────────────────
  await page.fill('#wc-fld-1', 'owlsure6@gmail.com');
  await page.fill('#wc-fld-2', 'Admin@123');
  await page.click("button[type='submit']");
  await page.waitForTimeout(4000);
  try {
    const btn = page.locator('button', { hasText: 'Yes, Logout & Continue' });
    if (await btn.isVisible({ timeout: 3000 })) { await btn.click(); await page.waitForTimeout(3000); }
  } catch (_) {}

  await grabLocators(page, 'DASHBOARD');

  // ── APPOINTMENTS > TODAY ────────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Appointments' }).click();
  await page.waitForTimeout(1000);
  await page.locator('button.nav-item', { hasText: 'Today' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'APPOINTMENTS - TODAY');

  // ── APPOINTMENTS > UPCOMING ─────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Upcoming' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'APPOINTMENTS - UPCOMING');

  // ── APPOINTMENTS > HISTORY ──────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'History' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'APPOINTMENTS - HISTORY');

  // ── PATIENTS > ALL PATIENTS ─────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Patients' }).first().click();
  await page.waitForTimeout(1000);
  await page.locator('button.nav-item', { hasText: 'All Patients' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'PATIENTS - ALL PATIENTS');

  // ── REVIEWS ─────────────────────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Reviews' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'REVIEWS');

  // ── CLINICAL > ALL CONSULTATIONS ────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Clinical Records' }).click();
  await page.waitForTimeout(1000);
  await page.locator('button.nav-item', { hasText: 'All Consultations' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'CLINICAL - ALL CONSULTATIONS');

  // ── CLINICAL > EMR CASES ────────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'EMR Cases' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'CLINICAL - EMR CASES');

  // ── CLINICAL > PRESCRIPTIONS ────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Prescriptions' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'CLINICAL - PRESCRIPTIONS');

  // ── MY SCHEDULE ─────────────────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'My Schedule' }).click();
  await page.waitForTimeout(1000);
  await page.locator('button.nav-item', { hasText: 'Scheduler Details' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'MY SCHEDULE - SCHEDULER DETAILS');

  // ── EARNINGS ────────────────────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Earnings' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'EARNINGS');

  // ── PROFILE ─────────────────────────────────────────────────────────────
  await page.locator('button.nav-item', { hasText: 'Profile' }).click();
  await page.waitForTimeout(2000);
  await grabLocators(page, 'PROFILE');

  await browser.close();
  console.log('\n===== DONE =====');
})();
