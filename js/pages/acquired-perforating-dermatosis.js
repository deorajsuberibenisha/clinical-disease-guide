/* Acquired perforating dermatosis — NEW (batch N-407, 22 Dec 2026). Related: ckd-adult, dialysis-adult, diabetes-skin-manifestations, prurigo-nodularis, generalised-pruritus, folliculitis, ckd-mineral-bone-disorder, diabetic-kidney-disease, calciphylaxis, brachioradial-pruritus. Sources (search summaries): PMC10294214 (heterogeneous group, transepidermal elimination, mechanisms); CMAJ 2010 182(4):E184 (diabetes/renal failure, dialysis up to 11%); PMC2831670; CCJM 2024 91(4):213 (4.5–11% haemodialysis, symptomatic management); PMC12787290 (2024 systematic review — trials warranted); PMC5288298, PMC2764758 (anecdotal treatments: steroids, retinoids, doxycycline, phototherapy, allopurinol). Morphology, Koebner, other associations, histology, differential, itch measures, transplant effect recalled, marked. Calculator: apdcalc. */
registerPage({
id: "acquired-perforating-dermatosis",
title: "Acquired perforating dermatosis",
subtitle: "Reviews and systematic review 2024 (via search summary): chronic disorder usually associated with diabetes and/or renal failure; affects about 4.5–11% of maintenance haemodialysis patients; transepidermal elimination of dermal material (collagen, elastin, fibrin); acquired reactive perforating collagenosis is the collagen-predominant form; proposed causes — reaction to scratching from chronic itch, deposition of metabolites in CKD; treatment evidence weak (anecdotal) — topical/intralesional/systemic steroids, retinoids, doxycycline, phototherapy (narrowband UVB), allopurinol; focus on symptom relief and underlying disease; trials needed. Recalled: umbilicated dome-shaped papules and nodules with central keratotic plug on extensor legs, trunk, arms; intensely itchy; Koebner phenomenon (linear lesions along scratches); also seen with liver disease, hypothyroidism, HIV, malignancy; biopsy — cup-shaped epidermal depression with plug of degenerated collagen; differential prurigo nodularis, folliculitis, Kyrle disease; management — break itch-scratch cycle (emollients, gabapentin for uraemic pruritus, antihistamines, difelikefalin), optimise dialysis, glycaemic control, keratolytics; often improves after renal transplant.",
age: "Adults with diabetes or on dialysis", specs: ["derm","neph"],
keywords: ["acquired perforating dermatosis","reactive perforating collagenosis","kyrle disease","perforating folliculitis","dialysis itchy bumps","keratotic plug papules","umbilicated itchy papules diabetes","uraemic pruritus papules"],
related: ["ckd-adult","dialysis-adult","diabetes-skin-manifestations","prurigo-nodularis","generalised-pruritus","folliculitis","ckd-mineral-bone-disorder","diabetic-kidney-disease","calciphylaxis","brachioradial-pruritus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Very itchy, dome-shaped papules and nodules with a central crusted plug, often in lines along scratch marks on the legs and trunk, in a person with diabetes or on dialysis, are acquired perforating dermatosis; confirm by biopsy if unsure, then break the itch–scratch cycle (emollients, gabapentin or other uraemic-itch treatment, phototherapy), use potent topical steroids or retinoids, and optimise dialysis and glucose control.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Diabetes, dialysis.</p></div>
<div><h4>Lesion</h4><p>Plugged papules.</p></div>
<div><h4>Symptom</h4><p>Intense itch.</p></div>
<div><h4>Biopsy</h4><p>Perforation.</p></div>
<div><h4>Treat</h4><p>Itch control.</p></div>
<div><h4>Also</h4><p>NB-UVB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dialysis patients at JDWNRH with itchy plugged papules should have dialysis adequacy, phosphate and PTH reviewed; ${dr("gabapentin")} (renally dosed after dialysis) and emollients are available; phototherapy requires dermatology referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in dialysis patients, particularly with diabetic kidney disease.${r(1,2)}</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic scratching and microvascular/metabolic changes (glycated collagen, uraemic deposits) damage dermis; altered material is extruded through the epidermis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether scratching is cause or consequence is unresolved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>2–10 mm papules/nodules with central keratotic core, extensor limbs, trunk.</li><li>Linear lesions at scratch sites (Koebner).</li><li>Intense pruritus; heal with scars.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Prurigo nodularis", "No central plug on biopsy"],["Folliculitis", "Pustules on follicles"],["Scabies", "Burrows, family itching"],["Calciphylaxis", "Painful necrosis, livedo"],["Keratoacanthoma", "Single rapidly growing nodule"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy; glucose/HbA1c, renal function, phosphate, PTH, liver tests, TSH.</li></ul>
` },

{ id: "staging", title: "APD tool", html: `
<p>Enter values: the tool suggests contributing factors and treatment.</p>
<div class="calc" data-calc="apdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Itch control: emollients, ${dr("gabapentin")} (renal dosing), ${dr("cetirizine")}, NB-UVB.${r(1,2)}</li><li>Potent topical/intralesional steroids, topical retinoids, keratolytics.</li><li>${dr("doxycycline")} or ${dr("allopurinol")} in some reports.</li><li>Optimise dialysis, phosphate, glucose; renal transplant often clears.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Gabapentin: low dose after dialysis (e.g. 100–300 mg) — sedation risk.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant candidates: likely improvement post-transplant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dialysis patient scratching to bleeding", "Phosphate/PTH, gabapentin, NB-UVB"],["Nodules unresponsive", "Intralesional steroid, biopsy"],["Secondary infection", "Antibiotics, wound care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scarring, infection, sleep loss, poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dermatology and renal review every 1–3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy plugged papules in diabetes/CKD", [F.s("Biopsy if unsure"), F.a, F.d("APD?"), F.b([["Yes", F.e("Itch control, steroids, NB-UVB, optimise dialysis")], ["No", F.e("Treat alternative")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating only the skin", "Persistent itch", "Address uraemia, phosphate"],["Full-dose gabapentin in dialysis", "Toxicity", "Renal dosing"],["Calling it scabies repeatedly", "Wrong treatment", "Examine for burrows, biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two main associations?", "Diabetes and chronic kidney disease.")}
${qa("Intern/MO", "Hallmark histology?", "Transepidermal elimination of collagen.")}
${qa("Specialist", "Useful light therapy?", "Narrowband UVB.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Acquired perforating dermatosis (CMAJ, via search summary). <a href="https://www.cmaj.ca/content/182/4/E184" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-2">Systematic review of acquired perforating dermatosis treatment (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12787290" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Associations, prevalence, mechanism, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Morphology, itch management, transplant", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "apdcalc"]], "qc")}
` }
]
});
