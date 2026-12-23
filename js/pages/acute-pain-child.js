/* Acute pain management in children — NEW (batch N-264, 22 Dec 2026). Related: pain-assessment, acute-postoperative-pain, fractures-child, burns-child, procedural-sedation, palliative-child, opioid-overdose, emergency-nerve-blocks, sickle-cell-disease, headache-child. Sources (search summaries): FDA Drug Safety Communication (April 2017; tonsillectomy update): codeine and tramadol contraindicated for pain (codeine also cough) in children under 12; tramadol contraindicated under 18 after tonsillectomy/adenoidectomy; not recommended in 12–18 with obesity, OSA or severe lung disease; AAP 2024 guideline on acute pain in children (AAFP 2025 editorial) — reduce or eliminate codeine and tramadol prescribing; WHO 2012 persisting pain in children guideline was retracted by WHO (2019); CPS post-codeine-era oral opioid position. Doses, pain scales, non-drug methods and intranasal fentanyl recalled (BNFC, APLS), marked. Calculator: childpaincalc. */
registerPage({
id: "acute-pain-child",
title: "Acute pain management in children",
subtitle: "Children's pain is often under-treated. Assess with age-appropriate tools: FLACC (under 3 or non-verbal), Wong–Baker FACES (3–7), numeric 0–10 (8 and over). Treat early, reassess after 30–60 minutes, and combine drug and non-drug methods. Non-drug methods: parental presence, distraction (bubbles, videos), breastfeeding or oral sucrose for procedures in infants, splinting fractures, cold packs, positioning, topical anaesthetic cream before cannulation (EMLA or LMX4; 30–60 minutes). Drugs: Mild pain: paracetamol 15 mg/kg every 4–6 hours (max 60–75 mg/kg/day; lower in neonates), and/or ibuprofen 10 mg/kg every 6–8 hours (max 30–40 mg/kg/day; from 3 months and over 5 kg; avoid in dehydration, renal impairment, bleeding, varicella); Combination ibuprofen plus paracetamol is effective for fractures and post-operative pain; Moderate to severe pain: oral morphine 0.2–0.4 mg/kg (max about 10–20 mg); intranasal fentanyl 1.5 micrograms/kg (rapid, needle-free; ED fractures and burns); IV morphine 0.1 mg/kg titrated in 0.02–0.05 mg/kg steps; ketamine for procedures (sedation-trained staff); nerve blocks (fascia iliaca for femur fractures); Codeine: do NOT use under 12 (FDA contraindication, 2017: ultra-rapid CYP2D6 metabolisers have died), nor in 12–18-year-olds after tonsillectomy, or with obesity, OSA or lung disease. Tramadol: same restrictions; Opioid safety: start low, monitor sedation score and respiratory rate (and SpO₂), have naloxone available (10 micrograms/kg for reversal), give laxatives with ongoing opioids, and prescribe the shortest course with a small supply at discharge. Special situations: sickle cell crisis (analgesia within 30 minutes; opioids often needed), burns, fractures, abdominal pain (analgesia does not mask diagnosis), headache, otitis media (paracetamol or ibuprofen; anaesthetic ear drops in some settings), post-tonsillectomy (regular paracetamol plus ibuprofen).",
age: "Children (neonates to adolescents)", specs: ["paeds","emerg"],
keywords: ["acute pain children","paediatric analgesia","FLACC Wong-Baker FACES","paracetamol 15 mg/kg","ibuprofen 10 mg/kg children","codeine contraindicated under 12","tramadol children FDA","intranasal fentanyl children","oral morphine children","topical anaesthetic cream cannulation","sucrose infants procedural pain","naloxone children opioid"],
related: ["pain-assessment","acute-postoperative-pain","fractures-child","burns-child","procedural-sedation","palliative-child","opioid-overdose","emergency-nerve-blocks","sickle-cell-disease","headache-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Assess pain with an age-appropriate scale, treat early: paracetamol 15 mg/kg ± ibuprofen 10 mg/kg for mild–moderate pain, intranasal fentanyl or oral/IV morphine for severe pain, plus distraction, splints and topical anaesthetic; never codeine or tramadol under 12 (or after tonsillectomy); monitor sedation and breathing with opioids and keep naloxone ready.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Assess</h4><p>FLACC / FACES.</p></div>
<div><h4>Mild</h4><p>Paracetamol ± ibuprofen.</p></div>
<div><h4>Severe</h4><p>IN fentanyl, morphine.</p></div>
<div><h4>Never</h4><p>Codeine &lt; 12.</p></div>
<div><h4>Procedures</h4><p>Cream, sucrose.</p></div>
<div><h4>Safety</h4><p>Naloxone ready.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Weight-based paracetamol and ibuprofen syrups are available at all BHUs; oral morphine is available at hospitals — children with fractures or burns in remote areas should receive analgesia before transfer; avoid codeine-containing cough syrups ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Effective analgesia is a right and improves outcomes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immature pain modulation; early pain experiences sensitise.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Opioid choice after codeine; intranasal routes.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Crying, guarding, reduced movement, behaviour change, vital sign changes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Distress from fear/separation; delirium.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pain score before and after treatment.</li></ul>
` },

{ id: "staging", title: "Child analgesia tool", html: `
<p>Enter weight, age and pain score: the tool gives doses.</p>
<div class="calc" data-calc="childpaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multimodal, weight-based, reassessed.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("morphine")}; fentanyl (intranasal); ${dr("ketamine")} (procedural); ${dr("naloxone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: lower paracetamol doses, sucrose, opioids only with monitoring.</li><li>OSA/obesity: avoid codeine/tramadol, cautious opioids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6-year-old, forearm fracture, pain 8/10", "IN fentanyl + splint, then oral morphine"],["Post-tonsillectomy pain at home", "Regular paracetamol + ibuprofen (no codeine)"],["Sickle crisis, pain 9/10", "Opioid within 30 min, fluids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Under-treatment (distress, later fear), opioid respiratory depression, NSAID renal injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess at 30–60 min; discharge advice and doses.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child in pain", [F.s("Age-appropriate score"), F.a, F.d("Severe (≥ 7/10)?"), F.b([["Yes", F.e("IN fentanyl / morphine + adjuncts")], ["No", F.e("Paracetamol ± ibuprofen + non-drug")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Codeine in children", "Death (ultra-rapid metabolisers)", "Never < 12"],["Withholding analgesia in abdominal pain", "Suffering", "Analgesia doesn't mask"],["Adult-dose rounding", "Overdose", "Weight-based"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Paracetamol dose?", "15 mg/kg.")}
${qa("Intern/MO", "Needle-free strong analgesia?", "Intranasal fentanyl.")}
${qa("Specialist", "Why no codeine?", "CYP2D6 ultra-rapid metabolism → toxicity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FDA. Codeine and tramadol restrictions in children (2017) (via search summary). <a href="https://www.fda.gov/Drugs/DrugSafety/ucm549679.htm" target="_blank" rel="noopener">FDA</a></li>
<li id="ref-2">AAFP editorial on AAP pain management guideline for children (2025) (via search summary). <a href="https://www.aafp.org/afp/2025/0700/editorials-pain-management-children" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">CPS. Oral opioids in the post-codeine era (via search summary). <a href="https://cps.ca/documents/position/the-use-of-oral-opioids-to-control-childrens-pain-in-the-post-codeine-era" target="_blank" rel="noopener">CPS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Codeine/tramadol restrictions, AAP direction", "<span class='warn'>Search summary</span>", "FDA 2017, AAP 2024"],["Doses, scales, fentanyl", "<span class='warn'>Recalled</span>", "Check BNFC"],["Calculator", "<span class='pass'>Tested</span>", "childpaincalc"]], "qc")}
` }
]
});
