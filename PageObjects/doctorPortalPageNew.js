/**
 * doctorPortalPageNew.js
 * Page Object Model for https://emr.whitecoats.com/login/doctor
 * Locators captured live from the application.
 *
 * Pages covered:
 *  1.  Login Page
 *  2.  Dashboard
 *  3.  Appointments – Today
 *  4.  Appointments – Upcoming
 *  5.  Appointments – History
 *  6.  Patients – All Patients
 *  7.  Reviews
 *  8.  Clinical Records – All Consultations
 *  9.  Clinical Records – EMR Cases
 * 10.  Clinical Records – Prescriptions
 * 11.  Clinical Records – Handwritten Prescriptions
 * 12.  My Schedule – Scheduler Details
 * 13.  Earnings
 * 14.  Profile
 * 15.  EMR Edit Page (Consultation Workspace) – /doctor/consultation/:id
 */

class doctorPortalPageNew {
    constructor(page) {
        this.page = page;

        // ── 1. LOGIN PAGE ─────────────────────────────────────────────────────
        this.backBtn               = page.locator('button.back-button');
        this.chooseHospitalBtn     = page.locator('button', { hasText: 'Choose a hospital (optional)' });
        this.emailInput            = page.locator('#wc-fld-1');                          // placeholder="Enter your email"
        this.passwordInput         = page.locator('#wc-fld-2');                          // placeholder="Enter your password"
        this.showPasswordBtn       = page.locator('button[aria-label="Show password"]');
        this.rememberMeCheckbox    = page.locator('input[type="checkbox"]');
        this.signInBtn             = page.locator('button[type="submit"]');               // text="Sign In"
        this.forgotPasswordLink    = page.locator('a.forgot-password');
        this.yesLogoutContinueBtn  = page.locator('button', { hasText: 'Yes, Logout & Continue' });

        // ── 2. DASHBOARD ──────────────────────────────────────────────────────
        this.sidebarToggleBtn      = page.locator('button[aria-label="Toggle sidebar"]');
        this.dashboardNavBtn       = page.locator('button.nav-item', { hasText: 'Dashboard' });
        this.logoutBtn             = page.locator('button.logout-button');
        this.mobileMenuToggleBtn   = page.locator('button[aria-label="Toggle menu"]');
        this.notificationBtn       = page.locator('button.header-action-button').nth(0); // 🔔
        this.supportTicketBtn      = page.locator('button.header-action-button').nth(1); // 🎫
        this.messagesHeaderBtn     = page.locator('button.header-action-button').nth(2); // 💬
        // Quick action buttons on dashboard
        this.writePrescriptionBtn  = page.locator('button.quick-action-btn', { hasText: 'Write Prescription' });
        this.viewEMRBtn            = page.locator('button.quick-action-btn', { hasText: 'View EMR' });
        this.viewReportsBtn        = page.locator('button.quick-action-btn', { hasText: 'View Reports' });
        this.manageScheduleBtn     = page.locator('button.quick-action-btn', { hasText: 'Manage Schedule' });
        this.myPatientsBtn         = page.locator('button.quick-action-btn', { hasText: 'My Patients' });
        this.goToEMRCasesBtn       = page.locator('button', { hasText: 'Go to EMR Cases →' });
        // Dashboard appointment tabs
        this.dashTodayTab          = page.locator('button.tab-btn', { hasText: /Today/ });
        this.dashUpcomingTab       = page.locator('button.tab-btn', { hasText: /Upcoming/ });
        this.dashCompletedTab      = page.locator('button.tab-btn', { hasText: /Completed/ });
        this.dashAllStatusDropdown = page.locator('[role="combobox"][aria-label="All Status"]').first();
        this.dashAllTypesDropdown  = page.locator('[role="combobox"][aria-label="All Types"]').first();
        this.dashResetFiltersBtn   = page.locator('button', { hasText: 'Reset Filters' }).first();

        // ── 3. SIDEBAR NAVIGATION ─────────────────────────────────────────────
        this.appointmentsMenuBtn   = page.locator('button.nav-item', { hasText: 'Appointments' }).first();
        this.patientsMenuBtn       = page.locator('button.nav-item', { hasText: 'Patients' }).first();
        this.reviewsNavBtn         = page.locator('button.nav-item', { hasText: 'Reviews' });
        this.clinicalMenuBtn       = page.locator('button.nav-item', { hasText: 'Clinical Records' });
        this.messagesNavBtn        = page.locator('button.nav-item', { hasText: 'Messages' });
        this.myScheduleMenuBtn     = page.locator('button.nav-item', { hasText: 'My Schedule' });
        this.earningsNavBtn        = page.locator('button.nav-item', { hasText: 'Earnings' });
        this.reportsMenuBtn        = page.locator('button.nav-item', { hasText: 'Reports' });
        this.supportMenuBtn        = page.locator('button.nav-item', { hasText: 'Support & Helpdesk' });
        this.profileNavBtn         = page.locator('button.nav-item', { hasText: 'Profile' });
        // Appointments sub-menu
        this.todayNavBtn           = page.locator('button.nav-item', { hasText: 'Today' });
        this.upcomingNavBtn        = page.locator('button.nav-item', { hasText: 'Upcoming' });
        this.historyNavBtn         = page.locator('button.nav-item', { hasText: 'History' });
        // Patients sub-menu
        this.allPatientsNavBtn     = page.locator('button.nav-item', { hasText: 'All Patients' });
        // Clinical sub-menu
        this.allConsultationsNavBtn       = page.locator('button.nav-item', { hasText: 'All Consultations' });
        this.emrCasesNavBtn               = page.locator('button.nav-item', { hasText: 'EMR Cases' });
        this.prescriptionsNavBtn          = page.locator('button.nav-item', { hasText: 'Prescriptions' });
        this.transcriptionsNavBtn         = page.locator('button.nav-item', { hasText: 'Transcriptions' });
        // My Schedule sub-menu
        this.schedulerDetailsNavBtn       = page.locator('button.nav-item', { hasText: 'Scheduler Details' });
        this.leaveRequestsNavBtn          = page.locator('button.nav-item', { hasText: 'Leave Requests' });

        // ── 4. APPOINTMENTS – TODAY ───────────────────────────────────────────
        this.todayUpcomingTab      = page.locator('button.time-tab', { hasText: 'Upcoming' });
        this.todayPastTab          = page.locator('button.time-tab', { hasText: 'Past' });
        this.todayAllTab           = page.locator('button.time-tab', { hasText: 'All' });
        this.todayAllStatusDropdown= page.locator('[role="combobox"][aria-label="All Status"]');
        this.todayAllTypesDropdown = page.locator('[role="combobox"][aria-label="All Types"]');
        this.todayResetFiltersBtn  = page.locator('button', { hasText: 'Reset Filters' });
        this.todaySummaryBtn       = page.locator('button', { hasText: '📊 Summary' });
        this.todayExportCSVBtn     = page.locator('button', { hasText: 'Export CSV' }).first();
        this.todayTranscriptionsBtn= page.locator('button', { hasText: '🎬 Medical Transcriptions' });
        this.todayFiltersPanelBtn  = page.locator('button.wc-filter-panel-mobile-toggle');

        // ── 5. APPOINTMENTS – UPCOMING ────────────────────────────────────────
        this.upcomingAllStatusDropdown = page.locator('[role="combobox"][aria-label="All Status"]');
        this.upcomingAllTypesDropdown  = page.locator('[role="combobox"][aria-label="All Types"]');
        this.upcomingDateFromInput     = page.locator('#date-from');
        this.upcomingDateToInput       = page.locator('#date-to');
        this.upcomingResetFiltersBtn   = page.locator('button', { hasText: 'Reset Filters' });
        this.upcomingRefreshBtn        = page.locator('button', { hasText: '🔄 Refresh' }).first();
        this.upcomingExportCSVBtn      = page.locator('button', { hasText: 'Export CSV' });
        this.upcomingQuickAllBtn       = page.locator('button.quick-btn', { hasText: 'All' });
        this.upcomingQuickTodayBtn     = page.locator('button.quick-btn', { hasText: 'Today' });
        this.upcomingQuickWeekBtn      = page.locator('button.quick-btn', { hasText: 'This Week' });
        this.upcomingQuickMonthBtn     = page.locator('button.quick-btn', { hasText: 'This Month' });

        // ── 6. APPOINTMENTS – HISTORY ─────────────────────────────────────────
        this.historySearchInput        = page.locator('input[placeholder="Search by patient name, ID, or reason..."]');
        this.historyDateFromInput      = page.locator('#wc-fld-20');
        this.historyDateToInput        = page.locator('#wc-fld-21');
        this.historyAllTypesDropdown   = page.locator('[role="combobox"][aria-label="All Types"]');
        this.historyAllStatusDropdown  = page.locator('[role="combobox"][aria-label="All Status"]');
        this.historyResetFiltersBtn    = page.locator('button', { hasText: 'Reset Filters' });
        this.historyRefreshBtn         = page.locator('button', { hasText: 'Refresh' });
        this.historyExportCSVBtn       = page.locator('button', { hasText: 'Export CSV' });
        this.historyRecordingsBtn      = page.locator('button', { hasText: 'Recordings' });
        this.historyPrevPageBtn        = page.locator('button.wc-pg-btn', { hasText: /Prev/ });
        this.historyNextPageBtn        = page.locator('button.wc-pg-btn', { hasText: /Next/ });
        this.historyPage1Btn           = page.locator('button.wc-pg-num', { hasText: '1' });
        this.historyPage2Btn           = page.locator('button.wc-pg-num', { hasText: '2' });
        this.historyPage3Btn           = page.locator('button.wc-pg-num', { hasText: '3' });
        this.historyViewConsultBtn     = page.locator('button[aria-label="View Consultation"]').first();
        this.historyViewEMRBtn         = page.locator('button[aria-label="View EMR"]').first();
        this.historyMoreActionsBtn     = page.locator('button[aria-label="More actions"]').first();

        // ── 7. PATIENTS – ALL PATIENTS ────────────────────────────────────────
        this.patientSearchInput        = page.locator('input[placeholder="Search by name, phone or patient ID…"]');
        this.patientAllGendersDropdown = page.locator('[role="combobox"][aria-label="All Genders"]');
        this.patientAllBloodGroupsDropdown = page.locator('[role="combobox"][aria-label="All Blood Groups"]');
        this.patientVisitDateFromInput = page.locator('#wc-fld-30');
        this.patientVisitDateToInput   = page.locator('#wc-fld-31');
        this.patientResetFiltersBtn    = page.locator('button', { hasText: 'Reset Filters' });
        this.patientExportCSVBtn       = page.locator('button', { hasText: 'Export CSV' });
        this.patientViewRecordsBtn     = page.locator('button[aria-label="View Records"]').first();
        this.patientCreateRxBtn        = page.locator('button[aria-label="Create Prescription"]').first();
        this.patientPrevPageBtn        = page.locator('button.wc-pg-btn', { hasText: /Prev/ });
        this.patientNextPageBtn        = page.locator('button.wc-pg-btn', { hasText: /Next/ });

        // ── 8. REVIEWS ────────────────────────────────────────────────────────
        this.reviewSearchInput         = page.locator('input[placeholder="Search by patient name or comment..."]');
        this.reviewAllRatingsDropdown  = page.locator('[role="combobox"][aria-label="All Ratings"]');
        this.reviewDateFromInput       = page.locator('#wc-fld-34');
        this.reviewDateToInput         = page.locator('#wc-fld-35');
        this.reviewResetFiltersBtn     = page.locator('button', { hasText: 'Reset Filters' });

        // ── 9. CLINICAL – ALL CONSULTATIONS ──────────────────────────────────
        this.consultationRefreshBtn    = page.locator('button', { hasText: '🔄 Refresh' });
        this.consultationSearchInput   = page.locator('input[placeholder="Search by patient, diagnosis, appointment ID, EMR number..."]');
        this.consultationEMRStatusDropdown = page.locator('[role="combobox"][aria-label="All EMR Status"]');
        this.consultationRxStatusDropdown  = page.locator('[role="combobox"][aria-label="All Rx Status"]');
        this.consultationDateFromInput = page.locator('#wc-fld-40');
        this.consultationDateToInput   = page.locator('#wc-fld-41');
        this.consultationResetFiltersBtn = page.locator('button', { hasText: 'Reset Filters' });
        this.consultationViewBtn       = page.locator('button[aria-label="View"]').first();
        this.consultationEditBtn       = page.locator('button[aria-label="Edit"]').first();
        this.consultationPrevPageBtn   = page.locator('button.wc-pg-btn', { hasText: /Prev/ });
        this.consultationNextPageBtn   = page.locator('button.wc-pg-btn', { hasText: /Next/ });
        this.consultationPage1Btn      = page.locator('button.wc-pg-num', { hasText: '1' });

        // ── 10. CLINICAL – EMR CASES ──────────────────────────────────────────
        this.emrCaseRefreshBtn         = page.locator('button', { hasText: '🔄 Refresh' });
        this.emrCaseExportCSVBtn       = page.locator('button', { hasText: 'Export CSV' });
        this.emrCaseSearchInput        = page.locator('input[placeholder="Search by patient, case number, or diagnosis..."]');
        this.emrCaseAllStatusDropdown  = page.locator('[role="combobox"][aria-label="All Status"]');
        this.emrCaseDateFromInput      = page.locator('#wc-fld-44');
        this.emrCaseDateToInput        = page.locator('#wc-fld-45');
        this.emrCaseSortByDropdown     = page.locator('[role="combobox"][aria-label="Date"]');
        this.emrCaseResetFiltersBtn    = page.locator('button', { hasText: 'Reset Filters' });
        this.emrCaseSortOrderBtn       = page.locator('button', { hasText: '↓ Desc' });
        this.emrCaseViewBtn            = page.locator('button', { hasText: '👁️ View' }).first();
        this.emrCaseEditBtn            = page.locator('button', { hasText: '✏️ Edit' }).first();
        this.emrCaseChangesBtn         = page.locator('button', { hasText: '🔄 Changes' }).first();
        this.emrCaseRxBtn              = page.locator('button', { hasText: '💊 Rx' }).first();
        this.emrCasePrintBtn           = page.locator('button', { hasText: '📄 Print' }).first();
        this.emrCasePrevPageBtn        = page.locator('button.wc-pg-btn', { hasText: /Prev/ });
        this.emrCaseNextPageBtn        = page.locator('button.wc-pg-btn', { hasText: /Next/ });

        // ── 11. CLINICAL – PRESCRIPTIONS ─────────────────────────────────────
        this.digitalPrescriptionsTab   = page.locator('button', { hasText: '💊 Digital Prescriptions' });
        this.handwrittenPrescriptionsTab = page.locator('button', { hasText: '📝 Handwritten Prescriptions' });
        this.newPrescriptionBtn        = page.locator('button', { hasText: 'New Prescription' });
        this.prescriptionAnalyticsBtn  = page.locator('button', { hasText: 'Analytics' });
        this.prescriptionExportCSVBtn  = page.locator('button', { hasText: 'Export CSV' });
        this.prescriptionSearchInput   = page.locator('input[placeholder="Search by patient, Rx number, appointment ID, EMR number, or diagnosis..."]');
        this.prescriptionDateFromInput = page.locator('#wc-fld-48');
        this.prescriptionDateToInput   = page.locator('#wc-fld-49');
        this.prescriptionResetFiltersBtn = page.locator('button', { hasText: 'Reset Filters' });
        this.prescriptionViewBtn       = page.locator('button[aria-label="View"]').first();
        this.prescriptionViewHistoryBtn= page.locator('button[aria-label="View History"]').first();
        this.prescriptionMoreActionsBtn= page.locator('button[aria-label="More actions"]').first();
        this.prescriptionPrevPageBtn   = page.locator('button.wc-pg-btn', { hasText: /Prev/ });
        this.prescriptionNextPageBtn   = page.locator('button.wc-pg-btn', { hasText: /Next/ });

        // ── 12. MY SCHEDULE – SCHEDULER DETAILS ──────────────────────────────
        this.scheduleAddBtn            = page.locator('button.sched-add-btn');           // "+ Add Schedule"
        this.scheduleAllDaysDropdown   = page.locator('[role="combobox"][aria-label="All Days"]');
        this.scheduleAllFilterBtn      = page.locator('button', { hasText: 'All' }).first();
        this.scheduleActiveFilterBtn   = page.locator('button', { hasText: 'Active' });
        this.scheduleInactiveFilterBtn = page.locator('button', { hasText: 'Inactive' });
        this.scheduleEditBtn           = page.locator('button[aria-label="Edit"]').first();
        this.scheduleDeleteBtn         = page.locator('button[aria-label="Delete"]').first();

        // ── 13. EARNINGS ──────────────────────────────────────────────────────
        this.earningsRefreshBtn        = page.locator('button', { hasText: '🔄 Refresh' });
        this.earningsWeekBtn           = page.locator('button', { hasText: 'Week' });
        this.earningsMonthBtn          = page.locator('button', { hasText: 'Month' });
        this.earningsYearBtn           = page.locator('button', { hasText: 'Year' });
        this.earningsExportCSVBtn      = page.locator('button', { hasText: 'Export CSV' });
        this.earningsSearchInput       = page.locator('input[placeholder="Search patient or ID..."]');
        this.earningsAllStatusesDropdown = page.locator('[role="combobox"][aria-label="All Statuses"]');
        this.earningsAllTypesDropdown  = page.locator('[role="combobox"][aria-label="All Types"]');
        this.earningsDateFromInput     = page.locator('#wc-fld-54');
        this.earningsDateToInput       = page.locator('#wc-fld-55');
        this.earningsResetFiltersBtn   = page.locator('button', { hasText: 'Reset Filters' });
        this.earningsPrevPageBtn       = page.locator('button.wc-pg-btn', { hasText: /Prev/ });
        this.earningsNextPageBtn       = page.locator('button.wc-pg-btn', { hasText: /Next/ });
        this.earningsPage1Btn          = page.locator('button.wc-pg-num', { hasText: '1' });
        this.earningsPage2Btn          = page.locator('button.wc-pg-num', { hasText: '2' });

        // ── 15. EMR EDIT PAGE (Consultation Workspace) ──────────────────────
        // URL pattern: /doctor/consultation/:id
        this.emrRecordConsultationBtn  = page.locator('button', { hasText: '🎤 Record Consultation' });

        // Vitals
        this.emrBpInput                = page.locator('#wc-fld-16');   // placeholder="120/80 mmHg"
        this.emrTempInput              = page.locator('#wc-fld-17');   // placeholder="98.6 °F"
        this.emrHeartRateInput         = page.locator('#wc-fld-18');   // placeholder="72 bpm"
        this.emrRespRateInput          = page.locator('#wc-fld-19');   // placeholder="16 /min"
        this.emrSpo2Input              = page.locator('#wc-fld-20');   // placeholder="98%"
        this.emrWeightInput            = page.locator('#wc-fld-21');   // placeholder="kg"
        this.emrHeightInput            = page.locator('#wc-fld-22');   // placeholder="cm"

        // Chief Complaint & Symptoms
        this.emrComplaintInput         = page.locator('#wc-fld-23');   // placeholder="Patient's main complaint..."
        this.emrSymptomsInput          = page.locator('#wc-fld-24');   // placeholder="Describe symptoms..."

        // History
        this.emrHistoryTextarea        = page.locator('#wc-fld-25');   // placeholder="Detailed history of current illness..."
        this.emrConditionsTextarea     = page.locator('#wc-fld-26');   // placeholder="Previous conditions, surgeries..."
        this.emrAllergyTextarea        = page.locator('#wc-fld-27');   // placeholder="Known allergies..."
        this.emrMedicationTextarea     = page.locator('#wc-fld-28');   // placeholder="Medications currently being taken..."

        // Examination & Diagnosis
        this.emrExaminationTextarea    = page.locator('#wc-fld-29');   // placeholder="Examination findings..."
        this.emrDiagnosisInput         = page.locator('#wc-fld-30');   // placeholder="Diagnosis..."
        this.emrDiagnosisStatusDropdown= page.locator('#wc-cmb-32');   // combobox aria-label="Active"
        this.emrAlternativeDxTextarea  = page.locator('#wc-fld-33');   // placeholder="Alternative diagnoses..."
        this.emrTestsOrderedTextarea   = page.locator('#wc-fld-34');   // placeholder="Tests ordered, imaging..."
        this.emrTreatmentTextarea      = page.locator('#wc-fld-35');   // placeholder="Treatment approach, management plan..."
        this.emrClinicalNotesTextarea  = page.locator('#wc-fld-36');   // placeholder="Any other clinical observations..."

        // Diabetes / HPD Section
        this.emrFbsInput               = page.locator('#wc-fld-37');   // placeholder="e.g., 95 mg/dL"
        this.emrPpbsInput              = page.locator('#wc-fld-38');   // placeholder="e.g., 140 mg/dL"
        this.emrHba1cInput             = page.locator('#wc-fld-39');   // placeholder="e.g., 6.5%"
        this.emrSugarNotesTextarea     = page.locator('#wc-fld-40');   // placeholder="Notes on blood sugar trends..."
        this.emrAdherenceTextarea      = page.locator('#wc-fld-41');   // placeholder="Patient's adherence to prescribed medications..."
        this.emrMissedDosesInput       = page.locator('#wc-fld-42');   // placeholder="Number of missed doses"
        this.emrSideEffectsInput       = page.locator('#wc-fld-43');   // placeholder="Any side effects experienced"
        this.emrMedChangesTextarea     = page.locator('#wc-fld-44');   // placeholder="Any changes to medication regimen..."

        // Lifestyle
        this.emrDietTextarea           = page.locator('#wc-fld-45');   // placeholder="Dietary habits, restrictions, compliance..."
        this.emrActivityTextarea       = page.locator('#wc-fld-46');   // placeholder="Physical activity level, type, frequency..."
        this.emrSmokerInput            = page.locator('#wc-fld-47');   // placeholder="e.g., Non-smoker"
        this.emrAlcoholInput           = page.locator('#wc-fld-48');   // placeholder="e.g., None, Occasional"
        this.emrSleepInput             = page.locator('#wc-fld-49');   // placeholder="e.g., 7-8 hours"

        // Complications
        this.emrRetinoTextarea         = page.locator('#wc-fld-50');   // placeholder="Retinopathy screening, visual acuity..."
        this.emrPeripheralTextarea     = page.locator('#wc-fld-51');   // placeholder="Peripheral pulses, sensation, ulcers..."
        this.emrKidneyTextarea         = page.locator('#wc-fld-52');   // placeholder="Creatinine, eGFR, urine albumin..."
        this.emrBpControlTextarea      = page.locator('#wc-fld-53');   // placeholder="BP control, lipid profile, ECG..."
        this.emrNeuropathyTextarea     = page.locator('#wc-fld-54');   // placeholder="Peripheral neuropathy, reflexes, sensation..."

        // Prescription / Medication
        this.emrDrugNameInput          = page.locator('#wc-fld-55');   // placeholder="Drug name..."
        this.emrDrugDosageInput        = page.locator('#wc-fld-56');   // placeholder="500mg, 10ml..."
        this.emrDrugFormDropdown       = page.locator('#wc-cmb-58');   // combobox aria-label="Tablet"
        this.emrDosageFreqInput        = page.locator('#wc-fld-59');   // placeholder="OD, BD, TID, QID..."
        this.emrDaysInput              = page.locator('#wc-fld-60');   // placeholder="Days"
        this.emrQtyInput               = page.locator('#wc-fld-61');   // placeholder="Qty"
        this.emrRouteDropdown          = page.locator('#wc-cmb-63');   // combobox aria-label="Oral"
        this.emrAfterMealInput         = page.locator('#wc-fld-64');   // placeholder="After meals, with water..."
        this.emrAddMedicationBtn       = page.locator('button', { hasText: '+ Add Medication' });

        // Lab Tests & Diet Instructions
        this.emrBloodTestsTextarea     = page.locator('#wc-fld-65');   // placeholder="Complete Blood Count\nBlood Glucose..."
        this.emrDietInstructionsTextarea = page.locator('#wc-fld-66'); // placeholder="Diet instructions, lifestyle advice..."

        // Follow-up & Actions
        this.emrFollowUpDropdown       = page.locator('#wc-cmb-68');   // combobox aria-label="No Follow-up"
        this.emrBackBtn                = page.locator('button', { hasText: '← Back' });
        this.emrUpdateConsultationBtn  = page.locator('button', { hasText: '✅ Update Consultation' });

        // ── 14. PROFILE ───────────────────────────────────────────────────────
        this.editProfileBtn            = page.locator('button', { hasText: 'Edit Profile' });
        this.profilePhotoInput         = page.locator('input[type="file"]').first();
        this.personalInfoTab           = page.locator('button', { hasText: 'P Personal Info' });
        this.professionalTab           = page.locator('button', { hasText: 'PR Professional' });
        this.clinicDetailsTab          = page.locator('button', { hasText: 'C Clinic Details' });
        this.bankAccountTab            = page.locator('button', { hasText: 'B Bank Account' });
        this.profileFirstNameInput     = page.locator('#wc-fld-56');
        this.profileLastNameInput      = page.locator('#wc-fld-57');
        this.profileEmailInput         = page.locator('#wc-fld-58');
        this.profilePhoneInput         = page.locator('#wc-fld-59');
        this.profileDobTrigger         = page.locator('button.wc-datepicker-trigger');
        this.profileGenderDropdown     = page.locator('[role="combobox"][aria-label="Male"]');
        this.profileSignatureInput     = page.locator('input[type="file"]').last();
        this.profileSaveChangesBtn     = page.locator('button', { hasText: 'Save Changes' });
    }

    // ── LOGIN ────────────────────────────────────────────────────────────────
    async validLogin(email = 'owlsure6@gmail.com', password = 'Admin@123') {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInBtn.click();
        await this.page.waitForTimeout(3000);
        if (await this.yesLogoutContinueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
            await this.yesLogoutContinueBtn.click();
            await this.page.waitForTimeout(3000);
        }
    }

    // ── NAVIGATE HELPERS ─────────────────────────────────────────────────────
    async goToTodayAppointments() {
        await this.appointmentsMenuBtn.click();
        await this.todayNavBtn.click();
    }

    async goToUpcomingAppointments() {
        await this.appointmentsMenuBtn.click();
        await this.upcomingNavBtn.click();
    }

    async goToHistoryAppointments() {
        await this.appointmentsMenuBtn.click();
        await this.historyNavBtn.click();
    }

    async goToAllPatients() {
        await this.patientsMenuBtn.click();
        await this.allPatientsNavBtn.click();
    }

    async goToReviews() {
        await this.reviewsNavBtn.click();
    }

    async goToAllConsultations() {
        await this.clinicalMenuBtn.click();
        await this.allConsultationsNavBtn.click();
    }

    async goToEMRCases() {
        await this.clinicalMenuBtn.click();
        await this.emrCasesNavBtn.click();
    }

    async goToPrescriptions() {
        await this.clinicalMenuBtn.click();
        await this.prescriptionsNavBtn.click();
    }

    async goToHandwrittenPrescriptions() {
        await this.goToPrescriptions();
        await this.handwrittenPrescriptionsTab.click();
    }

    async goToSchedulerDetails() {
        await this.myScheduleMenuBtn.click();
        await this.schedulerDetailsNavBtn.click();
    }

    async goToEarnings() {
        await this.earningsNavBtn.click();
    }

    async goToProfile() {
        await this.profileNavBtn.click();
    }

    // Navigate to EMR edit page via Clinical > All Consultations > Edit (first row)
    async goToEMREditPage() {
        await this.goToAllConsultations();
        await this.consultationEditBtn.click();
        await this.page.waitForURL(/\/doctor\/consultation\//,  { timeout: 10000 });
    }
}

module.exports = { doctorPortalPageNew };
