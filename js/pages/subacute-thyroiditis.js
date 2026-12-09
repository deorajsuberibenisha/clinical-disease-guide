/* Subacute (de Quervain, granulomatous) thyroiditis. NEW disease (batch N-89, 9 Dec 2026). Related: thyroid-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: aspirin, ibuprofen, prednisolone, propranolol.
   Merck Manual Professional, Subacute thyroiditis (Jan 2026, read directly 9 Dec 2026: acute inflammatory thyroid disease likely
   viral; often after viral upper respiratory infection; fever, thyroid tenderness; neck pain shifts side to side, radiates to jaw and
   ears; thyroid asymmetrically enlarged, firm, tender; early hyperthyroidism from follicle disruption, sometimes followed by transient
   hypothyroidism; resolves spontaneously within months; early labs — high free T4 and T3, very low TSH, low radioactive iodine uptake
   (often 0), high ESR; histology — giant cells, follicular disruption; treatment — mild: high-dose aspirin or NSAIDs; moderate/severe:
   prednisone 15–30 mg once daily tapered over 3–4 weeks (symptoms gone within 48 h); beta-blocker for hyperthyroid symptoms).
   Second source not obtained — 1 source. */
registerPage({
id: "subacute-thyroiditis",
title: "Subacute (de Quervain) Thyroiditis",
subtitle: "A painful swelling of the thyroid gland, usually after a cold or sore throat. The front of the neck hurts — the pain may move from side to side and spread to the jaw or ears — with fever. Stored thyroid hormone leaks out, so the person may feel shaky and have a fast heartbeat for a few weeks, sometimes followed by a short underactive phase. It settles by itself within months; anti-inflammatory tablets or a short steroid course relieve the pain.",
age: "Adults", specs: ["endo", "medicine"],
keywords: ["subacute thyroiditis", "de Quervain thyroiditis", "granulomatous thyroiditis", "painful thyroid", "thyroid tenderness", "neck pain fever thyroid", "transient hyperthyroidism", "low uptake thyrotoxicosis", "viral thyroiditis"],
related: ["thyroid-adult", "goitre", "thyroid-cancer", "deep-neck-infection"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Painful, tender thyroid after a viral illness + raised T4, very low TSH and high ESR = subacute thyroiditis (Merck).${r(1)} Treat pain with aspirin/NSAIDs, or prednisone 15–30 mg daily tapered over 3–4 weeks if severe; beta-blocker for palpitations. Merck's treatment does not include antithyroid drugs — hormone is leaking from damaged follicles (uptake is low), not being overproduced.</p>
<div class="glance">
<div><h4>Trigger</h4><p>Viral URI (Merck).</p></div>
<div><h4>Neck</h4><p>Tender; pain to jaw/ears (Merck).</p></div>
<div><h4>Labs</h4><p>↑ T4, ↓ TSH, ↑ ESR (Merck).</p></div>
<div><h4>Uptake</h4><p>Low, often 0 (Merck).</p></div>
<div><h4>Treat</h4><p>NSAID; prednisone if severe.</p></div>
<div><h4>Course</h4><p>Resolves within months (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has aspirin, ibuprofen, prednisolone and propranolol — all that is needed. Thyroid function tests and ESR are widely available; radioactive iodine uptake is not needed in typical cases. Antithyroid drugs such as carbimazole are not part of the treatment (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Phase", "Detail (Merck)"], [
["Thyrotoxic", "Hormone release from damaged follicles"],
["Hypothyroid (sometimes)", "Transient"],
["Recovery", "Within months"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Subacute thyroiditis", [F.s("Viral infection"), F.a, F.e("Granulomatous inflammation, follicles disrupted"), F.a, F.e("Stored hormone leaks → thyrotoxicosis"), F.a, F.e("Transient hypothyroidism → recovery")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Steroid", "Prednisone 15–30 mg, taper 3–4 weeks", "Prednisolone equivalent (NEML)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Fever, neck pain to jaw/ears, shifting side to side", "Merck"],
["Firm, tender, asymmetric thyroid", "Merck"],
["Palpitations, tremor, sweating early", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Graves disease", "Painless; high uptake"],
["Bleed into a thyroid nodule", "Sudden painful lump"],
["Deep neck infection", "Very unwell, swelling"],
["Pharyngitis", "Thyroid not tender"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Early finding (Merck)"], [
["Free T4, T3", "High"],
["TSH", "Markedly low"],
["ESR", "High"],
["Radioactive iodine uptake", "Low, often 0 (if needed)"]])}
` },

{ id: "staging", title: "Subacute thyroiditis helper", html: `
<p>Tick the findings and enter weight if needed; the tool gives the likely diagnosis and treatment (Merck).</p>
<div class="calc" data-calc="sathyro"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Mild: high-dose ${dr("aspirin")} or NSAID e.g. ${dr("ibuprofen")} (Merck).${r(1)}</li>
<li>Moderate/severe: ${dr("prednisolone")} (Merck: prednisone 15–30 mg once daily, taper over 3–4 weeks).</li>
<li>Palpitations/tremor: beta-blocker e.g. ${dr("propranolol")} (Merck).</li>
<li>Recheck thyroid function for the hypothyroid phase.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (Merck)", "Notes"], [
[dr("aspirin") + " / NSAID", "High dose", "Mild"],
[dr("prednisolone"), "15–30 mg daily, taper 3–4 weeks", "<span class='unv'>1 source</span>"],
[dr("propranolol"), "Symptom control", "Dose per card"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["After viral URI", "Common trigger (Merck)"],
["Elderly with heart disease", "Beta-blocker for tachycardia"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, fever, sore neck to ear after flu, TSH < 0.01", "ESR; NSAID; prednisone if severe"],
["Started on carbimazole elsewhere", "Not part of Merck treatment — review with physician"],
["Tired 2 months later, TSH high", "Transient hypothyroid phase; monitor"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Transient hypothyroidism", "Merck"],
["Thyrotoxic symptoms", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Thyroid function every few weeks until normal; it usually resolves within months (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Subacute thyroiditis histology", src: "images/subacute-thyroiditis-histo.jpg", mod: "Micrograph, H&amp;E", ctx: "Subacute (granulomatous) thyroiditis", loc: "Thyroid", find: "Thyroid follicles with a granuloma of inflammatory and giant cells around a disrupted follicle", interp: "Giant cell infiltration with follicular disruption is characteristic (Merck); biopsy is rarely needed", by: "Nephron", page: "https://commons.wikimedia.org/wiki/File:Subacute_thyroiditis_-_intermed_mag.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful tender thyroid", [F.e("TFTs + ESR"), F.a, F.d("High T4, low TSH, high ESR?"), F.a, F.b([["Yes", F.e("NSAID ± prednisone; beta-blocker")], ["No", F.ok("Other neck causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving carbimazole", "Not indicated — low-uptake leak (Merck)", "NSAID/steroid"],
["Calling it pharyngitis", "Missed", "Palpate thyroid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical trigger?", "Viral upper respiratory infection (Merck).")}
${qa("Intern/MO", "Radioactive iodine uptake?", "Low, often 0 (Merck).")}
${qa("Specialist", "Steroid regimen?", "Prednisone 15–30 mg daily tapered over 3–4 weeks (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Subacute thyroiditis. Jan 2026. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/subacute-thyroiditis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML drugs"],
["Merck", "<span class='pass'>Read directly</span>", "Jan 2026"],
["Second source", "<span class='unv'>1 source</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "sathyro"]], "qc")}` }
]
});
