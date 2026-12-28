/* Bhutan guidelines: Health Service Standard 2019. Our own summary; pages are printed page numbers (PDF page = printed) */
(function () {
const H = ["Service", "Where it starts", "Remark"];
const topics = [
{ id: "levels", pg: "1, 17", pdf: 1, t: "The levels of care",
  one: ["Nine levels, from the outreach clinic to Thimphu. **Know what the next level can do before you send the patient.**"],
  b: [
    ["tb", "Levels", ["Short", "Level", "Beds"], [
      ["ORC", "Outreach clinic", "None"],
      ["Sub-post", "Sub-post", "None"],
      ["**PHC**", "Primary Health Centre", "5"],
      ["THC", "Thromde (town) Health Centre", "5"],
      ["**Hospital 3**", "Small hospital", "10"],
      ["**Hospital 2**", "", "20"],
      ["**Hospital 1**", "", "40–60"],
      ["**RRH**", "Regional referral hospital: Mongar, Gelephu", "150"],
      ["**NRH**", "National referral hospital, Thimphu (JDWNRH)", "Over 350"]]],
    ["tb", "Centres with a special task (page 17)", ["Task", "Hospitals"], [
      ["**Caesarean and trauma** (CEmONC)", "Thimphu, Gelephu, Mongar, Phuentsholing, Damphu, Dewathang, Paro, Punakha, Trashigang, Trongsa, Yebilaptsa"],
      ["Trauma", "Gedu, Riserboo"],
      ["**Blood centres**", "Thimphu, Mongar, Gelephu, Phuentsholing, Trongsa, Samdrup Jongkhar"],
      ["Reading of Pap smears", "Thimphu, Mongar, Gelephu, Phuentsholing, Lhuentse, Pema Gatshel, Samtse, Trashigang, Damphu, Wangdue Phodrang, Dagapela"],
      ["Bacterial culture and resistance", "Thimphu, Mongar, Gelephu, Phuentsholing, Paro, Punakha, Samdrup Jongkhar, Samtse, Trashigang"],
      ["Tuberculosis, leprosy, artificial limbs", "Gidakom"]]]],
  flag: ["This is the plan of 2019. A tick means “should offer”, not “is there today”. **Telephone before you send.**"] },

{ id: "every", pg: "1–8", pdf: 1, t: "What every health centre offers",
  one: ["From the sub-post up: outpatients, normal birth, newborn care, vaccines, family planning, first aid, mental health, counselling, forensic first examination."],
  b: [
    ["s", "From the outreach clinic up", ["Pregnancy and postnatal care, family planning, Pap smear taking, vaccines, growth, health education, giving medicines, records, waste rules"]],
    ["s", "From the sub-post up", ["Outpatient care, telemedicine, reporting of diseases, sterilising", "Local anaesthesia, small operations, first aid for fractures", "**Normal birth with basic emergency care**, newborn examination, breastfeeding help", "HIV counselling and testing, adolescents, school health, care at home for the old and dying", "Children’s guideline (IMNCI), primary eye care, basic ear, nose, throat, skin", "Common mental illness, alcohol and drug withdrawal", "Basic life support; basic forensic service; physiotherapy, rehabilitation in the village"]],
    ["s", "PHC", ["5 beds for observation; disaster response"]],
    ["s", "Town health centre", ["As PHC, plus advanced life support, X-ray, ultrasound, laboratory, NCD clinic, simple bone care"]]],
  flag: ["Birth: the sub-post has a tick, the town health centre has none (page 1), yet on page 4 both offer normal birth."] },

{ id: "emergency", pg: "1–3, 9", pdf: 3, t: "Emergency, operation, intensive care",
  one: ["Operation, caesarean, general anaesthesia: **regional hospitals and the named centres only**. Intensive care: **Thimphu, Mongar, Gelephu**."],
  b: [
    ["tb", "From where?", H, [
      ["Basic life support", "Sub-post", ""],
      ["Disaster response", "PHC", ""],
      ["Advanced life support", "Hospital 3", "And town health centre"],
      ["Ambulance, pre-hospital care", "Hospital 3", "Some PHC, Paro airport"],
      ["Triage", "Hospital 2", ""],
      ["Emergency department", "Hospital 1", ""],
      ["**General anaesthesia, general surgery**", "**RRH**", "Hospital 1 and 2 when named centre"],
      ["**Intensive care**: adult", "**RRH**", ""],
      ["Intensive care: child, newborn", "RRH", "And named centres"],
      ["Nerve surgery, cancer, urology, keyhole surgery", "RRH", ""],
      ["Kidney stones by endoscope", "NRH", ""],
      ["Bone operations", "RRH", "And trauma centres"],
      ["Spine, complex trauma, arthroscopy", "RRH", ""],
      ["Joint replacement, hand, tumour, children’s bones", "NRH", ""]]]] },

{ id: "mother", pg: "2, 4–5, 7", pdf: 4, t: "Mother and child",
  one: ["Normal birth everywhere; **vacuum or forceps from Hospital 3; caesarean only in RRH and named centres.**"],
  b: [
    ["tb", "From where?", H, [
      ["Pregnancy care, vaccines, family planning", "ORC", ""],
      ["Normal birth, basic emergency care", "Sub-post", ""],
      ["Ultrasound", "Hospital 3", "And town health centre"],
      ["**Assisted birth**", "**Hospital 3**", ""],
      ["**Caesarean**", "**RRH**", "And CEmONC centres"],
      ["Gynaecological operation, cancer, laparoscopy, hysteroscopy", "RRH", ""],
      ["Acetic acid test (VIA), colposcopy", "RRH", "Hospital with a gynaecologist"],
      ["Mammography", "RRH", ""],
      ["Infertility", "NRH", "<a href=\"#/bt/infert\">Guideline</a>"],
      ["Malnutrition ward", "Hospital 2", ""],
      ["Newborn unit, children’s doctor", "RRH", "And CEmONC centres"],
      ["Children’s surgery", "RRH", ""],
      ["Children’s kidney care", "NRH", ""]]]] },

{ id: "adult", pg: "3–9", pdf: 5, t: "Adults: specialists, imaging, medicines",
  one: ["**X-ray, ultrasound: Hospital 3. ECG: Hospital 2. CT, echo, dialysis, endoscopy: RRH. MRI: Thimphu.**"],
  b: [
    ["tb", "Tests and treatment", H, [
      ["X-ray, ultrasound", "Hospital 3", "And town health centre"],
      ["**ECG**", "**Hospital 2**", ""],
      ["Better ultrasound", "Hospital 1", ""],
      ["**CT, contrast X-ray, echocardiography, endoscopy**", "**RRH**", ""],
      ["**Dialysis**, blood or belly", "**RRH**", ""],
      ["MRI, interventional radiology, transplantation, radiotherapy, chemotherapy", "NRH", ""],
      ["NCD clinic", "Hospital 3", "And town health centre"],
      ["HIV medicine care by the pharmacist, drug information", "Hospital 2", ""]]],
    ["tb", "Specialists", H, [
      ["Lung, infection, heart, stomach, joints, palliative, old age", "RRH", "Lung also Gidakom"],
      ["Nerves, hormones, blood cancer", "NRH", ""],
      ["Eye doctor, general", "Hospital 3", "Special surgery RRH and NRH"],
      ["Dentist", "Hospital 3", "Mouth surgery, prosthesis, braces RRH"],
      ["Ear, nose, throat surgery, hearing, speech", "RRH", "Tumour, plastic NRH"],
      ["Skin specialist", "RRH", "Light, allergy NRH"],
      ["Psychiatrist, psychotherapy, electroconvulsive therapy", "RRH", "Addiction also Gidakom"],
      ["Counsellor", "Hospital 3", ""],
      ["Forensic doctor", "RRH", "<a href=\"#/bt/can\">Child abuse</a>"],
      ["Prosthesis, orthosis", "RRH", "And Gidakom"]]]],
  flag: ["Page 3 calls the special dental services “advanced dermatology services”: a copying mistake.", "No ECG below Hospital 2: think of this in chest pain."] },

{ id: "lab", pg: "10–12", pdf: 10, t: "Laboratory: which test where?",
  one: ["PHC: **haemoglobin, sugar, urine sugar and protein, pregnancy, blood group, stool blood**. Blood count from Hospital 3."],
  b: [
    ["tb", "By level (each has also the tests above it)", ["Level", "New here"], [
      ["**PHC, sub-post**", "Haemoglobin, glucometer, urine sugar and albumin, pregnancy, ABO and Rh, stool for blood"],
      ["**Hospital 3, town centre**", "Full urine, **blood count, ESR**, urea, creatinine, liver tests, fats, electrolytes; sputum for tuberculosis; rapid HIV, hepatitis B and C, syphilis; **rapid dengue**; fungus"],
      ["**Hospital 2**", "**INR**, bleeding time, rapid HbA1c, glucose tolerance, calcium, magnesium, CRP, CK-MB, LDH, uric acid, rheumatoid factor; bilirubin through the skin or capillary; Mantoux; **scrub typhus, kala-azar rK39**; vaginal and urethral smear; semen"],
      ["**Hospital 1**", "India ink; in selected hospitals culture, ELISA, CD4, Pap smear reading"],
      ["**RRH**", "**Troponin, lactate, amylase, lipase**, HbA1c, lithium, thyroid, LH, FSH, prolactin; ferritin, reticulocytes, blood film, bone marrow; fluids; ANA; H. pylori; hepatitis A, E; echinococcus; biopsy, frozen section, FNAC"],
      ["**NRH**", "**D-dimer, APTT, BNP**, drug levels, vitamins, cortisol, sex hormones, PTH; tumour markers; iron, TIBC; electrophoresis; HIV viral load, HBV DNA, HCV RNA, hepatitis B antibodies; TORCH, leptospira, Japanese encephalitis, herpes PCR, dengue ELISA; special urine tests"]]]],
  flag: ["**Malaria** film and rapid test stand in no list, although they are needed at every level in malaria districts: see <a href=\"#/bt/malaria\">malaria</a>.",
    "Rapid HIV: not for PHC on page 12, but for PHC on page 15.",
    "CK-MB stands at Hospital 2 (page 10, line 2.1) and again only from RRH (line 2.7)."],
  cmp: [
    ["Tests in a health post without laboratory", "Six simple tests", "WHO list of essential tests adds rapid tests for HIV, syphilis, hepatitis B and C and malaria", "Ask the district for rapid tests; they need no machine", "diff", ["whoedl"]],
    ["Tuberculosis", "Sputum under the microscope from Hospital 3; molecular test from Hospital 2", "WHO: molecular test **first**", "Send sputum on; do not trust one negative smear", "diff", ["whoedl"]]] },

{ id: "blood", pg: "9, 12–14", pdf: 13, t: "Blood bank",
  one: ["Hospitals of every size may take, test and give blood. **Plasma and platelets only from RRH.**"],
  b: [
    ["tb", "From where?", H, [
      ["Donor check, collection, infection tests, grouping, **cross-match**, transfusion, direct antiglobulin test, work-up of a reaction", "Hospital 3", ""],
      ["Red cells by letting the bag stand", "Hospital 3", ""],
      ["Liquid plasma", "Hospital 2", ""],
      ["**Fresh frozen plasma, platelets, cryoprecipitate**, red cells by centrifuge", "**RRH**", ""],
      ["Antibody screening", "RRH", ""],
      ["Naming of antibodies, other red cell types", "NRH", ""]]],
    ["s", "Infection tests", ["HIV, hepatitis B, C, syphilis for all; malaria in malaria districts", "Details: <a href=\"#/bt/blood\">blood transfusion standard</a>"]]] },

{ id: "phl", pg: "14–15", pdf: 14, t: "Public health laboratory",
  one: ["Outbreak? **The Public Health Laboratory** names measles, rubella, encephalitis, leptospira, rotavirus and rare germs."],
  b: [
    ["tb", "From where?", H, [
      ["Iodine in salt, quick test", "PHC", "Titration Hospital 2"],
      ["HIV rapid test", "PHC", ""],
      ["Water: germs", "Hospital 3", "Chemistry: Public Health Laboratory"],
      ["Tuberculosis microscopy", "Hospital 3", ""],
      ["**Tuberculosis molecular test (rifampicin resistance)**", "**Hospital 2**", ""],
      ["ELISA and rapid tests: dengue, scrub typhus, HIV, hepatitis; influenza rapid", "Hospital 2", ""],
      ["Stool and throat culture, fungal culture", "Hospital 2", ""],
      ["Tuberculosis culture", "RRH", "Resistance test: Public Health Laboratory"],
      ["Viruses, typing, food, medicines, drugs, **poison information**", "Public Health Laboratory", ""]]]],
  flag: ["ELISA stands at Hospital 2 here, but only in selected Hospitals 1 on page 12: ask your laboratory."] },

{ id: "trad", pg: "16–17", pdf: 16, t: "Traditional medicine",
  one: ["Outpatient care, needle, steam and dry cupping **from the PHC**; baths, purging and enema only in the large units."],
  b: [
    ["tb", "From where?", ["Treatment", "Where it starts"], [
      ["Outpatient care, urine examination, outreach, care of the old", "PHC"],
      ["Langdug (local steam), Serkhab (gold needle), Ngulkhab (silver needle), Tradhen Serkhab, dry cupping, Nuum tshuk (hot oil), Najong (cleaning the nose)", "PHC"],
      ["Tarr (blood letting), Meytsa and Galen meytsa (moxibustion)", "Hospital 3"],
      ["Wet cupping, Kam khab, other compression, Zhe Ney in selected hospitals", "Hospital 2"],
      ["Chinglum (herbal pack)", "Hospital 1"],
      ["Herbal bath, steam bath; Shel (laxative), Chuug (emetic), Jamtsi and Niruha (enema)", "RRH"],
      ["Massage (Jugpa), beds", "National Traditional Medicine Hospital"]]],
    ["s", "Added: ask every patient", ["Needles, cupping, blood letting: danger with warfarin, low platelets, infected skin", "Laxative, emetic, blood letting: not in pregnancy, weak hearts, kidney disease, dehydration", "Tell which medicines you take, on both sides"]]],
  flag: ["For town health centres the column is empty.", "Kam khab may be set up only with approval from above (footnote 43)."] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/hss.pdf", 0);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "hss", title: "Health services by level: Bhutan 2019", pdf: PDF, topics,
subtitle: "Which service, test or operation is offered where; whom to refer to",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["safe-transfer", "transfusion-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The original is a set of tables with ticks. Here each line tells the smallest level at which a service starts; all larger ones have it too, unless a remark says otherwise.</p>
<div class="glance">
<div><h4>PHC</h4><p>Birth, vaccines, first aid; haemoglobin, sugar, urine, pregnancy test.</p></div>
<div><h4>Hospital 3</h4><p>X-ray, ultrasound, blood count, transfusion, vacuum birth.</p></div>
<div><h4>Hospital 2</h4><p>ECG, INR, scrub typhus test, TB molecular test.</p></div>
<div><h4>Hospital 1</h4><p>Emergency department; selected: culture.</p></div>
<div><h4>Regional</h4><p>Surgery, intensive care, CT, dialysis, troponin, plasma, platelets.</p></div>
<div><h4>Thimphu</h4><p>MRI, cancer treatment, transplantation, viral load, D-dimer.</p></div>
</div>
${chart("Where to send?", [s("Stabilise first, telephone"), a, d("What is needed?"), b([["Caesarean, operation", e("Nearest CEmONC centre or regional hospital")], ["Intensive care, CT, dialysis", e("Thimphu, Mongar or Gelephu")], ["Plasma, platelets", e("Regional hospital or Thimphu")], ["X-ray, blood count, vacuum", s("Hospital 3 or larger")], ["ECG, INR", s("Hospital 2 or larger")]]), a, s("Letter, staff, oxygen, line; call when leaving")])}` },
top("levels"),
top("every"),
top("emergency"),
top("mother", chart("Labour does not go on", [d("Where are you?"), b([["Sub-post, PHC, town centre", s("Partograph over the action line, bleeding, fits, baby in distress: refer early")], ["Hospital 3, 2, 1", d("Head low, fully open?"), b([["Yes", s("Vacuum by a trained person")], ["No", e("CEmONC centre")]])], ["CEmONC, RRH, NRH", ok("Caesarean possible")]])]), drugs(["oxytocin", "oxytocin"], ["magnesium_sulfate", "magnesium sulfate"])),
top("adult", chart("Chest pain in a small place", [d("ECG here (Hospital 2 or larger)?"), b([["Yes", s("ECG within 10 minutes, send the picture by telemedicine")], ["No", s("Do not wait for a test")]]), a, s("Treat by the PEN guideline, refer"), a, s("Troponin and echo: regional hospital")]), `<p>See <a href="#/bt/penh">PEN for hospitals</a>.</p>`),
top("lab"),
top("blood"),
top("phl"),
top("trad"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>WHO gives no table of this kind for a country; only the laboratory part can be compared with its list of essential tests.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "How many beds has a PHC?", "Five.")}
${qa("Student", "Where are the regional referral hospitals?", "Mongar in the east, Gelephu in the centre.")}
${qa("Student", "Which tests can a PHC do?", "Haemoglobin, sugar, urine sugar and albumin, pregnancy, blood group, blood in stool; HIV rapid test by page 15.")}
${qa("Intern", "Fever for 8 days with a black scab, you are in a 10-bed hospital. Test for scrub typhus?", "The test starts at Hospital 2. Do not wait: give doxycycline, send blood on.")}
${qa("Intern", "INR for a patient on warfarin?", "Hospital 2 or larger.")}
${qa("Intern", "Where do platelets come from?", "Regional hospitals and Thimphu make them; others order there.")}
${qa("Doctor", "Suspected lung clot in a regional hospital, no D-dimer.", "D-dimer is only in Thimphu; use the clinical score and CT, which the regional hospital has. High suspicion: start treatment first.")}
${qa("Doctor", "Where is chemotherapy given?", "Thimphu; radiotherapy also stands only there in this plan.")}
${qa("Case", "PHC, woman after birth, bleeding goes on after oxytocin.", O(["Massage, second medicine, tranexamic acid, compression, two lines", "Blood is given from Hospital 3 on, operation only in CEmONC or RRH", "If both are possible within the same time: go to the place that can operate", "Call ahead, blood group in the message"]))}
${qa("Case", "Hospital with 20 beds, child of 3, severe pneumonia, tired.", O(["Oxygen, antibiotic, fluid now", "Intensive care for children: regional hospital, Thimphu, some named centres", "Telephone, telemedicine, trained escort", "Reassess before leaving"]))}` },
refs("hss", ["whoedl"])
]});
})();
