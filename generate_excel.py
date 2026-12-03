from openpyxl import Workbook
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = Workbook()
ws = wb.active
ws.title = "GC Blog Test Cases"

# Colors
HEADER_FILL = PatternFill("solid", fgColor="1F4E79")
POS_FILL    = PatternFill("solid", fgColor="E2EFDA")
NEG_FILL    = PatternFill("solid", fgColor="FCE4D6")
EDGE_FILL   = PatternFill("solid", fgColor="FFF2CC")
MOD_FILL    = PatternFill("solid", fgColor="DDEBF7")
HIGH_FONT   = Font(bold=True, color="C00000")
MED_FONT    = Font(bold=True, color="FF6600")
LOW_FONT    = Font(bold=True, color="70AD47")

thin = Side(style="thin", color="BFBFBF")
border = Border(left=thin, right=thin, top=thin, bottom=thin)

headers = [
    "Test Case ID", "Module", "Scenario", "Test Case Title",
    "Preconditions", "Test Steps", "Expected Result", "Test Type", "Priority"
]

col_widths = [14, 28, 10, 40, 35, 60, 55, 12, 10]

for i, h in enumerate(headers, 1):
    cell = ws.cell(row=1, column=i, value=h)
    cell.fill = HEADER_FILL
    cell.font = Font(bold=True, color="FFFFFF", size=11)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border
    ws.column_dimensions[get_column_letter(i)].width = col_widths[i-1]

ws.row_dimensions[1].height = 30
ws.freeze_panes = "A2"

test_cases = [
["TC_001","Category Selection","Positive","Select B2B category successfully","User is logged into GC, Category selection screen is visible","1. Open GC blog creation screen\n2. Click on Category dropdown\n3. Select B2B","B2B category is selected and the next field label shows 'Client' (not 'User')","Positive","High"],
["TC_002","Category Selection","Positive","Select B2C category successfully","User is logged into GC, Category selection screen is visible","1. Open GC blog creation screen\n2. Click on Category dropdown\n3. Select B2C","B2C category is selected and the system proceeds to specialty selection","Positive","High"],
["TC_003","Category Selection","Positive","Select B2D category successfully","User is logged into GC, Category selection screen is visible","1. Open GC blog creation screen\n2. Click on Category dropdown\n3. Select B2D","B2D category is selected and the system proceeds accordingly","Positive","High"],
["TC_004","Category Selection","Negative","Try to proceed without selecting a category","User is logged into GC, Category selection screen is visible","1. Open GC blog creation screen\n2. Do not select any category\n3. Click Next or Generate","System shows a validation error: 'Please select a category to proceed'","Negative","High"],
["TC_005","Category Selection","Edge","Verify category is always the first step","User is logged into GC","1. Open GC blog creation screen\n2. Observe the order of fields","Category selection appears as the very first input field before any other options","Edge","High"],
["TC_006","B2B - Client Field Label","Positive","Verify field label shows 'Client' for B2B","User has selected B2B category","1. Select B2B category\n2. Observe the label of the next input field","The field label reads 'Client' and not 'User' or any other label","Positive","High"],
["TC_007","B2B - Client Field Label","Negative","Verify field label does NOT show 'User' for B2B","User has selected B2B category","1. Select B2B category\n2. Check if the label says 'User'","The label should NOT say 'User'; it must say 'Client'","Negative","High"],
["TC_008","B2B - Client Identification","Positive","Identify client by exact Zoho account name","B2B is selected, Zoho CRM is integrated with GC","1. Select B2B\n2. Type the exact client name as stored in Zoho CRM\n3. Select from suggestions","Client is identified and matched exactly as stored in Zoho CRM account name field","Positive","High"],
["TC_009","B2B - Client Identification","Positive","Search client by partial name and select from dropdown","B2B is selected, Zoho CRM is integrated","1. Select B2B\n2. Type first 3 letters of a client name\n3. View dropdown suggestions\n4. Select the correct client","Dropdown shows matching clients from Zoho; selecting one populates the full client name correctly","Positive","High"],
["TC_010","B2B - Client Identification","Negative","Enter a client name that does not exist in Zoho","B2B is selected, Zoho CRM is integrated","1. Select B2B\n2. Type a name that does not exist in Zoho (e.g. 'XYZ Fake Clinic')\n3. Observe result","System shows 'No client found' or similar message; does not allow proceeding with unknown client","Negative","High"],
["TC_011","B2B - Client Identification","Negative","Leave client field empty and try to proceed","B2B is selected","1. Select B2B\n2. Leave the Client field blank\n3. Click Next","System shows validation error: 'Client name is required'","Negative","High"],
["TC_012","B2B - Client Identification","Edge","Client name with special characters in Zoho","B2B is selected, Zoho has a client with special characters e.g. St. Mary's & Sons","1. Select B2B\n2. Search for client with special characters\n3. Select the client","Client is found and displayed correctly with special characters intact","Edge","Medium"],
["TC_013","B2B - Client Identification","Edge","Client name with very long name in Zoho","B2B is selected, Zoho has a client with a very long name (100+ characters)","1. Select B2B\n2. Search for the long-named client\n3. Select the client","Client is found, selected, and the full name is displayed without truncation or error","Edge","Medium"],
["TC_014","CTA - Clinic/Doctor Name","Positive","CTA auto-populates with Lead Name from Zoho","B2B client is selected, Zoho Lead Name field is populated","1. Select B2B and a client\n2. Proceed to CTA section\n3. Observe the CTA field","CTA field is auto-populated with the clinic name or doctor name from the Lead Name field in Zoho","Positive","High"],
["TC_015","CTA - Clinic/Doctor Name","Positive","Writer manually edits the auto-populated CTA","B2B client selected, CTA is auto-populated","1. Select B2B and a client\n2. Observe auto-populated CTA\n3. Clear the CTA field\n4. Type a custom CTA text\n5. Generate blog","Blog is generated using the manually entered CTA text, not the auto-populated one","Positive","High"],
["TC_016","CTA - Clinic/Doctor Name","Positive","Writer adds CTA instructions before generating","B2B client selected","1. Select B2B and a client\n2. In the CTA instructions field, type specific instructions\n3. Generate blog","Blog CTA reflects the custom instructions provided by the writer","Positive","High"],
["TC_017","CTA - Clinic/Doctor Name","Negative","Zoho Lead Name field is empty - CTA behavior","B2B client selected, Zoho Lead Name field is blank","1. Select B2B and a client whose Zoho Lead Name is empty\n2. Proceed to CTA section","System either shows a warning that Lead Name is missing or leaves CTA blank with a prompt to fill it manually","Negative","High"],
["TC_018","CTA - Clinic/Doctor Name","Edge","Lead Name in Zoho has special characters","Zoho Lead Name contains special characters like Dr. O'Brien & Associates","1. Select B2B client with special characters in Lead Name\n2. Observe CTA field","CTA is populated with the exact Lead Name including special characters, without encoding errors","Edge","Medium"],
["TC_019","Specialty Selection","Positive","Auto-show specialty for single-specialty client","B2B client with only one specialty is selected","1. Select B2B\n2. Select a client that has only one specialty in Zoho\n3. Observe specialty field","Specialty is automatically populated and shown without requiring manual selection","Positive","High"],
["TC_020","Specialty Selection","Positive","Show specialty dropdown for multi-specialty hospital","B2B client with multiple specialties is selected","1. Select B2B\n2. Select a hospital client with multiple specialties\n3. Observe specialty field","A dropdown appears listing all available specialties; writer must manually select one","Positive","High"],
["TC_021","Specialty Selection","Negative","Try to proceed without selecting specialty for multi-specialty client","B2B multi-specialty client is selected","1. Select B2B and a multi-specialty client\n2. Do not select any specialty\n3. Click Next","System shows validation error: 'Please select a specialty to proceed'","Negative","High"],
["TC_022","Specialty Selection","Edge","Client has no specialty data in Zoho","B2B client selected, no specialty data in Zoho","1. Select B2B and a client with no specialty in Zoho\n2. Observe specialty field","System shows an empty specialty field with a prompt to enter specialty manually or shows a warning","Edge","Medium"],
["TC_023","Condition and Topic","Positive","Select condition from existing list","Specialty is selected","1. Select specialty\n2. Click on Condition dropdown\n3. Select a condition (e.g. Shoulder Pain)","Condition is selected and label clearly reads 'Condition' with helper text 'the health issue'","Positive","High"],
["TC_024","Condition and Topic","Positive","Enter condition manually","Specialty is selected","1. Select specialty\n2. Click on Condition field\n3. Type a custom condition not in the list","Custom condition is accepted and saved","Positive","High"],
["TC_025","Condition and Topic","Positive","Select topic from existing list","Condition is selected","1. Select condition\n2. Click on Topic dropdown\n3. Select a topic (e.g. Manual Therapy)","Topic is selected and label clearly reads 'Topic' with helper text 'what the blog will cover'","Positive","High"],
["TC_026","Condition and Topic","Positive","Enter topic manually","Condition is selected","1. Select condition\n2. Click on Topic field\n3. Type a custom topic","Custom topic is accepted and saved","Positive","High"],
["TC_027","Condition and Topic","Negative","Proceed without selecting condition","Specialty is selected","1. Select specialty\n2. Leave condition blank\n3. Click Next","System shows validation error: 'Please enter or select a condition'","Negative","High"],
["TC_028","Condition and Topic","Negative","Proceed without selecting topic","Condition is selected","1. Select condition\n2. Leave topic blank\n3. Click Next","System shows validation error: 'Please enter or select a topic'","Negative","High"],
["TC_029","Condition and Topic","Edge","Condition and topic fields have same value","Writer enters same text in both condition and topic","1. Enter 'PCOS' in condition\n2. Enter 'PCOS' in topic\n3. Click Next","System accepts both values; blog is generated with both fields","Edge","Low"],
["TC_030","Tonality Selection","Positive","Select one tonality option from the list","Blog inputs are being filled","1. Reach tonality selection step\n2. Observe available options (e.g. Educative, Casual, Fun, Relatable)\n3. Select 'Casual'","Selected tonality is highlighted and saved; blog will be generated in Casual tone","Positive","High"],
["TC_031","Tonality Selection","Positive","Verify 3 to 4 tonality options are shown","Blog inputs are being filled","1. Reach tonality selection step\n2. Count the number of tonality options displayed","Between 3 and 4 tonality options are displayed","Positive","High"],
["TC_032","Tonality Selection","Positive","Verify default tonality is pre-suggested based on blog type","B2B blog type is selected","1. Select B2B and fill inputs\n2. Reach tonality step without selecting anything\n3. Observe pre-selected default","A sensible default tonality is pre-selected based on the blog type (e.g. Educative for B2B clinical blog)","Positive","High"],
["TC_033","Tonality Selection","Negative","Try to proceed without selecting any tonality","No default is pre-selected","1. Reach tonality step\n2. Deselect any pre-selected option\n3. Click Next","System either uses a default or shows a validation error: 'Please select a tone'","Negative","Medium"],
["TC_034","Tonality Selection","Edge","All tonality options are deselected","Blog inputs are being filled","1. Reach tonality step\n2. Deselect all options if possible","System prevents proceeding without at least one tonality selected","Edge","Medium"],
["TC_035","Location","Positive","Location auto-populated from client profile","B2B client with location data in Zoho is selected","1. Select B2B and a client with location in Zoho\n2. Observe location field","Location field is auto-populated from the client's Zoho profile data","Positive","High"],
]

test_cases += [
["TC_036","Location","Positive","Writer corrects auto-populated location","B2B client selected, location is auto-populated","1. Select B2B client\n2. Observe auto-populated location\n3. Clear and type a new location\n4. Proceed","New location entered by writer is used for blog generation","Positive","High"],
["TC_037","Location","Positive","Writer enters location manually when missing","B2B client selected, no location in Zoho","1. Select B2B client with no location in Zoho\n2. Observe empty location field\n3. Type location manually","Manually entered location is accepted and used in blog generation","Positive","High"],
["TC_038","Location","Negative","Location field left empty","B2B client selected, no location in Zoho, writer does not fill it","1. Select B2B client\n2. Leave location field empty\n3. Click Generate","System shows a warning or proceeds with a generic location; does not silently ignore missing location","Negative","Medium"],
["TC_039","Location","Edge","Location with non-English characters","Writer enters a location with non-English characters e.g. 'München' or 'Bengaluru'","1. Enter a location with special/non-English characters\n2. Proceed to generate","Location is accepted and used correctly in blog generation without encoding errors","Edge","Medium"],
["TC_040","Language Selection","Positive","Select English language","Blog inputs are being filled","1. Reach language selection\n2. Select 'English'","Blog is generated in English; Reading Ease target is 60-70","Positive","High"],
["TC_041","Language Selection","Positive","Select a supported regional language","Blog inputs are being filled, regional language is supported","1. Reach language selection\n2. Select a regional language (e.g. Hindi, Tamil)","Blog is generated in the selected regional language","Positive","High"],
["TC_042","Language Selection","Positive","Regional language blog shows English meaning","Regional language is selected and blog is generated","1. Select a regional language\n2. Generate blog\n3. Observe the output","GC checks and improves regional wording and shows the English meaning alongside","Positive","High"],
["TC_043","Language Selection","Positive","Second blog version defaults to English","Regional language blog is generated","1. Select regional language\n2. Generate blog (first version)\n3. Observe second version","Second blog version is automatically generated in English","Positive","High"],
["TC_044","Language Selection","Positive","Original draft is kept separate from second version","Regional language blog is generated","1. Select regional language\n2. Generate blog\n3. Check both versions","Original regional language draft and English second version are separately identifiable and stored","Positive","High"],
["TC_045","Language Selection","Negative","Select unsupported language","Blog inputs are being filled","1. Reach language selection\n2. Attempt to select or type an unsupported language","System shows an error or does not allow selection of unsupported languages","Negative","Medium"],
["TC_046","Blog Structure","Positive","Generated blog contains all standard clinical sections","All inputs are filled, blog is generated","1. Fill all required inputs\n2. Click Generate\n3. Review generated blog structure","Blog contains: Hook line, Causes/Etiology, Statistics, Symptoms/Signs, Risk Factors, Complications, Diagnosis, Treatment, FAQ, Closing Summary","Positive","High"],
["TC_047","Blog Structure","Positive","Writer can omit sections not relevant to topic","Blog is generated with all sections","1. Generate blog\n2. Remove a section that is not relevant (e.g. Statistics for a simple FAQ blog)","Writer can remove sections; remaining sections are saved correctly","Positive","High"],
["TC_048","Blog Structure","Positive","Heading levels follow the defined blog format","Blog is generated","1. Generate blog\n2. Check heading levels (H1, H2, H3)","Heading levels match the blog format defined in section 12 of the requirements","Positive","High"],
["TC_049","Blog Structure","Positive","FAQ section covers a common patient question","Blog is generated","1. Generate blog\n2. Check FAQ section","FAQ section contains at least one common patient question relevant to the topic","Positive","High"],
["TC_050","Blog Structure","Positive","References are in Vancouver style","Blog is generated with references","1. Generate blog\n2. Check references section","All references follow Vancouver citation style","Positive","High"],
["TC_051","Blog Structure","Positive","Author box is present in generated blog","Blog is generated","1. Generate blog\n2. Check for author box at the end","Author box is present and follows the format defined in section 12","Positive","High"],
["TC_052","Blog Structure","Negative","Generate blog with no inputs filled","No inputs are filled","1. Click Generate without filling any inputs","System shows validation errors for all required fields; blog is not generated","Negative","High"],
["TC_053","Medical Disclaimer","Positive","Disclaimer is appended to every generated blog","Blog is generated","1. Fill all inputs\n2. Generate blog\n3. Scroll to the end of the blog","Standard medical disclaimer is present at the end of the blog","Positive","High"],
["TC_054","Medical Disclaimer","Negative","Disclaimer is missing from generated blog","Blog is generated","1. Generate blog\n2. Check if disclaimer is present at the end","If disclaimer is missing, this is a defect; system must always append it","Negative","High"],
["TC_055","Medical Disclaimer","Edge","Disclaimer text matches exactly the defined wording","Blog is generated","1. Generate blog\n2. Copy disclaimer text\n3. Compare with defined text word by word","Disclaimer text matches exactly: 'This content is intended for general educational and informational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional for guidance specific to your condition.'","Edge","High"],
["TC_056","SEO Inputs","Positive","SEO focus uses agreed search terms for topic and location","All inputs including location and topic are filled","1. Fill all inputs including location\n2. Generate blog\n3. Check SEO metadata","Blog includes relevant search terms based on topic and client location without forced repetition","Positive","High"],
["TC_057","SEO Inputs","Positive","URL slug is generated for the blog","Blog is generated","1. Generate blog\n2. Check SEO section for URL slug","A URL slug is generated and shown in the SEO section","Positive","High"],
["TC_058","SEO Inputs","Positive","Image alt text is included in blog output","Blog is generated","1. Generate blog\n2. Check image placeholders","Image alt text is included for each image placeholder in the blog","Positive","High"],
["TC_059","SEO Inputs","Positive","Internal link placeholders are present","Blog is generated","1. Generate blog\n2. Check for internal link placeholders","Internal link placeholders are present in the blog (actual links added manually during publishing)","Positive","High"],
["TC_060","SEO Inputs","Positive","FAQ schema is included where applicable","Blog with FAQ section is generated","1. Generate a blog that includes FAQ\n2. Check SEO output for FAQ schema","FAQ schema markup is included in the SEO output","Positive","High"],
["TC_061","SEO Inputs","Negative","SEO keywords are forced/repeated unnaturally","Blog is generated","1. Generate blog\n2. Read through the content\n3. Check keyword density","Keywords appear naturally; no forced or unnatural repetition of search terms","Negative","Medium"],
["TC_062","Additional Instructions","Positive","Writer adds optional additional instructions","All required inputs are filled","1. Fill all required inputs\n2. In Additional Instructions field, type 'Focus on post-surgery recovery tips'\n3. Generate blog","Blog content reflects the additional instructions provided by the writer","Positive","High"],
["TC_063","Additional Instructions","Positive","Leave additional instructions empty and generate","All required inputs are filled","1. Fill all required inputs\n2. Leave Additional Instructions field empty\n3. Generate blog","Blog is generated successfully without additional instructions; no error shown","Positive","High"],
["TC_064","Additional Instructions","Edge","Additional instructions with very long text","All required inputs are filled","1. Fill all required inputs\n2. Enter 2000+ characters in Additional Instructions\n3. Generate blog","System either accepts the long text or shows a character limit warning; does not crash","Edge","Medium"],
["TC_065","Additional Instructions","Edge","Additional instructions with special characters","All required inputs are filled","1. Enter special characters in Additional Instructions (e.g. <script>, quotes, symbols)\n2. Generate blog","Special characters are handled safely; no injection or display errors","Edge","High"],
["TC_066","Input Summary Preview","Positive","Writer sees selected inputs before generating blog","All inputs are filled","1. Fill all inputs\n2. Click 'Preview Inputs' or proceed to generation step\n3. Observe summary","A summary of all selected inputs is shown to the writer before the blog is generated","Positive","High"],
["TC_067","Input Summary Preview","Negative","Summary shows incorrect input values","All inputs are filled","1. Fill all inputs\n2. View input summary\n3. Compare with what was entered","All values in the summary match exactly what the writer entered","Negative","High"],
["TC_068","Draft Saving","Positive","GC saves inputs with the draft","Blog is generated","1. Generate blog\n2. Save the draft\n3. Reopen the draft","All inputs used to generate the blog are saved alongside the draft","Positive","High"],
["TC_069","Draft Saving","Positive","Original draft and second version are separately identifiable","Regional language blog is generated","1. Generate blog in regional language\n2. Check saved drafts","Original draft (regional language) and second version (English) are stored separately with clear labels","Positive","High"],
["TC_070","Draft Saving","Negative","Draft is lost on page refresh before saving","Blog is generated but not saved","1. Generate blog\n2. Do not save\n3. Refresh the page","System either auto-saves or warns the writer that unsaved changes will be lost","Negative","High"],
]

test_cases += [
["TC_071","Blog Purpose/Format","Positive","Select Symptoms as blog purpose","All inputs are being filled","1. Click on Blog Purpose dropdown\n2. Select 'Symptoms'","Blog is generated focusing on symptoms of the selected condition","Positive","High"],
["TC_072","Blog Purpose/Format","Positive","Select Causes as blog purpose","All inputs are being filled","1. Click on Blog Purpose dropdown\n2. Select 'Causes'","Blog is generated focusing on causes/etiology of the selected condition","Positive","High"],
["TC_073","Blog Purpose/Format","Positive","Select FAQ as blog purpose","All inputs are being filled","1. Click on Blog Purpose dropdown\n2. Select 'FAQ'","Blog is generated in FAQ format covering common patient questions","Positive","High"],
["TC_074","Blog Purpose/Format","Positive","Select Treatment Explanation as blog purpose","All inputs are being filled","1. Click on Blog Purpose dropdown\n2. Select 'Treatment Explanation'","Blog is generated focusing on treatment options for the condition","Positive","High"],
["TC_075","Target Audience","Positive","Select General Readers as target audience","All inputs are being filled","1. Select target audience as 'General Readers'\n2. Generate blog","Blog is written in simple, accessible language suitable for general readers","Positive","High"],
["TC_076","Target Audience","Positive","Select Teenagers as target audience","All inputs are being filled","1. Select target audience as 'Teenagers'\n2. Generate blog","Blog uses age-appropriate language and examples relevant to teenagers","Positive","High"],
["TC_077","Target Audience","Positive","Select Middle Aged as target audience","All inputs are being filled","1. Select target audience as 'Middle Aged'\n2. Generate blog","Blog content and examples are relevant to middle-aged readers","Positive","High"],
["TC_078","Target Audience","Positive","Select Parents as target audience","All inputs are being filled","1. Select target audience as 'Parents'\n2. Generate blog","Blog is written from a parent's perspective with relevant examples","Positive","High"],
["TC_079","Reading Ease","Positive","English blog achieves Reading Ease score of 60-70","English language is selected, blog is generated","1. Select English language\n2. Generate blog\n3. Check Reading Ease score","Blog achieves a Flesch Reading Ease score between 60 and 70","Positive","High"],
["TC_080","Reading Ease","Negative","English blog Reading Ease score is below 60","English language is selected, blog is generated","1. Select English language\n2. Generate blog\n3. Check Reading Ease score","If score is below 60, system flags it as too complex for the target audience","Negative","Medium"],
["TC_081","Location + Tone Adaptation","Positive","Same tone adapted to regional/demographic context","Location and tonality are both selected","1. Select 'Casual' tone and 'Chennai' as location\n2. Generate blog\n3. Compare with same tone for 'London'","Blog content reflects regional/demographic context while maintaining the selected tone","Positive","High"],
["TC_082","Location + Tone Adaptation","Edge","Location is a city with mixed demographics","Location is set to a multicultural city","1. Select a multicultural city as location\n2. Select a tone\n3. Generate blog","Blog is generated with appropriate tone adapted to the general demographic of the location","Edge","Medium"],
["TC_083","B2C Blog - Search","Positive","B2C blog is findable by specialty after submission","B2C blog is submitted","1. Submit a B2C blog for specialty 'Cardiology'\n2. Search for blogs by specialty 'Cardiology'","The submitted B2C blog appears in search results under 'Cardiology' specialty","Positive","High"],
["TC_084","B2B Blog - Search","Positive","B2B blog is findable by client name after submission","B2B blog is submitted","1. Submit a B2B blog for a client\n2. Search by client name","The submitted B2B blog appears in search results for that client name","Positive","High"],
["TC_085","B2B Blog - Search","Positive","B2B blog is findable by blog code after submission","B2B blog is submitted and has a blog code","1. Submit a B2B blog\n2. Note the blog code\n3. Search by blog code","The submitted B2B blog appears in search results for that blog code","Positive","High"],
["TC_086","B2B Blog - Search","Positive","B2B blog is findable by Zoho account name","B2B blog is submitted, Zoho account name is available","1. Submit a B2B blog\n2. Search by Zoho account name","The submitted B2B blog appears in search results for that Zoho account name","Positive","High"],
["TC_087","QC and Approval","Positive","Blog moves to publishing queue after internal QC (no client review needed)","Blog has passed internal QC, client does not require review","1. Complete internal QC\n2. Mark as approved\n3. Observe blog status","Blog moves to the publishing queue automatically without waiting for client approval","Positive","High"],
["TC_088","QC and Approval","Positive","GC requests client approval when client requires it","Blog has passed internal QC, client requires review","1. Complete internal QC\n2. Mark as requiring client review\n3. Observe GC action","GC sends a client approval request; blog does not move to publishing queue until approved","Positive","High"],
["TC_089","QC and Approval","Positive","CRM downloads Word document for client sharing","Blog requires client review","1. Blog is flagged for client review\n2. CRM user downloads the blog as Word document","Word document is downloaded successfully and contains the full blog content","Positive","High"],
["TC_090","QC and Approval","Positive","Content edits blog using same blog code after client feedback","Client feedback is received, blog is in edit state","1. Receive client feedback\n2. Open blog using the same blog code\n3. Make edits\n4. Save","Edits are saved under the same blog code; version history is maintained","Positive","High"],
["TC_091","Publishing","Positive","Publishing selects submitted blog and publishes to connected website","Blog is in publishing queue","1. Go to publishing section\n2. Select the submitted blog\n3. Click Publish","Blog is published to the connected website successfully","Positive","High"],
["TC_092","Publishing","Positive","GC shows publishing outcome and live URL","Blog is published","1. Publish a blog\n2. Observe GC screen after publishing","GC displays the publishing outcome (success/failure) and the live URL of the published blog","Positive","High"],
["TC_093","Publishing","Negative","Publish a blog that has not been approved","Blog is not yet approved","1. Attempt to publish a blog that is still pending approval","System prevents publishing and shows an error: 'Blog must be approved before publishing'","Negative","High"],
["TC_094","Publishing","Edge","Publish blog to website that is temporarily unavailable","Blog is approved, connected website is down","1. Approve blog\n2. Attempt to publish when website is unavailable","System shows an appropriate error message and does not mark the blog as published","Edge","High"],
["TC_095","Editable Draft","Positive","Writer can edit the generated blog draft","Blog is generated","1. Generate blog\n2. Click on any section of the blog\n3. Edit the text","Writer can freely edit any part of the generated blog draft","Positive","High"],
["TC_096","Editable Draft","Positive","Writer can edit image choices in the draft","Blog is generated with image suggestions","1. Generate blog\n2. Click on an image placeholder\n3. Change the image","Writer can change image choices in the draft","Positive","High"],
["TC_097","Editable Draft","Positive","Writer can check text and structure before saving","Blog is generated","1. Generate blog\n2. Review text, structure, and image choices\n3. Make edits\n4. Save","All edits are saved correctly; final saved version reflects writer's changes","Positive","High"],
["TC_098","Guided Question Set","Positive","Guided question set confirmed with PCOS worked example","Guided question set is configured","1. Open blog creation for a PCOS topic\n2. Go through guided questions\n3. Compare with PCOS sample set","Guided questions match the confirmed set; PCOS sample set is used as a reference example","Positive","High"],
["TC_099","Guided Question Set","Edge","Guided question set is updated by Content and SEO team","Admin updates the guided question set","1. Admin updates one of the guided questions\n2. Writer opens a new blog creation\n3. Observe guided questions","Updated question set is reflected immediately for new blog creation sessions","Edge","Medium"],
["TC_100","End-to-End","Positive","Full B2B blog creation flow from category to publishing","GC is set up, Zoho is integrated, website is connected","1. Select B2B\n2. Select client (from Zoho)\n3. Select specialty\n4. Select condition and topic\n5. Select tone, audience, language, location\n6. Add optional instructions\n7. Review input summary\n8. Generate blog\n9. Edit draft\n10. Save\n11. Submit for QC\n12. Approve\n13. Publish","Blog is created, approved, and published successfully; live URL is shown in GC","Positive","High"],
["TC_101","End-to-End","Positive","Full B2C blog creation flow from category to publishing","GC is set up, website is connected","1. Select B2C\n2. Select specialty\n3. Select condition and topic\n4. Select tone, audience, language, location\n5. Generate blog\n6. Edit draft\n7. Save and submit\n8. Publish","B2C blog is created and published; findable by specialty","Positive","High"],
["TC_102","End-to-End","Negative","Full flow with missing mandatory inputs","GC is set up","1. Select B2B\n2. Skip client selection\n3. Skip specialty\n4. Try to generate blog","System shows validation errors for all missing mandatory fields; blog is not generated","Negative","High"],
]

# Write rows
current_module = ""
row_num = 2
for tc in test_cases:
    module = tc[1]
    test_type = tc[7]
    priority = tc[8]

    if module != current_module:
        current_module = module

    for col_num, value in enumerate(tc, 1):
        cell = ws.cell(row=row_num, column=col_num, value=value)
        cell.border = border
        cell.alignment = Alignment(wrap_text=True, vertical="top")

        # Row fill based on test type
        if test_type == "Positive":
            cell.fill = POS_FILL
        elif test_type == "Negative":
            cell.fill = NEG_FILL
        elif test_type == "Edge":
            cell.fill = EDGE_FILL

        # Priority font color
        if col_num == 9:
            if priority == "High":
                cell.font = HIGH_FONT
            elif priority == "Medium":
                cell.font = MED_FONT
            elif priority == "Low":
                cell.font = LOW_FONT

    ws.row_dimensions[row_num].height = 80
    row_num += 1

# Add legend sheet
legend = wb.create_sheet("Legend")
legend_data = [
    ("Color", "Meaning"),
    ("Green (light)", "Positive Test Case"),
    ("Orange (light)", "Negative Test Case"),
    ("Yellow (light)", "Edge Test Case"),
    ("Red text in Priority", "High Priority"),
    ("Orange text in Priority", "Medium Priority"),
    ("Green text in Priority", "Low Priority"),
]
for r, (col1, col2) in enumerate(legend_data, 1):
    c1 = legend.cell(row=r, column=1, value=col1)
    c2 = legend.cell(row=r, column=2, value=col2)
    c1.border = border
    c2.border = border
    if r == 1:
        c1.fill = HEADER_FILL
        c2.fill = HEADER_FILL
        c1.font = Font(bold=True, color="FFFFFF")
        c2.font = Font(bold=True, color="FFFFFF")
    elif "Green" in col1:
        c1.fill = POS_FILL
        c2.fill = POS_FILL
    elif "Orange" in col1:
        c1.fill = NEG_FILL
        c2.fill = NEG_FILL
    elif "Yellow" in col1:
        c1.fill = EDGE_FILL
        c2.fill = EDGE_FILL
legend.column_dimensions["A"].width = 30
legend.column_dimensions["B"].width = 30

output_path = r"c:\Users\DeepthiKonchada\Downloads\AutomationNew\GC_Blog_TestCases.xlsx"
wb.save(output_path)
print(f"Excel file saved: {output_path}")
