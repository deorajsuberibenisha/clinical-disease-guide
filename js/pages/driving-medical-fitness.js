/* Medical fitness to drive — NEW (batch N-166, 22 Dec 2026). Related: epilepsy-adult, syncope-adult, hypo-adult, dm-adult, stroke-adult, dementia-adult, osa-adult, narcolepsy, cataract, glaucoma, alcohol-adult, medical-certification, arrhythmia-adult. Sources (search summaries): Austroads Assessing Fitness to Drive (AFTD 2022): two standards — private and commercial, commercial stricter; vasovagal syncope with cause unlikely while driving = fit; other syncope → cardiovascular standards; seizures → seizure section; hypoglycaemia → diabetes section; blackouts of unknown cause assessed similarly to seizures; diabetes does not automatically remove eligibility — conditional licence with review; temporary vision impairment — advise not to drive. Specific intervals (first seizure ~6 months private, longer commercial; stroke 1 month; MI 2 weeks; insulin hypoglycaemia awareness; visual acuity 6/12) recalled from DVLA/Austroads, marked. Calculator: drivecheck. */
registerPage({
id: "driving-medical-fitness",
title: "Medical fitness to drive",
subtitle: "Doctors are often asked whether a patient may drive. Conditions that can cause sudden incapacity (seizures, syncope, hypoglycaemia, arrhythmia), impaired vision, cognitive decline, sleepiness or sedating drugs all matter. Commercial and heavy vehicle drivers have stricter standards. Advise the patient clearly, document it, and follow national licensing rules.",
age: "Adults, adolescent learners", specs: ["medicine","neuro","ph"],
keywords: ["fitness to drive","driving and medical conditions","driving after seizure","driving after stroke","driving diabetes hypoglycaemia","driving vision standard","commercial driver medical","driving licence medical","DVLA","Austroads"],
related: ["epilepsy-adult","syncope-adult","hypo-adult","dm-adult","stroke-adult","dementia-adult","osa-adult","narcolepsy","cataract","glaucoma","alcohol-adult","medical-certification","arrhythmia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Private and commercial standards differ, commercial stricter;${r(1)} vasovagal syncope with a cause unlikely while driving is compatible with driving;${r(2)} diabetes is not automatically disqualifying — conditional licence with review.${r(1)}</p>
<div class="glance">
<div><h4>Sudden loss</h4><p>Seizure, syncope, hypo.</p></div>
<div><h4>Vision</h4><p>Acuity, fields.</p></div>
<div><h4>Brain</h4><p>Dementia, stroke.</p></div>
<div><h4>Sleep</h4><p>OSA, narcolepsy.</p></div>
<div><h4>Drugs</h4><p>Sedatives, alcohol.</p></div>
<div><h4>Commercial</h4><p>Stricter.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Road Safety and Transport Authority (RSTA) licensing rules apply; medical certificates are issued by government health facilities ${LB.loc()}. Mountain roads, long distances and fatigue raise risk — advise rest breaks; heavy vehicle and taxi drivers need stricter review ${LB.loc()}. Where no national standard is specified, use international guidance (Austroads/DVLA) as a reference ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Medical conditions contribute to a minority of crashes, but advice must balance safety with independence ${LB.exp()}.</p>
` },

{ id: "patho", title: "Principles", html: `
<p>Assess function, not diagnosis alone; consider sudden incapacity risk and gradual impairment; document advice; patients are responsible for informing the licensing authority.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact non-driving periods vary between countries (Austroads, DVLA, US states).${r(1)}</p>
` },

{ id: "presentation", title: "Common conditions and usual advice (private car)", html: `
${tbl(["Condition", "Typical advice (check local rules)"], [["First unprovoked seizure", "No driving ~6 months (longer commercial)"],["Epilepsy", "Seizure-free ~12 months (sleep-only patterns may differ)"],["Vasovagal faint with clear trigger", "Usually fit"],["Unexplained syncope/blackout", "Treat like seizure until assessed"],["Insulin/sulfonylurea diabetes", "Hypo awareness, check glucose before driving; no severe hypo recently"],["Stroke/TIA", "No driving ~1 month; longer if deficits"],["MI/ACS, PCI", "~1–4 weeks depending on treatment"],["Visual acuity", "~6/12 binocular with glasses; adequate fields"],["Moderate dementia", "Usually unfit"],["OSA with sleepiness", "Not until treated"]])}
` },

{ id: "ddx", title: "Warning signs to ask about", html: `
<ul><li>Near-misses, getting lost on familiar routes, falling asleep at the wheel, new dents on the vehicle, family concern ${LB.exp()}.</li></ul>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>History of events, vision (Snellen, fields), cognition (MMSE/MoCA), mobility, medications, alcohol.</li><li>Occupational therapy driving assessment where available.</li></ul>
` },

{ id: "staging", title: "Driving fitness checker", html: `
<p>Tick conditions and licence type: the tool gives typical advice.</p>
<div class="calc" data-calc="drivecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain advice and reasons; document in notes; give written advice.</li><li>Optimise treatment (seizure control, OSA CPAP, hypoglycaemia education, cataract surgery).</li><li>Commercial drivers: refer for formal medical review.</li></ul>
` },

{ id: "drugs", title: "Drugs affecting driving", html: `
<p>${dr("diazepam")} and other benzodiazepines, opioids such as ${dr("tramadol")}, sedating antihistamines, antipsychotics, ${dr("gabapentin")}, insulin/sulfonylureas (hypoglycaemia); alcohol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older drivers: vision, cognition and polypharmacy review.</li><li>Young drivers with ADHD or epilepsy: treatment adherence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bus driver with first seizure", "No commercial driving; specialist review; long seizure-free period"],["Patient refuses to stop driving with dementia", "Explain, involve family, follow local reporting rules"],["Insulin user with recent severe hypo while driving", "Stop driving until stable and aware"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Crashes, injury, legal liability; loss of independence and employment if advice is excessive.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review fitness at each relevant visit; record changes in advice.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Can my patient drive?", [F.s("Condition, function, licence type"), F.a, F.d("Risk of sudden incapacity or major impairment?"), F.b([["Yes", F.e("Advise not to drive; treat; review; document")], ["No", F.e("Fit (with conditions); document")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not advising about driving", "Crashes, liability", "Ask about driving routinely"],["Same advice for commercial drivers", "Public risk", "Stricter standard"],["Not documenting", "Medico-legal risk", "Record advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name three causes of sudden incapacity while driving.", "Seizure, syncope, hypoglycaemia (also arrhythmia).")}
${qa("Intern/MO", "Who has stricter standards?", "Commercial/heavy vehicle drivers.")}
${qa("Specialist", "Unexplained blackout: driving advice?", "Treat similarly to seizure until cause established.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Austroads. Assessing Fitness to Drive — general guidance: impact of medical conditions (via search summary). <a href="https://austroads.gov.au/publications/assessing-fitness-to-drive/ap-g56/assessing-fitness-to-drive-general-guidance/impact-of-medical-conditions-on-driving" target="_blank" rel="noopener">Austroads</a></li>
<li id="ref-2">Austroads. Blackouts — medical standards for licensing (via search summary). <a href="https://austroads.gov.au/publications/assessing-fitness-to-drive/ap-g56/blackouts/medical-standards-for-licensing" target="_blank" rel="noopener">Austroads</a></li>
<li id="ref-3">Austroads. AFTD commercial drivers (via search summary). <a href="https://austroads.gov.au/__data/assets/pdf_file/0023/575222/AFTD_commercial_drivers.pdf" target="_blank" rel="noopener">Austroads</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Private vs commercial, syncope, diabetes principles", "<span class='warn'>Search summary</span>", "Austroads"],["Specific non-driving intervals", "<span class='warn'>Recalled</span>", "Marked — check local law"],["Calculator", "<span class='pass'>Tested</span>", "drivecheck"]], "qc")}
` }
]
});
