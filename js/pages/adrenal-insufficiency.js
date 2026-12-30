/* Adrenal insufficiency and adrenal crisis — adults and children. NEW page (batch N-14, 4 Dec 2026, session f75a768b).
   Sources read directly: Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: an Endocrine Society clinical practice
   guideline. J Clin Endocrinol Metab 2016;101:364–89, PMC4880116 (read 4 Dec 2026: test acutely ill patients with unexplained volume depletion,
   hypotension, hyponatraemia, hyperkalaemia, fever, abdominal pain, hyperpigmentation, hypoglycaemia in children (1.1); severe/crisis → immediate IV
   hydrocortisone before results (1.3); 250 µg corticotropin test, peak cortisol <500 nmol/L (18 µg/dL) (2.1); if not feasible, morning cortisol
   <140 nmol/L (5 µg/dL) with ACTH as preliminary (2.3); ACTH >2× ULN = primary (2.4); renin/aldosterone (2.5); causes incl. autoimmune, TB, HIV,
   haemorrhage, metastases, CAH (80% of childhood PAI), drugs (3/Table 2); replacement hydrocortisone 15–25 mg/day in 2–3 doses or prednisolone
   3–5 mg/day (3.2–3.3), no dexamethasone (3.4); fludrocortisone 50–100 µg, no salt restriction (3.7); pregnancy hydrocortisone, stress dose in
   labour (3.14–3.17); children hydrocortisone 8 mg/m²/day in 3–4 doses, avoid prednisolone/dexamethasone, fludrocortisone 100 µg, salt in infancy
   (3.18–3.21); crisis — hydrocortisone 100 mg IV (50 mg/m² children) then 200 mg/24 h (50–100 mg/m²/day), 1000 mL saline in first hour, children
   20 mL/kg boluses up to 60 mL/kg, dextrose for hypoglycaemia (4.1, Table 3); prednisolone if no hydrocortisone, dexamethasone least preferred
   (4.2); sick-day rules — double (>38 °C) or triple (>39 °C) doses, IM 100 mg if vomiting; surgery doses (Table 3)). NEML 2025: hydrocortisone sodium
   succinate injection (no oral hydrocortisone), prednisolone 5 mg, dexamethasone; NO fludrocortisone. Secondary/steroid-withdrawal adrenal
   insufficiency details are standard — marked. Covers remaining-list item 'Adrenal insufficiency and adrenal crisis'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "adrenal-insufficiency",
title: "Adrenal Insufficiency & Adrenal Crisis",
subtitle: "Shock, vomiting, low sodium, high potassium or low glucose that does not make sense — especially in someone on long-term steroids or with TB — may be adrenal crisis: give hydrocortisone 100 mg IV and saline at once, before any test result",
age: "All ages", specs: ["endo", "emerg", "medicine", "paeds", "picu"],
keywords: ["adrenal insufficiency", "adrenal crisis", "Addison disease", "hydrocortisone", "steroid withdrawal", "secondary adrenal insufficiency", "hyponatraemia hyperkalaemia", "hyperpigmentation", "congenital adrenal hyperplasia", "CAH", "sick day rules", "stress dose steroids", "synacthen test", "adrenal TB", "fludrocortisone", "Addison's disease", "Addisons"],
related: ["shock-adult", "shock-child", "sodium-adult", "potassium-adult", "hypo-adult", "hypo-child", "tb-adult", "sepsis-adult", "cushing-syndrome", "pituitary-disorders"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Adrenal crisis kills quickly but is easily treated. If it is possible, <b>give hydrocortisone first and test later</b> ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Unexplained shock, vomiting, abdominal pain, fever, low sodium, high potassium, low glucose (children), dark skin creases ${r(1)}.</p></div>
<div><h4>Crisis</h4><p>${dr("hydrocortisone_iv", "Hydrocortisone")} 100 mg IV/IM now (child 50 mg/m²), then 200 mg/24 h; 1 L 0.9% saline in the first hour (child 20 mL/kg boluses) ${r(1)}.</p></div>
<div><h4>Daily replacement</h4><p>Hydrocortisone 15–25 mg/day in 2–3 doses, or ${dr("prednisolone")} 3–5 mg/day; fludrocortisone if aldosterone deficient ${r(1)}.</p></div>
<div><h4>Sick-day rules</h4><p>Double dose if &gt;38 °C, triple if &gt;39 °C; injection if vomiting ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Only IV hydrocortisone, prednisolone and dexamethasone are on the NEML — <b>no oral hydrocortisone and no fludrocortisone</b> ${r(2)}. Prednisolone 3–5 mg/day is an accepted replacement in adults ${r(1)}. Adrenal TB is a classic cause here — check for TB ${r(1)} ${P("tb-adult", "TB")}. The commonest cause overall is <b>stopping long-term steroids suddenly</b> ${LB.exp("STANDARD")}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Causes"], [
["Primary (adrenal) — cortisol + aldosterone low", "Autoimmune (Addison), TB, HIV/CMV, adrenal haemorrhage (sepsis, anticoagulants), metastases, CAH (80% of childhood cases), drugs (ketoconazole, etomidate, mitotane, checkpoint inhibitors) " + r(1)],
["Secondary (pituitary) — cortisol low, aldosterone preserved", "Pituitary tumour, surgery, radiotherapy, Sheehan syndrome " + P("pituitary-disorders", "Pituitary") + " " + LB.exp("STANDARD")],
["Tertiary (suppression)", "Long-term glucocorticoids stopped suddenly — commonest " + LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Adrenal insufficiency", [F.s("Loss of cortisol (± aldosterone)"), F.a, F.s("Vasodilatory shock, low glucose, salt loss, high potassium"), F.a, F.e("Crisis triggered by infection, surgery, vomiting, missed doses")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Endocrine Society 2016", "Local reality", "This guide"], [
["Maintenance glucocorticoid", "Hydrocortisone (or prednisolone 3–5 mg in adults)", "No oral hydrocortisone", "Prednisolone 3–5 mg/day in adults " + r(1) + " " + r(2)],
["Mineralocorticoid", "Fludrocortisone 50–100 µg", "Not on NEML", "Liberal salt; obtain fludrocortisone via referral " + r(1) + " " + LB.loc()],
["Children", "Hydrocortisone 8 mg/m²/day; avoid prednisolone", "No oral hydrocortisone", "Paediatric endocrinology to source hydrocortisone " + r(1) + " " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Chronic: fatigue, weight loss, anorexia, nausea, abdominal pain, salt craving, postural dizziness, hyperpigmentation (primary) ${r(1)} ${LB.exp("CHRONIC FEATURES STANDARD")}.</li>
<li>Crisis: shock not responding to fluids, vomiting, abdominal pain, fever, confusion; hyponatraemia, hyperkalaemia, hypoglycaemia ${r(1)}.</li>
<li>Children: hypoglycaemia, vomiting, salt-wasting crisis in newborns with CAH (ambiguous genitalia in girls) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 45-year-old woman from Samtse, on prednisolone 20 mg for 6 months for asthma, stopped it a week ago; now vomiting, BP 75/40, Na 126, glucose 3.2. <b>Adrenal crisis (steroid withdrawal)</b>: hydrocortisone 100 mg IV now, 1 L saline over the first hour, dextrose, then 200 mg/24 h; treat the trigger; restart and taper slowly ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Septic shock", "Source; may coexist — give hydrocortisone if doubt " + P("sepsis-adult", "Sepsis")],
["Gastroenteritis with dehydration", "Responds to fluids " + P("ge-adult", "Gastroenteritis")],
["SIADH, diuretics", "Euvolaemic hyponatraemia " + P("sodium-adult", "Sodium")],
["Hypothyroidism", "TSH; give steroid before thyroxine if both " + P("thyroid-adult", "Thyroid") + " " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Take blood for cortisol and ACTH <b>before</b> hydrocortisone if it does not delay treatment ${r(1)}.</li>
<li>Sodium, potassium, glucose, creatinine, FBC ${r(1)}.</li>
<li>Confirm when stable: 250 µg corticotropin (Synacthen) test — peak cortisol &lt;500 nmol/L (18 µg/dL) = insufficiency; if unavailable, morning cortisol &lt;140 nmol/L (5 µg/dL) with ACTH as a preliminary test ${r(1)}.</li>
<li>ACTH &gt;2× upper limit = primary; renin/aldosterone; cause: TB (CXR, adrenal CT), HIV, 21-hydroxylase antibodies, 17-OH-progesterone in children ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Adrenal crisis and steroid-dose helper", html: `<div class="calc" data-calc="adrenaldose"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Adrenal crisis ${r(1)}</h3>
<ul>
<li>${dr("hydrocortisone_iv", "Hydrocortisone")} 100 mg IV (or IM) immediately; child 50 mg/m² (infant 25 mg, school-age 50 mg, adolescent 100 mg as estimates).</li>
<li>0.9% saline 1000 mL in the first hour (or 5% glucose in saline), then as needed; child 20 mL/kg boluses up to 60 mL/kg in the first hour.</li>
<li>Then hydrocortisone 200 mg/24 h (infusion or 50 mg every 6 h); child 50–100 mg/m²/day divided 6-hourly; halve the next day and switch to oral as able.</li>
<li>Hypoglycaemia: ${dr("dextrose")} (adult 0.5–1 g/kg; child 5–10 mL/kg of 10%); cardiac monitoring; treat the trigger.</li>
<li>No hydrocortisone? Use prednisolone; dexamethasone only as last resort.</li>
</ul>
<h3>Maintenance ${r(1)}</h3>
<ul>
<li>Hydrocortisone 15–25 mg/day (largest dose on waking) or prednisolone 3–5 mg/day once or twice daily; not dexamethasone.</li>
<li>Fludrocortisone 50–100 µg/day if aldosterone deficient; do not restrict salt.</li>
<li>Monitor clinically (weight, postural BP, energy, electrolytes) — not with cortisol levels.</li>
</ul>
<h3>Sick-day and surgery rules ${r(1)}</h3>
<ul>
<li>Fever &gt;38 °C: double; &gt;39 °C: triple for 2–3 days; vomiting: 100 mg IM/SC and come to hospital.</li>
<li>Minor surgery: 25–75 mg/24 h for 1–2 days; major surgery/labour/ICU: 100 mg IV then 200 mg/24 h.</li>
<li>Steroid card/bracelet and emergency injection kit ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("hydrocortisone_iv", "Hydrocortisone injection"), "Crisis 100 mg then 200 mg/24 h " + r(1), "Listed " + r(2)],
[dr("prednisolone"), "Adult replacement 3–5 mg/day; crisis alternative " + r(1), "5 mg"],
["Fludrocortisone", "50–100 µg/day " + r(1), "Not listed " + r(2)],
[dr("dextrose"), "Hypoglycaemia " + r(1), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy:</b> hydrocortisone preferred; review each trimester; increase in the third trimester; stress dosing in labour; no dexamethasone ${r(1)}.</li><li><b>Children:</b> hydrocortisone 8 mg/m²/day in 3–4 doses; avoid prednisolone/dexamethasone; salt in infancy; CAH newborn screening/early recognition ${r(1)}.</li><li><b>Long-term steroid users:</b> taper slowly; sick-day cover ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Shock with unknown steroid history", "Give hydrocortisone if any doubt; harmless short-term " + r(1)],
["Patient on TB treatment (rifampicin) with Addison's", "Rifampicin speeds cortisol breakdown — higher replacement dose " + LB.exp("STANDARD")],
["Newborn girl, ambiguous genitalia, vomiting at 2 weeks", "Salt-wasting CAH — hydrocortisone, saline, glucose " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Death from crisis, recurrent crises, over-replacement (Cushingoid features, osteoporosis), hypertension on fludrocortisone ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Clinical review of dose; education on sick-day rules at every visit ${r(1)}.</li><li>Screen for other autoimmune disease (thyroid, diabetes) in autoimmune Addison ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unexplained shock / Na↓ K↑ / glucose↓", [F.s("Blood for cortisol + ACTH (do not delay)"), F.a, F.e("Hydrocortisone 100 mg IV + saline + dextrose now"), F.a, F.s("200 mg/24 h → taper; Synacthen when stable; find cause")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for test results", "Death", "Treat first " + r(1)],
["Stopping long-term steroids abruptly", "Crisis", "Taper; sick-day plan"],
["Giving thyroxine before steroids", "Precipitates crisis", "Steroid first " + LB.exp("STANDARD")],
["Dexamethasone for maintenance", "Cushingoid, hard to titrate", "Hydrocortisone/prednisolone " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First dose in adrenal crisis?", "Hydrocortisone 100 mg IV (child 50 mg/m²), then 200 mg/24 h, with saline.")}
${qa("Intern/MO", "Sick-day rule for fever?", "Double the dose above 38 °C, triple above 39 °C.")}
${qa("Registrar", "Synacthen cut-off?", "Peak cortisol below 500 nmol/L (18 µg/dL) at 30–60 min.")}
${qa("Specialist", "Commonest cause of PAI in children?", "Congenital adrenal hyperplasia (about 80%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2016;101(2):364–89. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4880116/" target="_blank" rel="noopener">PMC4880116</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Endocrine Society 2016", "<span class='pass'>Read</span>", "Recs 1–4, Table 3"], ["NEML", "<span class='pass'>Checked</span>", "No fludrocortisone, no oral hydrocortisone"], ["Secondary AI, rifampicin", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
