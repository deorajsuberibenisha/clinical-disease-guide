/* The mouth in systemic disease and dental care of medically complex patients — oral clues to systemic illness; bleeding disorders,
   anticoagulants, heart disease, adrenaline limits, endocarditis prophylaxis, immunosuppression, diabetes, steroids, bisphosphonates,
   head and neck radiotherapy.
   NEW page (batch N-70, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Systemic Disorders and the Mouth (Sulyanto; Full Review Jun 2026):
   table of oral findings — thrush (diabetes, HIV, immunosuppression, antibiotics), atrophic glossitis (iron deficiency), painful mucosal
   atrophy ± aphthae (megaloblastic anaemia), magenta tongue (B12), dark pigmentation (haemochromatosis, Addison, Peutz-Jeghers,
   melanoma, smoker's melanosis), gingival lead line (lead, silver, bismuth), violaceous patches (Kaposi), lichenoid patches (GVHD),
   reddish teeth (congenital erythropoietic porphyria), high arched palate (Marfan), notched incisors/mulberry molars (congenital
   syphilis), hairy leukoplakia (HIV), oral telangiectases (HHT), supernumerary teeth + osteomas (Gardner), cobblestone granulomatous
   gingivitis (Crohn); dentist consults physician before invasive work on warfarin/bisphosphonates; haemophilia — factor before, during
   and after extraction; infiltration rather than blocks; inhibitors → hospital/GA; lifelong prevention; elective dental care avoided
   4–6 weeks after MI or bare-metal stent, 6 months after drug-eluting stent; endocarditis prophylaxis groups (prosthetic valve/material,
   previous IE, unrepaired cyanotic CHD incl. shunts/conduits, repaired CHD with prosthetic material for 6 months, residual defect at
   prosthetic site, transplant valvulopathy); do not avoid dental care in these patients; complete dental work before valve surgery;
   adrenaline — plain anaesthetic for < 45 min; up to 0.04 mg (2 cartridges 1:100,000) safe in cardiac patients; healthy max 0.2 mg per
   appointment; absolute contraindications — uncontrolled hyperthyroidism, phaeochromocytoma, BP > 200/115, uncontrolled arrhythmia,
   unstable angina, MI or stroke within 6 months; electrical devices vs early pacemakers; cancer — do not extract next to gingival/palatal/
   antral carcinoma except in definitive treatment; leukaemia/agranulocytosis infection after extraction; immunosuppression — fungal,
   herpes, bacterial infection, dysplasia after years; HIV — Kaposi, NHL, hairy leukoplakia, candidiasis, aphthae, HIV periodontitis;
   hyperthyroidism — thyroid storm with adrenaline; diabetes — insulin needs fall when oral infection cleared, reduce dose if not eating;
   xerostomia and caries; steroids/adrenal insufficiency — may need supplemental steroid for major procedures; bone loss, poor healing;
   joint replacement — routine prophylaxis not recommended; seizures — fixed appliances; chlorhexidine 0.12% twice daily if cannot brush
   (0.2% not more effective, stains); OSA oral device less effective than CPAP; steroids/immunosuppressants/antineoplastics impair
   healing; xerostomic drugs; antineoplastic stomatitis worse with periodontal disease — clean before chemo; aspirin/clopidogrel not
   stopped; NSAIDs may be stopped for high-bleed procedures; stable INR < 4 — no need to stop for outpatient extraction; haemodialysis —
   treat day after dialysis; phenytoin ~50%, ciclosporin/CCB ~25% gingival hyperplasia; bisphosphonate ONJ mainly IV for cancer, stopping
   may not lower risk; radiotherapy — extraction from irradiated bone (> 65 Gy, mandible) → osteoradionecrosis; complete dental care
   before radiation; restorations/root canal instead of extraction after; HBO 10–20 sessions if extraction needed; lifelong fluoride
   gel and rinse, chlorhexidine, 3–6-monthly dentist; trismus exercises (open-close 20 times 3–4×/day).
   Bhutan STG 2024 ch 17: 17.4.1 candidiasis risks (HIV, diabetes, steroids, antibiotics, cancer treatment); 17.11 pregnancy — 3-monthly
   checks; 17.12 6-monthly checks. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "systemic-disease-mouth",
title: "The Mouth in Systemic Disease — and Safe Dental Care for Medical Patients",
subtitle: "The mouth shows anaemia, HIV, Addison disease, Crohn disease and poisoning; before dental work, check anticoagulants (INR < 4 is fine), recent MI or stent, adrenaline limits, endocarditis risk, steroids, bisphosphonates and head–neck radiotherapy",
age: "All ages", specs: ["dental", "medicine", "cardio"],
keywords: ["oral manifestations of systemic disease", "mouth signs systemic disease", "dental care medically compromised", "dental extraction warfarin", "INR dental extraction", "aspirin clopidogrel dental", "haemophilia dental", "endocarditis prophylaxis dental", "adrenaline dental cardiac", "epinephrine local anaesthetic limit", "dental after myocardial infarction", "stent dental", "osteoradionecrosis", "radiotherapy teeth", "bisphosphonate dental", "steroid cover dental", "atrophic glossitis", "magenta tongue", "hairy leukoplakia", "lead line gums", "Kaposi sarcoma mouth", "gingival hyperplasia drugs", "dialysis dental"],
related: ["anaemia-adult", "hiv-adult", "adrenal-insufficiency", "crohns-adult", "haemophilia-vwd", "endocarditis-adult", "acs-adult", "dm-adult", "thyroid-adult", "osteonecrosis", "gingival-enlargement", "xerostomia", "oral-candidiasis", "postextraction-problems"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Look in the mouth</h4><p>Smooth tongue → iron; magenta tongue → B12; dark patches → Addison; lead line; hairy leukoplakia → HIV; cobblestone gums → Crohn ${r(1)}.</p></div>
<div><h4>Bleeding risk</h4><p>Keep aspirin/clopidogrel; stable INR &lt; 4 — do not stop warfarin for outpatient extraction; haemophilia needs factor and a haematologist ${r(1)}.</p></div>
<div><h4>Heart</h4><p>Defer elective work 4–6 weeks after MI/bare-metal stent, 6 months after drug-eluting stent; adrenaline ≤ 0.04 mg (2 cartridges) in cardiac patients ${r(1)}.</p></div>
<div><h4>Bone</h4><p>Head–neck radiotherapy and IV bisphosphonates → avoid extractions after; do dental work before ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic heart disease with prosthetic valves is common — these patients need endocarditis prophylaxis before gum-bleeding procedures and should never be denied dental care ${r(1)} ${P("endocarditis-adult", "Endocarditis")}. Bhutanese dental cartridges carry lignocaine 2% with adrenaline 1:80,000 (Merck's figures use 1:100,000), so each cartridge contains more adrenaline — count cartridges carefully in heart patients ${LB.loc()} ${LB.exp("1:80000 CARTRIDGE ADRENALINE MG")}. STG lists HIV, diabetes, steroids, antibiotics and cancer treatment as candidiasis risks ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Oral clues to systemic disease", html: `
${tbl(["Oral finding", "Think of"], [
["Thrush", "Diabetes, HIV, leukaemia, neutropenia, antibiotics " + r(1) + " " + P("oral-candidiasis", "Candidiasis")],
["Smooth (atrophic) tongue", "Iron deficiency " + r(1) + " " + P("anaemia-adult", "Anaemia")],
["Painful atrophic mucosa ± aphthae; magenta tongue", "Megaloblastic anaemia; B12 deficiency " + r(1)],
["Dark pigmented patches", "Addison disease, haemochromatosis, Peutz-Jeghers, melanoma, smoker's melanosis " + r(1) + " " + P("adrenal-insufficiency", "Adrenal insufficiency")],
["Grey line on gums next to teeth", "Lead, silver or bismuth poisoning " + r(1)],
["Violaceous patches", "Kaposi sarcoma, advanced HIV " + r(1) + " " + P("hiv-adult", "HIV")],
["White vertical folds on side of tongue", "Hairy leukoplakia — HIV progressing " + r(1)],
["Lichenoid patches in a transplant patient", "Graft-versus-host disease " + r(1)],
["Reddish teeth", "Congenital erythropoietic porphyria " + r(1)],
["High arched palate", "Marfan syndrome " + r(1) + " " + P("marfan-ehlers-danlos", "Marfan")],
["Notched incisors, mulberry molars", "Congenital syphilis " + r(1)],
["Clusters of oral telangiectases", "Hereditary haemorrhagic telangiectasia " + r(1)],
["Multiple supernumerary teeth + osteomas", "Gardner syndrome " + r(1) + " " + P("oral-growths", "Oral growths")],
["Cobblestone granulomatous gingivitis", "Crohn disease " + r(1) + " " + P("crohns-adult", "Crohn")],
["Gum overgrowth", "Phenytoin (~50%), ciclosporin or calcium-channel blockers (~25%) " + r(1) + " " + P("gingival-enlargement", "Gingival enlargement")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Oral mucosa turns over rapidly, so nutritional deficiency, immune failure and drug toxicity show early. Dental procedures cause bacteraemia (endocarditis risk), bleeding (coagulopathy), catecholamine release and adrenaline absorption (cardiac strain), and bone wounds that heal poorly when bone blood supply or turnover is impaired (radiotherapy, antiresorptives) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics for joint replacements", "Sometimes given in the 1–2 years after surgery, but guidelines do not recommend routine prophylaxis — joint infections are of skin origin " + r(1)],
["Stopping bisphosphonate before extraction", "May not lower ONJ risk and accelerates bone loss in osteoporosis " + r(1)],
["Chlorhexidine strength", "0.12% (US) vs 0.2% elsewhere — 0.2% no more effective, more staining " + r(1)],
["Adrenaline cartridge strength", "Merck 1:100,000; Bhutan NEML 1:80,000 " + LB.loc()]
])}
` },

{ id: "presentation", title: "What to ask before dental work", html: `
<ul>
<li>Anticoagulants, antiplatelets, NSAIDs; bleeding disorder; dialysis days ${r(1)}.</li>
<li>Heart: recent MI, stents (type, date), angina, arrhythmia, BP, valves, previous endocarditis, congenital heart disease ${r(1)}.</li>
<li>Thyroid overactivity, phaeochromocytoma ${r(1)}.</li>
<li>Diabetes control and insulin; steroids or adrenal insufficiency ${r(1)}.</li>
<li>Bisphosphonates, denosumab; head and neck radiotherapy dose; chemotherapy plans ${r(1)}.</li>
<li>Seizures (appliances), pacemaker ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Mouth finding", "Systemic work-up"], [
["Smooth sore tongue", "CBC, ferritin, B12, folate " + LB.exp("GLOSSITIS LABS")],
["Recurrent thrush without cause", "Glucose/HbA1c, HIV test " + r(1)],
["New pigmentation + fatigue, low BP", "Morning cortisol " + P("adrenal-insufficiency", "Addison")],
["Gingival bleeding + bruising, fever", "CBC for leukaemia " + LB.exp("LEUKAEMIA GUM SIGN")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>INR within the day before extraction for warfarin users ${LB.exp("INR TIMING")}.</li>
<li>Platelets and coagulation in leukaemia, liver disease, thrombocytopenia ${r(1)}.</li>
<li>BP before adrenaline-containing anaesthetic ${r(1)}.</li>
<li>Glucose on the day for diabetics ${LB.exp("GLUCOSE DAY OF SURGERY")}.</li>
</ul>
` },

{ id: "staging", title: "Dental procedure medical risk checker", html: `<div class="calc" data-calc="dentmedrisk"></div>` },

{ id: "manage", title: "Management by condition", html: `
${tbl(["Condition", "Dental precautions"], [
["Warfarin / DOAC " + LB.exp("DOAC DENTAL"), "Stable INR < 4: continue; local haemostasis " + r(1) + " " + P("postextraction-problems", "Post-extraction bleeding")],
["Aspirin, clopidogrel", "Do not stop — thrombosis risk outweighs bleeding " + r(1)],
["Haemophilia, leukaemia, thrombocytopenia", "Haematologist; factor before/during/after; infiltration not blocks; inhibitors → hospital + GA " + r(1) + " " + P("haemophilia-vwd", "Haemophilia")],
["Recent MI or stent", "Elective care after 4–6 weeks (MI, bare-metal) or 6 months (drug-eluting); urgent care with cardiology " + r(1) + " " + P("acs-adult", "ACS")],
["Cardiac disease", "Plain anaesthetic < 45 min; ≤ 0.04 mg adrenaline; avoid adrenaline if BP > 200/115, uncontrolled arrhythmia, unstable angina, MI/stroke < 6 months, uncontrolled hyperthyroidism, phaeochromocytoma " + r(1)],
["Endocarditis high risk", "Prophylaxis before procedures; complete dental care before valve surgery " + r(1) + " " + LB.exp("AHA PROPHYLAXIS DOSE")],
["Diabetes", "Insulin need may fall when infection cleared; reduce dose if not eating " + r(1) + " " + P("dm-adult", "Diabetes")],
["Steroids / adrenal insufficiency", "May need supplemental steroid for major procedures; slow healing " + r(1)],
["Haemodialysis", "Treat the day after dialysis " + r(1)],
["Bisphosphonate/denosumab", "Diligent hygiene; avoid extraction if possible; ONJ risk mainly IV for cancer " + r(1) + " " + P("osteonecrosis", "Osteonecrosis")],
["Head–neck radiotherapy", "Dental work before; after — no extractions if avoidable (> 65 Gy mandible); HBO 10–20 sessions if must; fluoride gel + rinse daily; trismus exercises " + r(1)],
["Chemotherapy", "Clean teeth and teach brushing before stomatitis-causing drugs " + r(1)],
["Seizures", "Fixed rather than removable appliances " + r(1)],
["Cannot brush", "Chlorhexidine 0.12% rinse morning and bedtime " + r(1)]
])}
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Point"], [
[dr("amoxicillin"), "Endocarditis prophylaxis regimen per AHA/ESC " + LB.exp("AHA PROPHYLAXIS DOSE")],
["Lignocaine 2% + adrenaline", "≤ 0.04 mg adrenaline in cardiac patients; healthy max 0.2 mg per visit " + r(1)],
[dr("phenytoin") + ", " + dr("ciclosporin") + ", " + dr("nifedipine"), "Gingival overgrowth " + r(1)],
[dr("prednisolone"), "Long-term users may need steroid cover " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> 3-monthly dental checks (STG) ${r(2)}.</li>
<li><b>Older people:</b> many drugs cause dry mouth — caries risk ${r(1)} ${P("xerostomia", "Xerostomia")}.</li>
<li><b>HIV:</b> candidiasis, hairy leukoplakia, Kaposi, NHL, aphthae, rapidly progressive periodontitis ${r(1)}.</li>
<li><b>Children with heart disease or haemophilia:</b> lifelong prevention (fluoride, sealants) to avoid extractions ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Mechanical valve, INR 2.8, needs extraction", "Continue warfarin; local haemostasis; endocarditis prophylaxis " + r(1)],
["Toothache 3 weeks after drug-eluting stent", "Urgent care only, with cardiology; keep antiplatelets " + r(1)],
["BP 210/120 in dental chair", "No adrenaline; defer elective work; treat BP " + r(1)],
["Painful tooth in mandible irradiated 70 Gy", "Avoid extraction — root canal and reduce crown; HBO if extraction unavoidable " + r(1)],
["Hairy leukoplakia in a young man", "HIV test " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul>
<li>Osteoradionecrosis — catastrophic breakdown of bone and soft tissue ${r(1)}.</li>
<li>Medication-related ONJ after extraction ${r(1)}.</li>
<li>Thyroid storm with adrenaline in uncontrolled hyperthyroidism ${r(1)}.</li>
<li>Arrhythmia, ischaemia, hypertension with excess adrenaline ${r(1)}.</li>
<li>Infection after extraction in leukaemia/agranulocytosis despite antibiotics ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>After radiotherapy: dentist every 3, 4 or 6 months; check dentures at any discomfort ${r(1)}.</li>
<li>All: 6-monthly dental checks (STG) ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Medical patient needs dental work", [F.s("History: drugs, heart, bleeding, radiotherapy, bisphosphonate"), F.a, F.d("Recent MI/stent, unstable angina, BP > 200/115?"), F.a, F.b([["Yes", F.s("Defer elective; urgent only with physician")], ["No", F.s("Proceed with precautions")]]), F.a, F.d("Invasive procedure (extraction, surgery)?"), F.a, F.b([["Yes", F.s("INR < 4; keep antiplatelets; prophylaxis if high-risk heart; avoid in irradiated bone")], ["No", F.s("Routine care")]]), F.a, F.e("Limit adrenaline; liaise with physician")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Stopping clopidogrel for an extraction", "Stent thrombosis", "Keep antiplatelets " + r(1)],
["Avoiding dental care in valve patients", "Chronic infection → endocarditis", "Treat with prophylaxis " + r(1)],
["Extracting after jaw radiotherapy", "Osteoradionecrosis", "Dental work before radiation " + r(1)],
["Many adrenaline cartridges in a cardiac patient", "Arrhythmia, ischaemia", "≤ 0.04 mg " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "INR level below which warfarin is usually continued for outpatient extraction?", "Stable INR < 4.")}
${qa("Intern/MO", "Oral sign of iron deficiency?", "Atrophic (smooth) glossitis.")}
${qa("Registrar", "Maximum adrenaline usually considered safe in a cardiac patient?", "0.04 mg (2 cartridges of 1:100,000).")}
${qa("Specialist", "Absolute contraindications to adrenaline in dental anaesthesia?", "Uncontrolled hyperthyroidism, phaeochromocytoma, BP > 200/115, uncontrolled arrhythmias, unstable angina, MI or stroke within 6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Systemic Disorders and the Mouth. Sulyanto R. Jun 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/approach-to-the-dental-patient/systemic-disorders-and-the-mouth" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.4.1, 17.11, 17.12.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck systemic disorders and mouth", "<span class='pass'>Read</span>", "Jun 2026"],
["Bhutan STG ch 17", "<span class='pass'>Read</span>", "Risks, checks"],
["Prophylaxis dose, DOAC, 1:80,000 mg/cartridge", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
