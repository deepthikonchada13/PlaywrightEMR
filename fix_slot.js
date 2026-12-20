const fs = require('fs');
const p = 'PageObjects/HospitalAdminPage.js';
let t = fs.readFileSync(p, 'utf8');
const o = "this.appt_time_slot = page.locator('button.time-slot-btn').first();";
if (!t.includes(o)) throw new Error('not found');
const n = "// Time slots are plain buttons named by time (e.g. 12:30); pick the first one that is still bookable.\n        this.appt_time_slot = page.getByRole('main').getByRole('button', { name: /^\\d{2}:\\d{2}$/, disabled: false }).first();";
t = t.replace(o, n);
fs.writeFileSync(p, t, 'utf8');
console.log('ok');
