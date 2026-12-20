const fs = require('fs');
const p = 'PageObjects/HospitalAdminPage.js';
let t = fs.readFileSync(p, 'utf8');
fs.writeFileSync(p + '.bak2', t, 'utf8');
const oldLoc = `this.appt_date = page.locator('input[type="date"]');`;
const newLoc = `// Appointment Date is a custom picker button (shows the selected date, e.g. "21-12-2026") that opens a "Choose date" popup.
        this.appt_date = page.getByText('Date *', { exact: true }).locator('xpath=following::button[contains(@class,"wc-datepicker-trigger")][1]');
        this.appt_date_popup = page.getByRole('dialog', { name: 'Choose date' });
        this.appt_date_month = this.appt_date_popup.getByRole('combobox', { name: 'Month' });
        this.appt_date_year = this.appt_date_popup.getByRole('combobox', { name: 'Year' });`;
if (!t.includes(oldLoc)) throw new Error('locator not found');
t = t.replace(oldLoc, newLoc);
const anchor = '    async bookAppointment(patientSearch, branchId, date, notes) {';
if (!t.includes(anchor)) throw new Error('method not found');
const helper = `    // Picks a date (YYYY-MM-DD) in the appointment "Choose date" popup.
    // allowUnavailable = true for negative tests (invalid/past dates): if the date can't be chosen, the popup is closed and the flow continues.
    async pickAppointmentDate(date, allowUnavailable = false) {
        await this.appt_date.click();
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
t = t.split(`await this.appt_date.fill('9999-99-99');`).join(`await this.pickAppointmentDate('9999-99-99', true);`);
t = t.split(`await this.appt_date.fill('2000-01-01');`).join(`await this.pickAppointmentDate('2000-01-01', true);`);
t = t.split('await this.appt_date.fill(date);').join('await this.pickAppointmentDate(date);');
fs.writeFileSync(p, t, 'utf8');
console.log('remaining appt_date.fill:', (t.match(/appt_date\.fill/g) || []).length);
