/* Paget disease of bone (osteitis deformans). NEW disease (batch N-57, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (Paget listed only under "other disease of the bone", no management); NEML 2025 (alendronate 70 mg
   tablet; calcium carbonate + vitamin D3; ibuprofen, paracetamol, diclofenac; NO zoledronic acid, pamidronate or calcitonin).
   Merck Manual Professional, Paget Disease of Bone (Sept 2026: 1–2% in US, rare in Asia; SQSTM1 ~10%; pelvis, femur, skull; pain,
   deformity, hearing loss, OA in up to 50%, fracture, spinal stenosis, osteosarcoma < 1%; high ALP with normal GGT; X-ray confirms;
   bone scan for extent; vitamin D and creatinine before bisphosphonate (CrCl < 35 not recommended); treat pagetic pain, sites at
   risk, before surgery, ALP > 2× normal; zoledronic acid first line, other amino-bisphosphonates second, calcitonin alternative;
   vitamin D > 25 ng/mL; calcium and vitamin D intake). DailyMed Reclast (zoledronic acid) label, rev. Feb 2026: 5 mg IV over ≥ 15 min
   once; calcium 1500 mg/day divided + vitamin D 800 IU/day esp. 2 weeks after; CrCl < 35 contraindicated; acute-phase reaction 25%;
   ONJ, atypical femur fracture. DailyMed Fosamax label, rev. Feb 2026: 40 mg daily for 6 months; re-treat after 6-month evaluation;
   CrCl < 35 not recommended; fasting, full glass of water, upright 30 min. NIAMS Paget's disease of bone (Sept 2022). Ralston 2019
   guideline (JBMR) and Endocrine Society 2014 could not be opened (bot checks) — not used. */
registerPage({
id: "paget-disease-bone",
title: "Paget Disease of Bone",
subtitle: "A disease of older adults in which parts of the skeleton are broken down and rebuilt too fast, so the bone becomes large, soft and misshapen. Many people have no symptoms and are found by a high alkaline phosphatase or an X-ray. Pain, bowed legs, deafness, arthritis and fractures can follow. One infusion of zoledronic acid usually controls it.",
age: "Adults, mostly over 50", specs: ["endo", "ortho", "rheum", "medicine"],
keywords: ["Paget disease of bone", "Paget's disease", "osteitis deformans", "raised alkaline phosphatase", "high ALP normal GGT", "bone pain", "bowed tibia", "enlarged skull", "frontal bossing", "cotton wool skull", "zoledronic acid", "bisphosphonate", "alendronate"],
related: ["osteoporosis-adult", "bone-tumours", "hearing-loss", "hyperparathyroidism", "oa-adult", "fracture-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Paget disease is a focal disorder of accelerated bone turnover that produces enlarged, weak bone (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older adults; slight male excess; family history in 15–30%; rare in Asia (Merck).</p></div>
<div><h4>Clue</h4><p>High alkaline phosphatase with normal GGT in an older adult.</p></div>
<div><h4>Sites</h4><p>Pelvis, femur, skull; then tibia, spine.</p></div>
<div><h4>Confirm</h4><p>Plain X-ray; bone scan for extent.</p></div>
<div><h4>Treat</h4><p>zoledronic acid 5 mg IV once if pain, site at risk, surgery, or ALP ≥ 2× normal (Merck; label).</p></div>
<div><h4>Watch</h4><p>New severe pain at a pagetic site → exclude osteosarcoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG lists Paget disease without a management plan. Zoledronic acid is <b>not on the NEML</b>; ${dr("alendronate")} is listed only as the 70 mg weekly osteoporosis tablet (the Paget dose is 40 mg daily for 6 months). Refer symptomatic patients to a physician/orthopaedic surgeon at the national referral hospital; vitamin D and calcium are available (calcium carbonate + D3 on NEML).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; NIAMS)"], [
["Frequency", "1–2% in the US; common in UK and Europe; rare in Scandinavia and Asia; falling over decades"],
["Age", "Uncommon before 40; rises with age"],
["Genetics", "Family clustering 15–30%; SQSTM1 variants in about 10%"],
["Pattern", "Usually asymmetric; monostotic now more common than polyostotic"],
["Prognosis", "Life expectancy not affected; pain relieved by zoledronic acid in most; ALP normalises in > 90%"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Paget disease", [F.s("Genetic predisposition ± environmental trigger (? virus)"), F.a, F.e("Large, overactive osteoclasts resorb bone"), F.a, F.e("Osteoblasts rebuild fast — woven, disorganised, vascular bone"), F.a, F.e("Bone enlarges but is weaker"), F.a, F.b([["Shape", F.e("Bowing, skull enlargement")], ["Function", F.e("Fracture, arthritis, nerve compression, deafness")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Treat asymptomatic high ALP", "Merck/labels: treat if ALP ≥ 2× normal even without symptoms", "Some guidelines (e.g. Ralston 2019, not read) favour treating symptoms only", "Treat pain, sites at risk and planned surgery; discuss for high ALP alone"],
["First-line drug", "Zoledronic acid (Merck)", "Oral amino-bisphosphonate where IV unavailable", "Zoledronic acid if available; alendronate 40 mg daily otherwise"],
["Denosumab", "Case reports only (Merck)", "—", "Not routine"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck; NIAMS)"], [
["Asymptomatic", "Common — found on blood test or X-ray"],
["Bone pain", "Deep, aching, sometimes worse at night"],
["Skull", "Enlargement, frontal bossing, dilated scalp veins, headache, hearing loss, vertigo"],
["Long bones", "Bowing of tibia/femur, warmth over bone, gait change"],
["Joints", "Secondary osteoarthritis (up to 50%) next to affected bone"],
["Spine", "Back pain, spinal stenosis, cord compression"],
["Fracture", "Pathological fracture may be the first sign"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bone metastases (prostate, breast)", "Weight loss, known cancer; biopsy if unsure (Merck)"],
["Hyperparathyroidism", "High calcium, high PTH"],
["Osteomalacia", "Low vitamin D, low phosphate, proximal weakness"],
["Liver disease", "ALP raised with GGT"],
["Fibrous dysplasia", "Younger patient"],
["Osteosarcoma in pagetic bone", "New severe pain, swelling"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding / purpose (Merck)"], [
["Serum alkaline phosphatase", "Raised; follow-up marker"],
["GGT (± bone-specific ALP)", "Normal GGT points to bone origin"],
["Calcium, phosphate", "Usually normal; high calcium if immobile or coexisting hyperparathyroidism"],
["25-OH vitamin D, creatinine", "Before bisphosphonate (CrCl ≥ 35; vitamin D > 25 ng/mL)"],
["Plain X-ray", "Confirms: lysis, coarse trabeculae, cortical thickening, sclerosis, enlargement, bowing; 'cotton-wool' skull"],
["Isotope bone scan", "Extent of disease"],
["CT/MRI ± biopsy", "Uncertain diagnosis or new pain (sarcoma, giant cell tumour, metastasis)"],
["Hearing test", "Skull involvement"]])}
` },

{ id: "staging", title: "Treat-or-watch helper", html: `
<p>Enter ALP, kidney function and vitamin D and tick indications.</p>
<div class="calc" data-calc="pagetplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Supportive (Merck)</h4>
<ul><li>Analgesia: ${dr("paracetamol")}, NSAIDs such as ${dr("ibuprofen")}.</li>
<li>Orthotics or shoe raise for bowed legs; keep walking — avoid bed rest.</li>
<li>Adequate calcium and vitamin D (${dr("calcium_vitd")}).</li></ul>
<h4>Who needs drug treatment (Merck; labels)</h4>
<ul><li>Bone pain clearly from Paget (not from arthritis).</li>
<li>Sites at risk: skull (hearing), spine, weight-bearing long bones, near major joints.</li>
<li>Before orthopaedic surgery on pagetic bone (reduces bleeding).</li>
<li>ALP of bone origin ≥ 2 × upper limit of normal.</li></ul>
<h4>Drugs</h4>
<ul><li><b>Zoledronic acid 5 mg IV once</b>, over at least 15 minutes; check CrCl ≥ 35 mL/min and vitamin D first; then calcium 1500 mg/day in divided doses and vitamin D 800 IU/day, especially for 2 weeks (Reclast label; Merck first line).</li>
<li>Alternative: ${dr("alendronate")} 40 mg once daily for 6 months, fasting with a full glass of water, upright 30 minutes (Fosamax label; Merck second line).</li>
<li>Calcitonin if bisphosphonates not tolerated (Merck).</li>
<li>Drugs slow progression but do not reverse deformity, arthritis or deafness (Merck).</li></ul>
<h4>Surgery</h4>
<ul><li>Hip or knee replacement, fracture fixation, osteotomy, spinal decompression. Pagetic bone bleeds — pre-treat (Merck).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Zoledronic acid", "5 mg IV over ≥ 15 min, once", "Not on NEML; contraindicated if CrCl < 35; flu-like reaction 25% (label)"],
[dr("alendronate"), "40 mg daily × 6 months", "NEML has 70 mg weekly only; CrCl < 35 not recommended (label)"],
[dr("calcium_vitd"), "Calcium 1500 mg + vitamin D 800 IU daily after zoledronic acid", "NEML calcium carbonate + D3"],
[dr("paracetamol"), "Standard", "Pain; also reduces acute-phase reaction"],
[dr("ibuprofen"), "Standard", "Pain"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Kidney impairment", "CrCl < 35: avoid bisphosphonates (labels; Merck)"],
["Low vitamin D", "Replete first — hypocalcaemia risk after zoledronic acid (Merck)"],
["Immobile patients", "May develop hypercalcaemia (Merck)"],
["Heart disease", "Extensive disease can cause high-output heart failure (Merck; NIAMS)"],
["Dental disease / extractions planned", "Dental check before bisphosphonate (ONJ warning)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["ALP 3× normal, normal GGT, no symptoms", "X-ray and bone scan; discuss treatment (ALP ≥ 2×)"],
["Pagetic hip with osteoarthritis pain", "Decide pain source; bisphosphonate before hip replacement"],
["New severe thigh pain in long-standing Paget", "X-ray, MRI, biopsy — osteosarcoma"],
["Fever and aches 2 days after zoledronic acid", "Acute-phase reaction (25%); paracetamol; settles in about 4 days"],
["Progressive deafness with skull Paget", "Treat; audiology; drugs do not reverse established loss"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Osteoarthritis", "Commonest — up to 50%"],
["Pathological fracture", "Common"],
["Deafness, cranial nerve compression", "Skull involvement"],
["Spinal stenosis, cord compression", "Vertebral disease"],
["Osteosarcoma", "< 1%"],
["High-output heart failure", "Extensive disease"],
["Hypercalcaemia", "Immobility"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Check ALP 3–6 months after treatment and then periodically. Re-treatment may be considered if ALP rises again or fails to normalise, or symptoms return (labels). Review pain, gait and hearing.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Paget disease of the hip bone", src: "images/paget-hip-xray.jpg", mod: "Plain radiograph", ctx: "80-year-old man with Paget disease", loc: "Right hemipelvis (hip bone)", find: "Thickened, coarse trabeculae and cortical thickening with enlargement of the hip bone", interp: "Typical pagetic remodelling: coarse trabeculae, cortical thickening and sclerosis (Merck)", by: "Jmarchn", page: "https://commons.wikimedia.org/wiki/File:Paget%27s_disease_of_Right_Hip_Bone.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High ALP or bone pain in an older adult", [F.d("GGT normal?"), F.a, F.b([["No", F.e("Liver cause or bone-specific ALP")], ["Yes", F.e("X-ray of painful area; bone scan")]]), F.a, F.d("Paget confirmed?"), F.a, F.d("Pain, site at risk, surgery or ALP ≥ 2×?"), F.a, F.b([["Yes", F.ok("Vitamin D + CrCl → zoledronic acid / alendronate")], ["No", F.e("Monitor ALP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating hip OA pain as Paget pain", "Drug will not help", "Find the pain source"],
["Giving zoledronic acid with low vitamin D", "Symptomatic hypocalcaemia", "Check and replete vitamin D"],
["Ignoring new severe pain", "Missed sarcoma", "Image and biopsy"],
["Using osteoporosis dose of alendronate", "Under-treatment", "Paget: 40 mg daily × 6 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical blood test pattern?", "High alkaline phosphatase with normal GGT, calcium and phosphate.")}
${qa("Student", "Commonest complication?", "Osteoarthritis next to affected bone.")}
${qa("Intern/MO", "First-line drug and dose?", "Zoledronic acid 5 mg IV once over at least 15 minutes.")}
${qa("Specialist", "Kidney threshold for bisphosphonates?", "Creatinine clearance below 35 mL/min — avoid.")}
${qa("Specialist", "Malignant transformation rate?", "Osteosarcoma in under 1%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Paget Disease of Bone. Sept 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/paget-disease-of-bone/paget-disease-of-bone" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">DailyMed. Reclast (zoledronic acid) injection label, revised Feb 2026; Fosamax (alendronate) label, revised Feb 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9b3737-9ce6-4a89-b76e-6aab79eba9cf" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-4">NIAMS. Paget's Disease of Bone. Sept 2022. <a href="https://www.niams.nih.gov/health-topics/pagets-disease-bone" target="_blank" rel="noopener">niams.nih.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "Name only; zoledronic acid not on NEML"],
["Merck Paget", "<span class='pass'>Read directly</span>", "Sept 2026"],
["Zoledronic acid 5 mg once", "<span class='pass'>2 sources</span>", "Label dose; Merck first line (no dose)"],
["Alendronate 40 mg × 6 months", "<span class='unv'>1 source</span>", "Fosamax label"],
["Ralston 2019 / Endocrine Society 2014", "<span class='unv'>Not read</span>", "Bot checks — not bypassed"],
["Calculator", "<span class='pass'>Tested</span>", "pagetplan"]], "qc")}` }
]
});
