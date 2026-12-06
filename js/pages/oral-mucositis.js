/* Oral mucositis from cancer therapy — chemotherapy, head and neck radiotherapy, HSCT; WHO grading; MASCC/ISOO 2020 prevention and
   treatment; pain, nutrition, infection.
   NEW page (batch N-72, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026 (Europe PMC open-access full text):
   - Elad S, Cheng KKF, Lalla RV, et al.; MASCC/ISOO Mucositis Guidelines Leadership Group. MASCC/ISOO clinical practice guidelines for
     the management of mucositis secondary to cancer therapy. Cancer 2020;126:4423–4431 (PMC7540329): OM — erythema and ulceration;
     pain, eating/swallowing difficulty, enteral/parenteral feeding, opioid use, treatment interruptions; in immunosuppressed —
     bacteraemia, longer stay, higher 100-day mortality; 1197 publications. Statements: multiagent combination oral care protocols
     suggested for prevention in CT, H&N RT, HSCT (LoE III); dental evaluation and treatment before cancer therapy (expert opinion);
     patient education (expert opinion); saline/sodium bicarbonate — bland rinses, comfort (expert opinion); suggest NOT chlorhexidine
     for OM prevention in H&N RT (CHX still allowed for oral infection); benzydamine mouthwash recommended for prevention in H&N RT
     moderate dose (< 50 Gy) (LoE I) and suggested in RT-CT (II); intraoral photobiomodulation (low-level laser) recommended for
     prevention in HSCT (I), H&N RT (II), H&N RT-CT (I) using set protocols — inform patients of uncertain tumour effects; oral
     cryotherapy recommended in autologous HSCT with high-dose melphalan and 30 min cryotherapy during bolus 5-FU (II); topical morphine
     0.2% mouthwash suggested for OM pain in H&N RT-CT (III); sucralfate not recommended (H&N RT prevention/treatment, solid cancer CT
     treatment); IV KGF-1 (palifermin) recommended in autologous HSCT with high-dose CT + TBI (I); topical GM-CSF not for HSCT;
     parenteral glutamine NOT recommended in HSCT (I; higher mortality); oral glutamine suggested in H&N RT-CT (II, with caution);
     honey suggested in H&N RT or RT-CT (II); chewing gum not suggested in paediatric CT (III); doxepin and transdermal fentanyl
     changed to no guideline possible.
   - Pulito C, Cristaudo A, Porta C, et al. Oral mucositis: the hidden side of cancer therapy. J Exp Clin Cancer Res 2020;39:210
     (PMC7542970): mucositis in 30–40% on chemotherapy, 60–85% HSCT, ~90% H&N RT+CT; RT — burning after week 1, ulcers weeks 2–3;
     mTOR-inhibitor stomatitis (aphthous-like) within ~5 days of first cycle; EGFR inhibitors ~15%; MKIs 25% within 2 months; ~15%
     premature termination/dose change; scales — WHO, NCI-CTCAE, OMAS; costs; morphine mouthwash in H&N; HPV-negative and high IL-6 →
     more severe RT mucositis.
   - Kusiak A, Jereczek-Fossa BA, Cichońska D, Alterio D. Oncological-therapy related oral mucositis as an interdisciplinary problem —
     literature review. Int J Environ Res Public Health 2020;17:2464 (PMC7177874): WHO scale table — 0 none; 1 erythema and soreness;
     2 ulcers, able to eat solids; 3 ulcers, liquid diet only; 4 ulcers, alimentation not possible; sites — buccal mucosa, floor of
     mouth, soft palate, tongue borders (non-keratinised); ulcers on dorsal tongue/gingiva/hard palate suggest another cause; CT
     symptoms ~1 week after treatment, heal within 2 weeks; RT ulcers ~2 weeks after start, resolve 3–4 weeks after end; nearly all
     with CT + > 30 Gy develop OM (Sonis); before therapy — restore sharp teeth, remove orthodontic appliances, minimise dentures,
     professional plaque control, hygiene education; avoid tobacco, alcohol, acidic, spicy and sugary foods; soft/liquid diet;
     prophylactic gastrostomy in some; secondary colonisation impairs healing; benzydamine the only anti-inflammatory with prevention
     evidence; palifermin 180 µg/kg weekly in trial. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oral-mucositis",
title: "Oral Mucositis from Chemotherapy and Radiotherapy",
subtitle: "Painful red ulcerated mouth lining 1–2 weeks into chemotherapy or radiotherapy — grade it (WHO 0–4), keep the mouth clean with bland rinses, control pain (up to morphine), feed, and look for fungal/herpes infection and neutropenic fever",
age: "Children and adults on cancer treatment", specs: ["onc", "dental", "ent", "pall", "paeds"],
keywords: ["oral mucositis", "mucositis", "chemotherapy mouth ulcers", "radiation mucositis", "stomatitis chemotherapy", "WHO mucositis scale", "MASCC ISOO", "benzydamine", "oral cryotherapy", "ice chips 5-FU", "photobiomodulation", "low level laser mucositis", "palifermin", "morphine mouthwash", "magic mouthwash", "mTOR stomatitis", "head and neck radiotherapy", "stem cell transplant mouth"],
related: ["stomatitis", "chemo-symptoms", "oral-candidiasis", "oral-cancer", "oropharyngeal-cancer", "leukaemia-lymphoma", "palliative-care", "nutrition-adult", "fever-approach", "systemic-disease-mouth"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "2020",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Who</h4><p>30–40% on chemotherapy, 60–85% after stem cell transplant, ~90% with head and neck chemoradiation ${r(2)}.</p></div>
<div><h4>When</h4><p>Chemo: ~1 week after a cycle, heals in ~2 weeks. Radiotherapy: ulcers from week 2, heal 3–4 weeks after the end ${r(3)}.</p></div>
<div><h4>Do</h4><p>Dental check before treatment, brushing + bland rinses, ice chips with bolus 5-FU, analgesia ladder, nutrition ${r(1)} ${r(3)}.</p></div>
<div><h4>Danger</h4><p>Fever with neutropenia, cannot swallow fluids (WHO 4), white plaques or vesicles (Candida/HSV) ${r(1)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chemotherapy is given at JDWNRH; radiotherapy for head and neck cancer usually requires referral to India ${LB.loc()}. Teach every patient basic oral care (soft brush, salt-and-soda rinses) before the first cycle and check teeth for sharp edges and infection ${r(1)} ${r(3)}. Benzydamine, photobiomodulation and palifermin may not be available; oral cryotherapy (ice chips) and honey cost little ${LB.loc()}. Grade 3–4 mucositis needs admission for fluids, analgesia and nutrition ${r(3)} ${P("chemo-symptoms", "Chemotherapy symptoms")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Setting", "Detail"], [
["Chemotherapy", "5-FU, methotrexate, anthracyclines, taxanes, platinum, irinotecan, alkylating agents " + r(2)],
["Head and neck RT", "Burning after week 1; ulcers weeks 2–3; nearly all with CT + > 30 Gy " + r(2) + " " + r(3)],
["HSCT", "High-dose conditioning (melphalan, TBI) " + r(1)],
["Targeted drugs", "mTOR inhibitors — aphthous-like ulcers within ~5 days; EGFR inhibitors ~15%; MKIs ~25% " + r(2)],
["Consequences", "Pain, weight loss, feeding tubes, treatment delays/dose cuts (~15%), bacteraemia in neutropenia " + r(1) + " " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Chemotherapy and radiation injure dividing basal epithelial cells and the submucosa (initiation). Reactive oxygen species and NF-κB drive pro-inflammatory cytokines (TNF-α, IL-1β, IL-6) that amplify injury; the epithelium thins and breaks down into ulcers, which bacteria colonise; healing follows when treatment stops ${r(2)}. Mucositis is not an infection, but secondary colonisation delays healing ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Chlorhexidine", "MASCC: do not use to prevent OM in H&N RT; acceptable to treat oral infection " + r(1)],
["Mixed 'magic' mouthwashes", "Not analysed by MASCC (ingredients too variable) " + r(1)],
["Glutamine", "Oral suggested in H&N RT-CT; IV not recommended in HSCT (higher mortality) " + r(1)],
["Photobiomodulation", "Recommended with fixed protocols; inform about unknown tumour effects " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Burning, soreness, then red patches and ulcers with pseudomembrane ${r(3)}.</li>
<li>Sites: buccal mucosa, floor of mouth, soft palate, lateral tongue (non-keratinised) ${r(3)}.</li>
<li>Painful swallowing, drooling, inability to eat or drink, weight loss ${r(1)}.</li>
<li>Ulcers on dorsal tongue, gums or hard palate → think of another cause (HSV, Candida) ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["White removable plaques", "Candidiasis " + P("oral-candidiasis", "Oral candidiasis")],
["Clustered vesicles, keratinised sites", "Herpes simplex reactivation — " + dr("aciclovir") + " " + LB.exp("HSV")],
["Mouth ulcers + skin/eye lesions after a new drug", "SJS/TEN " + P("stomatitis", "Stomatitis")],
["After HSCT with skin/liver changes", "Graft-versus-host disease " + LB.exp("GVHD")],
["Persistent single ulcer", "Recurrence of cancer " + P("oral-cancer", "Oral cancer")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Grade daily during high-risk treatment (WHO, NCI-CTCAE or OMAS) ${r(2)}.</li>
<li>FBC for neutropenia; blood cultures if febrile ${P("fever-approach", "Fever")}.</li>
<li>Swab for Candida/HSV if atypical ${LB.exp("SWAB")}.</li>
<li>Weight and fluid intake ${r(3)}.</li>
</ul>
${tbl(["WHO grade", "Description"], [["0", "No mucositis"], ["1", "Erythema and soreness"], ["2", "Ulcers, can eat solids"], ["3", "Ulcers, liquid diet only"], ["4", "Ulcers, alimentation not possible"]])}
<p>${r(3)}</p>
` },

{ id: "staging", title: "WHO grade and MASCC/ISOO plan", html: `<div class="calc" data-calc="omgrade"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Before treatment</h4>
<ul><li>Dental review: treat infection, smooth sharp teeth, remove orthodontic appliances ${r(1)} ${r(3)}.</li><li>Education and a multi-agent oral care protocol: soft toothbrush, floss, bland rinses (saline/sodium bicarbonate) ${r(1)}.</li></ul>
<h4>Prevention by setting (MASCC/ISOO 2020)</h4>
${tbl(["Setting", "Measure"], [
["Bolus 5-FU", "Oral cryotherapy (ice chips) 30 min during infusion " + r(1)],
["Autologous HSCT, high-dose melphalan", "Oral cryotherapy " + r(1)],
["Autologous HSCT, high-dose CT + TBI", "Palifermin (KGF-1) IV " + r(1)],
["HSCT, H&N RT, H&N RT-CT", "Intraoral photobiomodulation (set protocols) " + r(1)],
["H&N RT < 50 Gy (and RT-CT)", "Benzydamine mouthwash " + r(1)],
["H&N RT / RT-CT", "Honey; oral glutamine (RT-CT, caution) " + r(1)],
["Avoid", "Chlorhexidine for OM prevention in H&N RT; IV glutamine in HSCT; sucralfate; chewing gum in children " + r(1)]
])}
<h4>Treatment</h4>
<ul>
<li>Bland rinses and oral hygiene continue ${r(1)}.</li>
<li>Pain: ${dr("paracetamol")} → opioids; morphine 0.2% mouthwash in H&N RT-CT; topical anaesthetic before meals ${r(1)} ${r(3)} ${dr("morphine")}.</li>
<li>Soft, bland diet; avoid tobacco, alcohol, acidic, spicy, sugary food; tube feeding for grade 3–4 ${r(3)}.</li>
<li>Treat Candida (${dr("nystatin")}, ${dr("fluconazole")}) or HSV when present ${P("oral-candidiasis", "Candidiasis")}.</li>
<li>Neutropenic fever → empiric IV antibiotics per protocol ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Benzydamine 0.15% mouthwash", "Prevention in H&N RT " + r(1) + " " + LB.exp("BENZ DOSE")],
["Morphine 0.2% mouthwash", "OM pain in H&N RT-CT " + r(1)],
[dr("morphine"), "Systemic opioid for severe pain " + r(3)],
["Palifermin", "Autologous HSCT with high-dose CT + TBI " + r(1)],
[dr("nystatin") + ", " + dr("fluconazole"), "Candida superinfection"],
[dr("aciclovir"), "HSV reactivation " + LB.exp("HSV")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> chemotherapy mucositis common; chewing gum not useful; use weight-based analgesia ${r(1)}.</li>
<li><b>Head and neck cancer:</b> highest risk; plan nutrition (prophylactic gastrostomy in some) ${r(3)}.</li>
<li><b>Palliative:</b> comfort, analgesia ${P("palliative-care", "Palliative care")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 8 after 5-FU, grade 2, afebrile", "Rinses, analgesia, soft diet; ice chips next cycle " + r(1)],
["Grade 4, cannot swallow saliva", "Admit, IV fluids, opioids, feeding " + r(3)],
["Mucositis + fever + ANC 0.3", "Febrile neutropenia — cultures, IV antibiotics " + r(1)],
["Vesicles on hard palate during chemo", "HSV — aciclovir " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Malnutrition, dehydration, need for tube/parenteral feeding ${r(1)}.</li><li>Bacteraemia, longer admission, higher 100-day mortality after HSCT ${r(1)}.</li><li>Treatment delays and dose reductions ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Grade at each visit during treatment ${r(2)}.</li><li>After H&N RT: long-term dental follow-up for dry mouth and caries ${P("dental-caries", "Caries")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sore mouth on cancer treatment", [F.s("Grade (WHO 0–4)"), F.a, F.d("Fever with neutropenia?"), F.a, F.b([["Yes", F.s("Cultures, IV antibiotics")], ["No", F.s("Oral care, analgesia")]]), F.a, F.d("Grade 3–4?"), F.a, F.b([["Yes", F.s("Admit: fluids, opioids, nutrition")], ["No", F.s("Outpatient, review")]]), F.a, F.e("Prevent next cycle per MASCC")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Chlorhexidine to prevent RT mucositis", "No benefit", "Bland rinses " + r(1)],
["Missing HSV/Candida", "Delayed healing", "Look at site and appearance " + r(3)],
["Undertreated pain", "Stops eating, treatment breaks", "Opioid ladder " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "WHO grade 3 oral mucositis?", "Ulcers, liquid diet only.")}
${qa("Intern/MO", "Cheap prevention for bolus 5-FU?", "Oral cryotherapy (ice chips) for 30 minutes during infusion.")}
${qa("Registrar", "Which mouthwash is recommended to prevent OM in H&N RT < 50 Gy?", "Benzydamine.")}
${qa("Specialist", "Which glutamine route is recommended against in HSCT?", "Parenteral glutamine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Elad S, Cheng KKF, Lalla RV, et al. MASCC/ISOO clinical practice guidelines for the management of mucositis secondary to cancer therapy. Cancer 2020;126:4423–4431. <a href="https://europepmc.org/article/PMC/PMC7540329" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Pulito C, Cristaudo A, Porta C, et al. Oral mucositis: the hidden side of cancer therapy. J Exp Clin Cancer Res 2020;39:210. <a href="https://europepmc.org/article/PMC/PMC7542970" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Kusiak A, Jereczek-Fossa BA, Cichońska D, Alterio D. Oncological-therapy related oral mucositis as an interdisciplinary problem — literature review. Int J Environ Res Public Health 2020;17:2464. <a href="https://europepmc.org/article/PMC/PMC7177874" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["MASCC/ISOO 2020", "<span class='pass'>Read</span>", "Table 1"],
["WHO scale", "<span class='pass'>Read</span>", "Kusiak Table 1"],
["Benzydamine dose, HSV/GVHD detail", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
