const { chromium } = require('playwright');
const fs = require('fs');
const out = [];
const log = (s) => { out.push(s); fs.writeFileSync('probe_appt.txt', out.join('\n'), 'utf8'); };
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.setDefaultTimeout(10000); let n = 0; const orig = page.screenshot; page.on('framenavigated', f => { if (f === page.mainFrame()) log('nav ' + f.url()); });
  try {
    await page.goto('https://sunshine.practiceplusservices.com/');
    await page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('button', { name: '🏥 Hospital Admin Hospital' }).click();
    await page.locator("[placeholder='Enter your email']").fill('deepthikonchada1213@gmail.com');
    await page.locator("[placeholder='Enter your password']").fill('Admin@123');
    await page.locator("[type='submit']").click();
    await page.getByRole('button', { name: 'Yes, Logout & Continue' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('navigation').getByRole('button', { name: 'Appointments', exact: true }).click();
    await page.getByRole('button', { name: '+ Book Appointment' }).click();
    await page.getByRole('textbox', { name: 'Search by name, phone, or' }).fill('Deepthi');
    const pt = page.getByText('Deepthi K Konchada9346393986');
    await pt.waitFor({ state: 'visible' });
    await pt.click();
    await page.getByRole('button', { name: 'Next: Appointment Details' }).click();
    await page.waitForTimeout(1500);
    log('input[type=date] count=' + await page.locator('input[type="date"]').count());
    log('datepicker triggers=' + await page.locator('.wc-datepicker-trigger').count());
    const info = await page.evaluate(() => Array.from(document.querySelectorAll('input, button.wc-datepicker-trigger, [role=combobox]')).map(e => `<${e.tagName.toLowerCase()} type=${e.type||''} ph="${e.placeholder||''}" aria="${e.getAttribute('aria-label')||''}" class="${(e.className||'').toString().slice(0,50)}"> "${(e.innerText||e.value||'').slice(0,40).replace(/\s+/g,' ')}"`).join('\n'));
    log('--- fields ---\n' + info);
    const main = page.getByRole('main');
    log('--- snapshot ---\n' + await main.ariaSnapshot().catch(e => 'ERR ' + e.message.split('\n')[0]));
    const trig = page.locator('.wc-datepicker-trigger').first();
    if (await trig.count()) {
      await trig.click();
      await page.waitForTimeout(800);
      log('--- popup ---\n' + await page.locator('.wc-datepicker-popup').last().ariaSnapshot().then(s => s.split('\n').filter(l => !/option "(19|20)\d\d"/.test(l)).join('\n')).catch(e => 'ERR ' + e.message.split('\n')[0]));
    }
    await browser.close();
    log('===== DONE =====');
  } catch (e) { log('FATAL ' + e.message.split('\n').slice(0,3).join(' | ') + ' url=' + page.url()); await page.screenshot({ path: 'probe_appt.png' }).catch(() => {}); await browser.close(); }
})();

