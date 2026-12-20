const fs = require('fs');
const p = 'PageObjects/HospitalAdminPage.js';
let t = fs.readFileSync(p, 'utf8');
fs.writeFileSync(p + '.bak3', t, 'utf8');
const must = (s) => { if (!t.includes(s)) throw new Error('not found: ' + s); };

// 1. Locators
const oldStart = "this.coupon_start_date = page.locator('.wc-datepicker-trigger form-input').first();";
const oldEnd = "this.coupon_end_date = page.getByRole('button', { name: 'dd-mm-yyyy' }).nth(4);";
must(oldStart); must(oldEnd);
t = t.replace(oldStart, "// Valid From / Valid Until are custom date-picker buttons (open the \"Choose date\" popup); located by their labels.\n        this.coupon_start_date = page.getByText('Valid From *', { exact: true }).locator('xpath=following::button[contains(@class,\"wc-datepicker-trigger\")][1]');");
t = t.replace(oldEnd, "this.coupon_end_date = page.getByText('Valid Until *', { exact: true }).locator('xpath=following::button[contains(@class,\"wc-datepicker-trigger\")][1]');");

// 2. Generic helper, placed before pickAppointmentDate
const anchor = '    // Picks a date (YYYY-MM-DD) in the appointment "Choose date" popup.';
must(anchor);
const helper = `    // Picks a date (YYYY-MM-DD) through any "Choose date" picker. trigger = the date button to open.
    // allowUnavailable = true for negative tests (e.g. past / end-before-start dates): if the date can't be chosen, the popup is closed and the flow continues.
    async pickDate(trigger, date, allowUnavailable = false) {
        await trigger.click();
        await this.appt_date_popup.waitFor({ state: 'visible' });
        try {
            const [year, month, day] = date.split('-').map(Number);
            const t = allowUnavailable ? { timeout: 3000 } : {};
            await this.appt_date_year.selectOption(String(year), t);
            await this.appt_date_month.selectOption(String(month - 1), t);
            await this.appt_date_popup.getByRole('button', { name: String(day), exact: true }).click(t);
            await this.appt_date_popup.waitFor({ state: 'hidden', ...t });
        } catch (e) {
            if (!allowUnavailable) throw e;
            await this.page.keyboard.press('Escape');
        }
    }

`;
t = t.replace(anchor, helper + anchor);

// 3. add_coupon: start date was filled twice (end date went into the start field)
const re = /await this\.coupon_start_date\.click\(\);\s*\r?\n\s*await this\.coupon_start_date\.fill\(startDate\);\s*\r?\n(\s*)await this\.coupon_start_date\.click\(\);\s*\r?\n\s*await this\.coupon_start_date\.fill\(endDate\);/;
if (!re.test(t)) throw new Error('add_coupon date lines not found');
t = t.replace(re, (m, ind) => `await this.pickDate(this.coupon_start_date, startDate);\n${ind}await this.pickDate(this.coupon_end_date, endDate);`);

// 4. Negative cases with dates the picker may not allow
t = t.split("await this.coupon_start_date.fill('2026-12-31');").join("await this.pickDate(this.coupon_start_date, '2026-12-31');");
t = t.split("await this.coupon_end_date.fill('2026-09-01');").join("await this.pickDate(this.coupon_end_date, '2026-09-01', true);");
t = t.split("await this.coupon_end_date.fill('2000-01-01');").join("await this.pickDate(this.coupon_end_date, '2000-01-01', true);");

// 5. Remaining fills
t = t.replace(/await this\.coupon_start_date\.fill\((\w+)\);/g, 'await this.pickDate(this.coupon_start_date, $1);');
t = t.replace(/await this\.coupon_end_date\.fill\((\w+)\);/g, 'await this.pickDate(this.coupon_end_date, $1);');

fs.writeFileSync(p, t, 'utf8');
console.log('remaining coupon date fills:', (t.match(/coupon_(start|end)_date\.fill/g) || []).length);
