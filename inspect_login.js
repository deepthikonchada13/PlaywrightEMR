const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // ── STEP 1: Login page ──────────────────────────────────────────────────
  console.log('\n===== LOGIN PAGE =====');
  await page.goto('https://emr.whitecoats.com/login/doctor');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);

  let els = await page.evaluate(() =>
    Array.from(document.querySelectorAll('input, button, a, select, textarea, [role="button"]')).map(el => ({
      tag: el.tagName, type: el.type || '', placeholder: el.placeholder || '',
      id: el.id || '', text: (el.innerText || '').trim().substring(0, 60),
      ariaLabel: el.getAttribute('aria-label') || '', name: el.name || '',
      className: (el.className || '').substring(0, 100)
    }))
  );
  console.log(JSON.stringify(els, null, 2));

  // ── STEP 2: Login ────────────────────────────────────────────────────────
  try {
    await page.fill("input[placeholder='Enter your email']", 'owlsure6@gmail.com');
    await page.fill("input[placeholder='Enter your password']", 'Admin@123');
    await page.click("button[type='submit']");
    await page.waitForTimeout(3000);

    // Handle "Yes, Logout & Continue" if present
    const logoutContinue = page.getByRole('button', { name: 'Yes, Logout & Continue' });
    if (await logoutContinue.isVisible().catch(() => false)) {
      await logoutContinue.click();
      await page.waitForTimeout(3000);
    }
  } catch(e) {
    console.log('Login step error:', e.message);
  }

  console.log('\n===== POST-LOGIN / DASHBOARD PAGE =====');
  console.log('URL:', page.url());
  els = await page.evaluate(() =>
    Array.from(document.querySelectorAll('button, [role="button"], nav a, nav button')).map(el => ({
      tag: el.tagName, text: (el.innerText || '').trim().substring(0, 80),
      ariaLabel: el.getAttribute('aria-label') || '', id: el.id || '',
      className: (el.className || '').substring(0, 100)
    }))
  );
  console.log(JSON.stringify(els, null, 2));

  // ── STEP 3: Click Appointments menu ─────────────────────────────────────
  try {
    const apptBtn = page.getByRole('button', { name: /Appointments/i });
    if (await apptBtn.first().isVisible().catch(() => false)) {
      await apptBtn.first().click();
      await page.waitForTimeout(2000);
      console.log('\n===== APPOINTMENTS SUBMENU =====');
      els = await page.evaluate(() =>
        Array.from(document.querySelectorAll('button, [role="button"]')).map(el => ({
          tag: el.tagName, text: (el.innerText || '').trim().substring(0, 80),
          ariaLabel: el.getAttribute('aria-label') || ''
        }))
      );
      console.log(JSON.stringify(els, null, 2));
    }
  } catch(e) { console.log('Appointments menu error:', e.message); }

  // ── STEP 4: Clinical Records menu ───────────────────────────────────────
  try {
    const clinicalBtn = page.getByRole('button', { name: /Clinical Records/i });
    if (await clinicalBtn.first().isVisible().catch(() => false)) {
      await clinicalBtn.first().click();
      await page.waitForTimeout(2000);
      console.log('\n===== CLINICAL RECORDS SUBMENU =====');
      els = await page.evaluate(() =>
        Array.from(document.querySelectorAll('button, [role="button"]')).map(el => ({
          tag: el.tagName, text: (el.innerText || '').trim().substring(0, 80),
          ariaLabel: el.getAttribute('aria-label') || ''
        }))
      );
      console.log(JSON.stringify(els, null, 2));
    }
  } catch(e) { console.log('Clinical menu error:', e.message); }

  await browser.close();
})();
