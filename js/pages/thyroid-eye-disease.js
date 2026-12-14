/* Thyroid eye disease (Graves orbitopathy) — NEW (batch N-101, 14 Dec 2026).
   Related: thyroid-adult, thyroid-pregnancy, orbital-cellulitis, dry-eye, eyelid-disorders, sudden-vision-loss, redeye-adult, glaucoma, keratitis.
   Sources read: Bhutan STG 2024 — hyperthyroidism section lists signs only; no thyroid eye disease section (grep 0). Merck Manual Professional,
   Hyperthyroidism: lid lag/retraction/stare from adrenergic excess vs infiltrative ophthalmopathy (TED) specific to Graves, symptoms (orbital
   pain, lacrimation, irritation, photophobia, proptosis, diplopia), can precede or follow hyperthyroidism by up to 20 years, euthyroid Graves,
   radioiodine may worsen active TED (contraindicated in active phase), thyroidectomy may help, treatment jointly with ophthalmology —
   selenium, glucocorticoids, orbital radiation, surgery, teprotumumab. Ophthalmol Ther 2026 comparison of EUGOGO 2021, CMA 2022, ATA-ETA 2022
   (PMC12976230): CAS for activity (≥ 3/7), EUGOGO severity, DON in 3–10%, smoking key modifiable risk, high-risk features, MRI for
   asymmetric/euthyroid cases, CT before decompression, selenium 6 months for mild active disease, IVGC first line for active
   moderate-to-severe, sight-threatening → high-dose IVGC + urgent decompression, Asian "quiet" presenters. Drugs Context 2026 narrative
   review (PMC13574231): CAS ≥ 3/7 first visit or ≥ 4/10 follow-up, risk factors (smoking up to 10-fold, prolonged hyperthyroidism, TRAb,
   RAI 10–30%), selenium 200 µg × 6 months, IV methylprednisolone 500 mg weekly × 6 then 250 mg weekly × 6 (4.5 g), max 8 g (liver),
   oral prednisone regimen, tocilizumab, teprotumumab, rituximab, RAI with steroid cover. Marked: Bhutan access to IVMP/decompression (local),
   steroid cover dose for RAI and surgery sequence (expert). No image used. */
registerPage({
id: "thyroid-eye-disease",
title: "Thyroid eye disease (Graves orbitopathy)",
subtitle: "Autoimmune inflammation of the muscles and fat behind the eye, usually with Graves disease. It causes gritty red eyes, swollen lids, staring or bulging eyes and double vision, and in a few patients it compresses the optic nerve and threatens sight. Stopping smoking and keeping thyroid levels normal are as important as eye treatment.",
age: "Adults (rarely children)", specs: ["eye", "endo", "medicine"],
keywords: ["thyroid eye disease", "TED", "Graves orbitopathy", "Graves ophthalmopathy", "thyroid orbitopathy", "exophthalmos", "proptosis", "lid retraction", "lid lag", "double vision thyroid", "dysthyroid optic neuropathy", "clinical activity score", "CAS", "EUGOGO", "IV methylprednisolone", "teprotumumab", "selenium"],
related: ["thyroid-adult", "thyroid-pregnancy", "orbital-cellulitis", "dry-eye", "eyelid-disorders", "sudden-vision-loss", "redeye-adult", "glaucoma", "keratitis"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Score <b>activity</b> (Clinical Activity Score ≥ 3/7 = active) and <b>severity</b> (mild, moderate-to-severe, sight-threatening) at every visit (EUGOGO/ATA-ETA).${r(1)} <b>Sight-threatening</b> (optic neuropathy, corneal breakdown) → same-day ophthalmology. Mild → lubricants and selenium; active moderate-to-severe → IV ${dr("methylprednisolone")} (Drugs Context 2026).${r(2)} Everyone: stop smoking, become euthyroid, avoid radioiodine while active (Merck).${r(3)}</p>
<div class="glance">
<div><h4>Active</h4><p>CAS ≥ 3/7.</p></div>
<div><h4>Red flags</h4><p>Blurred/colour vision loss, exposed cornea.</p></div>
<div><h4>Smoking</h4><p>Up to 10× risk; worse response.</p></div>
<div><h4>Mild</h4><p>Lubricants + selenium 6 months.</p></div>
<div><h4>Moderate–severe active</h4><p>IV methylprednisolone 4.5 g / 12 weeks.</p></div>
<div><h4>Radioiodine</h4><p>Worsens TED in 10–30%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 hyperthyroidism section lists exophthalmos as a sign but has no TED guidance ${r(4)}. Ophthalmologists are at JDWNRH and regional hospitals; orbital decompression and specialist TED care need referral abroad ${LB.loc()}. Radioactive iodine for Graves is given in Bhutan's referral setting or abroad — ask about eye symptoms before referral ${LB.loc()}. Methylprednisolone 500 mg injection is on the Bhutan NEML 2025, so the IV pulse regimen can be given at referral hospitals with liver-test monitoring ${LB.loc()}. Smoking and chewing tobacco cessation support is available through health centres.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Point", "Detail"], [
["Who", "Mostly Graves disease (25–50% have some eye signs " + LB.exp("%") + "); also euthyroid or Hashimoto patients (Merck)"],
["Timing", "Before, with, or up to 20 years after hyperthyroidism (Merck)"],
["Course", "Active (inflammatory) phase 6–24 months, then inactive (fibrotic) phase " + LB.exp("duration")],
["Risk factors", "Smoking, prolonged/uncontrolled hyperthyroidism, high TRAb, radioiodine, older age, male sex, diabetes, high cholesterol (Drugs Context 2026)"],
["Optic neuropathy", "3–10% (Ophthalmol Ther 2026)"],
["Asian patients", "Often 'quiet' — less swelling, low CAS but still progressive (Ophthalmol Ther 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("TED mechanism (Merck)", [F.e("TSH-receptor and IGF-1 receptor antibodies act on orbital fibroblasts"), F.a, F.b([["Inflammation", F.e("Muscle and fat swelling, red swollen lids")], ["Glycosaminoglycans", F.e("Orbital volume ↑ → proptosis")]]), F.a, F.b([["Muscle fibrosis", F.e("Restriction, double vision")], ["Apex crowding", F.e("Optic nerve compression")]])])}
<p>Lid lag, stare and mild lid retraction can also come from adrenergic excess in any thyrotoxicosis and improve with ${dr("propranolol")}; true TED is specific to Graves disease (Merck) ${r(3)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "EUGOGO 2021", "ATA-ETA 2022", "This guide"], [
["Activity", "CAS ≥ 3/7", "CAS ≥ 3/7 or documented progression", "Count either"],
["First-line, active moderate-to-severe", "IVMP + mycophenolate", "IVMP, or teprotumumab if proptosis/diplopia dominate", "IVMP (only option usually available) " + LB.loc()],
["Selenium", "6 months for mild active", "Uncertain if selenium-replete", "Offer for mild active"],
["Imaging", "MRI for asymmetric/euthyroid/DON", "Same; CT before surgery", "CT orbit at referral centre"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gritty, watery, red eyes; photophobia; pain behind the eye or on eye movement (Merck) ${r(3)}.</li>
<li>Lid retraction (white sclera above the cornea), lid lag, swollen lids and caruncle, chemosis.</li>
<li>Proptosis (measure with a ruler/exophthalmometer; &gt; 2 mm difference between eyes is significant); poor lid closure (lagophthalmos) → exposure keratopathy.</li>
<li>Double vision — usually on looking up (inferior rectus restriction).</li>
<li><b>Optic neuropathy</b>: blurred vision, colours look faded (red desaturation), field loss, relative afferent pupillary defect — may occur without much proptosis.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Orbital cellulitis", "Fever, acute pain, unilateral, sinusitis (see orbital-cellulitis)"],
["Orbital tumour, lymphoma, metastasis", "Unilateral, progressive, normal thyroid → MRI"],
["Idiopathic orbital inflammation", "Acute painful, steroid-responsive"],
["Carotid-cavernous fistula", "Pulsatile proptosis, bruit, corkscrew vessels"],
["Myasthenia gravis (can coexist)", "Variable ptosis/diplopia, fatigue"],
["Allergic conjunctivitis / dry eye", "No proptosis, no lid retraction (see dry-eye)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["TSH, free T4, free T3, TRAb", "Thyroid status; TRAb supports diagnosis and risk"],
["Visual acuity, colour vision (Ishihara), pupils, fields, fundus", "Every visit — optic neuropathy"],
["Exophthalmometry, lid measurements, eye movements", "Severity"],
["CT/MRI orbits", "Asymmetric or unilateral, euthyroid, suspected DON, before decompression (Ophthalmol Ther 2026)"],
["LFTs, glucose, BP, hepatitis B", "Before IV steroids (Drugs Context 2026)"]])}
` },

{ id: "staging", title: "CAS and severity tool", html: `
<p>Tick the 7 activity signs and the severity features: the tool gives the CAS, the EUGOGO severity group and the plan.</p>
<div class="calc" data-calc="tedcas"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All patients</h4>
<ul>
<li><b>Stop smoking</b> (and avoid second-hand smoke) — the main modifiable factor (Ophthalmol Ther 2026) ${r(1)}.</li>
<li>Restore euthyroidism quickly with ${dr("carbimazole")}; avoid post-treatment hypothyroidism (Merck) ${r(3)}.</li>
<li>Radioiodine: avoid in active TED; if used with mild/inactive TED, give ${dr("prednisolone")} cover (e.g. 0.3–0.5 mg/kg tapered over ~3 months) ${LB.exp("dose")} (Drugs Context 2026) ${r(2)}. Thyroidectomy and antithyroid drugs do not worsen TED.</li>
<li>Eye care: lubricant drops by day and gel at night, tape lids if they do not close, sunglasses, raise the head of the bed.</li>
</ul>
<h4>Mild</h4>
<ul><li>Lubricants; selenium 200 µg daily for 6 months if active; watchful waiting (Drugs Context 2026).</li></ul>
<h4>Moderate-to-severe, active (specialist)</h4>
<ul>
<li>IV ${dr("methylprednisolone")} 500 mg weekly × 6, then 250 mg weekly × 6 (cumulative 4.5 g; never &gt; 8 g — liver failure risk); check LFTs, glucose, BP; PPI and bone protection as needed (Drugs Context 2026).</li>
<li>Second line: mycophenolate add-on, tocilizumab, teprotumumab, rituximab, orbital radiotherapy (with steroids).</li>
<li>Oral prednisone (e.g. 100 mg tapering over months) is less effective — use if IV not possible ${LB.loc()}.</li>
</ul>
<h4>Sight-threatening</h4>
<ul><li>Same-day ophthalmology; IV methylprednisolone 500–1000 mg for 3 days, repeat the next week; urgent orbital decompression if no response in 1–2 weeks (EUGOGO/ATA-ETA via Ophthalmol Ther 2026).</li></ul>
<h4>Inactive with lasting disfigurement or diplopia</h4>
<ul><li>Rehabilitative surgery when stable ≥ 6 months: decompression → squint surgery → eyelid surgery ${LB.exp("order")}; prisms for mild diplopia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("methylprednisolone"), "500 mg IV weekly × 6 then 250 mg × 6", "Max cumulative 8 g; LFT before each dose " + LB.exp("monitoring")],
[dr("prednisolone"), "RAI cover or if IV not possible", "Less effective than IV"],
["Selenium (sodium selenite)", "100 µg twice daily × 6 months", "Mild active TED"],
[dr("carbimazole"), "Per thyroid-adult", "Keep euthyroid"],
["Lubricants (carbomer gel, hypromellose)", "Frequent", "Exposure"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Smokers", "More severe, poorer steroid response (Drugs Context 2026)"],
["Diabetes", "Higher risk of DON; steroid hyperglycaemia"],
["Pregnancy", "TED often quiet; flares postpartum; no RAI (see thyroid-pregnancy)"],
["Children", "Rare and mild; manage thyroid and lubricants"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Graves on carbimazole, gritty eyes, CAS 1", "Mild inactive — lubricants, stop smoking, monitor"],
["Swollen red lids, pain on eye movement, CAS 5, double vision", "Active moderate-to-severe — refer for IV steroids"],
["Colours look washed out in one eye", "Possible optic neuropathy — same-day ophthalmology"],
["Patient booked for radioiodine has active TED", "Defer RAI; ATD or surgery instead"],
["Unilateral proptosis, normal TFTs", "Imaging to exclude tumour; TRAb"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Dysthyroid optic neuropathy, vision loss", "Ophthalmol Ther 2026"],
["Exposure keratopathy, corneal ulcer", "Ophthalmol Ther 2026"],
["Permanent diplopia, disfigurement, poor quality of life", "Drugs Context 2026"],
["Raised intraocular pressure", LB.exp()],
["Steroid toxicity (liver, glucose, mood)", "Drugs Context 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Active disease: every 1–3 months with acuity, colour vision, CAS, proptosis, motility.</li>
<li>Inactive: every 6–12 months; teach to return at once for vision change.</li>
<li>TFTs as per thyroid-adult; smoking status every visit.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Graves patient with eye symptoms", [F.d("Vision loss or exposed cornea?"), F.a, F.b([["Yes", F.e("Sight-threatening: same-day ophthalmology, IV steroids ± decompression")], ["No", F.d("Diplopia, proptosis, marked swelling?")]]), F.a, F.b([["Yes", F.e("Moderate–severe: CAS ≥ 3 → IV methylprednisolone")], ["No", F.e("Mild: lubricants, selenium, stop smoking")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not checking colour vision", "Missed optic neuropathy", "Ishihara and pupils every visit"],
["Radioiodine during active TED", "Worse eyes", "Ask about eye symptoms first"],
["Ignoring smoking", "Severe, resistant disease", "Cessation support"],
["Letting the patient become hypothyroid", "TED worsens", "Monitor TFT closely"],
["Oral steroids for months", "Toxicity, poor effect", "IV pulse regimen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the 7 CAS items.", "Spontaneous retrobulbar pain, pain on eye movement, lid redness, lid swelling, conjunctival redness, chemosis, caruncle swelling.")}
${qa("Student", "Which muscle is most often affected?", "Inferior rectus — diplopia on upgaze (expert).")}
${qa("Intern/MO", "Most important modifiable risk factor?", "Smoking (Ophthalmol Ther 2026).")}
${qa("Intern/MO", "Standard IV steroid regimen?", "Methylprednisolone 500 mg weekly × 6 then 250 mg weekly × 6 = 4.5 g (Drugs Context 2026).")}
${qa("Specialist", "Signs of dysthyroid optic neuropathy?", "Reduced acuity, red desaturation, field loss, RAPD, disc swelling — may occur without marked proptosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Management of thyroid eye disease: a comparison between three recent clinical guidelines (EUGOGO 2021, CMA 2022, ATA-ETA 2022). Ophthalmol Ther 2026. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12976230/" target="_blank" rel="noopener">PMC12976230</a></li>
<li id="ref-2">How to manage thyroid eye disease: recent advances — a narrative review. Drugs Context 2026. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13574231/" target="_blank" rel="noopener">PMC13574231</a></li>
<li id="ref-3">Merck Manual Professional Version. Hyperthyroidism (infiltrative ophthalmopathy). <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hyperthyroidism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 5.1 (no TED guidance).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["Ophthalmol Ther 2026, Drugs Context 2026, Merck", "<span class='pass'>Read directly</span>", "CAS, severity, IVMP, selenium, RAI"],
["Prevalence, phase duration, RAI steroid cover dose, surgery order, Bhutan access", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "tedcas"]], "qc")}` }
]
});
