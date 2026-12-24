/* Skin manifestations of diabetes — NEW (batch N-300, 22 Dec 2026). Related: necrobiosis-lipoidica, acanthosis-nigricans, lipodystrophy-lipohypertrophy, diabeticfoot-adult, dm-adult, type-1-diabetes-adult, fungal-skin, granuloma-annulare, bullous-skin, hypertriglyceridaemia. Sources: no search run this batch — recalled from ADA Standards of Care in Diabetes (2025 comprehensive evaluation/foot care), dermatology reviews of cutaneous manifestations of diabetes (Duff M et al. 2015 Clin Diabetes; Lima AL et al. 2017), MHRA/FDA SGLT2 inhibitor Fournier gangrene warnings, DPP-4 inhibitor bullous pemphigoid association, marked. Calculator: dmskincalc. */
registerPage({
id: "diabetes-skin-manifestations",
title: "Skin manifestations of diabetes",
subtitle: "Up to two thirds of people with diabetes develop skin changes (recalled; ADA Standards of Care and dermatology reviews). Diabetic dermopathy (\"shin spots\"): commonest. Atrophic brown macules on the shins; a marker of microvascular disease (retinopathy, nephropathy, neuropathy). No treatment needed; Acanthosis nigricans: insulin resistance (own chapter); Necrobiosis lipoidica (own chapter); Scleroedema diabeticorum: woody thickening of the upper back and neck in long-standing, poorly controlled type 2 diabetes with obesity; Diabetic cheiroarthropathy (limited joint mobility, \"prayer sign\") and waxy skin of the hands; Bullosis diabeticorum: spontaneous tense blisters on the feet or legs, healing in weeks. Protect, drain, exclude bullous pemphigoid (including DPP-4 inhibitor-associated pemphigoid); Eruptive xanthomas: severe hypertriglyceridaemia, which carries a pancreatitis risk; Infections: candidiasis (intertrigo, balanitis, vulvovaginitis, especially with SGLT2 inhibitors), dermatophytes, erythrasma, cellulitis, necrotising fasciitis, Fournier gangrene with SGLT2 inhibitors; Diabetic foot ulcers (own chapter); Insulin-related: lipohypertrophy (own chapter), lipoatrophy, allergy; Others: skin tags, granuloma annulare, vitiligo (type 1), pruritus, xerosis, yellow nails, rubeosis faciei, periungual telangiectasia; Approach: examine skin and feet at every review; treat infections; optimise glycaemia and lipids; rotate injection sites.",
age: "Children and adults with diabetes", specs: ["endo","derm"],
keywords: ["skin manifestations diabetes","diabetic dermopathy shin spots","scleroedema diabeticorum back thickening","bullosis diabeticorum blisters","eruptive xanthomas hypertriglyceridaemia","diabetic cheiroarthropathy prayer sign","candidiasis SGLT2 inhibitor","Fournier gangrene SGLT2","DPP-4 inhibitor bullous pemphigoid","acanthosis nigricans insulin resistance","skin tags diabetes","necrobiosis lipoidica granuloma annulare vitiligo"],
related: ["necrobiosis-lipoidica","acanthosis-nigricans","lipodystrophy-lipohypertrophy","diabeticfoot-adult","dm-adult","type-1-diabetes-adult","fungal-skin","granuloma-annulare","bullous-skin","hypertriglyceridaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Skin signs in diabetes range from harmless shin spots (diabetic dermopathy, a marker of microvascular disease) to warning signs — eruptive xanthomas (very high triglycerides), scleroedema (poor control), bullosis or DPP-4 inhibitor pemphigoid, genital candidiasis or Fournier gangrene on SGLT2 inhibitors — so examine skin and feet at every review, treat infections promptly and optimise glucose and lipids.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Dermopathy.</p></div>
<div><h4>Insulin resistance</h4><p>Acanthosis.</p></div>
<div><h4>Lipids</h4><p>Eruptive xanthoma.</p></div>
<div><h4>SGLT2</h4><p>Candida, Fournier.</p></div>
<div><h4>DPP-4</h4><p>Pemphigoid.</p></div>
<div><h4>Check</h4><p>Feet always.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's NCD clinics, a quick skin and foot check at each diabetes visit catches infections early; ask about genital itching on empagliflozin/dapagliflozin and teach genital hygiene ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common; often overlooked ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hyperglycaemia, AGEs, microangiopathy, neuropathy, immune dysfunction, insulin resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening intensity.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>See list above; many asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Venous disease, vasculitis, pemphigoid, fungal infections.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c, lipids (xanthomas), skin scrapings, biopsy if blistering, foot screen.</li></ul>
` },

{ id: "staging", title: "Diabetes skin tool", html: `
<p>Tick findings: the tool interprets them.</p>
<div class="calc" data-calc="dmskincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lesion-specific; glycaemic and lipid control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical antifungals; ${dr("fluconazole")}; ${dr("metformin")}; ${dr("atorvastatin")}; fibrate for severe hypertriglyceridaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with T1DM: lipohypertrophy, vitiligo.</li><li>Elderly: xerosis, pruritus.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Crops of yellow papules, TG 25 mmol/L", "Eruptive xanthoma — urgent TG lowering"],["Perineal pain/swelling on SGLT2i", "Fournier gangrene — emergency surgery"],["Tense blisters on sitagliptin", "Biopsy; stop DPP-4 inhibitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, ulceration, amputation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual foot and skin review minimum.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Skin lesion in diabetes", [F.s("Infection signs?"), F.a, F.d("Blisters/xanthoma/necrosis?"), F.b([["Yes", F.e("Urgent assessment")], ["No", F.e("Specific chronic lesion management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring shin spots", "Missed microvascular disease", "Screen eyes/kidneys"],["Missing Fournier", "Death", "Examine perineum"],["Injecting same site", "Lipohypertrophy", "Rotate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest skin sign?", "Diabetic dermopathy.")}
${qa("Intern/MO", "Eruptive xanthomas indicate?", "Severe hypertriglyceridaemia.")}
${qa("Specialist", "DPP-4 inhibitor skin risk?", "Bullous pemphigoid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADA Standards of Care in Diabetes (recalled, not searched). <a href="https://diabetesjournals.org/care" target="_blank" rel="noopener">ADA</a></li>
<li id="ref-2">Duff M et al. Cutaneous manifestations of diabetes (Clin Diabetes 2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">MHRA. SGLT2 inhibitors and Fournier gangrene (recalled). <a href="https://www.gov.uk/drug-safety-update" target="_blank" rel="noopener">MHRA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dmskincalc"]], "qc")}
` }
]
});
