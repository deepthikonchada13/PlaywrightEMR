const { expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────────────────
// StaffPage2 — locators captured live from the staff dashboard after login
// URL  : https://sunshine.practiceplusservices.com/
// Login: whitecoats87@gmail.com / Admin@123
// ─────────────────────────────────────────────────────────────────────────────

class StaffPage2 {
    constructor(page) {
        this.page = page;

        // ── Login page ────────────────────────────────────────────────────────
        this.signInBtn          = page.getByRole('navigation').getByRole('button', { name: 'Sign In' });
        this.staffRoleBtn       = page.getByRole('button', { name: '👥 Staff Appointments &' });
        this.emailInput         = page.locator("[placeholder='Enter your email']");
        this.passwordInput      = page.locator("[placeholder='Enter your password']");
        this.loginSubmitBtn     = page.locator("[type='submit']");
        this.logoutContinueBtn  = page.getByRole('button', { name: 'Yes, Logout & Continue' });

        // ── Sidebar navigation ────────────────────────────────────────────────
        // nav buttons have class="nav-item" and no aria-label — use CSS + hasText
        this.toggleSidebar      = page.locator('button.sidebar-toggle');
        this.toggleMenu         = page.locator('button.mobile-menu-toggle');
        this.dashboardBtn       = page.locator('button.nav-item').filter({ hasText: '📊Dashboard' });
        this.checkInMenuBtn     = page.locator('button.nav-item').filter({ hasText: '✅Check-In' });
        this.appointmentsMenu   = page.locator('button.nav-item').filter({ hasText: '📅Appointments' });
        this.patientsMenu       = page.locator('button.nav-item').filter({ hasText: '👥Patients' });
        this.billingMenu        = page.locator('button.nav-item').filter({ hasText: '💰Billing' });
        this.supportMenu        = page.locator('button.nav-item').filter({ hasText: '🎫Support' });
        this.myProfileBtn       = page.locator('button.nav-item').filter({ hasText: '👤My Profile' });
        this.logoutBtn          = page.locator('button.logout-button');
        this.notificationBtn    = page.locator('button.header-action-button').filter({ hasText: /🔔/ });
        this.supportTicketBtn   = page.locator('button.header-action-button').filter({ hasText: '🎫' });
        this.skipToMainContent  = page.getByRole('link', { name: 'Skip to main content' });

        // ── Dashboard quick-action cards ──────────────────────────────────────
        // class="quick-action-btn" — use CSS + hasText for reliability
        this.checkInPatientCard = page.locator('button.quick-action-btn').filter({ hasText: '✅Check-In Patient' });
        this.bookApptCard       = page.locator('button.quick-action-btn').filter({ hasText: '📅Book Appointment' });
        this.createInvoiceCard  = page.locator('button.quick-action-btn').filter({ hasText: '💰Create Invoice' });
        this.pendingBillsCard   = page.locator('button.quick-action-btn').filter({ hasText: '🧾Pending Bills' });
        this.dailyReportCard    = page.locator('button.quick-action-btn').filter({ hasText: '📊Daily Report' });
        this.emergencyCard      = page.locator('button.quick-action-btn').filter({ hasText: '🚨Emergency' });

        // Dashboard appointment list
        this.dashboardSearchBox = page.locator("[placeholder='Search by patient name, phone, or appointment ID...']");
        this.dashboardBookAppt  = page.getByRole('button', { name: 'Book Appointment' });
        this.dashboardViewDetails = page.getByRole('button', { name: 'View Details' });

        // ── Appointments sub-menu ─────────────────────────────────────────────
        // exact live text from DOM: no spaces between emoji and label
        this.allAppointmentsBtn = page.locator('button.nav-item').filter({ hasText: '📋All Appointments' });
        this.todayApptBtn       = page.locator('button.nav-item').filter({ hasText: '📅Today' });
        this.bookApptMenuBtn    = page.locator('button.nav-item').filter({ hasText: '➕Book Appointment' });
        this.rescheduleMenuBtn  = page.locator('button.nav-item').filter({ hasText: '🔄Reschedule' });
        this.cancelMenuBtn      = page.locator('button.nav-item').filter({ hasText: '❌Cancel' });
        this.followupsMenuBtn   = page.locator('button.nav-item').filter({ hasText: '🔔Follow-ups' });

        // ── Book Appointment — Step 1: Patient search ─────────────────────────
        this.patientSearchBox   = page.getByRole('textbox', { name: 'Search by name, phone, or' });
        this.nextBtn            = page.getByRole('button', { name: 'Next: Appointment Details' });

        // ── Book Appointment — Step 2: Appointment details ────────────────────
        this.departmentDrop     = page.getByRole('combobox').filter({ hasText: 'Select Department' });
        this.specializationDrop = page.getByRole('combobox').filter({ hasText: 'All Specializations' });
        this.dateInput          = page.locator('input[type="date"]');
        this.doctorSearchInput  = page.getByRole('textbox', { name: 'Select or search doctor...' });
        this.timeSlot           = page.locator('button:not([disabled])').filter({ hasText: /^\d{2}:\d{2}$/ }).first();
        this.descriptionInput   = page.getByRole('textbox', { name: 'Brief description of the reason for appointment' });
        this.referralToggle     = page.getByText('Is the patient referred by a doctor?');
        this.referralDoctorName = page.getByRole('textbox', { name: "Doctor's name" });
        this.referralHospital   = page.getByRole('textbox', { name: 'Hospital name' });
        this.reviewBtn          = page.getByRole('button', { name: 'Next: Review' });

        // ── Book Appointment — Step 3: Review & Payment ───────────────────────
        this.proceedToPayBtn    = page.getByRole('button', { name: 'Proceed to Payment' });
        this.payOnVisitBtn      = page.getByRole('button', { name: 'Pay on Visit' });

        // ── All Appointments list ─────────────────────────────────────────────
        this.apptSearchTextbox  = page.getByRole('textbox', { name: 'Search patient name, phone,' });
        this.dateRangeDrop      = page.getByRole('combobox').filter({ hasText: 'Custom Range' });
        this.allDoctorsDrop     = page.getByRole('combobox').filter({ hasText: 'All Doctors' });
        this.paginationPage2    = page.getByRole('button', { name: '2' });
        this.paginationPage3    = page.getByRole('button', { name: '3', exact: true });
        this.paginationNext     = page.getByRole('button', { name: 'Next page' });
        this.paginationPrev     = page.getByRole('button', { name: 'Previous page' });
        this.cancelApptBtn      = page.getByRole('button', { name: '❌ Cancel' });

        // ── Reschedule ────────────────────────────────────────────────────────
        this.rescheduleBtn      = page.getByRole('button', { name: 'Reschedule' });
        this.rescheduleSlot     = page.locator('button:not([disabled])').filter({ hasText: /^\d{2}:\d{2}$/ }).first();
        this.confirmReschedule  = page.getByRole('button', { name: 'Confirm Reschedule' });

        // ── Follow-ups ────────────────────────────────────────────────────────
        this.followupContextMenu = page.getByRole('button').filter({ hasText: /^$/ });
        this.followupBookAppt   = page.getByRole('button', { name: 'Book Appointment', exact: true });
        this.followupSlot       = page.locator('button:not([disabled])').filter({ hasText: /^\d{2}:\d{2}$/ }).first();
        this.followupBookBtn    = page.getByRole('button', { name: 'Book Appointment', exact: true });

        // ── Patients sub-menu ─────────────────────────────────────────────────
        this.allPatientsBtn       = page.locator('button.nav-item').filter({ hasText: '📋All Patients' });
        this.registerPatientBtn   = page.locator('button.nav-item').filter({ hasText: '➕Register Patient' });
        this.patientSearchMenuBtn = page.locator('button.nav-item').filter({ hasText: '🔍Search' });
        this.exportCsvBtn         = page.getByRole('button', { name: 'Export CSV' });
        this.addPatientBtn        = page.getByRole('button', { name: '+ Add Patient' });
        this.resetFiltersBtn      = page.getByRole('button', { name: 'Reset Filters' });

        // All Patients list filters
        this.patientListSearch  = page.locator("[placeholder='Search by name, phone, email, or patient ID...']");
        this.genderFilterDrop   = page.getByText('All Genders');
        this.statusFilterDrop   = page.getByText('All Status');
        this.bloodGroupDrop     = page.getByRole('combobox').filter({ hasText: 'All Blood Groups' });
        this.patientListPage2   = page.getByRole('button', { name: '2' });
        this.patientListNext    = page.getByRole('button', { name: 'Next page' });
        this.patientListPrev    = page.getByRole('button', { name: 'Previous page' });
        this.editPatientBtn     = page.getByRole('button', { name: 'Edit' }).first();
        this.viewDetailsBtn     = page.getByRole('button', { name: 'View Details' });

        // ── Add / Register Patient form ───────────────────────────────────────
        this.firstNameInput     = page.locator("[placeholder='Enter first name']");
        this.lastNameInput      = page.locator("[placeholder='Enter last name']");
        this.ageInput           = page.locator("[placeholder='Enter age (1-150)']");
        this.genderDrop         = page.getByRole('combobox').nth(0);
        this.bloodGroupFormDrop = page.getByRole('combobox').filter({ hasText: 'Select...' });
        this.aadharInput        = page.locator("[placeholder='12-digit Aadhar number']");
        this.abhaInput          = page.locator("[placeholder='14-digit ABHA number']");
        this.mobileInput        = page.locator("[placeholder='10-digit mobile number']");
        this.emailInput2        = page.locator("[placeholder='email@example.com (optional)']");
        this.streetAddressInput = page.locator("[placeholder='Street address']");
        this.cityInput          = page.locator("[placeholder='Select a State first']");
        this.zipInput           = page.locator("[placeholder='Zip/PIN Code']");
        this.emergencyNameInput = page.locator("[placeholder='Emergency contact name']");
        this.emergencyPhoneInput = page.locator("[placeholder='Phone number']");
        this.relationDrop       = page.getByRole('combobox').filter({ hasText: 'Select Relation' });
        this.sourceDrop         = page.getByRole('combobox').filter({ hasText: 'Select Source' });
        this.reasonInput        = page.locator("[placeholder='Primary reason for visit (e.g., Fever, Back pain, Routine checkup)']");
        this.symptomsTextarea   = page.locator("textarea[placeholder='Describe symptoms in detail - duration, severity, any triggers...']");
        this.medicalHistoryTextarea = page.locator("textarea[placeholder='Any existing medical conditions, surgeries, etc.']");
        this.allergiesInput     = page.locator("[placeholder='e.g., Penicillin, Peanuts, Latex']");
        this.medicationInput    = page.locator("[placeholder='List current medications']");
        this.insuranceNameInput = page.locator("[placeholder='e.g., Star Health, HDFC Ergo']");
        this.insurancePolicyInput = page.locator("[placeholder='Insurance policy number']");
        this.insuranceCoverageInput = page.locator("[placeholder='Coverage/eligibility amount under this policy']");
        this.consentCheckbox    = page.getByRole('checkbox').first();
        this.registerPatientSubmitBtn = page.getByRole('button', { name: 'Register Patient', exact: true });
        this.cancelFormBtn      = page.getByRole('button', { name: 'Cancel' });

        // ── Billing sub-menu ──────────────────────────────────────────────────
        this.billingInvoicesBtn   = page.locator('button.nav-item').filter({ hasText: '📄Billing & Invoices' });
        this.createInvoiceMenuBtn = page.locator('button.nav-item').filter({ hasText: '➕Create Invoice' });
        this.pendingPaymentsBtn   = page.locator('button.nav-item').filter({ hasText: '⏳Pending Payments' });
        this.refundsBtn           = page.locator('button.nav-item').filter({ hasText: '🔄Refunds' });

        // Billing & Invoices list
        this.invoiceSearchBox   = page.locator("[placeholder='Search by invoice number, patient name, or ID...']");
        this.invoiceFiltersBtn  = page.getByRole('button', { name: '⚙️ Filters▼' });
        this.invoiceResetBtn    = page.getByRole('button', { name: 'Reset Filters' });
        this.invoicePrintBtn    = page.getByRole('button', { name: 'Print' });
        this.invoiceRefreshBtn  = page.getByRole('button', { name: 'Refresh' });
        this.invoiceCreateBtn   = page.getByRole('button', { name: '+ Create Invoice' });
        this.invoiceExportCsv   = page.getByRole('button', { name: 'Export CSV' });
        this.invoiceViewBtn     = page.getByRole('button', { name: 'View' });
        this.invoiceSendEmail   = page.getByRole('button', { name: 'Send Email' });
        this.invoiceCloseBtn    = page.getByRole('button', { name: '×' });

        // Create Invoice form
        this.invoicePatientSearch = page.locator("[placeholder='Search patient by name, phone, or ID...']");
        this.invoiceDateInput   = page.locator('#wc-fld-52');
        this.invoiceTimeInput   = page.locator('#wc-fld-53');
        this.serviceDescInput   = page.locator("[placeholder='Service description']");
        this.serviceQtyInput    = page.locator("[placeholder='1']");
        this.serviceAmountInput = page.locator("[placeholder='0']");
        this.couponCodeInput    = page.locator("[placeholder='Enter coupon code']");
        this.couponApplyBtn     = page.getByRole('button', { name: 'Apply' });
        this.addItemBtn         = page.getByRole('button', { name: '+ Add Item' });
        this.removeItemBtn      = page.getByRole('button', { name: '✕' });
        this.invoiceNotesTextarea = page.locator("textarea[placeholder='Add any notes or payment instructions...']");
        this.createInvoiceSubmitBtn = page.locator('button.btn.btn-primary:has-text("Create Invoice")');
        this.createInvoiceDisabledBtn = page.locator('button[disabled]:has-text("Create Invoice")');

        // ── My Profile ────────────────────────────────────────────────────────
        this.editProfileBtn     = page.getByRole('button', { name: 'Edit Profile' });

        // Edit Profile form
        this.profileNameInput   = page.locator('#wc-fld-61');
        this.profileDobInput    = page.locator('#wc-fld-64');
        this.profilePhoneInput  = page.locator("[placeholder='10 digit phone number']");
        this.saveChangesBtn     = page.getByRole('button', { name: 'Save Changes' });

        // ── Support & Helpdesk sub-menu ───────────────────────────────────────
        this.supportDashboardBtn  = page.locator('button.nav-item').filter({ hasText: '📊Support Dashboard' });
        this.ticketManagementBtn  = page.locator('button.nav-item').filter({ hasText: '🎫Ticket Management' });

        // ── Utility: fill date via JS (bypasses browser date picker) ─────────
        this.fillDate = async (dateStr) => {
            await page.evaluate((val) => {
                const el = document.querySelector('input[type="date"]');
                if (el) {
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    setter.call(el, val);
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }, dateStr);
        };
    }

    // ── Login ─────────────────────────────────────────────────────────────────
    async validLogin() {
        await this.signInBtn.click();
        await this.staffRoleBtn.click();
        await this.emailInput.waitFor({ state: 'visible' });
        await this.emailInput.fill('whitecoats87@gmail.com');
        await this.passwordInput.fill('Admin@123');
        await this.loginSubmitBtn.click();
        if (await this.logoutContinueBtn.isVisible().catch(() => false))
            await this.logoutContinueBtn.click();
        await this.page.waitForLoadState('networkidle');
    }

    // ── Enable notifications (dismiss banner if present) ──────────────────────
    async dismissNotifications() {
        const btn = this.page.getByRole('button', { name: 'Enable Notifications' });
        if (await btn.isVisible().catch(() => false)) await btn.click();
    }

    // ── Add Patient ───────────────────────────────────────────────────────────
    async addPatient(firstName, lastName, age, aadhar, phone, email, emergencyContact, emergencyPhone, symptoms, allergies, medication) {
        await this.dismissNotifications();
        await this.patientsMenu.click();
        await this.allPatientsBtn.click();
        await this.addPatientBtn.click();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.ageInput.fill(age);
        await this.genderDrop.first().click();
        await this.page.getByRole('option', { name: 'Female' }).click();
        await this.bloodGroupFormDrop.click();
        await this.page.getByRole('option', { name: 'B-', exact: true }).click();
        await this.aadharInput.fill(aadhar);
        await this.sourceDrop.click();
        await this.page.getByRole('option', { name: 'Referral-Patient' }).click();
        await this.mobileInput.first().fill(phone);
        await this.emailInput2.fill(email);
        await this.emergencyNameInput.fill(emergencyContact);
        await this.emergencyPhoneInput.fill(emergencyPhone);
        await this.relationDrop.click();
        await this.page.getByRole('option', { name: 'Sibling' }).click();
        await this.reasonInput.click();
        await this.symptomsTextarea.fill(symptoms);
        await this.allergiesInput.fill(allergies);
        await this.medicationInput.fill(medication);
        await this.consentCheckbox.check();
        await this.registerPatientSubmitBtn.click();
    }

    // ── Book Appointment ──────────────────────────────────────────────────────
    async bookAppointment(searchText, searchOptionText, date, description, doctorName, hospitalName) {
        await this.dismissNotifications();
        await this.appointmentsMenu.click();
        await this.bookApptMenuBtn.click();
        await this.patientSearchBox.fill(searchText);
        await this.page.getByText(searchOptionText).first().click();
        await this.nextBtn.click();
        await this.departmentDrop.click();
        await this.page.getByRole('option', { name: 'Cardiology' }).click();
        await this.specializationDrop.click();
        await this.fillDate(date);
        await this.doctorSearchInput.click();
        await this.page.getByText('Dr. Bhaskar A Ainalaa').nth(0).click();
        await this.timeSlot.click();
        await this.descriptionInput.fill(description);
        await this.referralToggle.click();
        await this.referralDoctorName.fill(doctorName);
        await this.referralHospital.fill(hospitalName);
        await this.reviewBtn.click();
        await this.proceedToPayBtn.click();
        await this.payOnVisitBtn.click();
        this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
    }

    // ── Reschedule ────────────────────────────────────────────────────────────
    async reschedule() {
        await this.dismissNotifications();
        await this.appointmentsMenu.click();
        await this.rescheduleMenuBtn.click();
        await this.rescheduleBtn.first().click();
        await this.rescheduleSlot.click();
        await this.confirmReschedule.click();
        this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
    }

    async rescheduleWithoutSlot() {
        await this.dismissNotifications();
        await this.appointmentsMenu.click();
        await this.rescheduleMenuBtn.click();
        await this.rescheduleBtn.first().click();
        await expect(this.confirmReschedule).toBeDisabled();
    }

    // ── Cancel Appointment ────────────────────────────────────────────────────
    async cancelAppointment() {
        await this.dismissNotifications();
        await this.appointmentsMenu.click();
        await this.cancelMenuBtn.click();
        this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
    }

    // ── Follow-up ─────────────────────────────────────────────────────────────
    async followup() {
        await this.dismissNotifications();
        await this.appointmentsMenu.click();
        await this.followupsMenuBtn.click();
        await this.followupContextMenu.first().click();
        await this.followupBookAppt.click();
        await this.followupSlot.click();
        await this.followupBookBtn.click();
    }

    // ── Create Invoice ────────────────────────────────────────────────────────
    async createInvoice(patientName, date, serviceType, amount) {
        await this.dismissNotifications();
        await this.billingMenu.click();
        await this.createInvoiceMenuBtn.click();
        await this.invoicePatientSearch.fill(patientName);
        await this.page.getByText('Deepthi K Konchada ').first().click();
        await this.invoiceDateInput.fill(date);
        await this.serviceDescInput.fill(serviceType);
        await this.serviceAmountInput.fill(amount);
        await this.createInvoiceSubmitBtn.click();
    }

    // ── Edit Profile ──────────────────────────────────────────────────────────
    async editProfile(name, dob) {
        await this.dismissNotifications();
        await this.myProfileBtn.click();
        await this.editProfileBtn.click();
        await this.profileDobInput.fill(dob);
        await this.profileNameInput.fill(name);
        await this.saveChangesBtn.click();
    }

    // ── Search All Appointments ───────────────────────────────────────────────
    async searchAllAppointments(searchText) {
        await this.dismissNotifications();
        await this.appointmentsMenu.click();
        await this.allAppointmentsBtn.click();
        await this.apptSearchTextbox.fill(searchText);
        await this.dateRangeDrop.click();
        await this.page.getByRole('option', { name: 'All Dates' }).click();
        await this.allDoctorsDrop.click();
        await this.page.getByRole('option', { name: 'Dr. Bhaskar Ainala' }).click();
    }

    // ── Search All Patients ───────────────────────────────────────────────────
    async searchAllPatients(searchText) {
        await this.dismissNotifications();
        await this.patientsMenu.click();
        await this.allPatientsBtn.click();
        await this.patientListSearch.fill(searchText);
        await this.genderFilterDrop.click();
        await this.page.getByRole('option', { name: 'Female' }).click();
        await this.statusFilterDrop.click();
        await this.page.getByRole('option', { name: 'Active', exact: true }).click();
        await this.bloodGroupDrop.click();
        await this.page.getByRole('option', { name: 'A+' }).click();
    }

    // ── Search Billing Invoices ───────────────────────────────────────────────
    async searchBillingInvoices(searchText) {
        await this.dismissNotifications();
        await this.billingMenu.click();
        await this.billingInvoicesBtn.click();
        await this.invoiceResetBtn.click();
        await this.invoiceSearchBox.fill(searchText);
        await this.statusFilterDrop.click();
        await this.page.getByRole('option', { name: 'Paid', exact: true }).click();
        await this.invoiceViewBtn.first().click();
        const popupPromise = this.page.waitForEvent('popup');
        await this.invoicePrintBtn.click();
        await popupPromise;
        this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
        await this.invoiceSendEmail.click();
        await this.invoiceCloseBtn.click();
    }
}

module.exports = { StaffPage2 };
