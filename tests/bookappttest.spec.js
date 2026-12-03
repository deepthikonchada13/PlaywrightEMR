const { test, expect } = require('@playwright/test');
const { POManagers } = require('../PageObjects/POManagers');

const TOMORROW = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const SEARCH_TEXT = 'deep';
const SEARCH_OPTION = 'Deepthi K Konchada9346393986  • NE-PAT-26-1';

test.describe('Book Appointment - Staff Portal', () => {

    test.beforeEach(async ({ page }) => {
        const pom = new POManagers(page);
        await page.goto('https://sunshine.practiceplusservices.com/');
        await pom.StaffLoginPage().validLogin();
    });

    test('BookAppointment | book appointment with video consultation, department, date and doctor', async ({ page }) => {
        const pom = new POManagers(page);
        await pom.StaffDashbaordPage().bookApptNew(SEARCH_TEXT, SEARCH_OPTION, TOMORROW);
    });

});
