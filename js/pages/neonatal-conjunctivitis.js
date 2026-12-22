/* Neonatal conjunctivitis (ophthalmia neonatorum) — NEW (batch N-145, 22 Dec 2026). Related: redeye-child, neolocal-child, nasolacrimal-duct-obstruction, sti-adult, syphilis, neosepsis-child, antenatal-care, vaginal-discharge-approach. Sources (search summaries): CDC STI Treatment Guidelines 2021 — gonococcal infections among neonates: ceftriaxone 25–50 mg/kg IV/IM single dose (max 250 mg), single dose adequate, topical alone inadequate, caution in hyperbilirubinaemia/preterm; cefotaxime 100 mg/kg if IV calcium; MSD Manual: gonococcal 2–5 days, chlamydial 5–12 days; chlamydia — erythromycin 12.5 mg/kg 6-hourly 14 days or azithromycin 20 mg/kg daily 3 days (~80% efficacy, may need second course); UCSF prefers azithromycin (less pyloric stenosis); AAP erythromycin ointment shortage; MSF ceftriaxone 50 mg/kg IM single dose. Chemical/HSV timing and local prophylaxis recalled, marked. Calculator: ophneo. */
registerPage({
id: "neonatal-conjunctivitis",
title: "Neonatal conjunctivitis (ophthalmia neonatorum)",
subtitle: "Red, discharging eyes in the first 4 weeks. Timing points to the cause: chemical (day 1), gonococcal (days 2–5, severe, can perforate the cornea), chlamydial (days 5–12). Gonococcal infection needs a single dose of ceftriaxone and eye irrigation; chlamydia needs oral azithromycin or erythromycin; parents need testing and treatment.",
age: "Newborns (0–28 days)", specs: ["neo","eye","paeds","id"],
keywords: ["ophthalmia neonatorum","neonatal conjunctivitis","gonococcal conjunctivitis newborn","chlamydial conjunctivitis newborn","sticky eye newborn","eye prophylaxis at birth"],
related:["redeye-child","neolocal-child","nasolacrimal-duct-obstruction","sti-adult","neosepsis-child","antenatal-care","vaginal-discharge-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gonococcal: days 2–5, severe, purulent — <b>ceftriaxone single dose</b> (25–50 mg/kg, max 250 mg) plus saline irrigation.${r(1)} Chlamydial: days 5–12 — oral azithromycin 3 days or erythromycin 14 days.${r(2,3)}</p>
<div class="glance">
<div><h4>Day 1</h4><p>Chemical.</p></div>
<div><h4>Days 2–5</h4><p>Gonococcus.</p></div>
<div><h4>Days 5–12</h4><p>Chlamydia.</p></div>
<div><h4>Gram stain</h4><p>+ culture/NAAT.</p></div>
<div><h4>Ceftriaxone</h4><p>Single dose.</p></div>
<div><h4>Parents</h4><p>Test, treat.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Eye prophylaxis at birth (tetracycline or erythromycin ointment) is part of newborn care in Bhutan ${LB.loc()}. Gonorrhoea and chlamydia testing (NAAT) is available at JDWNRH and regional laboratories; Gram stain can be done at district level ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes by timing", html: `
${tbl(["Cause", "Usual onset", "Features"], [["Chemical (prophylaxis)", "First 24 h", "Mild, settles in 48 h"],["Neisseria gonorrhoeae", "2–5 days", "Hyperacute, copious pus, lid swelling; corneal ulcer/perforation"],["Chlamydia trachomatis", "5–12 days", "Moderate, watery then purulent; may have pneumonia at 4–12 weeks"],["Other bacteria (staph, strep, Haemophilus, Pseudomonas)", "5–14 days", "Variable; Pseudomonas in preterm — severe"],["Herpes simplex", "1–2 weeks", "Vesicles, keratitis; risk of disseminated disease"]])}
<p>Gonococcal/chlamydial timing per MSD Manual;${r(2)} others ${LB.exp("RECALLED")}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Infection acquired passing through an infected birth canal; gonococcus can penetrate an intact cornea.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CDC caps ceftriaxone at 250 mg;${r(1)} MSF uses 50 mg/kg IM single dose.${r(4)} Azithromycin is preferred to erythromycin by some (less pyloric stenosis), though neonatal data are limited.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Red eyes, lid swelling, discharge (watery to copious pus).</li><li>Systemic signs: fever, poor feeding (sepsis, disseminated gonococcal infection), cough/tachypnoea (chlamydial pneumonia), vesicles (HSV).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["White eye, watery/sticky", "Nasolacrimal duct obstruction"],["Cloudy enlarged cornea", "Congenital glaucoma"],["Vesicles, lethargy", "HSV — IV aciclovir"],["Swelling of lids, fever", "Preseptal/orbital cellulitis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Conjunctival swab: Gram stain (Gram-negative intracellular diplococci), culture with sensitivity; chlamydia and gonorrhoea NAAT.</li><li>Unwell baby: blood culture, consider LP (disseminated gonococcal infection).</li><li>HSV PCR if vesicles or keratitis.</li><li>Test mother (and partner) for gonorrhoea, chlamydia, syphilis, HIV.</li></ul>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Enter day of onset and findings: the tool suggests the cause and treatment (CDC 2021 doses).</p>
<div class="calc" data-calc="ophneo"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Gonococcal (suspected or confirmed): admit; ceftriaxone 25–50 mg/kg IV/IM single dose (max 250 mg); hourly saline irrigation until discharge clears; topical treatment alone is inadequate; ophthalmology review.${r(1)}</li><li>Chlamydial: azithromycin 20 mg/kg orally once daily for 3 days, or erythromycin 12.5 mg/kg 6-hourly for 14 days; may need a second course.${r(2,3)}</li><li>Other bacterial (mild): clean, topical antibiotic.</li><li>HSV: IV aciclovir and ophthalmology.</li><li>Treat mother and partner; notify per local STI rules.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ceftriaxone")} (avoid with IV calcium; caution with jaundice/preterm — cefotaxime alternative);${r(1)} ${dr("azithromycin")}; ${dr("chloramphenicol_eye")} for mild non-gonococcal; ${dr("aciclovir")} for HSV.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Baby of a mother with untreated gonorrhoea: give ceftriaxone single dose prophylactically even if well.${r(5)}</li><li>Preterm/jaundiced: ceftriaxone caution — cefotaxime.${r(1)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 3, eyes swollen shut, pus wells out", "Gonococcal until proven otherwise — Gram stain, ceftriaxone, irrigation"],["Day 9, moderate discharge, well", "Chlamydia NAAT, oral azithromycin, treat parents"],["Day 1 mild redness after prophylaxis", "Chemical — observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Corneal ulceration, perforation and blindness (gonococcal); chlamydial pneumonia; disseminated gonococcal infection (arthritis, meningitis, sepsis).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology review for gonococcal cases; watch for cough at 4–12 weeks after chlamydial conjunctivitis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red discharging eye, first 28 days", [F.s("Gram stain, culture, NAAT"), F.a, F.d("Onset 2–5 days, purulent, or Gram-negative diplococci?"), F.b([["Yes", F.e("Admit, ceftriaxone single dose, irrigation, eye review")], ["No", F.e("Days 5–12: chlamydia — oral azithromycin/erythromycin; treat parents")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Topical drops alone for gonococcus", "Corneal perforation", "Systemic ceftriaxone"],["Not treating parents", "Reinfection", "Test and treat both"],["Ceftriaxone with IV calcium", "Precipitation", "Cefotaxime"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical onset of gonococcal ophthalmia?", "2–5 days after birth.")}
${qa("Intern/MO", "Gonococcal treatment?", "Ceftriaxone 25–50 mg/kg IV/IM single dose, max 250 mg, plus irrigation.")}
${qa("Specialist", "Why systemic treatment for chlamydia?", "Nasopharyngeal carriage and pneumonia risk; topical alone fails.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Sexually Transmitted Infections Treatment Guidelines 2021: Gonococcal infections among neonates (via search summary). <a href="https://www.cdc.gov/std/treatment-guidelines/gonorrhea-neonates.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Neonatal conjunctivitis. MSD Manual Professional (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/infections-in-neonates/neonatal-conjunctivitis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">UCSF IDMP neonatal infection guideline (via search summary). <a href="https://idmp.ucsf.edu/node/13351" target="_blank" rel="noopener">UCSF</a></li>
<li id="ref-4">MSF Clinical Guidelines: Neonatal conjunctivitis (via search summary). <a href="https://medicalguidelines.msf.org/en/viewport/CG/english/neonatal-conjunctivitis-16689727.html" target="_blank" rel="noopener">MSF</a></li>
<li id="ref-5">AAP. Drug shortages: erythromycin ointment (via search summary). <a href="https://www.aap.org/en/pages/drug-shortages/drug-shortages-erythromycin-ointment" target="_blank" rel="noopener">AAP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CDC 2021 doses", "<span class='warn'>Search summary</span>", "Ceftriaxone"],["Chemical/HSV timing, local prophylaxis", "<span class='warn'>Recalled/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ophneo"]], "qc")}
` }
]
});
