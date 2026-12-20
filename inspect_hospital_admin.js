// Temporary helper: logs in as Hospital Admin and dumps aria snapshots of the screens
// used by HospitalAdminPage.js so failing locators can be compared with the live DOM.
const { chromium } = require('playwright');
const fs = require('fs');

const out = [];
const log = (s) => { out.push(s); fs.writeFileSync('inspect_hospital_admin.txt', out.join('\n'), 'utf8'); };

async function snap(page, label, selector = 'body') {
  await page.waitForTimeout(2500);
  let s = '';
  try { s = await page.locator(selector).first().ariaSnapshot(); } catch (e) { s = 'SNAPSHOT ERROR ' + e.message; }
  log(`\n========== ${label} (${page.url()}) ==========\n${s}`);
}

async function step(label, fn) {
  try { await fn(); log(`OK   ${label}`); }
  catch (e) { log(`FAIL ${label}: ${e.message.split('\n')[0]}`); }
}

const nav = (page, re) => page.getByRole('navigation').getByRole('button', { name: re }).first();

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('dialog', d => d.dismiss().catch(() => {}));
  page.setDefaultTimeout(10000);

  await page.goto('https://sunshine.practiceplusservices.com/');
  await step('sign in nav', () => page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click());
  await step('hospital admin', () => page.getByRole('button', { name: '🏥 Hospital Admin Hospital' }).click());
  await step('email', () => page.locator("[placeholder='Enter your email']").fill('deepthikonchada1213@gmail.com'));
  await step('password', () => page.locator("[placeholder='Enter your password']").fill('Admin@123'));
  await step('submit', () => page.locator("[type='submit']").click());
  await step('logout & continue', () => page.getByRole('button', { name: 'Yes, Logout & Continue' }).click());
  await page.waitForTimeout(3000);

  // Expand each parent menu (accordion) and dump the navigation tree
  for (const m of [/^Branches/, /^Doctors/, /^Staff Management/, /^Patients/]) {
    await step(`expand ${m}`, () => nav(page, m).click());
    await snap(page, `NAV ${m}`, 'nav');
  }

  const forms = [
    ['DEPARTMENT', /^Branches/, /Departments/, /Add Department/],
    ['SPECIALIZATION', /^Doctors/, /Specializations/, /Add Specialization/],
    ['BRANCH', /^Branches/, /All Branches/, null],
    ['DOCTOR', /^Doctors/, /All Doctors/, /Add New Doctor/],
    ['SCHEDULE', /^Doctors/, /Schedules/, /Add Schedule/],
    ['STAFF', /^Staff Management/, /All Staff/, /Add Staff/],
    ['PATIENT', /^Patients/, /All Patients/, /Add Patient/],
  ];
  for (const [label, parent, menu, addBtn] of forms) {
    await page.goto('https://sunshine.practiceplusservices.com/hospital-admin/dashboard').catch(() => {});
    await page.waitForTimeout(2500);
    await step(`expand ${parent}`, () => nav(page, parent).click());
    await step(`open ${label} list`, () => nav(page, menu).click());
    await snap(page, `${label} LIST`, 'main');
    if (addBtn) await step(`open ${label} form`, () => page.getByRole('main').getByRole('button', { name: addBtn }).first().click());
    else await step(`open ${label} form`, () => page.locator('button[title="Add new branch"]').first().click());
    await snap(page, `${label} FORM`);
  }

  await browser.close();
  log('\n===== DONE =====');
})();
