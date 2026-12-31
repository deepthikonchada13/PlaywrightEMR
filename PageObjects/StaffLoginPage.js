class StaffLoginPage {
    constructor(page) {
        this.page = page;
        this.getstartedfreebtn = page.getByRole('navigation').getByRole('button', { name: 'Sign In' });
        this.hospitaladmin = page.getByRole('button', { name: '👥 Staff Appointments &' });
        this.hospitaladmin2 = page.locator('button').filter({hasText: 'Sunshine'});
        this.username = page.locator("[placeholder='Enter your email']");
        this.password = page.locator("[placeholder='Enter your password']");
        this.loginbtn = page.locator("[type='submit']");
        this.firstloginbtn = page.getByRole('button', { name: 'Yes, Logout & Continue' });
    }


    async validLogin() {
        await this.getstartedfreebtn.click();
        await this.hospitaladmin.click();
        await this.username.waitFor({ state: 'visible' });
        await this.username.fill('whitecoats87@gmail.com');
        await this.password.waitFor({ state: 'visible' });
        await this.password.fill('Admin@123');
        await this.loginbtn.waitFor({ state: 'visible' });
        await this.loginbtn.click();
        // "Yes, Logout & Continue" only appears when another session holds the login (typical on a
        // developer machine). Fresh CI sessions never show it, so make the click best-effort.
        try {
            await this.firstloginbtn.click({ timeout: 5000 });
        } catch (_) { }
        await this.page.locator('button.nav-item').first().waitFor({ state: 'visible', timeout: 15000 });
    }
}
module.exports = { StaffLoginPage };