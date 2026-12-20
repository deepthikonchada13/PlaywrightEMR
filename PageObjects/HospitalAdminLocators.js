// ══════════════════════════════════════════════════════════════════════
// Hospital Admin Locators — organized page by page
// ══════════════════════════════════════════════════════════════════════

class HospitalAdminLocators {
    constructor(page) {
        this.page = page;

        // ── LOGIN PAGE ────────────────────────────────────────────────
        this.login_signInBtn       = page.getByRole('navigation').getByRole('button', { name: 'Sign In' });
        this.login_hospitalAdmin   = page.getByRole('button', { name: '🏥 Hospital Admin Hospital' });
        this.login_username        = page.locator("[placeholder='Enter your email']");
        this.login_password        = page.locator("[placeholder='Enter your password']");
        this.login_submitBtn       = page.locator("[type='submit']");
        this.login_logoutContinue  = page.getByRole('button', { name: 'Yes, Logout & Continue' });

        // ── NOTIFICATION POPUP ────────────────────────────────────────
        this.notif_enableBtn       = page.getByRole('button', { name: 'Enable Notifications' });
        this.notif_notNowBtn       = page.getByRole('button', { name: 'Not Now' });

        // ── LEFT NAVIGATION ───────────────────────────────────────────
        this.nav_dashboard         = page.getByRole('button', { name: '🏠 Dashboard' });
        this.nav_branches          = page.getByRole('button', { name: '🏢 Branches ❯' });
        this.nav_allBranches       = page.getByRole('button', { name: '📋 All Branches' });
        this.nav_departments       = page.getByRole('button', { name: '🏥 Departments' });
        this.nav_doctors           = page.getByRole('button', { name: '👨⚕️ Doctors' });
        this.nav_allDoctors        = page.getByRole('button', { name: '📋 All Doctors' });
        this.nav_schedules         = page.getByRole('button', { name: '📅 Schedules' });
        this.nav_specializations   = page.getByRole('button', { name: '🎓 Specializations' });
        this.nav_staffManagement   = page.getByRole('button', { name: '👥 Staff Management ❯' });
        this.nav_allStaff          = page.getByRole('button', { name: '📋 All Staff' });
        this.nav_patients          = page.getByRole('button', { name: '👥 Patients' });
        this.nav_allPatients       = page.getByRole('button', { name: 'All Patients' });
        this.nav_appointments      = page.getByRole('navigation').getByRole('button', { name: '📅 Appointments' });
        this.nav_billing           = page.getByRole('button', { name: '💰 Billing ❯' });
        this.nav_invoices          = page.getByRole('button', { name: '📄 Invoices' });
        this.nav_payments          = page.getByRole('button', { name: '💳 Payments' });
        this.nav_coupons           = page.getByRole('button', { name: '🎟️ Coupons' });
        this.nav_adhocServices     = page.getByRole('button', { name: '🧾 Ad-hoc Services' });

        // ── DEPARTMENTS PAGE ──────────────────────────────────────────
        this.dept_addBtn           = page.getByRole('button', { name: '➕ Add Department' });
        this.dept_searchInput      = page.getByRole('textbox', { name: 'Search by name, code, or head' });
        this.dept_clearSearch      = page.getByRole('button', { name: 'Clear search' });
        this.dept_tabActive        = page.getByRole('button', { name: /Active \(/ });
        this.dept_tabInactive      = page.getByRole('button', { name: /Inactive \(/ });
        this.dept_rowMenuBtn       = page.getByRole('button').filter({ hasText: /^$/ });
        this.dept_editBtn          = page.getByRole('button', { name: 'Edit' });
        this.dept_deleteBtn        = page.getByRole('button', { name: 'Delete' });
        // Add/Edit Department form
        this.dept_form_title       = page.getByRole('textbox', { name: 'e.g., Cardiology Department' });
        this.dept_form_description = page.getByRole('textbox', { name: 'Brief description of the' });
        this.dept_form_floor       = page.getByRole('textbox', { name: 'e.g., 2nd Floor or Ground' });
        this.dept_form_saveBtn     = page.getByRole('button', { name: 'Add Department', exact: true });
        this.dept_form_updateBtn   = page.getByRole('button', { name: 'Update Department' });

        // ── SPECIALIZATIONS PAGE ──────────────────────────────────────
        this.spec_addBtn           = page.getByRole('button', { name: '➕ Add Specialization' });
        this.spec_searchInput      = page.getByRole('textbox', { name: 'Search by name or description' });
        this.spec_clearSearch      = page.getByRole('button', { name: 'Clear search' });
        this.spec_rowMenuBtn       = page.getByRole('button').filter({ hasText: /^$/ });
        this.spec_editBtn          = page.getByRole('button', { name: 'Edit' });
        this.spec_deleteBtn        = page.getByRole('button', { name: 'Delete' });
        // Add/Edit Specialization form
        this.spec_form_title       = page.getByRole('textbox', { name: 'e.g., Cardiology, Neurology,' });
        this.spec_form_description = page.getByRole('textbox', { name: 'Brief description of the' });
        this.spec_form_deptDropdown = page.getByText('Select Department');
        this.spec_form_deptOption  = page.getByRole('option', { name: 'Cardiology' });
        this.spec_form_saveBtn     = page.getByRole('button', { name: 'Add Specialization', exact: true });
        this.spec_form_updateBtn   = page.getByRole('button', { name: 'Update Specialization' });

        // ── ALL BRANCHES PAGE ─────────────────────────────────────────
        this.branch_addBtn         = page.locator('button[title="Add new branch"]');
        this.branch_searchInput    = page.getByRole('textbox', { name: 'Search branches by name, code' });
        this.branch_tabActive      = page.getByRole('button', { name: /Active \(/ });
        this.branch_tabInactive    = page.getByRole('button', { name: /Inactive \(/ });
        this.branch_editBtn        = page.getByRole('button', { name: '✏️ Edit' }).first();
        this.branch_deactivateBtn  = page.getByTitle('Click to deactivate');
        // Add/Edit Branch form
        this.branch_form_title     = page.getByRole('textbox', { name: 'e.g., WhiteCoats Central' });
        this.branch_form_description = page.getByRole('textbox', { name: 'Brief description of the' });
        this.branch_form_address   = page.getByRole('textbox', { name: 'Street address' });
        this.branch_form_email     = page.getByRole('textbox', { name: 'branch@whitecoats.com' });
        this.branch_form_deptDropdown = page.locator("span:has-text('Select departments...')");
        this.branch_form_deptCheckbox = page.locator("input[type='checkbox']");
        this.branch_form_specDropdown = page.getByText('Select specializations...');
        this.branch_form_saveBtn   = page.getByText('Create Branch');
        this.branch_form_updateBtn = page.getByRole('button', { name: 'Update Branch' });
        this.branch_edit_deptBtn   = page.getByRole('button', { name: 'department(s) selected ▼' });
        this.branch_edit_deptOption = page.locator('label').filter({ hasText: 'Cardiology' });
        this.branch_edit_specBtn   = page.getByRole('button', { name: 'specialization(s) selected ▼' });
        this.branch_edit_specOption = page.getByText('Cardiology Specializzation Testt');

        // ── ALL DOCTORS PAGE ──────────────────────────────────────────
        this.doctor_addBtn         = page.getByRole('button', { name: '➕ Add New Doctor' });
        this.doctor_searchInput    = page.getByRole('textbox', { name: 'Search by name, ID, specialization, email, phone...' });
        // Add Doctor form
        this.doctor_form_firstName = page.getByRole('textbox', { name: 'e.g., John' });
        this.doctor_form_lastName  = page.getByRole('textbox', { name: 'e.g., Smith' });
        this.doctor_form_dob       = page.getByRole('textbox').nth(3);
        this.doctor_form_gender    = page.getByRole('combobox').filter({ hasText: 'Select Gender' });
        this.doctor_form_genderOption = page.getByRole('option', { name: 'Female' });
        this.doctor_form_email     = page.getByRole('textbox', { name: 'doctor@whitecoats.com' });
        this.doctor_form_phone     = page.getByRole('textbox', { name: '-digit mobile number' });
        this.doctor_form_regNum    = page.getByRole('textbox', { name: 'Medical Council registration' });
        this.doctor_form_qual      = page.getByRole('textbox', { name: 'e.g., MBBS' });
        this.doctor_form_branch    = page.getByRole('combobox').filter({ hasText: 'Select Branch' });
        this.doctor_form_branchOption = page.getByRole('option', { name: 'Gatchibowli Main Center' }).last();
        this.doctor_form_dept      = page.getByRole('combobox').filter({ hasText: 'Select Department' });
        this.doctor_form_deptOption = page.getByRole('option', { name: 'Cardiology' });
        this.doctor_form_spec      = page.getByRole('combobox').filter({ hasText: 'Select Specialization' });
        this.doctor_form_specOption = page.getByRole('option', { name: 'Cardiology Specializzation Testt' });
        this.doctor_form_fee       = page.getByRole('textbox', { name: 'Fee' });
        this.doctor_form_videoCheck = page.getByRole('checkbox', { name: '📹 Video' });
        this.doctor_form_signature = page.getByText('↑ Upload Signature');
        this.doctor_form_saveBtn   = page.getByRole('button', { name: 'Add Doctor' });

        // ── SCHEDULES PAGE ────────────────────────────────────────────
        this.schedule_addBtn       = page.getByRole('button', { name: '➕ Add Schedule' });
        this.schedule_searchInput  = page.getByRole('textbox', { name: 'Search by doctor name, ID, or' });
        this.schedule_clearSearch  = page.getByRole('button', { name: 'Clear search' });
        this.schedule_doctorFilter = page.getByRole('combobox').filter({ hasText: 'All Doctors' });
        this.schedule_doctorOption = page.getByRole('option', { name: 'Bhaskar A Ainala' });
        this.schedule_dayFilter    = page.getByRole('combobox').filter({ hasText: 'All Days' });
        this.schedule_dayOption    = page.getByRole('option', { name: 'Wednesday' });
        this.schedule_tabAll       = page.getByRole('button', { name: 'All', exact: true });
        this.schedule_tabActive    = page.getByRole('button', { name: 'Active', exact: true });
        this.schedule_tabInactive  = page.getByRole('button', { name: 'Inactive' });
        this.schedule_editBtn      = page.getByRole('button', { name: '✏️' }).nth(1);
        this.schedule_deleteBtn    = page.getByRole('button', { name: '🗑️' });
        // Add Schedule form
        this.schedule_form_docSearch = page.getByRole('textbox', { name: 'Select or search doctor...' });
        this.schedule_form_docOption = page.locator('div').filter({ hasText: 'Bhaskar A Ainala' }).first();
        this.schedule_form_name    = page.getByRole('textbox', { name: 'e.g.,' });
        this.schedule_form_monBtn  = page.getByRole('button', { name: 'Mon' });
        this.schedule_form_wedBtn  = page.getByRole('button', { name: 'Wed' });
        this.schedule_form_satBtn  = page.getByRole('button', { name: 'Sat' });
        this.schedule_form_timeInput = page.locator('input[type="time"]');
        this.schedule_form_consultationType = page.locator('.form-input > svg');
        this.schedule_form_consultOption = page.getByRole('option', { name: '🏥📹 Both (In-Person & Video)' });
        this.schedule_form_saveBtn = page.getByRole('button', { name: 'Create Schedules' });
        this.schedule_form_updateBtn = page.getByRole('button', { name: 'Update Schedule' });

        // ── ALL STAFF PAGE ─────────────────────────────────────────────
        this.staff_addBtn          = page.getByText('➕ Add Staff');
        this.staff_searchInput     = page.getByRole('textbox', { name: 'Search by name, ID, email, or' });
        this.staff_clearSearch     = page.getByRole('button', { name: 'Clear search' });
        this.staff_branchFilter    = page.getByText('All Branches');
        this.staff_deptFilter      = page.getByText('All Departments', { exact: true });
        this.staff_roleFilter      = page.getByRole('combobox').filter({ hasText: 'All Roles' });
        this.staff_statusFilter    = page.getByText('All Status');
        this.staff_genderFilter    = page.getByRole('combobox').filter({ hasText: 'All Genders' });
        this.staff_bloodGroupFilter = page.getByRole('combobox').filter({ hasText: 'All Blood Groups' });
        this.staff_startDate       = page.getByRole('textbox').nth(1);
        this.staff_endDate         = page.getByRole('textbox').nth(2);
        this.staff_resetFilters    = page.getByRole('button', { name: 'Reset Filters' });
        this.staff_prevPage        = page.getByRole('button', { name: 'Previous page' });
        this.staff_nextPage        = page.getByRole('button', { name: 'Next page' });
        // Add Staff form
        this.staff_form_firstName  = page.getByRole('textbox', { name: 'e.g., John' });
        this.staff_form_lastName   = page.getByRole('textbox', { name: 'e.g., Smith' });
        this.staff_form_dob        = page.getByRole('textbox').nth(5);
        this.staff_form_gender     = page.locator('div[role="combobox"]:has-text("Select Gender")');
        this.staff_form_genderOption = page.getByText('Male');
        this.staff_form_bloodGroup = page.locator('div[role="combobox"]:has-text("Select Blood Group")');
        this.staff_form_bloodOption = page.getByRole('option', { name: 'A+' });
        this.staff_form_email      = page.getByRole('textbox', { name: 'staff@email.com' });
        this.staff_form_phone      = page.getByRole('textbox', { name: '-digit mobile number' });
        this.staff_form_role       = page.getByRole('combobox').filter({ hasText: 'Select Role' });
        this.staff_form_roleOption = page.getByRole('option', { name: 'Receptionist' });
        this.staff_form_branch     = page.getByText('Select Branch', { exact: true });
        this.staff_form_dept       = page.getByText('Select Department');
        this.staff_form_deptOption = page.getByRole('option', { name: 'Cardiology' });
        this.staff_form_shift      = page.getByText('Select Shift');
        this.staff_form_shiftOption = page.getByRole('option', { name: 'Morning' });
        this.staff_form_salary     = page.locator('input[type="text"]').nth(4);
        this.staff_form_saveBtn    = page.getByRole('button', { name: 'Create Staff' });

        // ── ALL PATIENTS PAGE ─────────────────────────────────────────
        this.patient_addBtn        = page.getByRole('button', { name: '➕ Add Patient' });
        // Add Patient form
        this.patient_form_firstName = page.getByRole('textbox', { name: 'e.g., John' });
        this.patient_form_lastName  = page.getByRole('textbox', { name: 'e.g., Smith' });
        this.patient_form_age       = page.getByRole('textbox', { name: 'e.g., 35' });
        this.patient_form_dob       = page.getByRole('textbox').nth(7);
        this.patient_form_gender    = page.locator('div[role="combobox"]:has-text("Select Gender")');
        this.patient_form_genderOption = page.getByText('Male');
        this.patient_form_bloodGroup = page.getByRole('combobox').filter({ hasText: 'Select Blood Group (Optional)' });
        this.patient_form_bloodOption = page.getByRole('option', { name: 'A+' });
        this.patient_form_email     = page.getByRole('textbox', { name: 'patient@email.com' });
        this.patient_form_phone     = page.getByRole('textbox', { name: '-digit mobile number' });
        this.patient_form_aadhar    = page.getByRole('textbox', { name: 'Aadhar Number' });
        this.patient_form_source    = page.getByText('Select Source');
        this.patient_form_sourceOption = page.getByRole('option', { name: 'Referral' });
        this.patient_form_emrName   = page.getByRole('textbox', { name: 'e.g., Jane Doe' });
        this.patient_form_emrPhone  = page.getByRole('textbox', { name: '-digit mobile number' }).nth(1);
        this.patient_form_relation  = page.getByText('Select Relation');
        this.patient_form_relationOption = page.getByRole('option', { name: 'Friend' });
        this.patient_form_consent   = page.getByRole('checkbox', { name: 'Patient Consent: I confirm' });
        this.patient_form_saveBtn   = page.getByRole('button', { name: 'Add Patient', exact: true });

        // ── APPOINTMENTS PAGE ─────────────────────────────────────────
        this.appt_bookBtn          = page.getByRole('button', { name: '+ Book Appointment' });
        this.appt_searchInput      = page.getByRole('textbox', { name: 'Search by ID, patient, doctor' });
        this.appt_clearSearch      = page.getByRole('button', { name: 'Clear search' });
        this.appt_statusFilter     = page.getByText('All Status');
        this.appt_statusConfirmed  = page.getByRole('option', { name: 'Confirmed' });
        this.appt_statusScheduled  = page.getByRole('option', { name: 'Scheduled' });
        this.appt_statusCompleted  = page.getByRole('option', { name: 'Completed' });
        this.appt_statusAll        = page.getByRole('option', { name: 'All Status' });
        this.appt_typeFilter       = page.getByRole('combobox').filter({ hasText: 'All Types' });
        this.appt_typeInPerson     = page.getByRole('option', { name: 'In-Person' });
        this.appt_typeVideo        = page.getByRole('option', { name: 'Video' });
        this.appt_typeAll          = page.getByRole('option', { name: 'All Types' });
        this.appt_branchFilter     = page.getByRole('combobox').filter({ hasText: 'All Branches' });
        this.appt_branchGatch      = page.getByRole('option', { name: 'Gatchibowli Main Center' });
        this.appt_branchAll        = page.getByRole('option', { name: 'All Branches' });
        this.appt_doctorFilter     = page.getByRole('combobox').filter({ hasText: 'All Doctors' });
        this.appt_doctorBhaskar    = page.getByRole('option', { name: 'Bhaskar Ainala' });
        this.appt_doctorAll        = page.getByRole('option', { name: 'All Doctors' });
        this.appt_startDate        = page.getByRole('textbox').nth(1);
        this.appt_endDate          = page.getByRole('textbox').nth(2);
        this.appt_resetFilters     = page.getByRole('button', { name: 'Reset Filters' });
        this.appt_page2            = page.getByRole('button', { name: '2' });
        this.appt_page3            = page.getByRole('button', { name: '3', exact: true });
        this.appt_nextPage         = page.getByRole('button', { name: 'Next page' });
        this.appt_prevPage         = page.getByRole('button', { name: 'Previous page' });
        // Book Appointment wizard — Step 1: Patient
        this.appt_form_patientSearch = page.getByRole('textbox', { name: 'Search by name, phone, or' });
        this.appt_form_patientResult = page.getByText('Deepthi K Konchada9346393986');
        this.appt_form_nextDetailsBtn = page.getByRole('button', { name: 'Next: Appointment Details' });
        // Book Appointment wizard — Step 2: Details
        this.appt_form_branchSelect  = page.locator('select.branch-selector');
        this.appt_form_typeDropdown  = page.getByRole('combobox').filter({ hasText: 'In-Person Visit' });
        this.appt_form_typeVideo     = page.getByRole('option', { name: 'Video Consultation' });
        this.appt_form_visitType     = page.getByRole('combobox').filter({ hasText: 'Regular' });
        this.appt_form_visitFirst    = page.getByRole('option', { name: 'First Consult' });
        this.appt_form_deptDropdown  = page.getByRole('combobox').filter({ hasText: 'Select Department' });
        this.appt_form_deptOption    = page.getByRole('option', { name: 'Cardiac Issue' });
        this.appt_form_date          = page.locator('input[type="date"]');
        this.appt_form_doctorSearch  = page.getByRole('textbox', { name: 'Select or search doctor...' });
        this.appt_form_doctorOption  = page.getByText('Dr. Bhaskar Ainala');
        this.appt_form_timeSlot      = page.locator('button.time-slot-btn').first();
        this.appt_form_notes         = page.getByRole('textbox', { name: 'Brief description of the' });
        this.appt_form_nextReviewBtn = page.getByRole('button', { name: 'Next: Review' });
        // Book Appointment wizard — Step 3: Payment
        this.appt_form_proceedPayBtn = page.getByRole('button', { name: 'Proceed to Payment' });
        this.appt_form_sharePayBtn   = page.getByRole('button', { name: 'Share Payment Link (SMS)' });

        // ── INVOICES PAGE ─────────────────────────────────────────────
        this.invoice_createBtn     = page.getByRole('button', { name: '+ Create Invoice' });
        this.invoice_searchInput   = page.getByRole('textbox', { name: 'Search by invoice ID, patient' });
        this.invoice_clearSearch   = page.getByRole('button', { name: 'Clear search' });
        this.invoice_statusFilter  = page.getByRole('combobox').filter({ hasText: 'All Status' });
        this.invoice_statusPaid    = page.getByRole('option', { name: 'Paid' });
        this.invoice_statusAll     = page.getByRole('option', { name: 'All Status' });
        this.invoice_branchFilter  = page.getByRole('combobox').filter({ hasText: 'All Branches' });
        this.invoice_branchGatch   = page.getByRole('option', { name: 'Gatchibowli Main Center' });
        this.invoice_branchSunrise = page.getByRole('option', { name: 'Sunrise Multi Specialty' });
        this.invoice_branchAll     = page.getByRole('option', { name: 'All Branches' });
        this.invoice_startDate     = page.getByRole('textbox').nth(1);
        this.invoice_endDate       = page.getByRole('textbox').nth(2);
        this.invoice_resetFilters  = page.getByRole('button', { name: 'Reset Filters' });
        this.invoice_page2         = page.getByRole('button', { name: '2', exact: true });
        this.invoice_page3         = page.getByRole('button', { name: '3', exact: true });
        this.invoice_nextPage      = page.getByRole('button', { name: 'Next page' });
        this.invoice_prevPage      = page.getByRole('button', { name: 'Previous page' });
        // Create Invoice form
        this.invoice_form_branch   = page.locator('select');
        this.invoice_form_patient  = page.getByRole('combobox').filter({ hasText: 'Select Patient' });
        this.invoice_form_patientOption = page.getByRole('option', { name: 'Deepthi K Konchada - 9346393986 - NE-PAT-26-1' });
        this.invoice_form_serviceDesc = page.getByRole('textbox', { name: 'e.g., Consultation' });
        this.invoice_form_qty      = page.locator('input[type="text"]').nth(2);
        this.invoice_form_unitPrice = page.locator('input[type="text"]').nth(3);
        this.invoice_form_discount = page.locator('div:nth-child(6) > div > .form-input');
        this.invoice_form_notes    = page.getByRole('textbox', { name: 'Additional notes...' });
        this.invoice_form_saveBtn  = page.getByRole('button', { name: 'Create Invoice', exact: true });

        // ── PAYMENTS PAGE ─────────────────────────────────────────────
        this.payment_searchInput   = page.getByRole('textbox', { name: 'Search by payment ID, invoice' });
        this.payment_clearSearch   = page.getByRole('button', { name: 'Clear search' });
        this.payment_statusFilter  = page.getByRole('combobox').filter({ hasText: 'All Status' });
        this.payment_statusCompleted = page.getByRole('option', { name: 'Completed' });
        this.payment_statusFailed  = page.getByRole('option', { name: 'Failed' });
        this.payment_statusAll     = page.getByRole('option', { name: 'All Status' });
        this.payment_methodFilter  = page.getByRole('combobox').filter({ hasText: 'All Methods' });
        this.payment_methodCredit  = page.getByRole('option', { name: 'Credit Card' });
        this.payment_methodUpi     = page.getByRole('option', { name: 'UPI' });
        this.payment_methodAll     = page.getByRole('option', { name: 'All Methods' });
        this.payment_branchFilter  = page.getByRole('combobox').filter({ hasText: 'All Branches' });
        this.payment_branchGatch   = page.getByRole('option', { name: 'Gatchibowli Main Center' });
        this.payment_branchAyuman  = page.getByRole('option', { name: 'Ayuman Hospitals' });
        this.payment_branchAll     = page.getByRole('option', { name: 'All Branches' });
        this.payment_startDate     = page.getByRole('textbox').nth(1);
        this.payment_endDate       = page.getByRole('textbox').nth(2);
        this.payment_resetFilters  = page.getByRole('button', { name: 'Reset Filters' });
        this.payment_page2         = page.getByRole('button', { name: '2' });
        this.payment_nextPage      = page.getByRole('button', { name: 'Next page' });
        this.payment_prevPage      = page.getByRole('button', { name: 'Previous page' });

        // ── COUPONS PAGE ──────────────────────────────────────────────
        this.coupon_addBtn         = page.getByRole('button', { name: '➕ Add Coupon' });
        this.coupon_searchInput    = page.getByRole('textbox', { name: 'Search by name or code...' });
        this.coupon_clearSearch    = page.getByRole('button', { name: 'Clear search' });
        this.coupon_campaignFilter = page.getByText('All Campaigns');
        this.coupon_campaignNone   = page.getByRole('option', { name: 'No Campaign' });
        this.coupon_campaignAll    = page.getByRole('option', { name: 'All Campaigns' });
        this.coupon_rowMenuBtn     = page.getByRole('button').filter({ hasText: /^$/ });
        this.coupon_editBtn        = page.getByRole('button', { name: 'Edit' });
        // Add/Edit Coupon form
        this.coupon_form_name      = page.getByRole('textbox', { name: 'e.g., 10% Discount' });
        this.coupon_form_code      = page.getByRole('textbox', { name: 'e.g., SAVE10' });
        this.coupon_form_typeDropdown = page.getByRole('combobox').filter({ hasText: 'Percentage Discount' });
        this.coupon_form_typeOption = page.getByRole('option', { name: 'Medical Camp (Free' });
        this.coupon_form_startDate = page.getByRole('textbox').nth(3);
        this.coupon_form_endDate   = page.getByRole('textbox').nth(4);
        this.coupon_form_usageLimit = page.getByRole('spinbutton', { name: 'Unlimited' });
        this.coupon_form_discountValue = page.getByRole('spinbutton').nth(1);
        this.coupon_form_saveBtn   = page.getByRole('button', { name: 'Add Coupon', exact: true });
        this.coupon_form_updateBtn = page.getByRole('button', { name: 'Update Coupon' });

        // ── AD-HOC SERVICES PAGE ───────────────────────────────────────
        this.adhoc_addBtn          = page.getByRole('button', { name: '➕ Add Service' });
        this.adhoc_searchInput     = page.getByRole('textbox', { name: 'Search by name or code...' });
        this.adhoc_clearSearch     = page.getByRole('button', { name: 'Clear search' });
        this.adhoc_statusFilter    = page.getByText('All Statuses');
        this.adhoc_statusDeleted   = page.getByRole('option', { name: 'Deleted' });
        this.adhoc_rowMenuBtn      = page.getByRole('button').filter({ hasText: /^$/ });
        this.adhoc_editBtn         = page.getByRole('button', { name: 'Edit' });
        // Add/Edit Ad-hoc Service form
        this.adhoc_form_name       = page.getByRole('textbox', { name: 'e.g. Monsoon Fever' });
        this.adhoc_form_serviceType = page.getByRole('combobox').nth(2);
        this.adhoc_form_billingPrice = page.getByRole('spinbutton').first();
        this.adhoc_form_refPrice   = page.getByRole('spinbutton', { name: 'Optional reference price' });
        this.adhoc_form_visibility = page.getByRole('combobox').nth(3);
        this.adhoc_form_quantity   = page.getByRole('spinbutton').nth(2);
        this.adhoc_form_expiryDate = page.getByRole('textbox').nth(3);
        this.adhoc_form_notes      = page.locator('textarea');
        this.adhoc_form_saveBtn    = page.getByRole('button', { name: 'Add & Use in Bill' });
        this.adhoc_form_updateBtn  = page.getByRole('button', { name: 'Save Changes' });
    }
}

module.exports = { HospitalAdminLocators };
