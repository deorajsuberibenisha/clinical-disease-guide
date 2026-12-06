/* Acromegaly and gigantism. NEW disease (batch N-64, 6 Dec 2026).
   Sources read: Merck Manual Professional, Gigantism and Acromegaly (John D. Carmichael, full review Jun 2025: GH excess, nearly always pituitary
   adenoma; gigantism before epiphyseal closure; acromegaly onset 20–40 y: coarse face, enlarged hands/feet, larger rings/shoes, old photos;
   IGF-1 typically 3–10× raised; GH suppression after 75 g glucose normally < 1 ng/mL (often < 0.4) within 120 min; MRI sella; ectopic GHRH
   rare; screen diabetes (FPG/HbA1c/OGTT), ECG/echo, colonoscopy; surgery first line; somatostatin ligands (octreotide 10–40 mg monthly IM,
   lanreotide), pasireotide, cabergoline (mild), pegvisomant; radiation; hypopituitarism after radiation; poorly controlled → hypertension,
   heart failure, increased mortality). MedlinePlus 000321 Acromegaly (symptoms list: sweating, carpal tunnel, visual field loss, enlarged
   tongue, gaps between teeth, headache, hoarseness, heart enlargement). NEML 2025 (octreotide 50 mcg/mL listed). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "acromegaly",
title: "Acromegaly & Gigantism",
subtitle: "Slow coarsening of the face, growing hands and feet, sweating, headaches and carpal tunnel from too much growth hormone — nearly always a pituitary adenoma. Measure IGF-1, confirm with a glucose suppression test, image the pituitary, and refer for surgery.",
age: "Adults (onset 20–40); gigantism in children", specs: ["endo", "nsurg", "medicine"],
keywords: ["acromegaly", "gigantism", "growth hormone excess", "pituitary adenoma", "IGF-1", "coarse facial features", "enlarged hands and feet", "octreotide", "glucose suppression test"],
related: ["pituitary-disorders", "carpal-tunnel-adult", "dm-adult", "htn-adult", "brain-tumour-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acromegaly and gigantism are caused by excess growth hormone (GH), nearly always from a pituitary adenoma ${r(1)}.</p>
<div class="glance"><div><h4>Suspect</h4><p>Coarse face, bigger rings/shoes, sweating, headache, carpal tunnel, gaps between teeth ${r(1, 2)}.</p></div><div><h4>Test</h4><p>IGF-1 (3–10× raised); GH not suppressed after 75 g glucose ${r(1)}.</p></div><div><h4>Image</h4><p>MRI of the sella ${r(1)}.</p></div><div><h4>Treat</h4><p>Pituitary surgery first; drugs or radiation if needed ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>IGF-1 and GH assays and MRI are available or sent out via JDWNRH; pituitary surgery is usually arranged abroad. ${D("octreotide", "Octreotide")} short-acting injection is on the NEML; long-acting forms are not. Compare old photographs (e.g. citizenship ID card) to show change.</p>${LB.loc()}`)}` },
{ id: "overview", title: "The disease", html: `${tbl(["Feature", "Detail"], [["Cause", "GH-secreting pituitary adenoma; rarely ectopic GHRH (lung, pancreas) " + r(1)], ["Gigantism", "Before epiphyses close: tall, slender, long limbs, delayed puberty " + r(1)], ["Acromegaly", "After closure: coarse features, soft-tissue swelling of hands and feet " + r(1)], ["Risks", "Diabetes, hypertension, heart disease, colon polyps/cancer, increased mortality if uncontrolled " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("GH excess", [F.s("Pituitary adenoma → GH"), F.a, F.d("Liver IGF-1 ↑"), F.a, F.e("Bone and soft-tissue overgrowth; insulin resistance; heart enlargement")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>GH suppression cut-off is assay-dependent and controversial: &lt; 1 ng/mL, often &lt; 0.4 ng/mL, within 120 minutes of 75 g glucose ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["System", "Features"], [["Face", "Frontal bossing, big jaw (prognathism), large nose, thick skin, gaps between teeth, enlarged tongue " + r(1, 2)], ["Hands/feet", "Larger rings, gloves, shoes " + r(1)], ["Symptoms", "Sweating, body odour, headache, fatigue, hoarseness, weakness " + r(2)], ["Nerves", "Carpal tunnel syndrome " + r(2)], ["Eyes", "Reduced peripheral vision (bitemporal) " + r(2)], ["Heart", "Enlargement, breathlessness, fainting " + r(2)]])}<h3>The typical patient</h3><p>A 42-year-old man needs bigger shoes, sweats heavily and has bilateral carpal tunnel and headaches; his face looks coarser than in a photo from 10 years ago. Check IGF-1, glucose, BP and visual fields; refer for GH suppression test and pituitary MRI ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Familial coarse features or tall stature", "Unchanged over time, family alike"], ["Hypothyroidism", "Coarse skin but slow, cold, low T4"], ["Pachydermoperiostosis", "Clubbing, normal IGF-1"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Serum IGF-1 (screening and monitoring) ${r(1)}.</li><li>GH after 75 g oral glucose — failure to suppress confirms ${r(1)}.</li><li>MRI of the sella ${r(1)}.</li><li>Screen complications: FPG/HbA1c, ECG and echo, colonoscopy ${r(1)}.</li><li>Visual fields; other pituitary hormones ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Clue counter", html: `<div class="calc" data-calc="acrocheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Transsphenoidal surgery — first line for most ${r(1)}.</li><li>Medicines if surgery is contraindicated or not curative: somatostatin ligands (octreotide long-acting 10–40 mg IM monthly; lanreotide), pasireotide, cabergoline for mild disease, pegvisomant ${r(1)}.</li><li>Radiation when others fail or are unavailable; GH may take years to fall; hypopituitarism common ${r(1)}.</li><li>Cure: normal IGF-1 and suppressed GH ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("octreotide", "Octreotide"), "50 mcg/mL injection (short-acting)"], [D("cabergoline", "Cabergoline"), "Check local stock"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children: gigantism — very tall, delayed puberty ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["New diabetes, hypertension and carpal tunnel with coarse features", "IGF-1"], ["IGF-1 high, no pituitary tumour on MRI", "Look for ectopic GHRH (lung, pancreas)"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Diabetes, hypertension, heart failure, colon polyps/cancer, arthritis, sleep apnoea, visual loss ${r(1, 2)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>IGF-1 to monitor treatment; screen complications ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Suspected acromegaly", [F.s("IGF-1"), F.a, F.d("High?"), F.a, F.b([["Yes", F.e("Glucose-suppression GH → MRI sella → surgery")], ["No", F.ok("Unlikely")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Random GH alone", "GH is pulsatile — use IGF-1 and suppression test"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Best single screening test?", "Serum IGF-1.")}${qa("Specialist", "Normal GH response to 75 g glucose?", "Suppression to < 1 ng/mL (often < 0.4) within 120 minutes.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Carmichael JD. Gigantism and Acromegaly. Merck Manual Professional Version, full review June 2025. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/gigantism-and-acromegaly" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Acromegaly (article 000321). <a href="https://medlineplus.gov/ency/article/000321.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content and thresholds", "<span class='pass'>Merck + MedlinePlus</span>"], ["Visual fields/other hormones", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
