/* Autoimmune blistering disease: pemphigus vulgaris and bullous pemphigoid — adults. NEW page (batch N-31, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Pemphigus vulgaris (Peraza, Nov 2026: middle age, M=F; IgG anti-desmoglein 3 ± 1;
   paraneoplastic variant (NHL); flaccid bullae, painful erosions, half oral-only, oral often first, dysphagia, fluid/electrolyte loss, infection;
   Nikolsky and Asboe-Hansen signs; biopsy lesional + perilesional with DIF/IIF, ELISA > 95% sensitive; differential list; dermatologist referral,
   admit all but minor cases, burns-type wound care; mild — rituximab or prednisone 0.5–1 mg/kg; moderate/severe — rituximab + prednisone 1–1.5
   mg/kg tapered over 3–6 months; IV methylprednisolone pulse; azathioprine/mycophenolate bridge 3–6 months; IVIG, plasma exchange; untreated often
   fatal within 5 years). Merck, Bullous pemphigoid (Peraza, Nov 2026: > 60 y; IgG anti-BP180/BP230, subepidermal; drug triggers incl. DPP-4
   inhibitors (vildagliptin, linagliptin), checkpoint inhibitors, diuretics (furosemide, spironolactone), penicillins, NSAIDs, ACE inhibitors,
   antipsychotics; neuro disease association; itch first, pre-bullous phase, tense bullae trunk/flexures, eosinophilia, Nikolsky negative; biopsy +
   perilesional DIF linear IgG/C3 BMZ; ELISA ~3/4; localized — clobetasol 0.05%; generalized — prednisone 0.5 mg/kg/day tapered to ≤ 0.1
   mg/kg/day; remission 2–10 months, treatment for years; doxycycline (preferred), dapsone, nicotinamide, dupilumab; methotrexate, azathioprine,
   mycophenolate for severe). NEML 2025: prednisolone 5/20 mg, doxycycline 100 mg, dapsone 50 mg, mycophenolate 250/500 mg listed. Bhutan STG: no
   section found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "bullous-skin",
title: "Pemphigus and Pemphigoid (Autoimmune Blistering)",
subtitle: "Flaccid blisters and mouth erosions (pemphigus, Nikolsky +) or tense itchy blisters in an older person (pemphigoid): biopsy with immunofluorescence — steroids, then steroid-sparing drugs",
age: "Adult", specs: ["derm", "medicine"],
keywords: ["pemphigus", "pemphigus vulgaris", "pemphigus foliaceus", "bullous pemphigoid", "pemphigoid", "blisters", "bullae", "Nikolsky sign", "Asboe-Hansen", "desmoglein", "BP180", "direct immunofluorescence", "oral erosions", "gliptin pemphigoid", "dupilumab", "rituximab pemphigus"],
related: ["sjs-adult", "rash-approach", "oral-lesions", "burns-adult", "eczema", "urticaria", "viral-skin", "older-people-health"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Two autoimmune blistering diseases matter most. <b>Pemphigus vulgaris</b>: antibodies split the epidermis — fragile blisters, raw erosions, mouth sores; fatal without treatment. <b>Bullous pemphigoid</b>: antibodies at the basement membrane — tense itchy blisters in older people; chronic but less dangerous ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Pemphigus</h4><p>Middle age; painful mouth erosions (half have only oral disease), flaccid blisters, Nikolsky positive ${r(1)}.</p></div>
<div><h4>Pemphigoid</h4><p>Over 60; months of itch, urticarial plaques, then tense blisters on trunk/flexures; mouth rarely; Nikolsky negative ${r(2)}.</p></div>
<div><h4>Diagnose</h4><p>Biopsy of the blister for histology + perilesional skin for direct immunofluorescence; serum ELISA ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Pemphigus: prednisolone ± rituximab/azathioprine/mycophenolate, admit. Pemphigoid: potent topical steroid or prednisolone 0.5 mg/kg; doxycycline ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prednisolone, doxycycline, dapsone and mycophenolate are on the NEML 2025 (mycophenolate at regional/national referral level) ${r(3)}. Immunofluorescence and ELISA may need samples sent out — biopsy in the correct transport medium after discussing with the laboratory ${LB.exp("LOCAL DIF AVAILABILITY")}. Before long steroids, screen for TB and treat worms/strongyloides risk per local practice ${LB.exp("LOCAL PRE-STEROID SCREEN")}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["", "Pemphigus vulgaris " + r(1), "Bullous pemphigoid " + r(2)], [
["Age", "Middle age, M = F", "Usually > 60"],
["Antigen", "Desmoglein 3 (± 1) — intraepidermal", "BP180, BP230 — subepidermal"],
["Blisters", "Flaccid, rupture → erosions", "Tense, stay intact, heal fast"],
["Mouth", "Common, often first", "Rare"],
["Itch", "Usually absent; pain", "Prominent, often first, may precede blisters for years"],
["Nikolsky", "Positive", "Negative"],
["Triggers", "Paraneoplastic form with lymphoma", "Drugs (gliptins, diuretics, penicillins, NSAIDs, ACE inhibitors, antipsychotics, checkpoint inhibitors); neuro disease (dementia, stroke, Parkinson, MS)"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Autoimmune blistering", [F.s("IgG autoantibodies"), F.a, F.b([["Pemphigus", F.s("Desmoglein → acantholysis within epidermis")], ["Pemphigoid", F.s("Hemidesmosome BP180/230 → complement → split below epidermis")]]), F.a, F.e("Thin roof = flaccid/erosive (pemphigus); full-thickness roof = tense (pemphigoid)")])}<p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Pemphigus first line", "Rituximab or prednisone for mild; rituximab + prednisone for moderate–severe (Merck 2026) " + r(1) + "; rituximab often unavailable locally — prednisolone + azathioprine/mycophenolate " + LB.loc()],
["Prednisone dose", "Higher doses may hasten response slightly but do not improve outcome " + r(1)],
["Pemphigoid steroid-sparing", "Doxycycline preferred over tetracycline/dapsone for tolerability; dupilumab effective but costly " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>Pemphigus vulgaris ${r(1)}</h3>
<ul><li>Painful oral erosions for weeks–months, then flaccid skin blisters on normal skin that rupture, leaving raw crusted areas.</li><li>Dysphagia (oesophageal lesions), poor intake; extensive disease → fluid and electrolyte loss, secondary infection.</li><li>Nikolsky sign; Asboe-Hansen sign (pressure spreads the blister sideways).</li></ul>
<h3>Bullous pemphigoid ${r(2)}</h3>
<ul><li>Itch first, sometimes for years; eczematous or urticarial plaques; then tense blisters on trunk, flexures, thighs; can be localised (shins, stomas, trauma sites).</li><li>Eosinophilia common; fever rare.</li></ul>
<h3>The typical patient</h3>
<p>An 82-year-old with dementia on vildagliptin has 4 months of itch and now tense fluid-filled blisters on thighs and abdomen; mouth clear; Nikolsky negative. → Bullous pemphigoid: biopsy with DIF, stop/review the gliptin, clobetasol or prednisolone 0.5 mg/kg, doxycycline as steroid-sparing ${r(2)} ${LB.exp("STOPPING TRIGGER DRUG STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["SJS/TEN", "Acute, drug 1–4 weeks earlier, fever, target lesions, mucosa — emergency " + P("sjs-adult", "SJS/TEN") + " " + r(1)],
["Erythema multiforme", "Target lesions, after herpes " + r(1)],
["Bullous impetigo", "Honey crust, child, staph " + LB.exp("STANDARD")],
["Drug eruption / fixed drug", "Recurs at same site " + P("pr-papular-fde", "Fixed drug eruption")],
["Dermatitis herpetiformis", "Grouped itchy vesicles on elbows/buttocks; coeliac " + r(1)],
["Contact dermatitis, insect bites, scabies (bullous)", "Distribution, burrows " + P("scabies-adult", "Scabies")],
["Herpes zoster/simplex", "Dermatomal, grouped vesicles " + P("viral-skin", "Viral skin")],
["Mucous membrane pemphigoid, oral lichen planus", "Mouth/eye scarring; lace pattern " + P("oral-lesions", "Oral lesions")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Punch biopsy of an early blister (histology) <b>and</b> perilesional normal-looking skin (~3 mm from edge) for direct immunofluorescence ${r(1)} ${r(2)}.</li>
<li>Pemphigus: IgG on keratinocyte surfaces; serum anti-desmoglein 1/3 ELISA (> 95% sensitive) ${r(1)}.</li>
<li>Pemphigoid: linear IgG and C3 at the basement membrane; salt-split skin roof staining; anti-BP180/BP230 ELISA positive in about three-quarters ${r(2)}.</li>
<li>Baseline for treatment: FBC (eosinophilia in BP), U&E, glucose, LFT, weight, BP; swab infected erosions ${LB.exp("STANDARD PRE-STEROID")}; TPMT before azathioprine where available ${LB.exp("TPMT STANDARD")}; hepatitis B before rituximab ${LB.exp("HBV SCREEN STANDARD")}.</li>
<li>Paraneoplastic pemphigus suspected (severe mouth disease, lymphoma features): look for tumour ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Blistering disease helper", html: `<div class="calc" data-calc="bullous"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Pemphigus vulgaris ${r(1)}</h3>
<ul>
<li>Refer to a dermatologist; admit for all but minor disease. Skin care as for partial-thickness burns (non-adherent/hydrocolloid or ${dr("silver_sulfadiazine")} dressings, barrier nursing) ${P("burns-adult", "Burns")}.</li>
<li>Mild: rituximab or ${dr("prednisolone")} 0.5–1 mg/kg once daily; may add ${dr("azathioprine")} or mycophenolate.</li>
<li>Moderate–severe: rituximab + prednisolone 1–1.5 mg/kg/day tapered over 3–6 months; IV ${dr("methylprednisolone")} 1 g daily pulses have been used.</li>
<li>Azathioprine/mycophenolate bridge the 3–6 months before rituximab works, or replace it when unavailable. Refractory: IVIG, plasma exchange.</li>
<li>Mouth care, analgesia, fluids, nutrition ${LB.exp("STANDARD SUPPORTIVE")}.</li>
</ul>
<h3>Bullous pemphigoid ${r(2)}</h3>
<ul>
<li>Localised: clobetasol 0.05% cream (very potent topical steroid) to lesions.</li>
<li>Generalised: prednisolone 0.5 mg/kg once daily, taper over weeks to ≤ 0.1 mg/kg/day maintenance; remission in 2–10 months but treatment often lasts years.</li>
<li>Steroid-sparing, mild–moderate: ${dr("doxycycline")} (preferred), tetracycline/minocycline with nicotinamide, dapsone; dupilumab.</li>
<li>Severe: add ${dr("methotrexate")}, azathioprine or mycophenolate.</li>
<li>Review possible trigger drugs (gliptins, diuretics, etc.) ${r(2)}.</li>
</ul>
<h3>Steroid safety</h3>
<p>Bone protection, glucose and BP monitoring, gastric protection where indicated, PJP prophylaxis with prolonged high-dose combined immunosuppression ${LB.exp("STANDARD — SEE SARCOIDOSIS/VASCULITIS PAGES")} ${P("sarcoidosis", "Sarcoidosis")}.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("prednisolone"), "PV 0.5–1.5 mg/kg; BP 0.5 mg/kg " + r(1) + " " + r(2), "Listed 5, 20 mg " + r(3)],
["Clobetasol 0.05%", "Localised BP " + r(2), LB.exp("CHECK NEML")],
[dr("doxycycline"), "BP steroid-sparing " + r(2), "Listed 100 mg " + r(3)],
[dr("azathioprine"), "PV/BP steroid-sparing " + r(1), LB.exp("CHECK NEML")],
["Mycophenolate mofetil", "PV/BP steroid-sparing " + r(1), "Listed 250/500 mg (referral level) " + r(3)],
["Dapsone", "BP option " + r(2), "Listed 50 mg " + r(3)],
["Rituximab", "PV first line where available " + r(1), "Not found"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Frail elderly (BP):</b> prefer topical clobetasol and doxycycline over high oral steroid; infections and steroid harm are major causes of death ${LB.exp("ELDERLY MORTALITY STANDARD")}.</li>
<li><b>Pregnancy:</b> pemphigoid gestationis is a separate pregnancy blistering disease — obstetric/dermatology input ${LB.exp("NOT IN SOURCES READ")}.</li>
<li><b>Children:</b> both are rare; think bullous impetigo, chronic bullous disease ${r(2)} ${LB.exp("STANDARD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Extensive erosions, dehydration, fever", "Admit; fluids/electrolytes; swab and treat infection; sepsis screen " + r(1) + " " + P("sepsis-adult", "Sepsis")],
["Cannot eat because of mouth erosions", "Analgesic mouthwash, soft diet, nutrition support; start systemic therapy " + r(1) + " " + LB.exp("STANDARD")],
["Blisters with mucosal involvement after a new drug", "Think SJS/TEN first — stop drug " + P("sjs-adult", "SJS/TEN")],
["BP flares when prednisolone reduced below 10 mg", "Add doxycycline or methotrexate; slower taper " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Pemphigus: untreated often fatal within 5 years; with treatment death may come from treatment complications ${r(1)}. Both: skin infection, sepsis, fluid loss, steroid side effects (diabetes, osteoporosis, infection) ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Dermatology review until remission; slow steroid taper; watch for relapse ${r(1)} ${r(2)}.</li><li>Monitor FBC/LFT on azathioprine, methotrexate, mycophenolate ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Adult with blisters", [F.d("Acute, drug, fever, mucosa + skin peeling?"), F.a, F.b([["Yes", F.s("SJS/TEN pathway")], ["No", F.s("Chronic blistering")]]), F.a, F.d("Flaccid + mouth + Nikolsky + ?"), F.a, F.b([["Yes", F.s("Pemphigus: admit, biopsy+DIF, prednisolone ± immunosuppressant")], ["No — tense, itchy, elderly", F.s("Pemphigoid: biopsy+DIF, clobetasol or prednisolone 0.5 mg/kg, doxycycline")]]), F.a, F.e("Taper; steroid-sparing; watch infection")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating chronic mouth ulcers as thrush/aphthae for months", "Delayed pemphigus diagnosis", "Biopsy persistent oral erosions " + r(1)],
["Calling pre-bullous pemphigoid 'eczema'", "Wrong treatment in elderly itch", "Consider BP in elderly with refractory itch " + r(2)],
["Biopsying only the blister for DIF", "False-negative", "Perilesional skin for DIF " + r(2)],
["Missing gliptin trigger", "Ongoing disease", "Review drug list " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Nikolsky sign — positive in which disease?", "Pemphigus vulgaris (negative in bullous pemphigoid).")}
${qa("Intern/MO", "Where is the split in bullous pemphigoid?", "Subepidermal (basement membrane zone).")}
${qa("Registrar", "Name a diabetes drug class linked to bullous pemphigoid.", "DPP-4 inhibitors (gliptins).")}
${qa("Specialist", "First-line for moderate–severe pemphigus vulgaris (Merck 2026)?", "Rituximab plus prednisone 1–1.5 mg/kg/day tapered over 3–6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pemphigus vulgaris. Nov 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/bullous-diseases/pemphigus-vulgaris" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Bullous pemphigoid. Nov 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/bullous-diseases/bullous-pemphigoid" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck PV and BP", "<span class='pass'>Read</span>", "Nov 2026"], ["BAD/EADV guidelines", "<span class='unv'>Not read</span>", "—"], ["NEML 2025", "<span class='pass'>Searched</span>", "Listed items noted"], ["Local DIF lab", "<span class='unv'>Unknown</span>", "Marked"]], "qc")}` }
]
});
})();
