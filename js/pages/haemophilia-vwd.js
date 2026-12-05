/* Haemophilia A/B and von Willebrand disease — all ages. NEW page (batch N-32, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Hemophilia (Streiff, Jul 2025: A ~80% (factor VIII), B (IX), X-linked; carriers;
   sporadic cases common; mild 5–49%, moderate 1–5%, severe < 1%; haemarthrosis, muscle haematoma, retroperitoneal, ICH after trivial head
   injury, tongue-base bleed airway; PTT long, PT and platelets normal; factor assays; VWF tests in new mild haemophilia A; inhibitors ~30% severe A,
   3% B; treat before tests if bleeding suspected (headache → treat before CT); targets 50% dental/early joint, 50–80% severe joint/muscle, 100%
   major surgery/life-threatening; maintain 50–80% for 7–14 days; ICH 100% for 7 days then taper, lifelong prophylaxis; FVIII 1 unit/kg raises
   ~2% (25 units/kg for 0→50%), every 8–12 h; FIX 1 unit/kg raises 1%, every 12–24 h, initial dose ~25% higher; FFP only if no concentrate;
   cryoprecipitate 80 units FVIII per unit, emergencies only; emicizumab, fitusiran, concizumab, marstacimab, gene therapy; desmopressin for mild A
   (≥ 5%) responders; tranexamic/aminocaproic acid adjunct for mucosal bleeding; avoid aspirin/NSAIDs, IM injections; dental care; hepatitis A/B
   vaccine). Merck, Von Willebrand disease (types 1–3, 2A/2B/2M/2N; acquired; mucosal bleeding, menorrhagia; normal platelets and INR, PTT
   sometimes long; VWF antigen, ristocetin cofactor activity, FVIII; levels raised by stress, pregnancy, inflammation — repeat; type O 40%;
   treat only bleeding or procedures; desmopressin 0.3 mcg/kg IV in 50 mL saline over 15–30 min, test dose, effect 4–6 h, 48 h to repeat,
   hyponatraemia; ineffective type 2/3, harmful 2B; intermediate-purity FVIII/VWF concentrate preferred to cryoprecipitate; recombinant VWF;
   tranexamic acid for heavy menses and minor procedures). NEML 2025: tranexamic acid 250 mg tab, 100 mg/mL inj; desmopressin tablet listed.
   Bhutan STG: no haemophilia section found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "haemophilia-vwd",
title: "Haemophilia and von Willebrand Disease",
subtitle: "Joint and muscle bleeds in a boy (haemophilia) or nosebleeds and heavy periods (von Willebrand): treat suspected serious bleeding with factor first, test later — no IM injections, no NSAIDs",
age: "All ages", specs: ["medicine", "paeds", "emerg"],
keywords: ["haemophilia", "hemophilia", "haemophilia A", "haemophilia B", "factor VIII", "factor IX", "Christmas disease", "von Willebrand disease", "VWD", "haemarthrosis", "bleeding disorder", "prolonged APTT", "cryoprecipitate", "desmopressin", "DDAVP", "tranexamic acid", "emicizumab", "inhibitor", "factor dose calculation"],
related: ["bleeding-adult", "transfusion-adult", "aub-adult", "epistaxis-child", "headinjury-child", "headinjury-adult", "dental-trauma", "pph-preg", "itp", "child-abuse"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Haemophilia</h4><p>X-linked; boys. A (factor VIII, ~80%) or B (factor IX). Joint, muscle, deep bleeds; ICH after minor head knocks. Long APTT, normal PT and platelets ${r(1)}.</p></div>
<div><h4>Von Willebrand</h4><p>Commonest inherited bleeding disorder; both sexes. Bruising, nosebleeds, gum bleeding, heavy periods, bleeding after dental work/surgery ${r(2)}.</p></div>
<div><h4>Emergency rule</h4><p>Suspected serious bleed (head injury, headache, neck/tongue, abdomen, big joint) in known haemophilia → give factor <b>before</b> tests or CT ${r(1)}.</p></div>
<div><h4>Dose</h4><p>Factor VIII: 1 unit/kg raises ~2% (25 units/kg for 50%). Factor IX: 1 unit/kg raises ~1% ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Factor concentrates are limited — usually at the national referral hospital ${LB.exp("LOCAL FACTOR CONCENTRATE STOCK")}. When concentrate is unavailable, cryoprecipitate (≈ 80 units factor VIII per unit; also VWF) or fresh frozen plasma (contains VIII and IX) may be used in emergencies, accepting infection risk ${r(1)} ${r(2)} ${P("transfusion-adult", "Transfusion")}. Tranexamic acid tablets/injection and desmopressin tablets are on the NEML 2025 ${r(3)}. Keep a register and issue patient cards ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and inheritance", html: `
${tbl(["Disorder", "Defect and inheritance " + r(1) + " " + r(2)], [
["Haemophilia A", "Factor VIII; X-linked recessive; ~80% of haemophilia"],
["Haemophilia B", "Factor IX; X-linked recessive"],
["VWD type 1", "Partial quantitative VWF deficiency; autosomal dominant; commonest, mild"],
["VWD type 2 (2A, 2B, 2M, 2N)", "Abnormal VWF function; 2N mimics haemophilia A (FVIII 1–5%)"],
["VWD type 3", "Almost no VWF; recessive; severe, FVIII very low"],
["Acquired VWD", "Lymphoproliferative, myeloproliferative (essential thrombocythaemia), autoimmune disease"]
])}
<p>Haemophilia: daughters of affected men are obligate carriers; each son of a carrier has a 50% chance. Many severe cases are sporadic (no family history). Some carriers bleed (levels like mild haemophilia) ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Bleeding disorders", [F.b([["Haemophilia", F.s("Low VIII/IX → poor thrombin burst → unstable clot → deep tissue/joint bleeding, often delayed hours")], ["VWD", F.s("Low/abnormal VWF → poor platelet adhesion (mucosal bleeding) ± low VIII")]]), F.a, F.e("Severity follows factor level")])}
${tbl(["Haemophilia severity", "Factor level", "Bleeding " + r(1)], [["Mild", "5–49%", "After surgery, dental extraction"], ["Moderate", "1–5%", "After minor trauma"], ["Severe", "< 1%", "Spontaneous, from birth (scalp haematoma, circumcision)"]])}` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Plasma-derived vs recombinant FVIII", "Recombinant usually preferred (no viral risk) " + r(1) + "; plasma-derived often what is available " + LB.loc()],
["Cryoprecipitate / FFP", "Emergency use only when concentrates unavailable " + r(1) + " " + r(2)],
["Prophylaxis agents", "Emicizumab and newer non-factor drugs — cost-limited " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Haemophilia:</b> haemarthrosis (knee, elbow, ankle — tingling/pain before swelling), muscle haematoma (iliopsoas — groin pain, hip flexed, femoral nerve), retroperitoneal bleeding, haematuria, intracranial bleeding after trivial knocks, tongue-base/neck bleed obstructing the airway; recurrent joint bleeds → arthropathy ${r(1)}.</li>
<li><b>VWD:</b> bruising, epistaxis, gum bleeding, prolonged bleeding from small cuts, heavy menstrual bleeding, bleeding after tooth extraction/tonsillectomy/childbirth; type 3 — haematomas and joint bleeds ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 7-year-old boy (22 kg) with severe haemophilia A falls off a bench, hits his head, and later has headache and vomiting. → Factor VIII 50 units/kg (≈ 1100 units) to reach ~100% <b>before</b> CT; then keep trough 100% for 7 days ${r(1)} ${P("headinjury-child", "Head injury")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["ITP / low platelets", "Petechiae, low platelet count " + P("itp", "ITP")],
["Vitamin K deficiency / liver disease / warfarin", "Long PT/INR " + P("bleeding-adult", "Bleeding")],
["DIC", "Sick, low platelets and fibrinogen " + P("dic-adult", "DIC")],
["Non-accidental injury", "Pattern of bruises — but test for bleeding disorder before concluding " + P("child-abuse", "Child abuse") + " " + LB.exp("STANDARD")],
["Septic arthritis", "Fever, high CRP — haemarthrosis is usually afebrile " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC/platelets, PT/INR, APTT, fibrinogen ${r(1)} ${r(2)}.</li>
<li>Haemophilia: APTT long, PT and platelets normal → factor VIII and IX assays (type and severity) ${r(1)}.</li>
<li>New mild haemophilia A or female bleeding: VWF antigen, VWF activity (ristocetin cofactor), FVIII ${r(1)} ${r(2)}. Repeat if pregnant, unwell or stressed (VWF rises); blood group O lowers VWF ${r(2)}.</li>
<li>Inhibitor screen (mixing study) before elective surgery or if factor stops working ${r(1)}.</li>
<li>Carrier testing: factor level, genetic testing; prenatal diagnosis at specialist centres ${r(1)}.</li>
<li>CT head for any significant head injury — <b>after</b> factor ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Factor dose calculator", html: `<div class="calc" data-calc="factordose"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Haemophilia — target factor levels ${r(1)}</h3>
${tbl(["Situation", "Target", "Duration"], [
["Dental extraction, early joint bleed", "50%", "Single dose ± repeat"],
["Severe joint or muscle bleed", "50–80%", "Until resolved " + LB.exp("DURATION STANDARD")],
["Major surgery, life-threatening bleed", "100%", "Then 50–80% troughs for 7–14 days"],
["Intracranial bleed", "100% for 7 days, 80–100% days 8–14, 50–80% days 15–21", "Then lifelong prophylaxis"]
])}
<ul>
<li>Factor VIII every 8–12 h; factor IX every 12–24 h (first IX dose ~25% higher) ${r(1)}.</li>
<li>Mild haemophilia A (FVIII ≥ 5%) with proven response: desmopressin ${r(1)}.</li>
<li>${dr("tranexamic_acid")} for mouth/dental bleeding (adjunct, both A and B) ${r(1)}.</li>
<li>Joint bleed: factor early, rest, ice, splint, elevation, then physiotherapy ${LB.exp("RICE STANDARD")}. Pain: ${dr("paracetamol")}; avoid NSAIDs and aspirin ${r(1)}.</li>
<li>Inhibitors: haematologist — bypassing agents, emicizumab ${r(1)} ${LB.exp("BYPASSING AGENTS STANDARD")}.</li>
</ul>
<h3>Von Willebrand disease ${r(2)}</h3>
<ul>
<li>Treat only bleeding or procedures. Type 1: desmopressin 0.3 mcg/kg IV in 50 mL saline over 15–30 min (test dose first); lasts 4–6 h; wait 48 h for full repeat effect; restrict fluids — hyponatraemia.</li>
<li>Type 2, type 3, or major surgery: intermediate-purity factor VIII/VWF concentrate (preferred to cryoprecipitate); recombinant VWF. Desmopressin can worsen type 2B.</li>
<li>Heavy periods, minor procedures: tranexamic acid ± desmopressin ${P("aub-adult", "Heavy menstrual bleeding")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Factor VIII / IX concentrate", "Replacement; dose by calculator " + r(1), LB.exp("CHECK — PROGRAMME SUPPLY")],
[dr("desmopressin"), "Mild haemophilia A, VWD type 1 — IV 0.3 mcg/kg " + r(1) + " " + r(2), "Tablet listed " + r(3)],
[dr("tranexamic_acid"), "Mucosal/dental bleeding, menorrhagia " + r(1) + " " + r(2), "250 mg tab, 100 mg/mL inj " + r(3)],
["Cryoprecipitate / FFP", "Emergency only if no concentrate " + r(1), "Blood bank"],
[dr("paracetamol"), "Pain (no NSAIDs/aspirin) " + r(1), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Newborn boys of carrier mothers:</b> avoid ventouse/forceps where possible; ask a specialist about the vitamin K route (IM with firm pressure vs oral) ${LB.exp("NEONATAL VITAMIN K ROUTE — SPECIALIST")}; delay circumcision until tested ${r(1)} ${LB.exp("STANDARD")}.</li>
<li><b>Women with VWD or carriers:</b> VWF often normalises in pregnancy (type 1); plan delivery and postpartum haemorrhage prevention with haematology ${r(2)} ${P("pph-preg", "PPH")}.</li>
<li><b>Vaccines:</b> give subcutaneously with fine needle and pressure; hepatitis A and B vaccine ${r(1)} ${LB.exp("SC ROUTE STANDARD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Head injury in a haemophilic child", "Factor to 100% immediately, then CT; admit " + r(1)],
["Groin pain, hip held flexed, thigh numb", "Iliopsoas bleed — factor 50–80%, admit, ultrasound " + r(1) + " " + LB.exp("ILIOPSOAS STANDARD")],
["Tooth extraction needed, mild haemophilia A", "Desmopressin (if responder) or factor to 50%, plus tranexamic acid " + r(1)],
["No concentrate in district hospital, severe bleed", "Cryoprecipitate (A, VWD) or FFP (B); refer " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Haemophilic arthropathy, muscle contractures, nerve compression, fatal intracranial bleeding, airway obstruction; inhibitors (~30% severe A, 3% B); historic transfusion-transmitted HIV/hepatitis ${r(1)}. VWD: anaemia from chronic menstrual loss, postpartum haemorrhage ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Haemophilia centre/haematology review, joint scores, inhibitor screens, dental care, home treatment teaching ${r(1)} ${LB.exp("FREQUENCY STANDARD")}.</li><li>Carrier testing and genetic counselling for families ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Known haemophilia — bleed", [F.d("Head, neck, abdomen, iliopsoas or major bleed?"), F.a, F.b([["Yes", F.s("Factor to 100% now → then imaging; admit")], ["No (joint/muscle)", F.s("Factor to 50–80%; rest, ice, splint")]]), F.a, F.s("Repeat doses: VIII 8–12 h, IX 12–24 h"), F.a, F.e("Poor response → inhibitor screen, haematologist")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for CT before factor", "ICH expands", "Factor first " + r(1)],
["IM injections", "Muscle haematoma", "Oral, IV or SC " + r(1)],
["NSAIDs for joint pain", "Platelet dysfunction, more bleeding", "Paracetamol " + r(1)],
["Ruling out VWD on one normal test", "Stress/pregnancy raise VWF", "Repeat when well " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Coagulation pattern in haemophilia?", "Prolonged APTT; normal PT and platelet count.")}
${qa("Intern/MO", "Units of factor VIII to raise level by 50% in a 30 kg child?", "≈ 750 units (25 units/kg).")}
${qa("Registrar", "Which VWD type does desmopressin worsen?", "Type 2B (thrombocytopenia).")}
${qa("Specialist", "Factor target after intracranial bleed?", "100% for 7 days, 80–100% days 8–14, 50–80% days 15–21, then lifelong prophylaxis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hemophilia. Jul 2025. <a href="https://www.merckmanuals.com/professional/hematology/coagulation-disorders/hemophilia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Von Willebrand disease. 2026. <a href="https://www.merckmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/von-willebrand-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck haemophilia, VWD", "<span class='pass'>Read</span>", "2025–2026"], ["WFH 2020 guideline", "<span class='unv'>Not read</span>", "—"], ["Local factor stock", "<span class='unv'>Unknown</span>", "Marked"]], "qc")}` }
]
});
})();
