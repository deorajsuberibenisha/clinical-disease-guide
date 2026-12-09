/* Craniopharyngioma. NEW disease (batch N-94, 9 Dec 2026). Related: pituitary-disorders, brain-tumour-adult, hydrocephalus-child, growth-monitoring, obesity-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: desmopressin tablet, thyroxine 25/50 µg, hydrocortisone sodium succinate injection listed.
   Cancer Research UK, Craniopharyngioma (read directly 9 Dec 2026: non-cancerous (benign), low grade, slow growing; children and adults;
   near the base of the brain above the pituitary; adamantinomatous (children, teenagers, some adults) vs papillary (adults); hormone
   changes — erectile difficulty, irregular periods, diabetes with thirst and polyuria, growth problems in children; eyesight changes,
   headaches, raised pressure — double vision, vomiting, sleepiness, confusion; balance problems; tests — hormone blood tests, MRI/CT, eye
   examination, biopsy; treatment — most have surgery (transsphenoidal or craniotomy); complete removal often impossible near optic nerve
   and hypothalamus; radiotherapy after incomplete removal or recurrence (stereotactic, proton); hormone replacement; after surgery —
   hormone changes, diabetes insipidus, vision change, weight gain, behaviour change; follow-up hormone tests, eye tests, MRI).
   Müller HL. Front Endocrinol 2026 (PMC13809877, open access, read directly: incidence 0.5–2 per million/year, 30–50% in childhood;
   WHO — adamantinomatous mainly children, papillary mainly adults; long-term survival can approach 80% at 30 years but morbidity substantial,
   especially hypothalamic obesity; visual, endocrine, cardiovascular, neurological, cognitive and sleep problems; hydrocephalus common;
   obstructive hydrocephalus may suit endoscopic third ventriculostomy, communicating may need shunt; plan tumour treatment to preserve
   hypothalamic function; hypothalamic involvement strongly linked to outcome).
   Merck Manual Professional, GH deficiency in children (craniopharyngioma the most common tumour causing it) and hypopituitarism. */
registerPage({
id: "craniopharyngioma",
title: "Craniopharyngioma",
subtitle: "A slow-growing, non-cancerous tumour that grows just above the pituitary gland, close to the nerves for sight and the brain's hunger and hormone centre (hypothalamus). In children it causes poor growth, headaches and vision loss; in adults, hormone and vision problems. Surgery and sometimes radiotherapy control it, and most people survive long term — but lifelong hormone replacement and weight problems are common.",
age: "Children (peak in childhood) and adults", specs: ["nsurg", "endo", "paeds", "onc"],
keywords: ["craniopharyngioma", "suprasellar tumour", "sellar mass child", "bitemporal hemianopia child", "growth failure headache", "hypothalamic obesity", "diabetes insipidus after surgery", "adamantinomatous", "papillary craniopharyngioma", "Rathke pouch tumour"],
related: ["pituitary-disorders", "brain-tumour-adult", "hydrocephalus-child", "growth-monitoring", "obesity-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with headaches, vision loss and slowing growth — or an adult with visual and hormone problems — may have a craniopharyngioma above the pituitary (Cancer Research UK).${r(1)} MRI, hormone tests and a formal eye examination are the key tests. Most patients have surgery, plus radiotherapy if removal is incomplete. Long-term survival is good (up to ~80% at 30 years), but hormone deficiencies and hypothalamic obesity are common (Müller 2026).${r(2)}</p>
<div class="glance">
<div><h4>Nature</h4><p>Benign, slow growing.</p></div>
<div><h4>Rare</h4><p>0.5–2 per million/year.</p></div>
<div><h4>Children</h4><p>30–50% of cases.</p></div>
<div><h4>Signs</h4><p>Vision, headache, growth.</p></div>
<div><h4>Treat</h4><p>Surgery ± radiotherapy.</p></div>
<div><h4>Lifelong</h4><p>Hormone replacement.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. MRI and neurosurgery need referral. Desmopressin, thyroxine and hydrocortisone are on the NEML 2025, so hormone replacement can be continued locally after surgery. A child whose growth is falling across centiles with headache or visual complaints needs an eye examination and imaging.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Who"], [
["Adamantinomatous", "Mainly children and teenagers; some adults (Cancer Research UK; Müller)"],
["Papillary", "Mainly adults (Cancer Research UK; Müller)"]])}
<p>Location: base of the brain, above the pituitary, near the optic nerves and hypothalamus (Cancer Research UK).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Craniopharyngioma", [F.s("Benign sellar/suprasellar tumour (solid and/or cystic)"), F.a, F.b([["Optic chiasm", F.e("Vision loss")], ["Pituitary / hypothalamus", F.e("Hormone loss, DI, obesity")], ["Third ventricle", F.e("Hydrocephalus, raised pressure")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>How aggressively to remove tumour near the hypothalamus is debated; Müller 2026 stresses planning treatment to preserve hypothalamic function, accepting incomplete removal plus radiotherapy.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Changes in eyesight", "Cancer Research UK"],
["Headaches; vomiting, sleepiness, confusion, double vision (raised pressure)", "Cancer Research UK"],
["Poor growth in children", "Cancer Research UK; Merck"],
["Thirst and passing lots of urine (diabetes insipidus)", "Cancer Research UK"],
["Irregular periods, erectile problems, delayed puberty", "Cancer Research UK"],
["Balance and coordination problems", "Cancer Research UK"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pituitary adenoma", "Adults; usually solid — see pituitary-disorders"],
["Rathke cleft cyst", "Can mimic papillary craniopharyngioma (case reports)"],
["Langerhans cell histiocytosis", "DI with bone lesions (Merck) — see langerhans-cell-histiocytosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Cancer Research UK)"], [
["MRI (or CT) brain", "Size, cysts, hydrocephalus"],
["Hormone blood tests", "Pituitary function"],
["Eye examination, visual fields", "Optic pathway"],
["Biopsy / histology at surgery", "Type"]])}
` },

{ id: "staging", title: "Craniopharyngioma red-flag helper", html: `
<p>Tick symptoms; the tool flags when imaging is urgent (Cancer Research UK).</p>
<div class="calc" data-calc="craniocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Surgery</b> for most — through the nose (transsphenoidal) or via craniotomy (Cancer Research UK).${r(1)}</li>
<li>Complete removal is often not possible near the optic nerves and hypothalamus (Cancer Research UK).</li>
<li><b>Radiotherapy</b> after incomplete removal or on recurrence; stereotactic or proton therapy in some (Cancer Research UK).</li>
<li><b>Hydrocephalus</b>: endoscopic third ventriculostomy for obstructive; shunt for communicating (Müller 2026).${r(2)}</li>
<li><b>Hormone replacement</b> for deficiencies, including desmopressin for diabetes insipidus (Cancer Research UK).</li>
<li>Plan treatment to protect the hypothalamus — hypothalamic involvement drives long-term outcome (Müller 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
[dr("desmopressin"), "Diabetes insipidus", "Cancer Research UK (hormone replacement); NEML"],
[dr("thyroxine"), "Secondary hypothyroidism", "Hormone replacement; NEML"],
["Hydrocortisone", "Cortisol deficiency", "Hormone replacement; NEML injection"],
["Growth hormone, sex hormones", "Deficiency", "Specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Growth failure; craniopharyngioma is the commonest tumour causing GH deficiency (Merck) " + r(3)],
["Survivors", "Hypothalamic obesity, sleep, learning problems (Müller 2026)"],
["Adults", "Mostly papillary type (Müller 2026)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child, 8, headaches, bumping into things, falling height centile", "Visual fields, MRI, hormones"],
["After surgery: very thirsty, large urine volumes", "Diabetes insipidus — sodium, desmopressin (specialist)"],
["Survivor with rapid weight gain and constant hunger", "Hypothalamic obesity — specialist endocrine care (Müller 2026)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Hormone deficiencies, diabetes insipidus", "Cancer Research UK"],
["Vision loss", "Cancer Research UK; Müller"],
["Hypothalamic obesity", "Müller 2026"],
["Behaviour, learning and sleep problems", "Cancer Research UK; Müller"],
["Hydrocephalus", "Müller 2026"],
["Recurrence", "Cancer Research UK"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular hormone tests, eye tests and MRI scans, more often at first (Cancer Research UK).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Craniopharyngioma on MRI", src: "images/craniopharyngioma-mri.jpg", mod: "Contrast-enhanced T1 MRI, sagittal and coronal", ctx: "Three children with craniopharyngioma", loc: "Sellar/suprasellar region", find: "Mixed solid and cystic enhancing masses above the pituitary fossa, pushing up into or invading the hypothalamus", interp: "Grading of hypothalamic involvement guides how much tumour to remove", by: "Garnett MR, Puget S, Grill J, Sainte-Rose C. Orphanet J Rare Dis 2007 (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Craniopharyngioma2.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected craniopharyngioma", [F.s("MRI + hormones + eye exam"), F.a, F.d("Hydrocephalus?"), F.a, F.b([["Yes", F.e("CSF diversion first")], ["No", F.s("Plan surgery")]]), F.a, F.d("Complete removal safe?"), F.a, F.b([["Yes", F.ok("Resection")], ["No", F.e("Partial + radiotherapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling headache 'migraine' in a short child", "Missed tumour", "Plot growth; check fields"],
["Missing post-operative DI", "Thirst, large urine volumes", "Watch urine output (Cancer Research UK: DI after surgery)"],
["Stopping follow-up", "Missed recurrence", "Hormone, eye and MRI checks (Cancer Research UK)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Benign or malignant?", "Non-cancerous, slow growing (Cancer Research UK).")}
${qa("Intern/MO", "Main type in children?", "Adamantinomatous (Müller 2026).")}
${qa("Specialist", "Strongest predictor of long-term outcome?", "Hypothalamic involvement (Müller 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cancer Research UK. Craniopharyngioma. <a href="https://www.cancerresearchuk.org/about-cancer/brain-tumours/types/craniopharyngioma" target="_blank" rel="noopener">cancerresearchuk.org</a></li>
<li id="ref-2">Müller HL. Hydrocephalus in craniopharyngioma — narrative review. Front Endocrinol 2026. <a href="https://europepmc.org/article/PMC/PMC13809877" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
<li id="ref-3">Merck Manual Professional. Growth hormone deficiency in children. <a href="https://www.merckmanuals.com/professional/pediatrics/endocrine-disorders-in-children/growth-hormone-deficiency-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; desmopressin, thyroxine, hydrocortisone on NEML"],
["Cancer Research UK + Müller 2026 + Merck", "<span class='pass'>Read directly</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "craniocheck"]], "qc")}` }
]
});
