/* Vitamin A deficiency and xerophthalmia. NEW disease (batch N-9, 4 Dec 2026).
   Sources read directly: Bhutan Hospital IMNCI 2024 §12.3–12.4.6 (eye signs, doses day 1/2/14, corneal ulcer care) and persistent
   diarrhoea section; Bhutan IMNCI Chart Booklet 2025 (supplement 100,000 IU 6–12 months, 200,000 IU 12 months–5 years every 6 months;
   measles treatment schedule; mother 200,000 IU within 6 weeks of delivery); Bhutan NEML 2025 (retinol 200,000 units capsule);
   WHO VMNIS 2014 Xerophthalmia and night blindness (WHO/NMH/NHD/EPG/14.4: classification XN–XF, prevalence criteria, interview
   algorithm, night blindness responds in 1–2 days); WHO eLENA (6–59 month supplementation where VAD is a public-health problem;
   neonatal, 1–5 month and postpartum supplementation not recommended); Merck Manual Professional, Vitamin A deficiency (Jun 2026). */
registerPage({
id: "vitamin-a-eye",
title: "Vitamin A Deficiency & Xerophthalmia",
subtitle: "A preventable cause of childhood blindness and death. Night blindness comes first, then dry conjunctiva, Bitot spots, and finally a melting cornea. Give vitamin A on day 1, day 2 and day 14 — and treat every child with measles or severe malnutrition as at risk",
age: "Children & adults", specs: ["paeds", "eye", "ph", "medicine"],
keywords: ["vitamin A deficiency", "VAD", "xerophthalmia", "night blindness", "nyctalopia", "chicken eyes", "Bitot spot", "Bitot's spots", "conjunctival xerosis", "corneal xerosis", "keratomalacia", "corneal ulcer malnutrition", "retinol", "vitamin A supplementation", "measles vitamin A", "SAM eye signs", "corneal melting", "xerophthalmic fundus"],
related: ["sam-child", "measles", "diarrhoea-child", "redeye-child", "eye-injury", "nutrition-adult", "breastfeeding"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Vitamin A is needed for seeing in dim light, for healthy eyes and skin linings, and for fighting infection. When it runs low, children first cannot see at dusk, then the white of the eye dries and wrinkles, then the cornea melts — within days. Treatment is cheap and works fast if given early.</p>
<div class="glance">
<div><h4>Who is at risk</h4><p>Children with severe malnutrition, measles, persistent diarrhoea; poor diet; fat malabsorption or liver disease.</p></div>
<div><h4>Earliest sign</h4><p><b>Night blindness</b> — the child stumbles or will not play after dusk.</p></div>
<div><h4>Eye signs (WHO)</h4><p>XN night blindness → X1A conjunctival xerosis → X1B Bitot spots → X2 corneal xerosis → X3 ulcer/keratomalacia → XS scar.</p></div>
<div><h4>Treatment dose</h4><p>Under 6 months <b>50,000 IU</b> · 6–12 months <b>100,000 IU</b> · over 12 months <b>200,000 IU</b>, on <b>day 1, day 2 and day 14</b>.</p></div>
<div><h4>Cornea involved</h4><p>Emergency: vitamin A now, antibiotic eye drops, atropine, eye pad; examine gently — the eye can rupture.</p></div>
<div><h4>Prevention (Bhutan)</h4><p>Vitamin A every 6 months from 6 months of age, recorded in the MCH Handbook.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's IMNCI programme gives every child a dose of vitamin A every six months from 6 months of age (100,000 IU at 6–12 months; 200,000 IU from 12 months to 5 years) and records it in the MCH Handbook. Children with measles, severe malnutrition with eye signs, and persistent diarrhoea get treatment doses. Retinol 200,000 unit capsules are on the NEML 2025 (V category). The IMNCI chart booklet also advises 200,000 IU to the mother within 6 weeks of delivery if not yet given — note that WHO no longer recommends this (see Where guidance differs). ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "What it is and who gets it", html: `
<p>Xerophthalmia is the name for all the eye changes caused by vitamin A deficiency (WHO 2014).${r(4)} It is most common in pre-school children — night blindness peaks at 3–6 years — and also affects adolescents and pregnant and breastfeeding women. Deficiency also raises the risk of dying from measles and diarrhoea. In severe childhood deficiency, mortality can exceed 50% (Merck).${r(5)}</p>
${tbl(["Cause", "Examples"], [
["Low intake", "Rice- or maize-based diet with few vegetables, fruit, eggs, milk or liver; early weaning"],
["Increased need or loss", "Measles, diarrhoea, respiratory infection, worms, rapid growth"],
["Poor absorption or storage", "Coeliac disease, cystic fibrosis, pancreatic insufficiency, chronic diarrhoea, giardiasis, biliary obstruction, cirrhosis, bariatric surgery (Merck)"],
["Protein-energy malnutrition", "Both low intake and poor transport (low retinol-binding protein)"]])}
` },

{ id: "patho", title: "How it causes blindness", html: `
${F.chart("Vitamin A deficiency", [F.s("Low retinol in the blood"), F.a, F.s("Less rhodopsin in the retinal rods"), F.a, F.e("Night blindness (XN) — reverses in 1–2 days with vitamin A (WHO)"), F.a, F.s("Surface linings keratinise"), F.a, F.e("Dry conjunctiva (X1A) → Bitot spots (X1B)"), F.a, F.e("Dry, hazy cornea (X2)"), F.a, F.e("Ulcer / keratomalacia (X3A under ⅓ cornea, X3B ⅓ or more) → perforation → blindness")])}
<p>Prompt treatment usually saves full sight up to the stage of corneal xerosis (WHO 2014).${r(4)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan", "WHO", "This guide"], [
["<b>Vitamin A to the mother after delivery</b>", "200,000 IU within 6 weeks of delivery if not given (IMNCI Chart Booklet 2025)", "Postpartum supplementation <b>not recommended</b> — no reduction in illness or death of mother or infant (eLENA, 2023)", "Follow the national chart until it is revised; do not give it in pregnancy; record clearly"],
["Supplementing infants under 6 months", "Not routine (programme starts at 6 months)", "Neonatal and 1–5-month supplementation not recommended", "Agree — treat only for measles, SAM or eye signs"],
["Pregnancy", "Not covered in the documents read", "Only where VAD is a severe public-health problem (night blindness)", "Do not give high doses; Merck: no more than 10,000 IU a day"]])}
<p>Bhutan IMNCI;${r(1)}${r(2)} WHO eLENA;${r(3)} Merck.${r(5)}</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["WHO grade", "What you see"], [
["<b>XN</b> Night blindness", "Cannot see in dim light; child stays still or bumps into things at dusk; may have a local name ('chicken eyes')"],
["<b>X1A</b> Conjunctival xerosis", "Dry, dull, wrinkled conjunctiva that does not look wet"],
["<b>X1B</b> Bitot spots", "Foamy or cheesy whitish patches on the white of the eye, usually beside the cornea on the outer side"],
["<b>X2</b> Corneal xerosis", "Hazy, dull, dry cornea"],
["<b>X3A</b> Ulcer / keratomalacia under ⅓", "Punched-out ulcer or soft melting area"],
["<b>X3B</b> Ulcer / keratomalacia ⅓ or more", "Large melting cornea, may perforate"],
["<b>XS</b> Corneal scar", "Healed old disease (not active deficiency)"],
["<b>XF</b> Xerophthalmic fundus", "Small white dots in the retina"]])}
<p>Classification: WHO 2014 Box 1.${r(4)} Children with deficiency are often photophobic and keep their eyes shut; open the lids very gently to avoid corneal rupture (IMNCI).${r(1)} Other signs: dry scaly skin with follicular plugs, poor growth, repeated infections.</p>
<h3>Asking about night blindness (WHO)</h3>
<ol><li>Does your child have any problem seeing in the daytime?</li><li>Any problem seeing at night?</li><li>If yes, is it different from other children in your community?</li><li>Does your child have night blindness (use the local word)?</li></ol>
<h3>The typical patient</h3>
<p>Tashi, 3 years old, from a remote gewog, is admitted with severe wasting two weeks after measles. His mother says he has not been playing outside in the evening. He keeps his eyes closed; gently opened, both conjunctivae look dry and wrinkled, with a foamy white patch beside the left cornea and a hazy right cornea. <b>Xerophthalmia X2 with SAM</b>: he receives vitamin A 200,000 IU that day, the next day, and on day 14; chloramphenicol drops and atropine to the right eye with a pad; and SAM treatment. The cornea clears over two weeks.</p>
` },

{ id: "ddx", title: "Look-alikes", html: `
${tbl(["Condition", "How to tell"], [
["Pinguecula / pterygium", "Adults, yellowish fleshy growth, not foamy; no night blindness"],
["Conjunctivitis", "Red, wet, discharge; conjunctiva not dry"],
["Infective corneal ulcer", "Usually one eye, painful, red, often after injury; no xerosis — but treat as both if malnourished"],
["Other causes of night blindness", "Retinitis pigmentosa, high myopia, cataract, zinc deficiency, diabetic retinopathy (Merck)"],
["Measles keratitis / herpes", "Recent measles — and give vitamin A anyway"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diagnosis is clinical — <b>do not wait for a test</b> before treating.</li><li>Serum retinol (where available): normal 1–3 µmol/L (28–86 µg/dL); falls only late, and falls temporarily during infection (Merck).${r(5)} Night blindness begins below about 1.0 µmol/L, commonly below 0.7; xerophthalmia is more frequent below 0.35 µmol/L (WHO).${r(4)}</li><li>Response to treatment confirms it: night blindness improves in 1–2 days.</li><li>Look for the cause: weight and MUAC, stool examination, signs of liver disease or malabsorption in adults.</li></ul>
` },

{ id: "staging", title: "Vitamin A dose and plan", html: `
<p>Enter the age and findings for the dose and schedule.</p>
<div class="calc" data-calc="vitaplan"></div>
` },

{ id: "manage", title: "Treatment", html: `
<h3>1. Vitamin A — the same day</h3>
${tbl(["Age", "Dose (oral)", "Schedule"], [
["Under 6 months", "50,000 IU", "Day 1, day 2, day 14"],
["6–12 months", "100,000 IU", "Day 1, day 2, day 14"],
["Over 12 months and adults (not pregnant)", "200,000 IU", "Day 1, day 2, day 14"]])}
<p>Bhutan IMNCI 2024 §12.4 and Chart Booklet 2025; Merck (same doses and schedule).${r(1)}${r(2)}${r(5)} With a 200,000 IU capsule: cut the tip and squeeze — half the drops for 100,000 IU, a quarter for 50,000 IU.</p>
<h3>2. If the cornea is involved (X2, X3)</h3>
<ul><li>Chloramphenicol or ciprofloxacin eye drops 2–3-hourly, atropine 1% drops 3 times a day, for 7–10 days; cover with a saline-soaked pad and bandage (IMNCI).${r(1)}</li><li>Examine very gently; no pressure on the eye.</li><li>Refer to an ophthalmologist for X3 disease.</li></ul>
<h3>3. Treat the cause and associated illness</h3>
<ul><li>Severe acute malnutrition: full SAM protocol (F-75, antibiotics, micronutrients).</li><li>Measles, diarrhoea, worms (albendazole), respiratory infections.</li><li>Adults with malabsorption: treat the cause; Merck gives 60,000 IU daily for 2 days, then 4,500 IU daily, and intramuscular vitamin A if vomiting or malabsorption.${r(5)}</li></ul>
<h3>4. Diet</h3>
<p>Dark green leafy vegetables, yellow and orange fruit and vegetables (pumpkin, carrot, papaya, mango), eggs, milk, liver; cook with a little oil for better absorption (Merck).${r(5)}</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
[dr("vitamin_a", "Vitamin A (retinol)"), "Treatment and prevention", "NEML: 200,000 IU capsule"],
[dr("chloramphenicol_eye", "Chloramphenicol eye drops"), "Corneal xerosis / ulcer", "2–3-hourly"],
[dr("atropine", "Atropine"), "1% eye drops for corneal ulcer", "3 times a day (eye drops, not the injection)"],
[dr("albendazole"), "Deworming", "Programme from 15 months"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Measles</b>", "Every child with measles gets vitamin A day 1, day 2 (and day 14 if eye signs) — lowers deaths and complications"],
["<b>Severe acute malnutrition</b>", "Single dose to all unless given in the last month; day 1, 2 and 14 if eye signs (IMNCI)"],
["<b>Persistent diarrhoea</b>", "Single dose if not received (IMNCI)"],
["<b>Pregnancy</b>", "Avoid high doses (birth defects); no more than 10,000 IU a day (Merck). If a pregnant woman has active corneal disease, discuss with a specialist."],
["<b>Infants of mothers with HIV</b>", "Merck mentions 50,000 IU within 48 h of birth — not part of Bhutan or WHO routine; not adopted here"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Child had a programme dose 2 weeks ago, now has Bitot spots", "Still treat — give day 1, 2, 14 doses (treatment, not supplementation)"],
["Vomiting child", "Give the dose after antiemetic or repeat if vomited; IM vitamin A where available (Merck)"],
["Single Bitot spot in a well-nourished school child", "Old spots can persist; treat once, check diet; reassure if no other signs"],
["Mother refuses eye examination because the child cries", "Explain the risk of blindness; examine gently with a helper; give vitamin A regardless"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Corneal perforation, scarring and permanent blindness.</li><li>Higher death rate from measles, diarrhoea and pneumonia.</li><li>Overdose: bulging fontanelle, headache, vomiting, raised intracranial pressure — avoid repeated large doses beyond the schedule.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Check eyes on day 2 and day 14 when the doses are given.</li><li>Continue programme supplementation every 6 months to 5 years.</li><li>Growth monitoring and diet counselling.</li><li>Report clusters of night blindness or Bitot spots — WHO treats more than 1% night blindness or 0.5% Bitot spots in young children as a public-health problem.${r(4)}</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Bitot spot", src: "images/bitot-spot.jpg", mod: "Clinical photograph", ctx: "Child with vitamin A deficiency", loc: "Bulbar conjunctiva beside the cornea", find: "Foamy, whitish, dry patch on the white of the eye", interp: "X1B — treat with vitamin A day 1, 2 and 14", by: "CDC / Nutrition Program (PHIL)", page: "https://commons.wikimedia.org/wiki/File:Bitot.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child at risk (SAM, measles, diarrhoea, poor diet)", [F.s("Ask about night blindness; gently examine eyes"), F.a, F.d("Any eye signs?"), F.a, F.b([["No", F.ok("SAM/persistent diarrhoea: single dose unless given in last month; measles: day 1 and 2")], ["Yes", F.e("Vitamin A day 1, 2 and 14")]]), F.a, F.d("Cornea hazy, ulcer or melting?"), F.a, F.e("Antibiotic drops, atropine, pad; refer to eye specialist")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for serum retinol", "Cornea can melt in days", "Treat on clinical signs"],
["Forcing the eyelids open", "Corneal rupture", "Gentle examination with a retractor or helper"],
["Giving only one dose", "Relapse", "Day 1, day 2 and day 14"],
["Missing measles cases", "High mortality", "Vitamin A to every child with measles"],
["High doses in pregnancy", "Fetal harm", "No more than 10,000 IU daily"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the earliest symptom of vitamin A deficiency?", "Night blindness (XN).")}
${qa("Student", "Name the WHO xerophthalmia grades.", "XN, X1A, X1B, X2, X3A, X3B, XS, XF.")}
${qa("Intern/MO", "Dose and schedule for a 9-month-old with Bitot spots?", "100,000 IU orally on day 1, day 2 and day 14.")}
${qa("Intern/MO", "A child with SAM got vitamin A 3 weeks ago and has no eye signs. Give a dose?", "No — single dose only if not given in the last month (IMNCI).")}
${qa("Specialist", "What prevalence of night blindness defines a public-health problem?", "Over 1% in young children (WHO 2014; 1.0–4.9% moderate, 5% or more severe in 24–71 months).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness — Hospital edition, 2024: §12.3–12.4.6 and persistent diarrhoea.</li>
<li id="ref-2">Ministry of Health, Bhutan. IMNCI Chart Booklet 2025: vitamin A supplementation and treatment schedule; mother's health.</li>
<li id="ref-3">World Health Organization. e-Library of Evidence for Nutrition Actions (eLENA): vitamin A supplementation in children 6–59 months; neonatal; infants 1–5 months; postpartum women (updated 2023). <a href="https://www.who.int/tools/elena/interventions" target="_blank" rel="noopener">who.int/tools/elena</a></li>
<li id="ref-4">World Health Organization. Xerophthalmia and night blindness for the assessment of clinical vitamin A deficiency in individuals and populations. VMNIS. WHO/NMH/NHD/EPG/14.4. Geneva: WHO; 2014. <a href="https://iris.who.int/handle/10665/133705" target="_blank" rel="noopener">iris.who.int</a></li>
<li id="ref-5">Johnson LE. Vitamin A deficiency. Merck Manual Professional Version; reviewed Jun 2026. <a href="https://www.merckmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-a-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025: retinol 200,000 units capsule.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Treatment doses (age bands, day 1/2/14)", "<span class='pass'>Two sources</span>", "Bhutan IMNCI 2024 and Merck"],
["Corneal care (drops, atropine, pad)", "<span class='pass'>Read directly</span>", "IMNCI 2024 only"],
["Classification XN–XF, prevalence criteria", "<span class='pass'>Read directly</span>", "WHO 2014"],
["Postpartum maternal dose", "<span class='pass'>Conflict shown</span>", "Bhutan chart vs WHO eLENA"],
["Adult malabsorption regimen", "<span class='unv'>Not read</span>", "Merck only — second source not read"],
["Capsule splitting for 50,000/100,000 IU", "<span class='unv'>Not read</span>", "Common practice; not in sources read"],
["Calculator", "<span class='pass'>Tested</span>", "vitaplan"]], "qc")}` }
]
});
