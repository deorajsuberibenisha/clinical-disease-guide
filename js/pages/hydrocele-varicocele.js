/* Hydrocele and varicocele (painless scrotal swellings) — children and adults. NEW page (batch N-11, 4 Dec 2026).
   Sources read directly: EAU Guidelines on Paediatric Urology 2026 §7 Hydrocele and §11 Varicocele in children and adolescents (uroweb.org);
   EAU Guidelines on Sexual and Reproductive Health — Male infertility, varicocele recommendations (uroweb.org);
   Merck Manual Professional — Painless Scrotal Mass (Maddukuri, Sept 2024) and Testicular and Scrotal Anomalies (congenital hydrocele).
   Bhutan STG 2024 and NEML 2025 have no hydrocele/varicocele content; management is surgical. */
registerPage({
id: "hydrocele-varicocele",
title: "Hydrocele and Varicocele",
subtitle: "A smooth, painless scrotal swelling that lights up with a torch is a hydrocele; a soft 'bag of worms' above the testis that fills on standing is a varicocele. Most infant hydroceles disappear by 1 year. Any solid lump of the testis, a right-sided or non-emptying varicocele, or a hydrocele hiding the testis needs ultrasound",
age: "Adults & children", specs: ["uro", "surg", "paeds"],
keywords: ["hydrocele", "communicating hydrocele", "hydrocele of the cord", "congenital hydrocele", "processus vaginalis", "varicocele", "bag of worms", "pampiniform plexus", "scrotal swelling", "painless scrotal mass", "transillumination", "spermatocele", "epididymal cyst", "male infertility", "small testis", "Jaboulay", "Lord's procedure", "varicocelectomy", "testicular cancer"],
related: ["hernia-adult","epididymo-orchitis","sti-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The commonest painless scrotal swellings are <b>hydrocele</b>, <b>inguinal hernia</b> and <b>varicocele</b> (varicocele in up to 20% of adult men) (Merck). Testicular cancer is rare but is the most common solid cancer in men under 40 and must not be missed.</p>
<div class="glance">
<div><h4>Hydrocele</h4><p>Fluid around the testis. Smooth, can get above it, <b>transilluminates</b>. Infants: observe for 12 months — 92% resolve before 1 year (EAU).</p></div>
<div><h4>Varicocele</h4><p>Dilated veins above the testis, left side in 78–93%, felt standing, empties lying down (EAU).</p></div>
<div><h4>Red flags</h4><p>Solid mass of the testis; mass that does not transilluminate; hydrocele hiding the testis in an adult; right-sided or non-emptying varicocele (Merck).</p></div>
<div><h4>Ultrasound</h4><p>When the testis cannot be felt, the mass is solid, or the cause of an adult hydrocele is unclear (Merck, EAU).</p></div>
<div><h4>Operate</h4><p>Hydrocele persisting after 1–2 years, hernia, large/symptomatic adult hydrocele. Varicocele with a small testis (difference over 2 mL or 20%) or infertility with abnormal semen (EAU).</p></div>
<div><h4>Never</h4><p>Sclerosants in children's hydroceles (chemical peritonitis) (EAU).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 and NEML 2025 have no hydrocele or varicocele sections; repair is done by general surgeons at district and referral hospitals and paediatric surgery at JDWNRH. Scrotal ultrasound is available at regional and referral hospitals. Lymphatic filariasis is a cause of adult hydrocele in South Asia. WHO's 2024 report does not name Bhutan, but no survey was found, so do not rule it out by address: ask about time spent in endemic areas of India. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Telling scrotal swellings apart", html: `
${tbl(["Swelling", "Can you get above it?", "Transilluminates?", "Testis felt separately?", "Other clue"], [
["Hydrocele", "Yes", "Yes", "Often not (surrounded by fluid)", "Communicating type changes size during the day (EAU)"],
["Inguinal hernia", "No", "No (unless fluid-filled bowel in infants)", "Yes", "Cough impulse, reducible, bowel sounds"],
["Varicocele", "Yes", "No", "Yes, below it", "Bag of worms; fills standing and with Valsalva; empties lying (Merck)"],
["Epididymal cyst / spermatocele", "Yes", "Yes", "Yes, separate, above and behind", "Smooth cyst at the top of the testis"],
["Testicular tumour", "Yes", "No", "Mass is part of the testis", "Hard, heavy, painless (Merck red flag)"],
["Scrotal oedema", "Yes", "Yes", "Yes", "Both sides, pitting, heart/liver/kidney disease"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Two mechanisms", [F.b([["Hydrocele", F.s("Processus vaginalis fails to close (congenital, communicating) or fluid made faster than absorbed (acquired: trauma, epididymitis, torsion, tumour, after varicocele surgery)")], ["Varicocele", F.s("Valves fail in the testicular vein; left vein drains at a right angle into the left renal vein → reflux into the pampiniform plexus")]]), F.a, F.b([["Hydrocele", F.ok("Fluid between layers of tunica vaginalis; testis usually unharmed (EAU)")], ["Varicocele", F.e("Heat and stress on the testis → smaller testis, poorer sperm in some (EAU)")]])])}
<p>EAU: about 80–94% of newborns still have a patent processus vaginalis; 70% of boys with grade II–III varicocele have left testicular volume loss; about 20% of adolescents with varicocele later have fertility problems.${r(1)}${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "EAU Paediatric 2026", "EAU Sexual & Reproductive Health", "Merck", "This guide"], [
["Infant hydrocele surgery", "Observe at least 12 months", "—", "Repair if persists after 12 months or enlarges", "Observe to 1–2 years unless hernia/testis concern"],
["Adolescent varicocele surgery", "Offer if persistent small testis (over 2 mL or 20%)", "Same, confirmed on 2 visits 6 months apart; risk of over-treatment", "—", "Measure twice, 6 months apart"],
["Adult varicocele", "—", "Treat if infertile with clinical varicocele + abnormal semen; not if semen normal or subclinical", "Clinical diagnosis", "EAU adult criteria"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li><b>Congenital hydrocele:</b> painless swelling of one or both sides of the scrotum in a baby; a communicating hydrocele is smaller in the morning and larger after activity or crying (EAU).</li><li><b>Hydrocele of the cord:</b> smooth oval swelling along the cord above the testis.</li><li><b>Adult hydrocele:</b> slowly enlarging, heavy, dragging scrotum; testis may be impalpable. Look for the cause (epididymitis, trauma, tumour) (Merck).</li><li><b>Varicocele:</b> usually painless; sometimes dull ache or heaviness after standing; visible or palpable veins above the left testis; smaller left testis; may present with infertility (Merck, EAU).</li></ul>
${tbl(["Varicocele grade (EAU)", "Finding"], [["I", "Felt only during Valsalva"], ["II", "Felt without Valsalva"], ["III", "Visible from a distance"]])}
<h3>The typical patient</h3>
<p>Tashi, 15, noticed a soft lump above his left testis. Standing, it feels like a bag of worms and gets bigger when he coughs; lying down it empties. The testes measure 15 mL (right) and 11 mL (left) with an orchidometer — a 27% difference. <b>Left varicocele, grade II, with a small testis</b>. Ultrasound confirms reflux and the volume difference; a repeat 6 months later is the same, and he is offered lymphatic-sparing varicocelectomy.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Testicular cancer", "Solid mass of the testis, does not transilluminate; secondary hydrocele can hide it (Merck)"],
["Incarcerated hernia", "Non-reducible, cannot get above it, vomiting (Merck red flag)"],
["Retroperitoneal mass / IVC obstruction", "Varicocele on the right alone, or not emptying lying down; prepubertal boy with varicocele (Merck, EAU)"],
["Torsion with reactive hydrocele", "Pain — see Epididymo-orchitis page"],
["Filarial hydrocele / lymphoedema", "Thick scrotal skin, chronic, endemic area exposure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Examine standing and lying; check you can get above the swelling; transilluminate with a bright torch (EAU, Merck).</li><li><b>Scrotal ultrasound (with Doppler)</b>: if the testis cannot be felt, the mass may be solid, any doubt about the swelling, adult hydrocele (to find the cause), abdominoscrotal hydrocele (EAU strong; Merck).</li><li>Varicocele: ultrasound standing and with Valsalva; measure both testes (orchidometer or ultrasound) (EAU strong).</li><li><b>Abdominal ultrasound</b> in every prepubertal boy with varicocele and every isolated right varicocele (EAU strong).</li><li>Semen analysis in adults with infertility; in older adolescents only if surgery is being considered.</li><li>Solid testicular mass: AFP, β-hCG, LDH and urgent urology referral (Merck).</li></ul>
` },

{ id: "staging", title: "Scrotal swelling planner", html: `
<p>Enter the findings and testis volumes; the planner suggests the likely diagnosis, red flags and whether surgery is indicated (EAU 2026, Merck).</p>
<div class="calc" data-calc="scrotswcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Hydrocele in infants and children (EAU 2026)</h3>
<ul><li><b>Observe</b> at least until 12 months — most resolve (92% under 1 year, 43% after 3 years).</li><li>Early surgery if an inguinal hernia or testicular problem is suspected.</li><li>Surgery for persistent or enlarging hydrocele: inguinal approach, ligation of the patent processus vaginalis at the internal ring.</li><li><b>Never aspirate or inject sclerosants</b> in children (chemical peritonitis).</li></ul>
<h3>2. Acquired (non-communicating) hydrocele</h3>
<ul><li>Child: expectant management 6–9 months — about 75% resolve (EAU).</li><li>Adult: ultrasound to find the cause; operate (scrotal excision/eversion of the sac) if large, uncomfortable or enlarging. Aspiration alone refills and risks infection ${LB.exp()}.</li></ul>
<h3>3. Varicocele</h3>
<ul><li>Small, symptom-free, equal testes: reassure; review testis size yearly through puberty.</li><li><b>Adolescents:</b> offer surgery if the testis stays smaller by more than 2 mL or 20%, confirmed on two visits 6 months apart (EAU strong). Consider for pain, bilateral palpable varicocele, abnormal semen in older teens, or cosmetic concern (EAU weak).</li><li><b>Adult men:</b> treat only if infertile with a clinical varicocele, abnormal semen and otherwise unexplained infertility; <b>do not treat</b> with normal semen or a subclinical varicocele (EAU strong).</li><li>Technique: microsurgical (or magnified) lymphatic-sparing ligation to prevent post-operative hydrocele (up to 40% without lymphatic sparing) (EAU); embolisation where available.</li><li>Ache: scrotal support, paracetamol or ibuprofen.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Use"], [
[dr("paracetamol"), "Adult 1 g 6-hourly (max 4 g/day); child 15 mg/kg 6-hourly", "Ache, after surgery"],
[dr("ibuprofen"), "Adult 400 mg 8-hourly with food; child 10 mg/kg 8-hourly (over 3 months)", "Ache, after surgery"],
["Lidocaine, plain", "Local/cord block for adult hydrocele surgery: max 3 mg/kg, never above 200 mg in total" + r(6) + ". 60 kg: 180 mg = 9 mL of 2% or 18 mL of 1%. 80 kg: 200 mg = 10 mL of 2% or 20 mL of 1%", "Surgery"]])}
<p>No medicine treats hydrocele or varicocele; treatment is observation or surgery (EAU, Merck).${r(1)}${r(4)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Newborns and infants</b>", "Observe hydrocele; examine for hernia and undescended testis"],
["<b>Prepubertal boys</b>", "Varicocele is unusual under 10 years — abdominal ultrasound for a mass (EAU)"],
["<b>Adolescents</b>", "Measure testes; repeat in 6 months before surgery"],
["<b>Infertile men</b>", "Semen analysis; treat only clinical varicocele with abnormal semen (EAU)"],
["<b>Older men</b>", "New hydrocele: ultrasound to exclude tumour or epididymitis"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Parents want surgery for a 4-month-old's hydrocele", "Explain 92% resolve by 1 year; operate early only if hernia"],
["Hydrocele so tense the testis cannot be felt in a 30-year-old", "Ultrasound before surgery to exclude a tumour"],
["Right-sided varicocele only", "Abdominal ultrasound for a mass/IVC obstruction (EAU, Merck)"],
["Varicocele that does not empty lying down", "Same — retroperitoneal compression until proven otherwise"],
["Man asks for varicocele surgery to 'improve fertility' with normal semen", "Not indicated (EAU strong)"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Hydrocele: discomfort, skin problems from size; infected hydrocele (pyocele); missed underlying tumour.</li><li>Varicocele: smaller testis, reduced sperm quality, infertility in about 20% (EAU).</li><li>After surgery: haematoma, infection, recurrence, post-varicocelectomy hydrocele, testicular injury (rare in expert hands) (EAU).</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Infant hydrocele: review at 6 and 12 months; refer if persists after 12–24 months or a hernia appears.</li><li>Adolescent varicocele: testis volumes every 6–12 months until adult; semen analysis in late adolescence if surgery considered.</li><li>After surgery: wound check at 1 week; scrotal ultrasound if swelling recurs.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image available yet; describe findings from the sections above.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painless scrotal swelling", [F.d("Can you get above it?"), F.a, F.b([["No", F.e("Inguinal hernia — surgical referral (urgent if irreducible)")], ["Yes", F.d("Transilluminates?")]]), F.a, F.b([["Yes", F.s("Hydrocele or cyst → infant: observe 12 months; adult: ultrasound for cause")], ["No", F.d("Bag of worms that empties lying down?")]]), F.a, F.b([["Yes", F.s("Varicocele → measure testes; right-sided or non-emptying → abdominal US")], ["No / solid testis mass", F.e("Suspect tumour → ultrasound, AFP, β-hCG, LDH, urgent urology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Operating on infant hydroceles early", "Unneeded anaesthesia", "Observe 12 months (EAU)"],
["Aspirating a child's hydrocele", "Infection, peritonitis, refills", "Inguinal repair only"],
["Missing a tumour behind a hydrocele", "Delayed cancer treatment", "Ultrasound adult hydroceles"],
["Ignoring a right-sided varicocele", "Missed renal/retroperitoneal tumour", "Abdominal ultrasound"],
["Operating on every varicocele", "Over-treatment", "Small testis or infertility criteria (EAU)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How do you separate a hydrocele from a hernia?", "You can get above a hydrocele and it transilluminates; a hernia extends into the groin and has a cough impulse.")}
${qa("Student", "Why is varicocele usually on the left?", "The left testicular vein drains at a right angle into the left renal vein, favouring reflux.")}
${qa("Intern/MO", "When should an infant hydrocele be repaired?", "If it persists beyond about 12 months, enlarges, or a hernia/testicular problem is suspected (EAU).")}
${qa("Intern/MO", "Which varicoceles need an abdominal ultrasound?", "All in prepubertal boys and every isolated right-sided varicocele (EAU); also those that do not empty lying down (Merck).")}
${qa("Specialist", "Adolescent varicocele indication for surgery?", "Persistent testicular size difference over 2 mL or 20%, confirmed on two visits 6 months apart.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">European Association of Urology. Guidelines on Paediatric Urology 2026 — Chapter 7 Hydrocele. <a href="https://uroweb.org/guidelines/paediatric-urology/chapter/hydrocele" target="_blank" rel="noopener">uroweb.org</a></li>
<li id="ref-2">European Association of Urology. Guidelines on Paediatric Urology 2026 — Chapter 11 Varicocele in children and adolescents. <a href="https://uroweb.org/guidelines/paediatric-urology/chapter/varicocele-in-children-and-adolescents" target="_blank" rel="noopener">uroweb.org</a></li>
<li id="ref-3">European Association of Urology. Guidelines on Sexual and Reproductive Health — Male infertility (varicocele recommendations). <a href="https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/male-infertility" target="_blank" rel="noopener">uroweb.org</a></li>
<li id="ref-4">Maddukuri G. Painless Scrotal Mass. Merck Manual Professional Version. Full review September 2024. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/symptoms-of-genitourinary-disorders/painless-scrotal-mass" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">Merck Manual Professional Version. Testicular and Scrotal Anomalies (congenital hydrocele). <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-anomalies-of-the-kidney-and-urinary-tract/testicular-and-scrotal-anomalies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (plain lignocaine: at most 200 mg) and 2016 edition (3 mg/kg plain).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["EAU Paediatric 2026 hydrocele + varicocele", "<span class='pass'>Read directly</span>", "Resolution rates, recommendations, grades, surgery criteria"],
["EAU Sexual & Reproductive Health", "<span class='pass'>Read directly</span>", "Adult varicocele recommendations"],
["Merck painless scrotal mass + congenital hydrocele", "<span class='pass'>Read directly</span>", "Differential table, red flags, tumour markers"],
["Surgery criteria (two sources)", "<span class='pass'>Checked</span>", "EAU Paediatric and EAU SRH agree on > 2 mL / 20%; EAU and Merck on 12-month infant observation"],
["Bhutan STG / NEML", "<span class='unv'>Not read</span>", "No relevant sections exist"],
["Adult aspiration advice", "<span class='unv'>Expert opinion</span>", "Marked"],
["Images", "<span class='pass'>Checked</span>", "CC0; CC BY-SA 4.0"],
["Calculator", "<span class='pass'>Tested</span>", "scrotalswell"]], "qc")}` }
]
});
