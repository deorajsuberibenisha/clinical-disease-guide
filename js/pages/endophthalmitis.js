/* Endophthalmitis. NEW disease (batch N-83, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: vancomycin 500 mg injection, cefazolin 500 mg (DH with surgeon), amikacin
   (MDR-TB only), moxifloxacin 0.5% eye drops. Merck Manual Professional, Endophthalmitis (May 2024: most after intraocular surgery
   or penetrating trauma; endogenous via bloodstream; mostly gram-positive (S. epidermidis, S. aureus); gram-negative worse; severe
   ache and reduced vision; intense redness, anterior chamber and vitreous inflammation, loss of red reflex, lid oedema; Gram stain
   and culture of aqueous and vitreous; blood and urine cultures in endogenous; intravitreal vancomycin + ceftazidime; endogenous —
   intravitreal and IV; vitrectomy considered if count-fingers or worse; steroids contraindicated in fungal; prognosis often poor).
   AAO EyeWiki, Endophthalmitis (Jun 2026: acute post-cataract within 1–2 weeks, often 3–5 days; EVS — blurred vision 94%, red eye
   82%, pain 74% (> 25% no pain), hypopyon 85%; vitrectomy if light perception, tap and inject if hand movements or better; LP group
   20/40 in 33% after vitrectomy vs 11% after tap; intravitreal vancomycin 1.0 mg/0.1 mL + ceftazidime 2.25 mg/0.1 mL (amikacin
   400 µg/0.1 mL if penicillin allergy); fungal amphotericin 5–10 µg/0.1 mL or voriconazole 50–100 µg/0.1 mL; systemic antibiotics
   not enough alone; EVS no benefit from IV antibiotics post-cataract; open-globe prophylaxis IV cefazolin 1 g 6-hourly 48–72 h then
   oral moxifloxacin 7 days; 94% gram-positive, 70% coagulase-negative staph; incidence after cataract 0.08–0.68%; ~7% risk after
   open-globe injury; endogenous ~half fungal). */
registerPage({
id: "endophthalmitis",
title: "Endophthalmitis",
subtitle: "Infection inside the eyeball — most often days after cataract surgery or after a penetrating eye injury, sometimes spread through the blood. The eye becomes painful, red and blurred, often with a pus level (hypopyon). Antibiotics must be injected directly into the eye within hours; drops or tablets alone cannot save it.",
age: "Any age; after eye surgery or injury; IV drug users and septic patients", specs: ["eye", "emerg"],
keywords: ["endophthalmitis", "post-cataract infection", "postoperative endophthalmitis", "hypopyon", "intravitreal antibiotics", "vitreous tap", "vitrectomy", "endogenous endophthalmitis", "fungal endophthalmitis", "penetrating eye injury infection", "EVS"],
related: ["cataract", "eye-injury", "keratitis", "uveitis", "sepsis-adult", "invasive-mould-infections"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, red, blurred eye a few days after cataract surgery is endophthalmitis until proven otherwise — send it back to the eye surgeon today (EyeWiki).${r(2)}</p>
<div class="glance">
<div><h4>When</h4><p>Usually 3–5 days after cataract surgery (EyeWiki).</p></div>
<div><h4>Signs</h4><p>Hypopyon 85%; pain 74% (EyeWiki).</p></div>
<div><h4>Bugs</h4><p>94% gram-positive, mostly skin staph (EyeWiki).</p></div>
<div><h4>Treat</h4><p>Intravitreal vancomycin + ceftazidime (Merck; EyeWiki).</p></div>
<div><h4>LP vision</h4><p>Vitrectomy (EyeWiki); count fingers — consider (Merck).</p></div>
<div><h4>Outlook</h4><p>Often poor (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Cataract surgery camps and district hospitals should give every patient clear instructions to return at once with pain, redness or falling vision. Intravitreal injections are prepared by ophthalmologists at referral hospitals; vancomycin and cefazolin are on the NEML. After an open-globe injury, prophylactic IV cefazolin then oral moxifloxacin reduces infection (EyeWiki); repair at a referral centre.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Detail"], [
["Post-operative", "After cataract surgery: 0.08–0.68% (EyeWiki)"],
["Post-traumatic", "~25% of cases; ~7% after open-globe injury (EyeWiki)"],
["Endogenous", "Blood spread; ~half fungal (EyeWiki); blood/urine cultures (Merck)"],
["Organisms", "S. epidermidis, S. aureus; gram-negative worse (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Endophthalmitis", [F.s("Organisms enter eye (surgery, wound, blood)"), F.a, F.e("Multiply in vitreous"), F.a, F.e("Inflammation, hypopyon, loss of red reflex"), F.a, F.e("Retinal damage within hours–days")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki (EVS)", "This guide"], [
["Vitrectomy threshold", "Count fingers or worse — consider", "Light perception", "Specialist; LP = vitrectomy"],
["IV antibiotics post-cataract", "—", "No added benefit", "Intravitreal is essential"],
["Endogenous", "Intravitreal + IV", "Intravitreal + systemic", "Both"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Blurred vision", "94% (EyeWiki)"],
["Red eye", "82% (EyeWiki)"],
["Pain", "74%; > 25% painless (EyeWiki)"],
["Hypopyon", "85% (EyeWiki)"],
["Red reflex", "Lost (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Ordinary post-operative inflammation", "Improving each day — if not, treat as infection"],
["Uveitis", "No surgery/injury"],
["Keratitis with hypopyon", "Corneal ulcer visible"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Vitreous and aqueous tap — Gram, culture", "Merck"],
["B-scan ultrasound", "If no view"],
["Blood and urine cultures", "Endogenous (Merck)"],
["Look for source", "After surgery, dental procedures, IV lines or injections (Merck)"]])}
` },

{ id: "staging", title: "Endophthalmitis action helper", html: `
<p>Choose the setting and the vision; the tool gives the EVS-based plan and intravitreal doses (EyeWiki).</p>
<div class="calc" data-calc="endoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Same-day ophthalmologist</b>: vitreous tap and intravitreal vancomycin 1 mg/0.1 mL + ceftazidime 2.25 mg/0.1 mL (amikacin 400 µg/0.1 mL if penicillin allergy) (EyeWiki; Merck).${r(1)}${r(2)}</li>
<li><b>Vitrectomy</b> if vision is light perception only (EyeWiki) — Merck: consider if count fingers or worse.</li>
<li><b>Endogenous</b>: intravitreal plus IV antimicrobials; find the source (Merck).</li>
<li><b>Fungal</b>: intravitreal amphotericin 5–10 µg or voriconazole 50–100 µg; no steroids (EyeWiki; Merck).</li>
<li><b>Open-globe injury prophylaxis</b>: IV cefazolin 1 g 6-hourly for 48–72 h, then oral moxifloxacin 7 days (EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Vancomycin (intravitreal)", "1 mg in 0.1 mL (EyeWiki)", "NEML vial — specialist preparation"],
["Ceftazidime (intravitreal)", "2.25 mg in 0.1 mL (EyeWiki)", "Gram-negative cover"],
["Amikacin (intravitreal)", "400 µg in 0.1 mL (EyeWiki)", "Penicillin allergy"],
["Cefazolin IV", "1 g 6-hourly 48–72 h (EyeWiki)", "Open-globe prophylaxis; NEML"],
[dr("moxifloxacin"), "Oral 7 days after IV (EyeWiki)", "Open-globe prophylaxis"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes", "Worse outcome (EyeWiki)"],
["Septic/ICU patients with eye complaint", "Endogenous — examine eyes"],
["Children with eye injury", "Prophylaxis, urgent repair"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 4 after cataract camp: painful red eye, hypopyon, hand movements vision", "Tap and inject (EyeWiki)"],
["Same but light perception only", "Vitrectomy (EyeWiki)"],
["Septic patient with new blurred eye", "Endogenous — cultures; intravitreal + IV (Merck)"],
["Farmer: wood splinter penetrated eye", "Repair + prophylaxis; fungal risk"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent vision loss", "Often (Merck)"],
["Loss of the eye", "Severe cases"],
["Poor outcome risk", "Light perception, diabetes, older age (EyeWiki)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Daily specialist review; repeat injection if worsening. Coagulase-negative staph: 84% reach 20/100 or better (EyeWiki).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Hypopyon", src: "images/hypopyon.jpg", mod: "Slit-lamp photograph", ctx: "Intraocular inflammation", loc: "Anterior chamber", find: "A creamy-white fluid level of pus settled at the bottom of the anterior chamber, red eye", interp: "Hypopyon is present in 85% of post-cataract endophthalmitis (EyeWiki) — after eye surgery or injury, refer the same day", by: "Imrankabirhossain", page: "https://commons.wikimedia.org/wiki/File:Hypopyon_1.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful red eye after surgery/injury", [F.e("Acuity, hypopyon, red reflex"), F.a, F.e("Same-day ophthalmologist"), F.a, F.d("Light perception only?"), F.a, F.b([["Yes", F.e("Vitrectomy + intravitreal antibiotics")], ["No", F.e("Tap and inject")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating with drops only", "Don't reach vitreous", "Intravitreal"],
["Calling it 'normal post-op'", "Delay", "Pain + hypopyon = urgent"],
["Steroids in fungal", "Contraindicated (Merck)", "Think fungal after plant injury"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism after cataract surgery?", "Coagulase-negative staphylococci (EyeWiki).")}
${qa("Intern/MO", "Intravitreal regimen?", "Vancomycin 1 mg + ceftazidime 2.25 mg (EyeWiki).")}
${qa("Specialist", "EVS indication for vitrectomy?", "Light perception vision (EyeWiki).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Endophthalmitis. May 2024. <a href="https://www.merckmanuals.com/professional/eye-disorders/uveitis-and-related-disorders/endophthalmitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American Academy of Ophthalmology EyeWiki. Endophthalmitis. Jun 2026. <a href="https://eyewiki.org/Endophthalmitis" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "May 2024"],
["EyeWiki", "<span class='pass'>Read directly</span>", "Jun 2026"],
["Intravitreal drugs", "<span class='pass'>2 sources</span>", "Drug names both; doses EyeWiki"],
["Calculator", "<span class='pass'>Tested</span>", "endoplan"]], "qc")}` }
]
});
