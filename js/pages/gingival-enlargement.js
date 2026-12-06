/* Gingival enlargement (gingival hyperplasia, drug-induced overgrowth, pregnancy epulis) — children and adults.
   NEW page (batch N-68, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Gingival Hyperplasia (Ubertalli; Full Review Apr 2024): hyperplasia
   without inflammation in response to medicines — phenytoin, valproate, ciclosporin, nifedipine and other calcium channel blockers,
   high-dose oral contraceptives; diffuse, relatively avascular smooth or nodular enlargement, may almost cover teeth; often excisable;
   substitute drug if possible; scrupulous hygiene minimises recurrence; oral SCC can originate in gingiva causing apparent enlargement.
   Merck Manual Professional — Gingivitis (Ubertalli; Full Review Apr 2024): normal gingiva firm, stippled, fills interdental space;
   plaque-induced gingivitis (almost all) worsened by hormones (puberty, menses, pregnancy, menopause, contraceptives), systemic
   disorders (diabetes, HIV, vitamin deficiency, leukaemia, leukopenia), drugs (ciclosporin, nifedipine), deficiencies (niacin —
   pellagra; vitamin C — scurvy), heavy metals (lead, bismuth — dark gum line); Crohn — cobblestone granulomatous gingival hypertrophy
   during flares; non-plaque — infections, allergy, trauma, lichen planus, pemphigoid, hereditary gingival fibromatosis; pregnancy —
   papillary swelling, pyogenic granuloma ("pregnancy tumour") soft red pedunculated in first trimester, grows fast then static, may
   or may not regress after delivery, often an irritant (calculus, rough filling margin), also in non-pregnant people; uncontrolled
   diabetes — secondary infection, gingival abscesses; leukaemia — gums engorged with infiltrate, oedema, pain, bleeding; gingivitis
   often the presenting sign of leukaemia; scurvy — inflamed, hyperplastic, engorged, bleeding, petechiae, ecchymoses; pocket depth
   < 3 mm normal; treatment — hygiene, scaling, reshape restorations, excise excess gingiva, stop causative drug if possible or
   improved home care + professional cleaning at least every 3 months; pregnancy tumours excised; desquamative gingivitis — steroid
   paste/rinse; prevention cleaning every 6–12 months; systemic predisposition every 2 weeks to 3 months.
   Bhutan STG 2024 17.11 oral health in pregnancy: gingivitis, gingival hyperplasia, pyogenic granuloma, salivary changes, enamel
   erosion; strict hygiene; dental checks every 3 months. NEML 2025: phenytoin, sodium valproate, nifedipine, amlodipine, ciclosporin
   listed (drug causes available locally); vitamin C listed per NEML (not re-checked). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "gingival-enlargement",
title: "Gingival Enlargement (Gum Overgrowth)",
subtitle: "Firm, pale overgrowth = drugs (phenytoin, valproate, ciclosporin, nifedipine, amlodipine); soft, red, bleeding swelling = pregnancy, scurvy or leukaemia — a single lump needs biopsy",
age: "All ages", specs: ["dental", "medicine", "neuro", "obg"],
keywords: ["gingival enlargement", "gingival hyperplasia", "gingival overgrowth", "gum overgrowth", "swollen gums", "phenytoin gums", "ciclosporin gingival hyperplasia", "cyclosporine gums", "nifedipine gingival", "amlodipine gums", "calcium channel blocker gums", "valproate gums", "pregnancy tumour", "pregnancy epulis", "pyogenic granuloma gum", "leukaemic gingival infiltration", "scurvy gums", "hereditary gingival fibromatosis", "gingivectomy", "epulis"],
related: ["gum-disease", "leukaemia-lymphoma", "oral-lesions", "crohns-adult", "dm-adult", "oral-health", "necrotising-gingivitis-noma", "stomatitis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Apr 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Drug-induced</h4><p>Phenytoin, valproate, ciclosporin, nifedipine and other calcium channel blockers, high-dose oral contraceptives — firm, pale, smooth or nodular, may almost cover teeth ${r(1)}.</p></div>
<div><h4>Inflammatory / hormonal</h4><p>Puberty, pregnancy (papillary swelling, pyogenic granuloma), poor plaque control ${r(2)} ${r(3)}.</p></div>
<div><h4>Systemic — do not miss</h4><p>Leukaemia (gums engorged, bleeding — may be first sign), scurvy, Crohn (cobblestone), uncontrolled diabetes ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Scaling + strict hygiene; switch the drug if possible; cleaning at least every 3 months; excise excess gum or pregnancy tumour; biopsy single lumps ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.11: pregnancy causes gingivitis, gingival hyperplasia and pyogenic granuloma — strict oral hygiene and dental checks every 3 months ${r(3)}. Common local culprits are anti-epileptics for epilepsy and amlodipine/nifedipine for hypertension; changing drug class needs the prescriber's agreement ${r(1)} ${LB.loc()} ${LB.exp("AMLODIPINE GINGIVAL OVERGROWTH")}. Bleeding swollen gums with fever, pallor or bruising → full blood count the same day ${r(2)} ${P("leukaemia-lymphoma", "Leukaemia")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Typical look"], [
["Drug-induced hyperplasia", "Diffuse, firm, relatively avascular, smooth or nodular, little inflammation " + r(1)],
["Plaque/hormonal gingivitis", "Red, swollen papillae, bleed easily " + r(2)],
["Pregnancy tumour (pyogenic granuloma)", "Soft, red, pedunculated papillary growth, first trimester, grows fast then static " + r(2)],
["Leukaemic infiltration", "Engorged, oedematous, painful, bleeding gums " + r(2)],
["Scurvy", "Inflamed, hyperplastic, engorged, bleeding; oral petechiae " + r(2)],
["Crohn disease", "Cobblestone granulomatous hypertrophy during flares " + r(2)],
["Hereditary gingival fibromatosis", "Familial, firm, generalised " + r(2)],
["Squamous cell carcinoma", "Localised enlargement, ulcerated or indurated " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Drug-induced overgrowth reflects an exaggerated fibroblast and extracellular matrix response in gingival connective tissue to phenytoin, ciclosporin or calcium channel blockers; plaque-induced inflammation amplifies it, which is why scrupulous hygiene reduces recurrence ${r(1)} ${r(2)} ${LB.exp("MECHANISM DRUG GINGIVAL OVERGROWTH")}. Hormonal states increase the vascular and inflammatory response to plaque. Leukaemia causes enlargement by infiltration with leukaemic cells; scurvy by defective collagen; Crohn by granulomas ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Stop the drug vs keep it", "Substitute if possible; if not, improved home care + professional cleaning at least every 3 months usually reduces hyperplasia " + r(1) + " " + r(2)],
["Pregnancy tumour", "Merck: excise; may regress after delivery " + r(2)],
["Dental recall in pregnancy", "STG: every 3 months " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gums bulge over teeth; difficulty cleaning, chewing; cosmetic concern ${r(1)}.</li>
<li>Drug type: starts at the papillae, firm, pink, painless ${r(1)} ${LB.exp("START AT PAPILLAE")}.</li>
<li>Inflammatory type: red, soft, bleeds on brushing ${r(2)}.</li>
<li>Pregnancy tumour: red lump between two teeth, bleeds easily ${r(2)}.</li>
<li>Leukaemia: swollen, painful, bleeding gums with fever, pallor, bruising ${r(2)}.</li>
<li>Scurvy: bleeding gums, petechiae, ecchymoses ${r(2)}.</li>
<li>Normal pocket depth &lt; 3 mm; deeper pockets → high risk of gingivitis/periodontitis ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Drug-induced", "Taking phenytoin, valproate, ciclosporin, CCB, high-dose OCP " + r(1)],
["Plaque gingivitis", "Plaque, calculus, bleeding " + r(2) + " " + P("gum-disease", "Gum disease")],
["Pregnancy gingivitis / tumour", "Pregnant, first trimester " + r(2)],
["Leukaemia", "Systemic signs; FBC " + r(2)],
["Scurvy", "Poor diet, petechiae, perifollicular bleeding " + r(2) + " " + LB.exp("SCURVY SKIN SIGNS")],
["Crohn disease", "GI flare, cobblestone gums " + r(2) + " " + P("crohns-adult", "Crohn")],
["Oral cancer", "Single ulcerated or indurated mass; tobacco/betel " + r(1) + " " + P("oral-lesions", "Oral lesions")],
["Hereditary fibromatosis", "Family history " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Medicine history; pregnancy status ${r(1)} ${r(2)}.</li>
<li>Periodontal probing (pocket depth) ${r(2)}.</li>
<li><b>Full blood count</b> if bleeding, rapid onset, systemic symptoms — leukaemia ${r(2)}.</li>
<li>Glucose/HbA1c if recurrent abscesses ${r(2)}.</li>
<li><b>Biopsy</b> of a localised mass or ulcerated enlargement (exclude SCC) ${r(1)}.</li>
<li>Vitamin C status/diet history if scurvy suspected ${r(2)} ${LB.exp("VITAMIN C TEST")}.</li>
</ul>
` },

{ id: "staging", title: "Gum enlargement cause and plan", html: `<div class="calc" data-calc="gingenl"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Hygiene and scaling:</b> thorough professional cleaning, reshape poor restorations, remove irritants ${r(2)}.</li>
<li><b>Drug-induced:</b> substitute the drug where possible (with the prescriber); if not, improved home care and cleaning at least every 3 months ${r(1)} ${r(2)}.</li>
<li><b>Surgery:</b> excise hypertrophied tissue (gingivectomy) when it interferes with function or hygiene; recurrence if the drug and plaque persist ${r(1)}.</li>
<li><b>Pregnancy tumours:</b> excised ${r(2)}; strict hygiene and 3-monthly checks during pregnancy ${r(3)}.</li>
<li><b>Systemic:</b> treat leukaemia, scurvy, Crohn, diabetes ${r(2)}.</li>
<li><b>Recall:</b> every 6–12 months normally; every 2 weeks to 3 months if a systemic predisposition ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines that cause it", html: `${tbl(["Medicine", "Note"], [
[dr("phenytoin"), "Classic cause " + r(1)],
[dr("valproate"), "Anti-epileptic " + r(1)],
[dr("ciclosporin"), "Transplant/autoimmune " + r(1) + " " + r(2)],
[dr("nifedipine") + ", " + dr("amlodipine") + " and other calcium channel blockers", "Antihypertensives (amlodipine not named in source) " + LB.exp("AMLODIPINE") + " " + r(1)],
["High-dose oral contraceptives", "Hormonal " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> gingivitis, hyperplasia, pyogenic granuloma; 3-monthly checks ${r(2)} ${r(3)}.</li>
<li><b>Children and adolescents with epilepsy:</b> plan hygiene support when starting phenytoin ${r(1)} ${LB.exp("CHILD PHENYTOIN GUMS")}.</li>
<li><b>Transplant recipients:</b> ciclosporin overgrowth; discuss switch with transplant team ${r(1)} ${LB.exp("TACROLIMUS SWITCH")}.</li>
<li><b>Puberty:</b> hormonal gingivitis ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man on phenytoin for 10 years with gums covering half his teeth", "Scaling, hygiene, discuss alternative anti-epileptic; gingivectomy " + r(1)],
["Pregnant woman, red bleeding lump between incisors", "Pyogenic granuloma — remove irritant, hygiene, excise if troublesome " + r(2)],
["Teenager with swollen bleeding gums, fever, bruises", "FBC today — leukaemia " + r(2)],
["Single firm ulcerated gum mass in a betel chewer", "Biopsy — SCC " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Plaque traps → caries, periodontitis, halitosis ${r(2)} ${LB.exp("PSEUDOPOCKETS")}.</li>
<li>Recurrence after excision if the drug and plaque persist ${r(1)}.</li>
<li>Pregnancy tumours may or may not regress after delivery ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Cleaning at least every 3 months while on a causative drug ${r(2)}.</li>
<li>Recheck after drug change ${LB.exp("REGRESSION TIME AFTER DRUG STOP")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Swollen / overgrown gums", [F.s("Drugs? pregnancy? fever, bruising, pallor?"), F.a, F.d("Systemic signs?"), F.a, F.b([["Yes", F.s("FBC same day — leukaemia; consider scurvy")], ["No", F.s("Localised lump or diffuse?")]]), F.a, F.d("Single lump?"), F.a, F.b([["Yes", F.s("Pyogenic granuloma vs cancer — excise/biopsy")], ["No (diffuse)", F.s("Drug or plaque/hormonal")]]), F.a, F.e("Scaling, hygiene, drug switch, 3-monthly cleaning, gingivectomy")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling bleeding swollen gums 'gingivitis' in an unwell patient", "Leukaemia missed", "FBC " + r(2)],
["Excision without hygiene plan", "Rapid recurrence", "3-monthly cleaning " + r(1) + " " + r(2)],
["Stopping phenytoin without the neurologist", "Seizures", "Coordinated switch " + LB.loc()],
["Not biopsying a single mass", "Cancer missed", "Biopsy " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Four drug groups that cause gum overgrowth?", "Phenytoin/valproate, ciclosporin, calcium channel blockers (nifedipine), high-dose oral contraceptives.")}
${qa("Registrar", "Why check FBC in swollen bleeding gums?", "Gingival infiltration may be the presenting sign of leukaemia.")}
${qa("Specialist", "What is a pregnancy tumour?", "Pyogenic granuloma of the papilla, often first trimester; excise if needed; may regress after delivery.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Gingival Hyperplasia. Ubertalli JT. Apr 2024. <a href="https://www.merckmanuals.com/professional/dental-disorders/periodontal-disorders/gingival-hyperplasia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Gingivitis. Ubertalli JT. Apr 2024. <a href="https://www.merckmanuals.com/professional/dental-disorders/periodontal-disorders/gingivitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.11 Oral health during pregnancy.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck gingival hyperplasia; gingivitis", "<span class='pass'>Read</span>", "Apr 2024"],
["Bhutan STG 17.11", "<span class='pass'>Read</span>", "Pregnancy"],
["Mechanism, amlodipine specifics, regression time", "<span class='warn'>Open</span>", "Not stated in sources read"]
])}` }
]
});
})();
