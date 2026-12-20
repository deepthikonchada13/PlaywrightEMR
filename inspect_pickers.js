// Temporary helper: inspects how the Gender dropdown opens in the Add Patient form.
const { chromium } = require('playwright');
const fs = require('fs');
const out = [];
const log = (s) => { out.push(s); fs.writeFileSync('inspect_pickers.txt', out.join('\n'), 'utf8'); };
const nav = (page, re) => page.getByRole('navigation').getByRole('button', { name: re }).first();

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.setDefaultTimeout(10000);
  await page.goto('https://sunshine.practiceplusservices.com/');
  await page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: '🏥 Hospital Admin Hospital' }).click();
  await page.locator("[placeholder='Enter your email']").fill('deepthikonchada1213@gmail.com');
  await page.locator("[placeholder='Enter your password']").fill('Admin@123');
  await page.locator("[type='submit']").click();
  await page.getByRole('button', { name: 'Yes, Logout & Continue' }).click();
  await page.waitForTimeout(3000);
  await nav(page, /^Patients/).click();
  await nav(page, /All Patients/).click();
  await page.getByRole('button', { name: '+ Add Patient' }).click();
  await page.waitForTimeout(1500);

  const all = page.locator('div[role="combobox"]:has-text("Select Gender")');
  log('count div[role=combobox]:has-text(Select Gender) = ' + await all.count());
  for (let i = 0; i < await all.count(); i++) {
    log(`#${i} visible=${await all.nth(i).isVisible()} html=` + (await all.nth(i).evaluate(e => e.outerHTML)).slice(0, 600));
  }
  const tries = [
    ['getByText Select Gender', () => page.getByText('Select Gender', { exact: true }).click()],
    ['combobox click again', () => page.getByRole('dialog').getByRole('combobox', { name: /Gender/ }).click()],
    ['Enter key', () => page.getByRole('dialog').getByRole('combobox', { name: /Gender/ }).press('Enter')],
    ['ArrowDown key', () => page.getByRole('dialog').getByRole('combobox', { name: /Gender/ }).press('ArrowDown')],
  ];
  for (const [label, fn] of tries) {
    await fn().catch(e => log(label + ' ERR ' + e.message.split('\n')[0]));
    await page.waitForTimeout(1000);
    log(`${label}: expanded=${await page.locator('#wc-cmb-18').getAttribute('aria-expanded').catch(() => '?')} options=` +
      JSON.stringify(await page.getByRole('option').allInnerTexts().catch(e => e.message)) +
      ` maleCount=${await page.getByText('Male').count()}`);
    await page.getByRole('heading', { name: 'Add New Patient' }).click().catch(() => {});
    await page.waitForTimeout(500);
  }
  await browser.close();
  log('\n===== DONE =====');
})().catch(e => log('FATAL ' + e.message));
