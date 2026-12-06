/* Trisomy 18 (Edwards syndrome) and trisomy 13 (Patau syndrome). NEW disease (batch N-57, 6 Dec 2026).
   Sources read: Bhutan STG 2024 and NEML 2025 — no section on trisomy 13/18 (searched "trisomy", "Edwards", "Patau"); Down syndrome
   and antenatal care pages of this guide used for local context. Merck Manual Professional, Trisomy 18 and Trisomy 13 (Sept 2025:
   prevalence 4.1 and 1.7 per 10,000 pregnancies; > 95% complete trisomy 18, ~80% complete trisomy 13; maternal age; female:male 3:1
   in T18; clinical features; NIPS less accurate than for T21 — confirm by CVS/amniocentesis karyotype, FISH or microarray, or
   postnatal blood; CVS result may be confined placental mosaicism; treatment supportive — palliative and life-prolonging options
   tailored to family; Kepple 2021 surveillance protocol table; > 50% die in first week, < 10% survive first year; T13: holoprosencephaly,
   cleft lip/palate, microphthalmia, coloboma, polydactyly, scalp defects, 57–80% heart defects, apnoea; ~10% survive first year).
   Cereda A, Carey JC. The trisomy 18 syndrome. Orphanet J Rare Dis 2012;7:81 doi:10.1186/1750-1172-7-81 (read on Springer Link:
   liveborn 1/6,000–1/8,000, overall 1/2,500–1/2,600; median survival 3–14.5 days; 1 week 40–60%, 1 year 5–10%; "lethal" label is
   inaccurate; causes of death central apnoea, heart failure, respiratory insufficiency, upper airway obstruction; 80–100% heart
   defects; 82–91% survive cardiac surgery in recent series; feeding problems consistent; recurrence ~1%; committed primary care
   practitioner and palliative team). No medicine doses are given for these conditions. */
registerPage({
id: "trisomy-13-18",
title: "Trisomy 18 (Edwards) & Trisomy 13 (Patau)",
subtitle: "Two serious chromosome conditions in which a baby has an extra chromosome 18 or 13. Most are found on pregnancy scans; babies are small, have heart and other birth defects and severe developmental disability, and many die in the first weeks. Some live for years. Care is planned with the family: comfort, life-prolonging treatment, or a mix.",
age: "Fetus and newborn; some children and adults", specs: ["paeds", "neo", "obg"],
keywords: ["trisomy 18", "Edwards syndrome", "trisomy 13", "Patau syndrome", "chromosome abnormality", "clenched fist overlapping fingers", "rocker-bottom feet", "holoprosencephaly", "cleft lip palate polydactyly", "NIPT", "amniocentesis", "karyotype", "perinatal palliative care", "life-limiting condition"],
related: ["down-child", "sex-chromosome-disorders", "microdeletion-syndromes", "antenatal-care", "chd-child", "palliative-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Trisomy 18 and trisomy 13 are the second and third commonest autosomal trisomies after Down syndrome; both cause multiple birth defects and high early mortality (Merck; Cereda 2012).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>How common</h4><p>T18 about 4.1 and T13 about 1.7 per 10,000 pregnancies (Merck).</p></div>
<div><h4>Spot T18</h4><p>Small baby, clenched fists with overlapping fingers, rocker-bottom feet, short sternum, heart defect.</p></div>
<div><h4>Spot T13</h4><p>Cleft lip/palate, small or absent eyes, extra fingers, scalp defects, holoprosencephaly.</p></div>
<div><h4>Confirm</h4><p>Karyotype (± FISH or microarray) — never a screening result alone.</p></div>
<div><h4>Survival</h4><p>About half of T18 babies live > 1 week; 5–10% reach 1 year (Cereda 2012).</p></div>
<div><h4>Plan</h4><p>Shared decision with the family; palliative team; surveillance if the child lives.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers trisomy 13 or 18. Karyotyping is a referral test; many cases will be suspected first on the anomaly scan at the national or regional referral hospital. Plan delivery place, newborn care and family support before birth when the diagnosis is known. Palliative care principles in this guide apply.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Trisomy 18 (Edwards)", "Trisomy 13 (Patau)"], [
["Frequency (pregnancies)", "≈ 4.1 / 10,000 (Merck)", "≈ 1.7 / 10,000 (Merck)"],
["Liveborn", "≈ 1 in 6,000–8,000 (Cereda 2012)", "Lower — many fetal losses"],
["Genetics", "> 95% complete trisomy; rarely translocation or mosaic", "≈ 80% complete trisomy; rest translocation or mosaic"],
["Sex ratio", "Female:male 3:1 (Merck)", "—"],
["Maternal age", "Risk rises with age; extra chromosome usually maternal", "Same"],
["1-year survival", "5–10% (Cereda 2012); < 10% (Merck)", "≈ 10% (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Extra chromosome", [F.s("Nondisjunction in egg (usually) — rarely translocation"), F.a, F.e("Three copies of chromosome 18 or 13 in every cell (or some cells in mosaic)"), F.a, F.e("Abnormal development of brain, face, heart, kidneys, limbs"), F.a, F.b([["Fetus", F.e("Growth restriction, polyhydramnios, miscarriage, stillbirth")], ["Newborn", F.e("Apnoea, feeding failure, heart failure")]])])}
<p>Mosaic forms (only some cells affected) are usually milder; a CVS result may reflect placenta-only mosaicism (Merck).${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "View A", "View B", "This guide"], [
["Intensive treatment", "Comfort care only (traditional US/Europe view, Cereda 2012)", "Selected life-prolonging care incl. heart surgery (82–91% survive surgery)", "Decide with the family; both are legitimate (Merck)"],
["\"Lethal\" label", "Common in older texts", "Inaccurate and misleading (Cereda 2012)", "Do not use 'lethal'; say 'life-limiting'"],
["Screening test", "NIPS widely used", "Lower accuracy for T18/T13 than T21 (Merck)", "Confirm by invasive or postnatal karyotype"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Area", "Trisomy 18 (Merck; Cereda 2012)", "Trisomy 13 (Merck)"], [
["Pregnancy", "Polyhydramnios, small placenta, single umbilical artery, growth restriction", "Growth restriction, abnormal scan"],
["Growth / tone", "Low birth weight, hypotonia, weak cry", "Small for gestational age"],
["Head / face", "Microcephaly, prominent occiput, low-set malformed ears, small mouth and jaw, 'pinched' face", "Holoprosencephaly, cleft lip/palate, microphthalmia, iris coloboma, low-set ears, scalp defects"],
["Hands / feet", "Clenched fist, index over 3rd–4th finger, small nails, rocker-bottom feet, clubfoot", "Polydactyly, single palmar crease, narrow convex nails"],
["Heart", "80–100% (VSD, ASD, PDA, valve disease)", "57–80%; dextrocardia common"],
["Other", "Short sternum, hernias, kidney anomalies, undescended testes, seizures ~30%", "Hearing loss, genital anomalies, apnoea spells"],
["Development", "Marked delay and disability", "Severe intellectual disability"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Down syndrome (T21)", "Hypotonia, upslanting eyes, single crease — milder; karyotype"],
["Fetal akinesia / arthrogryposis", "Contractures without trisomy; karyotype normal"],
["Mosaic or partial trisomy", "Milder; needs karyotype/microarray"],
["Other microdeletion syndromes", "Microarray"],
["Congenital infection (TORCH)", "Microcephaly, growth restriction; serology/PCR"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose (Merck)"], [
["Anomaly ultrasound (≈ 19 weeks)", "Suspicion: growth restriction, limb, heart, brain findings"],
["Serum screening / NIPS", "Screening only — positive result must be confirmed"],
["CVS or amniocentesis — karyotype, FISH, microarray", "Prenatal confirmation"],
["Peripheral blood karyotype in the newborn", "Postnatal confirmation"],
["Echocardiogram", "Heart defect"],
["Abdominal and renal ultrasound; cranial ultrasound/MRI", "Kidney, brain anomalies"],
["Eye and hearing assessment", "Microphthalmia, coloboma, hearing loss"],
["Parental karyotypes", "If translocation found"]])}
` },

{ id: "staging", title: "Care and surveillance checklist", html: `
<p>Choose diagnosis, age and the family's plan; the tool lists the sourced steps and the trisomy 18 surveillance schedule.</p>
<div class="calc" data-calc="t1318plan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Before birth</h4>
<ul><li>Confirm the diagnosis and give honest, balanced counselling — survival figures, possibilities and uncertainty (Cereda 2012).</li>
<li>Agree a birth plan: place of delivery, resuscitation wishes, comfort measures, who the family wants present.</li></ul>
<h4>After birth (Merck)</h4>
<ul><li>No cure — care is supportive and tailored to the child and family.</li>
<li>Comfort-focused care: warmth, feeding (cup, spoon or nasogastric), pain and seizure control, family time.</li>
<li>Life-prolonging care: nasogastric or gastrostomy feeding, respiratory support, treatment of seizures; selected surgery (heart repair, cleft palate, gastrostomy) after discussion.</li>
<li>Early physiotherapy, speech and feeding therapy.</li>
<li>Family support is critical; involve a palliative-care team (Merck; Cereda 2012).</li></ul>
<h4>Surviving children</h4>
<ul><li>Follow the trisomy 18 surveillance protocol: AFP and abdominal ultrasound for hepatoblastoma and Wilms tumour, eyes, hearing, teeth, spine (Kepple 2021, via Merck).</li>
<li>A named primary doctor coordinates care (Cereda 2012).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Pain, fever", "Weight-based dose"],
[dr("morphine"), "Distress or pain in end-of-life care", "Palliative dosing; specialist advice"],
["Anticonvulsants", "Seizures", "Standard treatment usually controls them (Cereda 2012)"],
["Heart failure medicines", "Large shunts", "Per paediatric cardiology"]])}
<p>No disease-specific medicine exists.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older mothers", "Higher risk; offer screening and counselling in antenatal care"],
["Parents with a previous affected child", "Recurrence about 1% for full trisomy; translocation carriers higher — karyotype parents (Cereda 2012)"],
["Mosaic trisomy", "Milder; individual prognosis"],
["Long-term survivors", "Adults with trisomy 18 are reported (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Anomaly scan at 20 weeks: clenched hands, growth restriction, VSD", "Offer amniocentesis karyotype; counsel; plan birth"],
["Newborn with cleft lip, polydactyly, small eyes, apnoea", "Suspect T13 — karyotype; airway and feeding plan; discuss goals"],
["Family requests full treatment including heart surgery", "Discuss outcomes honestly; referral is reasonable (82–91% survive surgery)"],
["2-year-old with T18 and a raised AFP", "Abdominal ultrasound — exclude hepatoblastoma (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Central apnoea / sudden death", "Leading cause of death (Cereda 2012)"],
["Heart failure, pulmonary hypertension", "From heart defects"],
["Aspiration, upper airway obstruction", "Feeding difficulty, hypotonia"],
["Seizures", "≈ 30% in T18 (Merck)"],
["Hepatoblastoma, Wilms tumour", "T18 survivors (Merck)"],
["Scoliosis", "Annual spine X-ray after 2 years (protocol)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Close review in the first year (feeding, weight, apnoea, heart). Thereafter follow the age-based surveillance in the calculator. Offer genetic counselling for future pregnancies and bereavement support where a baby dies.</p>` },

{ id: "images", title: "Images", html: `
<p>Licensed clinical images of trisomy 13/18 suitable for this guide were not found; see the Merck photo gallery (clenched fist, rocker-bottom feet) linked in the references.${r(2)}</p>
${F.chart("Key hand and foot signs (T18)", [F.s("Clenched fist"), F.a, F.e("Index finger overlaps 3rd and 4th"), F.a, F.e("Small hypoplastic nails"), F.a, F.e("Rocker-bottom feet / short dorsiflexed big toe")])}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected trisomy 13/18", [F.d("Prenatal or postnatal?"), F.a, F.b([["Prenatal", F.e("CVS/amniocentesis karyotype, FISH or microarray")], ["Postnatal", F.e("Blood karyotype")]]), F.a, F.d("Confirmed?"), F.a, F.e("Counsel; agree comfort vs life-prolonging plan"), F.a, F.ok("Feeding, airway, heart plan; surveillance; family support")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling the condition 'lethal'", "Misleads families; 5–10% live past 1 year", "Use 'life-limiting'; give real figures"],
["Acting on a positive NIPS alone", "False positives; placental mosaicism", "Confirm by karyotype"],
["No plan agreed before a known birth", "Unwanted resuscitation or missed comfort", "Birth plan in pregnancy"],
["Stopping follow-up in a surviving child", "Missed tumours", "Surveillance protocol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical hand sign of trisomy 18?", "Clenched fist with the index finger overlapping the 3rd and 4th fingers.")}
${qa("Student", "Midline brain anomaly typical of trisomy 13?", "Holoprosencephaly.")}
${qa("Intern/MO", "Proportion of trisomy 18 babies alive at 1 year?", "About 5–10% (Cereda 2012).")}
${qa("Specialist", "Why may a CVS trisomy 18 result need amniocentesis?", "It may be confined placental mosaicism (Merck).")}
${qa("Specialist", "Which tumours are screened for in trisomy 18 survivors?", "Hepatoblastoma and Wilms tumour — AFP and abdominal ultrasound.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025 (no trisomy 13/18 section).</li>
<li id="ref-2">Merck Manual Professional. Trisomy 18; Trisomy 13. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/trisomy-18" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Cereda A, Carey JC. The trisomy 18 syndrome. Orphanet J Rare Dis. 2012;7:81. doi:<a href="https://doi.org/10.1186/1750-1172-7-81" target="_blank" rel="noopener">10.1186/1750-1172-7-81</a></li>
<li id="ref-4">Kepple JW, Fishler KP, Peeples ES. Surveillance guidelines for children with trisomy 18. Am J Med Genet A. 2021;185(4):1294-1303. doi:10.1002/ajmg.a.62097 (read as reproduced by Merck).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck T18 + T13", "<span class='pass'>Read directly</span>", "Sept 2025"],
["Cereda & Carey 2012", "<span class='pass'>Read directly</span>", "Springer Link (PMC copy was behind a bot check — not used)"],
["Survival figures", "<span class='pass'>2 sources</span>", "Merck + Cereda"],
["Surveillance protocol", "<span class='unv'>1 source</span>", "Kepple 2021 via Merck; expert opinion"],
["Trisomy 13 surveillance", "<span class='unv'>Not read</span>", "No protocol found"],
["Calculator", "<span class='pass'>Tested</span>", "t1318plan"]], "qc")}` }
]
});
