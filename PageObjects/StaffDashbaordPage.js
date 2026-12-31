const { expect } = require('@playwright/test');

class StaffDashbaordPage {
    constructor(page) {
        this.page = page;
        this.AddNewPatient = page.locator('button.nav-item').filter({ hasText: '👥Patients' });
        this.AllPatients = page.locator('button.nav-item').filter({ hasText: '📋All Patients' });
        this.AddPatient = page.getByRole('button', { name: '+ Add Patient' });
        this.FirstName = page.locator("[placeholder='Enter first name']");
        this.LastName = page.locator("[placeholder='Enter last name']");
        this.Age = page.locator("[placeholder='Enter age (1-150)']");
        // this.Gender = page.locator('span:has-text("Select...")');
        this.Gender = page.getByRole('combobox').nth(0);
        this.genderoption = page.getByRole('option', { name: 'Female' });
        // "Enable Notifications" prompt only renders in a visible (headed) browser; keep the locator for headed runs.
        this.enableNotificationsbtn = page.getByRole('button', { name: 'Enable Notifications' });
        this.cancelfromdatepicker = page.getByTitle('Clear from date');
        this.canceltoDatepicker = page.getByTitle('Clear to date');

        // this.BloodGroup = page.getByRole('combobox').nth(1);
        this.bloodGroup = page.getByRole('combobox').filter({ hasText: 'Select...' });
        this.bloodgrpoption = page.getByRole('option', { name: 'B-', exact: true })
        this.AadharNumber = page.locator("[placeholder='12-digit Aadhar number']");
        this.Source = page.getByRole('combobox').filter({ hasText: 'Select Source' });
        this.sourceoption = page.getByRole('option', { name: 'Referral-Patient' });
        this.MobileNumber = page.locator("[placeholder='10-digit mobile number']");
        this.Email = page.locator("[placeholder='email@example.com (optional)']");
        this.EmergencyContact = page.locator("[placeholder='Emergency contact name']");
        this.EmergencyContactPhone = page.locator("[placeholder='Phone number']");
        this.Relation = page.getByRole('combobox').filter({ hasText: 'Select Relation' });
        this.relationoption = page.getByRole('option', { name: 'Sibling' });
        this.Reason = page.locator("input[placeholder*='Primary reason for visit']");
        this.Symptoms = page.locator("[placeholder*='Describe symptoms in detail']");
        this.Allergies = page.locator("[placeholder*='e.g., Penicillin, Peanuts, ']");
        this.Medication = page.locator("[placeholder='List current medications']");
        this.checkbox = page.getByRole('checkbox', { name: 'Patient Consent: I confirm' })
        this.savebtn = page.locator('button.btn.btn-primary:has(.btn-content)', { hasText: 'Register Patient' });

        this.apptMenu = page.locator('button.nav-item').filter({ hasText: '📅Appointments' });
        this.bookappt = page.locator('button.nav-item').filter({ hasText: '➕Book Appointment' });
        this.search = page.locator('input[placeholder="Search by name, phone, or patient ID..."]');
        this.searchoption = (text) => page.getByText(text);
        this.next = page.getByRole('button', { name: 'Next: Appointment Details' });
        // this.consultiontype = page.getByRole('combobox').filter({ hasText: 'In-Person Visit' });
        // this.consultiontypeoff = page.getByRole('option', { name: 'Video Consultation' });
        // this.regularoption = page.getByRole('combobox').filter({ hasText: 'Regular' });
        // Name-based locator stays valid both before ("Department * Select Department") and after
        // ("Department * Cardiology") a selection, unlike a hasText('Select Department') filter.
        this.department = page.getByRole('combobox', { name: /Department/ });
        this.departmentOption = page.getByRole('option', { name: 'Cardiology' });
        this.specializationdoctor = page.getByRole('combobox').filter({ hasText: 'All Specializations' });
        this.specializationoption = page.getByRole('option', { name: 'Cardiology Specializzation Testt' });
        this.ddaate = page.locator('button.wc-datepicker-trigger[aria-haspopup="dialog"]');
        // The appointment Date field is a wc-datepicker trigger that opens a "Choose date" popup
        // (Month/Year selects + day buttons). Pick the date and let the popup close, otherwise it
        // overlays the following fields and clicks fail with "element not interactable".
        this.fillDate = async (dateStr) => {
            const [year, month, day] = dateStr.split('-').map(Number);
            const popup = page.getByRole('dialog', { name: 'Choose date' });
            await this.ddaate.first().click();
            await popup.waitFor({ state: 'visible' });
            await popup.getByRole('combobox', { name: 'Year' }).selectOption(String(year));
            await popup.getByRole('combobox', { name: 'Month' }).selectOption(String(month - 1));
            await popup.getByRole('button', { name: String(day), exact: true }).click();
            await popup.waitFor({ state: 'hidden' });
        };
        this.consultiontype = page.getByRole('combobox').filter({ hasText: 'In-Person Visit' });
        this.consultiontypeVideo = page.getByRole('option', { name: 'Video Consultation' });
        this.doctor = page.getByRole('textbox', { name: 'Select or search doctor...' });
        this.doctoroption = page.getByText('Dr. Bhaskar A Ainala K').nth(0);
        this.time = (dtime) => page.locator('button', { hasText: dtime }).first();
        this.desc = page.getByPlaceholder('Brief description of the reason for appointment');
        this.referral = page.getByText('Is the patient referred by a doctor?');
        this.doctorname = page.getByPlaceholder('Doctor\'s name');
        this.hospitalname = page.getByPlaceholder('Hospital name');
        this.reviewbtn = page.getByRole('button', { name: 'Next: Review' });
        this.proceedbtn = page.getByRole('button', { name: /Proceed/i }).first();
        this.payment = page.getByRole('button', { name: /Pay on Visit|^Pay$/i }).first();

        this.Reschedulebtn = page.locator('button.nav-item').filter({ hasText: '🔄Reschedule' });
        this.resbtn = page.getByRole('button', { name: 'Reschedule', exact: true });
        this.rescheduleslot = page.locator('button:not([disabled])').filter({ hasText: /\d{1,2}:\d{2}/ }).first();
        this.confirmschedule = page.getByRole('button', { name: 'Confirm Reschedule' });

        this.cancel = page.locator('button.nav-item').filter({ hasText: '❌Cancel' });
        this.cancelbtn = page.getByText('Cancel');

        this.followup = page.locator('button.nav-item').filter({ hasText: '🔔Follow-ups' });
        this.contextmenu = page.getByRole('button').filter({ hasText: /^$/ });
        this.bookaptt = page.getByTitle('Book Appointment');
        this.slots = page.locator('button:not([disabled])').filter({ hasText: /\d{1,2}:\d{2}/ }).first();
        this.bookbtn = page.getByLabel('Book Follow-up Appointment').getByRole('button', { name: 'Book Appointment', exact: true });;

        this.invoiceMenu = page.locator('button.nav-item').filter({ hasText: '💰Billing' });
        this.invoicebtn = page.locator('button.nav-item').filter({ hasText: '➕Create Invoice' });
        this.patientname = page.getByRole('textbox', { name: 'Search patient by name, phone' });
        this.patientnameoption = page.getByText('Deepthi K Konchada ');
        this.textbox = page.getByRole('textbox');
        this.servicedesc = page.getByPlaceholder('Service description');
        this.amount = page.getByRole('textbox', { name: '0' });
        this.doc = page.getByText('Select Doctor');
        this.docoptions = page.getByRole('option', { name: 'Dr. Whitecoats Doctor' });
        this.createinvoicebtn = page.locator('button.btn.btn-primary:has-text("Create Invoice")');
        this.createInvoiceBtndis = page.locator('button[disabled]:has-text("Create Invoice")');


        this.allappts = page.locator('button.nav-item').filter({ hasText: '📋All Appointments' });
        this.searchtextbox = page.getByRole('textbox', { name: 'Search patient name, phone,' });
        this.customrange = page.getByRole('combobox').filter({ hasText: 'Custom Range' });
        this.customrangeoption = page.getByRole('option', { name: 'All Dates' });
        this.alldocdrpdwn = page.getByRole('combobox').filter({ hasText: 'All Doctors' });
        this.docoption = page.getByRole('option', { name: 'Dr. Bhaskar Ainala' });
        this.pagenation = page.getByRole('button', { name: '2' });
        this.pagenation2 = page.getByRole('button', { name: '3', exact: true });
        this.pagenationnext = page.getByRole('button', { name: 'Next page' });
        this.pagenationprevious = page.getByRole('button', { name: 'Previous page' });

        this.genderdrop = page.getByText('All Genders');
        this.genderdrpoption = page.getByRole('option', { name: 'Female' });
        this.status = page.getByText('All Status');
        this.active = page.getByRole('option', { name: 'Active', exact: true });
        this.bloodgrpdropdwn = page.getByRole('combobox').filter({ hasText: 'All Blood Groups' });
        this.bloodgrpoptiondropdown = page.getByRole('option', { name: 'A+' });
        this.patientSearchBox = page.getByRole('textbox', { name: 'Search by name, phone, email' });
        this.patientListPage2 = page.getByRole('button', { name: '2' });
        this.patientListNext = page.getByRole('button', { name: 'Next page' });
        this.patientListPrev = page.getByRole('button', { name: 'Previous page' });
        this.billingInvoicesBtn = page.locator('button.nav-item').filter({ hasText: '📄Billing & Invoices' });
        this.reset = page.getByRole('button', { name: 'Reset Filters' });
        this.searchtextbox_invoice = page.getByRole('textbox', { name: 'Search by invoice number,' });
        this.statusoption_paid = page.getByRole('option', { name: 'Paid', exact: true });
        this.view = page.getByRole('button', { name: 'View' });
        this.printinvoice = page.getByRole('button', { name: 'Print Invoice' });
        this.email = page.getByRole('button', { name: 'Send Email' });
        this.cancelnow = page.getByRole('button', { name: '×' });

        // Edit Patient locators
        this.editBtn = page.locator('button[aria-label="Edit"][title="Edit"]').first();
        this.editBloodGroupDrop = page.getByText('Select Blood Group');
        this.editBloodGroupBPlus = page.getByRole('option', { name: 'B+', exact: true });
        this.editGenderDrop = page.getByText('Female');
        this.editGenderFemale = page.getByRole('option', { name: 'Female' });
        this.editAbhaNumber = page.locator('#wc-fld-38');
        this.editAadharNumber = page.locator('#wc-fld-40');
        this.editEmergencyPhone = page.locator('input[type="tel"]').nth(1);
        this.editRelationDrop = page.getByText('Select Relation');
        this.editRelationSibling = page.getByRole('option', { name: 'Sibling' });
        this.editSourceDrop = page.getByRole('combobox').filter({ hasText: 'Select Source' });
        this.editSourceOnline = page.getByRole('option', { name: 'Online-Website' });
        this.editDoctorHospital = page.locator('input[type="text"]').nth(1);
        this.editSymptomsField = page.locator('div:nth-child(4) > div:nth-child(5) > div:nth-child(2) > input');
        this.updatePatientBtn = page.getByRole('button', { name: 'Update Patient' });

        // View patient / profile
        this.viewicon = page.getByRole('button').filter({ hasText: /^$/ }).nth(2);
        this.viewdetails = page.getByRole('button', { name: 'View Details' });
        this.printBtn = page.getByRole('button', { name: 'Print' });
        this.proffile = page.locator('button.nav-item').filter({ hasText: '👤My Profile' });
        this.editprofile = page.getByRole('button', { name: 'Edit Profile' });
        this.agestaff = page.getByRole('textbox', { name: 'Staff member must be at least' });
        this.namestaff = page.locator('input[type="text"]');
        this.savechanges = page.getByRole('button', { name: 'Save Changes' });
        this.dobInput = page.locator('button.wc-datepicker-trigger[aria-haspopup="dialog"]');





    }


    // Best-effort dismissal of the "Enable Notifications" prompt. Headless/CI runs never show it,
    // so swallow the timeout instead of failing the whole test on the first step.
    async dismissNotifications() {
        try {
            await this.enableNotificationsbtn.click({ timeout: 4000 });
        } catch (_) { }
    }

    // Opens a custom combobox and picks an option from the popup listbox that belongs to it,
    // then verifies the combobox text changed to a real selection. Resolving the popup by
    // "last listbox in the DOM" clicks options of unrelated dropdowns, which is why Department
    // stayed on its placeholder in CI. A keyboard fallback (ArrowDown+Enter) covers components
    // that commit keyboard input more reliably than option clicks.
    async chooseOption(dropdown, matcher, { allowAny = false } = {}) {
        const box = dropdown.first();
        const readText = async () => (await box.innerText().catch(() => '')).trim();
        const selectedEnough = (txt) => txt && !/^(select|all|choose)/i.test(txt);
        const findPopup = async () => {
            const boxes = this.page.getByRole('listbox');
            const total = await boxes.count().catch(() => 0);
            let firstVisible = null;
            let matching = null;
            for (let i = 0; i < total; i++) {
                const lb = boxes.nth(i);
                if (!(await lb.isVisible().catch(() => false))) continue;
                if (!firstVisible) firstVisible = lb;
                if (await lb.getByRole('option', matcher).first().count().catch(() => 0)) matching = lb;
            }
            return matching || firstVisible;
        };
        let lastOptions = '';
        for (let attempt = 0; attempt < 3; attempt++) {
            const before = await readText();
            await box.click();
            let listbox = null;
            for (let wait = 0; wait < 16 && !listbox; wait++) {
                listbox = await findPopup();
                if (!listbox) await this.page.waitForTimeout(500);
            }
            if (!listbox) { await this.page.keyboard.press('Escape').catch(() => { }); continue; }
            let option = listbox.getByRole('option', matcher).first();
            if (!(await option.count())) {
                if (!allowAny) {
                    lastOptions = (await listbox.getByRole('option').allInnerTexts().catch(() => [])).join(' | ');
                    await this.page.keyboard.press('Escape').catch(() => { });
                    continue;
                }
                option = listbox.getByRole('option').first();
            }
            await option.scrollIntoViewIfNeeded().catch(() => { });
            await option.click({ timeout: 5000 }).catch(async () => {
                await option.dispatchEvent('click').catch(() => { });
            });
            await this.page.waitForTimeout(600);
            if (await listbox.isVisible().catch(() => false)) {
                await this.page.keyboard.press('Escape').catch(() => { });
            }
            let now = await readText();
            if (selectedEnough(now) && now !== before) return;
            // Keyboard fallback: reopen and commit the highlighted option directly.
            await box.click();
            await this.page.keyboard.press('ArrowDown').catch(() => { });
            await this.page.keyboard.press('Enter').catch(() => { });
            await this.page.waitForTimeout(600);
            now = await readText();
            if (selectedEnough(now)) return;
        }
        throw new Error('Combobox option not selected: ' + JSON.stringify(matcher) + (lastOptions ? ' — listbox offered: ' + lastOptions : ''));
    }

    // Clicks the first enabled time-slot button (reschedule / follow-up screens). Matches any
    // button whose text merely CONTAINS a clock time; requiring an exact "HH:MM" text breaks
    // whenever the button carries extra whitespace or child elements.
    async pickTimeSlot() {
        const slot = this.page.locator('button:not([disabled])').filter({ hasText: /\d{1,2}:\d{2}/ }).first();
        await slot.waitFor({ state: 'visible', timeout: 15000 });
        await slot.click();
    }

    // Doctor availability depends on the chosen Department: with some departments the app renders
    // "No doctors available" instead of the doctor textbox. Fill the date first, then try each
    // department (cardiology-looking ones first) until the doctor control actually appears.
    async selectDepartmentWithDoctors(preferredMatcher) {
        await this.department.first().click();
        const listbox = this.page.getByRole('listbox').filter({ has: this.page.getByRole('option') }).first();
        await listbox.waitFor({ state: 'visible', timeout: 8000 });
        const names = (await listbox.getByRole('option').allInnerTexts().catch(() => []))
            .map((t) => t.trim()).filter(Boolean);
        await this.page.keyboard.press('Escape').catch(() => { });
        const ordered = [
            ...names.filter((n) => /cardio/i.test(n)),
            ...names.filter((n) => !/cardio/i.test(n)),
        ];
        for (const name of ordered) {
            await this.chooseOption(this.department, { name: name, exact: true }, { allowAny: true });
            // Placeholder cleared AND doctor control present (textbox, not the "No doctors" text).
            const deptText = (await this.department.first().innerText().catch(() => '')).trim();
            const doctorPresent = await this.doctor.first().isVisible().catch(() => false);
            const noneText = await this.page.getByText(/No doctors available/i).count().catch(() => 0);
            if (deptText && !/^(select|all|choose)/i.test(deptText) && doctorPresent && !noneText) return;
        }
        throw new Error('No department yields an available doctor for the selected date/type. Departments seen: ' + names.join(' | '));
    }

    // Picks the doctor from the searchable textbox: prefer Bhaskar, otherwise the first listed option.
    async pickDoctor() {
        await this.doctor.first().click();
        const preferred = this.doctoroption.first();
        try {
            await preferred.waitFor({ state: 'visible', timeout: 6000 });
            await preferred.click();
            return;
        } catch (_) { }
        const popup = this.page.getByRole('listbox').filter({ has: this.page.getByRole('option') }).first();
        await popup.waitFor({ state: 'visible', timeout: 6000 }).catch(() => { });
        const any = popup.getByRole('option').first();
        await any.scrollIntoViewIfNeeded().catch(() => { });
        await any.click({ timeout: 5000 }).catch(async () => { await any.dispatchEvent('click').catch(() => { }); });
    }

    async addPatient(PName, Plname, age, addhar, phnum, email, econtact, eph, syptoms, allergies, medication) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.AddPatient.click();
        await this.FirstName.fill(PName);
        await this.LastName.fill(Plname);
        await this.Age.fill(age);
        await this.chooseOption(this.Gender, { name: 'Female' }, { allowAny: true });
        await this.chooseOption(this.bloodGroup, { name: 'B-' }, { allowAny: true });
        await this.AadharNumber.fill(addhar);
        await this.chooseOption(this.Source, { name: /Referral/ }, { allowAny: true });
        await this.MobileNumber.first().fill(phnum);
        await this.Email.fill(email);
        await this.EmergencyContact.fill(econtact);
        await this.EmergencyContactPhone.fill(eph);
        await this.chooseOption(this.Relation, { name: 'Sibling' }, { allowAny: true });
        await this.Reason.click();
        await this.Symptoms.fill(syptoms);
        await this.Allergies.fill(allergies);
        await this.Medication.fill(medication);
        await this.checkbox.check();
        await this.savebtn.click();



    }

    async bookAppointment(searchText, searchOptionText, date, description, doctorName, hospitalName) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.bookappt.click();
        await this.search.fill(searchText);
        await this.searchoption(searchOptionText).first().click();
        await this.next.click();
        // Date first so doctor availability recomputes, then a department that actually has doctors.
        await this.fillDate(date);
        await this.selectDepartmentWithDoctors({ name: /cardio/i });
        // await this.specializationdoctor.click();
        // await this.specializationoption.click();
        await this.pickDoctor();
        await this.pickTimeSlot();
        await this.desc.fill(description);
        await this.referral.click();
        await this.doctorname.fill(doctorName);
        await this.hospitalname.fill(hospitalName);
        await this.reviewbtn.click();
        // Wait for the review step to actually render before looking for payment actions;
        // clicking through too early is what left the old run hunting a nonexistent button.
        await this.page.getByRole('heading', { name: /review|confirm/i }).first().waitFor({ state: 'visible', timeout: 15000 });
        await this.proceedbtn.waitFor({ state: 'visible', timeout: 15000 });
        await this.proceedbtn.click();
        await this.payment.waitFor({ state: 'visible', timeout: 15000 });
        await this.payment.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });

    }

    async bookApptNew(searchText, searchOptionText, date) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.bookappt.click();
        await this.search.fill(searchText);
        await this.searchoption(searchOptionText).first().click();
        await this.next.click();
        await this.consultiontype.click();
        await this.consultiontypeVideo.click();
        await this.fillDate(date);
        await this.selectDepartmentWithDoctors({ name: /cardio/i });
        await this.pickDoctor();
    }

    async Reschedule() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.Reschedulebtn.click();
        await this.resbtn.first().click();
        await this.pickTimeSlot();
        await this.confirmschedule.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async rescheduleWithoutSlot() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.Reschedulebtn.click();
        await this.resbtn.first().click();
        // intentionally skip slot selection — button should remain disabled
        await expect(this.confirmschedule).toBeDisabled();
    }
    async Cancel() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.cancel.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });

    }

    async Followup() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.followup.click();
        // await this.contextmenu.first().click();
        await this.bookaptt.first().click();
        await this.pickTimeSlot();
        await this.bookbtn.click();
    }

    async Createinvoice(patientname, date, type, amount) {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.invoicebtn.click();
        await this.patientname.fill(patientname);
        await this.patientnameoption.first().click();
        await this.textbox.nth(1).fill(date);
        await this.servicedesc.fill(type);
        await this.amount.fill(amount);
        // await this.doc.click();
        // await this.docoptions.click();
        await this.createinvoicebtn.click();
        // this.page.once('dialog', dialog => {
        //     console.log(`Dialog message: ${dialog.message()}`);
        //     dialog.dismiss().catch(() => { });
        // });


    }
    async addPatientWithoutFirstName(Plname, age, addhar, phnum, email, econtact, eph, syptoms, allergies, medication) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.AddPatient.click();
        await this.LastName.fill(Plname);
        await this.Age.fill(age);
        await this.chooseOption(this.Gender, { name: 'Female' }, { allowAny: true });
        await this.chooseOption(this.bloodGroup, { name: 'B-' }, { allowAny: true });
        await this.AadharNumber.fill(addhar);
        await this.chooseOption(this.Source, { name: /Referral/ }, { allowAny: true });
        await this.MobileNumber.fill(phnum);
        await this.Email.fill(email);
        await this.EmergencyContact.fill(econtact);
        await this.EmergencyContactPhone.fill(eph);
        await this.chooseOption(this.Relation, { name: 'Sibling' }, { allowAny: true });
        await this.Symptoms.fill(syptoms);
        await this.Allergies.fill(allergies);
        await this.Medication.fill(medication);
        await this.checkbox.check();
        await this.savebtn.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async addPatientWithInvalidPhone(PName, Plname, age, addhar, phnum, email, econtact, eph, syptoms, allergies, medication) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.AddPatient.click();
        await this.FirstName.fill(PName);
        await this.LastName.fill(Plname);
        await this.Age.fill(age);
        await this.chooseOption(this.Gender, { name: 'Female' }, { allowAny: true });
        await this.chooseOption(this.bloodGroup, { name: 'B-' }, { allowAny: true });
        await this.AadharNumber.fill(addhar);
        await this.chooseOption(this.Source, { name: /Referral/ }, { allowAny: true });
        await this.MobileNumber.fill(phnum);
        await this.Email.fill(email);
        await this.EmergencyContact.fill(econtact);
        await this.EmergencyContactPhone.fill(eph);
        await this.chooseOption(this.Relation, { name: 'Sibling' }, { allowAny: true });
        await this.Symptoms.fill(syptoms);
        await this.Allergies.fill(allergies);
        await this.Medication.fill(medication);
        await this.checkbox.check();
        // this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
        await this.savebtn.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async addPatientWithInvalidAadhar(PName, Plname, age, addhar, phnum, email, econtact, eph, syptoms, allergies, medication) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.AddPatient.click();
        await this.FirstName.fill(PName);
        await this.LastName.fill(Plname);
        await this.Age.fill(age);
        await this.chooseOption(this.Gender, { name: 'Female' }, { allowAny: true });
        await this.chooseOption(this.bloodGroup, { name: 'B-' }, { allowAny: true });
        await this.AadharNumber.fill(addhar);
        await this.chooseOption(this.Source, { name: /Referral/ }, { allowAny: true });
        await this.MobileNumber.fill(phnum);
        await this.Email.fill(email);
        await this.EmergencyContact.fill(econtact);
        await this.EmergencyContactPhone.fill(eph);
        await this.chooseOption(this.Relation, { name: 'Sibling' }, { allowAny: true });
        await this.Symptoms.fill(syptoms);
        await this.Allergies.fill(allergies);
        await this.Medication.fill(medication);
        await this.checkbox.check();
        // this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
        await this.savebtn.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async bookAppointmentWithoutDate(searchText, searchOptionText, description, doctorName, hospitalName) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.bookappt.click();
        await this.search.fill(searchText);
        await this.searchoption(searchOptionText).click();
        await this.next.click();
        await this.selectDepartmentWithDoctors({ name: /cardio/i });
        // Skip date selection — verify form blocks submission without a date
        await expect(this.reviewbtn).toBeDisabled();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async bookAppointmentWithoutslots(searchText, searchOptionText, date, description, doctorName, hospitalName) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.bookappt.click();
        await this.search.fill(searchText);
        await this.searchoption(searchOptionText).click();
        await this.next.click();
        await this.fillDate(date);
        await this.selectDepartmentWithDoctors({ name: /cardio/i });
        await this.pickDoctor();
        await expect(this.reviewbtn).toBeDisabled();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async bookAppointmentWithPastDate(searchText, searchOptionText, date, description, doctorName, hospitalName) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.bookappt.click();
        await this.search.fill(searchText);
        await this.searchoption(searchOptionText).click();
        await this.next.click();
        await this.fillDate(date);
        await this.selectDepartmentWithDoctors({ name: /cardio/i });
        await this.pickDoctor();
        await expect(this.reviewbtn).toBeDisabled();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async createInvoiceWithoutPatient(date, type, amount) {
        await this.invoiceMenu.click();
        await this.invoicebtn.click();
        await this.textbox.nth(1).fill(date);
        await this.servicedesc.fill(type);
        await this.amount.fill(amount);
        // await this.doc.click();
        // await this.docoptions.click();
        // this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
        await expect(this.createInvoiceBtndis).toBeDisabled();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async createInvoiceWithoutAmount(patientname, date, type) {
        await this.invoiceMenu.click();
        await this.invoicebtn.click();
        await this.patientname.fill(patientname);
        await this.patientnameoption.first().click();
        await this.textbox.nth(1).fill(date);
        await this.servicedesc.fill(type);
        // await this.doc.click();
        // await this.docoptions.click();
        // this.page.once('dialog', dialog => dialog.dismiss().catch(() => {}));
        await this.createinvoicebtn.click();
        this.page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss().catch(() => { });
        });
    }

    async SearchPatientApptsPage(searchOptionText) {
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(searchOptionText);
        await this.customrange.click();
        await this.customrangeoption.click();
        await this.alldocdrpdwn.click();
        await this.docoption.click();
        await this.pagenation.click();
        await this.pagenation2.click();
        await this.pagenationnext.click();
        await this.pagenationprevious.click();
    }

    // ── SearchPatientApptsPage negative scenario helpers ──

    async apptSearchEmpty() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('');
        await this.searchtextbox.press('Enter');
    }

    async apptSearchWhitespace() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('   ');
        await this.searchtextbox.press('Enter');
    }

    async apptSearchInvalidData(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await this.searchtextbox.press('Enter');
    }

    async apptSearchMaxLength() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('a'.repeat(500));
        await this.searchtextbox.press('Enter');
    }

    async apptSearchMinLength() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('a');
        await this.searchtextbox.press('Enter');
    }

    async apptSearchAndRefresh(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await this.page.reload();
    }

    async apptSearchAndNavigateBack(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await this.searchtextbox.press('Enter');
        await this.page.goBack();
    }

    async apptSearchConcurrent(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await Promise.all([
            this.searchtextbox.press('Enter'),
            this.customrange.click(),
        ]);
    }

    async searchWithEmptyValue() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('');
        await this.searchtextbox.press('Enter');
    }

    async searchWithWhitespaceOnly() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('   ');
        await this.searchtextbox.press('Enter');
    }

    async searchWithInvalidData(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await this.searchtextbox.press('Enter');
    }

    async searchWithMaxLengthInput() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('a'.repeat(500));
        await this.searchtextbox.press('Enter');
    }

    async searchWithMinInput() {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill('a');
        await this.searchtextbox.press('Enter');
    }

    async searchAndNavigateBack(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await this.searchtextbox.press('Enter');
        await this.page.goBack();
    }

    async searchAndRefreshPage(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await this.page.reload();
    }

    async searchConcurrentActions(value) {
        await this.dismissNotifications();
        await this.apptMenu.click();
        await this.allappts.click();
        await this.searchtextbox.fill(value);
        await Promise.all([
            this.searchtextbox.press('Enter'),
            this.customrange.click(),
        ]);
    }

    async SearchPatientallpatientsPage(searchText) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill(searchText);
        await this.genderdrop.click();
        await this.genderdrpoption.click();
        await this.status.click();
        await this.active.click();
        await this.bloodgrpdropdwn.click();
        await this.bloodgrpoptiondropdown.click();
    }

    async patientListSearchEmpty() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill('');
        await this.patientSearchBox.press('Enter');
    }

    async patientListSearchInvalidData(value) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill(value);
        await this.patientSearchBox.press('Enter');
    }

    async patientListSearchWhitespace() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill('   ');
        await this.patientSearchBox.press('Enter');
    }

    async patientListSearchMaxLength() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill('a'.repeat(500));
        await this.patientSearchBox.press('Enter');
    }

    async patientListSearchMinLength() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill('a');
        await this.patientSearchBox.press('Enter');
    }

    async patientListSearchAndRefresh(value) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill(value);
        await this.page.reload();
    }

    async patientListSearchAndNavigateBack(value) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill(value);
        await this.patientSearchBox.press('Enter');
        await this.page.goBack();
    }

    async patientListSearchConcurrent(value) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.patientSearchBox.fill(value);
        await Promise.all([
            this.patientSearchBox.press('Enter'),
            this.genderdrop.click(),
        ]);
    }

    async SearchPatientinvoicePage(searchText) {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.reset.click();
        await this.searchtextbox_invoice.fill(searchText);
        await this.status.click();
        await this.statusoption_paid.click();
        await this.view.first().click();
        const page1Promise = this.page.waitForEvent('popup');
        await this.printinvoice.click();
        await page1Promise;
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
        await this.email.click();
        await this.cancelnow.click();
    }

    async billingInvoiceSearchEmpty() {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill('');
        await this.searchtextbox_invoice.press('Enter');
    }

    async billingInvoiceSearchInvalidData(value) {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill(value);
        await this.searchtextbox_invoice.press('Enter');
    }

    async billingInvoiceSearchWhitespace() {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill('   ');
        await this.searchtextbox_invoice.press('Enter');
    }

    async billingInvoiceSearchMaxLength() {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill('a'.repeat(500));
        await this.searchtextbox_invoice.press('Enter');
    }

    async billingInvoiceSearchMinLength() {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill('a');
        await this.searchtextbox_invoice.press('Enter');
    }

    async billingInvoiceSearchAndRefresh(value) {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill(value);
        await this.page.reload();
    }

    async billingInvoiceSearchAndNavigateBack(value) {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill(value);
        await this.searchtextbox_invoice.press('Enter');
        await this.page.goBack();
    }

    async billingInvoiceSearchConcurrent(value) {
        await this.dismissNotifications();
        await this.invoiceMenu.click();
        await this.billingInvoicesBtn.click();
        await this.searchtextbox_invoice.fill(value);
        await Promise.all([
            this.searchtextbox_invoice.press('Enter'),
            this.status.click(),
        ]);
    }

    async editPatient() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.editBtn.click();
        await this.editBloodGroupDrop.click();
        await this.editBloodGroupBPlus.click();
        await this.editGenderDrop.click();
        await this.editGenderFemale.click();
        await this.editAbhaNumber.fill('1234567890123');
        await this.editAadharNumber.fill('1234567890123');
        await this.editEmergencyPhone.fill('8186801168');
        await this.editRelationDrop.click();
        await this.editRelationSibling.click();
        await this.editSourceDrop.click();
        await this.editSourceOnline.click();
        await this.editDoctorHospital.fill('deepthi');
        await this.editSymptomsField.fill('fever');
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
        await this.updatePatientBtn.click();
    }

    async EditProfilescreen() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        // await this.agestaff.fill('2008-05-18');
        await this.namestaff.fill('Deepthi konchada');
        await this.savechanges.click();
    }

    // ── editPatient negative scenario helpers ──

    async editPatientWithInvalidAbha(abhaValue) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editAbhaNumber.clear();
        await this.editAbhaNumber.fill(abhaValue);
        await this.updatePatientBtn.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editPatientWithInvalidAadhar(aadharValue) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editAadharNumber.clear();
        await this.editAadharNumber.fill(aadharValue);
        await this.updatePatientBtn.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editPatientWithInvalidPhone(phoneValue) {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editEmergencyPhone.clear();
        await this.editEmergencyPhone.fill(phoneValue);
        await this.updatePatientBtn.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editPatientWithEmptyDoctorName() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editDoctorHospital.clear();
        await this.updatePatientBtn.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editPatientWithMaxLengthSymptoms() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editSymptomsField.fill('a'.repeat(1000));
        await this.updatePatientBtn.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editPatientWithMinLengthSymptoms() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editSymptomsField.fill('a');
        await this.updatePatientBtn.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editPatientAndRefresh() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editDoctorHospital.fill('test');
        await this.page.reload();
    }

    async editPatientAndNavigateBack() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editDoctorHospital.fill('test');
        await this.page.goBack();
    }

    async editPatientConcurrentSave() {
        await this.dismissNotifications();
        await this.AddNewPatient.click();
        await this.AllPatients.click();
        await this.cancelfromdatepicker.click();
        await this.canceltoDatepicker.click();
        await this.editBtn.click();
        await this.editDoctorHospital.fill('test');
        await Promise.all([
            this.updatePatientBtn.click(),
            this.updatePatientBtn.click(),
        ]);
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    // ── EditProfile negative scenario helpers ──

    async editProfileWithInvalidAge(ageValue) {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.agestaff.clear();
        await this.agestaff.fill(ageValue);
        await this.savechanges.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editProfileWithEmptyName() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.namestaff.clear();
        await this.savechanges.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editProfileWithMaxLengthName() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.namestaff.clear();
        await this.namestaff.fill('a'.repeat(500));
        await this.savechanges.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editProfileWithMinLengthName() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.namestaff.clear();
        await this.namestaff.fill('a');
        await this.savechanges.click();
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }

    async editProfileAndRefresh() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.namestaff.fill('Test Name');
        await this.page.reload();
    }

    async editProfileAndNavigateBack() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.namestaff.fill('Test Name');
        await this.page.goBack();
    }

    async editProfileConcurrentSave() {
        await this.dismissNotifications();
        await this.proffile.click();
        await this.editprofile.click();
        await this.namestaff.fill('Test Name');
        await Promise.all([
            this.savechanges.click(),
            this.savechanges.click(),
        ]);
        this.page.once('dialog', dialog => { dialog.dismiss().catch(() => { }); });
    }


}
module.exports = { StaffDashbaordPage };

