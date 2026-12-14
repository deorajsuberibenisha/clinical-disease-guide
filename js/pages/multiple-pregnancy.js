/* Multiple pregnancy (twins, triplets) — NEW disease (batch N-98, 14 Dec 2026).
   Related: antenatal-care, preeclampsia-preg, pretermlabour-preg, pph-preg, anaemia-preg, dm-pregnancy, labour-preg, fetal-growth-restriction, breech-malpresentation.
   Sources read: Bhutan STG 2024 (_work/stg-full.txt) — no twin section (grep 0); PPH box used. NEML 2025 (misoprostol 25 µg, oxytocin).
   Merck Manual Professional, Multifetal Gestation (Muñoz; full review Jul 2024: rates, risk factors, complications, average birth
   35 weeks twins / 31 weeks triplets, chorionicity by ultrasound, surveillance from 32 weeks, aspirin/cerclage/progesterone/steroids/
   magnesium, vaginal birth if presenting twin vertex). NICE NG137 Twin and triplet pregnancy (2019, updated 2024) Recommendations read
   directly: chorionicity by lambda/T-sign at 11+2–14+1, treat as monochorionic if unsure, scan schedules, EFW discordance formula and
   20%/25% thresholds, TTTS monitoring every 14 days from 16 weeks and DVP difference ≥ 4 cm, progesterone 200 mg if cervix ≤ 25 mm,
   aspirin if ≥ 2 risk factors, planned birth DCDA 37+0, MCDA 36+0, MCMA 32+0–33+6, triplets 35+0, caesarean if first twin not cephalic.
   Marked: TTTS staging/laser details, Bhutan referral pathway (LB.loc), twin-2 delivery interval (LB.exp). No image used. */
registerPage({
id: "multiple-pregnancy",
title: "Multiple pregnancy (twins and triplets)",
subtitle: "More than one fetus in the uterus. Risks rise for the mother (anaemia, pre-eclampsia, diabetes, haemorrhage) and the babies (preterm birth, growth restriction, stillbirth). Chorionicity — whether the babies share a placenta — decides the risk and the care plan, so it must be set by ultrasound in the first trimester.",
age: "Pregnancy", specs: ["obg"],
keywords: ["twins", "twin pregnancy", "triplets", "multiple pregnancy", "multifetal gestation", "chorionicity", "monochorionic", "dichorionic", "monoamniotic", "twin-twin transfusion", "feto-fetal transfusion syndrome", "TTTS", "TAPS", "selective growth restriction", "lambda sign", "T sign", "twin delivery"],
related: ["antenatal-care", "preeclampsia-preg", "pretermlabour-preg", "pph-preg", "anaemia-preg", "dm-pregnancy", "labour-preg", "fetal-growth-restriction", "breech-malpresentation", "hyperemesis-preg"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Uterus large for dates → ultrasound. At the first scan, record <b>chorionicity</b> (lambda sign = dichorionic, T sign = monochorionic) — it drives everything after (NICE NG137).${r(2)} Twins are born on average at 35 weeks and triplets at 31 weeks (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Key scan</h4><p>11+2–14+1 weeks: dates, chorionicity, NT.</p></div>
<div><h4>Monochorionic</h4><p>Scan every 2 weeks from 16 weeks.</p></div>
<div><h4>Dichorionic</h4><p>20, 24, 28, 32, 36 weeks.</p></div>
<div><h4>Discordance</h4><p>≥ 20% watch; ≥ 25% + small baby refer.</p></div>
<div><h4>Planned birth</h4><p>DCDA 37, MCDA 36, MCMA 32–33+6, triplets 35 weeks.</p></div>
<div><h4>Mode</h4><p>Vaginal if twin 1 cephalic; else caesarean.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no section on multiple pregnancy ${r(3)}. Monochorionic pregnancies, discordant growth and triplets should be booked under an obstetrician at JDWNRH or a regional referral hospital (Mongar, Gelephu); births of twins belong in a hospital with theatre and a paediatrician ${LB.loc()}. Iron–folate, low-dose aspirin, nifedipine, dexamethasone, magnesium sulfate and oxytocin are on the NEML ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Feature", "Detail"], [
["Definition", "> 1 fetus in the uterus (Merck)"],
["Frequency", "Twins ~3% of births in the USA; twinning is lowest in Asia and South America, highest in Africa (Merck)"],
["Risk factors", "Assisted reproduction (IVF, ovulation induction), personal/family history, higher parity, obesity, tall stature, maternal age ≥ 35 (Merck)"],
["Dizygotic twins", "Two eggs → always dichorionic diamniotic (DCDA)"],
["Monozygotic twins", "One egg splits → DCDA, monochorionic diamniotic (MCDA) or monoamniotic (MCMA) depending on timing"],
["Risk", "Determined by chorionicity, not zygosity (NICE)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Multiple pregnancy", [F.s("Larger placental mass, overdistended uterus"), F.a, F.b([["Mother", F.e("More hCG (hyperemesis), more plasma volume (anaemia), more placental strain (pre-eclampsia, GDM), atony (PPH)")], ["Babies", F.e("Preterm labour; growth restriction; malpresentation; cord accidents")]]), F.a, F.d("Shared placenta (monochorionic)?"), F.a, F.e("Vascular connections → twin-twin transfusion, TAPS, selective growth restriction, co-twin death injury")])}
<p>After the first twin is born the uterus contracts and may partly shear off the placenta (abruption) — a risk to the remaining baby (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE NG137", "Merck / ACOG", "This guide"], [
["Planned birth DCDA", "Offer at 37+0 weeks", "Timing per ACOG bulletin (not given on Merck page)", "37 weeks"],
["Planned birth MCDA", "36+0 weeks after steroids", "—", "36 weeks"],
["Cervical length screening", "No routine recommendation; progesterone if ≤ 25 mm found", "Serial scans for cervical shortening may be done", "Measure if available; progesterone if ≤ 25 mm"],
["Fetal surveillance", "Scan schedule by chorionicity", "Non-stress test/BPP from 32 weeks", "Scans per NICE; add CTG near term"],
["Mode of birth", "Caesarean if twin 1 non-cephalic", "Same; caesarean for higher-order multiples", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Uterus large for dates; severe nausea and vomiting; more than one fetal heart; many fetal parts on palpation (Merck) ${r(1)}.</li>
<li>Often found at the dating scan or after IVF.</li>
<li>Later: breathlessness, oedema, back pain, early contractions; sudden increase in abdominal girth (polyhydramnios in TTTS).</li>
</ul>
${tbl(["Complication", "Mother / baby"], [
["Hyperemesis, anaemia, gestational diabetes, pre-eclampsia", "Mother (Merck)"],
["Preterm birth (main cause of neonatal death)", "Babies (Merck)"],
["Growth restriction, discordant growth", "Babies"],
["Twin-twin (feto-fetal) transfusion, TAPS", "Monochorionic only (NICE)"],
["Cord entanglement", "Monoamniotic"],
["Malpresentation, PPH, caesarean section, postpartum depression", "Mother (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Large for dates", "Clue"], [
["Wrong dates", "Early dating scan"],
["Polyhydramnios (singleton)", "Diabetes, fetal anomaly; scan"],
["Macrosomia", "Diabetes; single fetus on scan"],
["Fibroids", "Irregular uterus; scan"],
["Molar pregnancy", "Very high hCG, snowstorm scan; see gestational-trophoblastic"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose", "Source"], [
["Ultrasound 11+2–14+1 weeks (CRL 45–84 mm)", "Gestational age (use the larger twin), chorionicity (lambda/T sign, membrane thickness, number of placental masses), label twins, nuchal translucency", "NICE"],
["Booked after 14 weeks", "Use all signs: lambda/T sign, membrane thickness, placental masses, fetal sex", "NICE"],
["Hb at booking, 20–24 and 28 weeks", "Anaemia more common — earlier repeat FBC " + LB.exp(), "NICE (FBC at 20–24 wk)"],
["OGTT", "Same as singletons", "Merck"],
["BP and urine every visit", "Pre-eclampsia", "Merck"],
["Growth scans + amniotic fluid (DVP)", "Discordance, FGR, TTTS", "NICE"],
["Cervical length (transvaginal)", "If available; ≤ 25 mm → progesterone", "NICE"]])}
` },

{ id: "staging", title: "Care planner", html: `
<p>Choose chorionicity, enter the two estimated fetal weights and tick findings: the tool gives the scan schedule, weight discordance and planned birth timing (NICE NG137).</p>
<div class="calc" data-calc="twinplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Antenatal</h4>
<ul>
<li>Care by a specialist team; plan by chorionicity (NICE) ${r(2)}.</li>
<li>Iron and folic acid; diet advice; check Hb repeatedly.</li>
<li>${dr("aspirin")} 75–150 mg at night from 12 weeks until birth if ≥ 2 moderate risk factors for pre-eclampsia (twin pregnancy itself is one) (NICE; Merck).</li>
<li>Vaginal progesterone 200 mg at bedtime if cervix ≤ 25 mm (16–24 weeks), until 34 weeks (NICE 2024).</li>
<li>Teach symptoms of preterm labour; antenatal corticosteroids (${dr("dexamethasone")}) and ${dr("magnesium_sulfate")} for neuroprotection when preterm birth is likely (Merck).</li>
<li>Monochorionic: fortnightly scans from 16 weeks for TTTS, FGR and TAPS; refer to fetal medicine when TTTS is diagnosed (laser ablation is the definitive treatment) (NICE) ${LB.exp("laser detail")}.</li>
</ul>
<h4>Birth</h4>
<ul>
<li>Offer planned birth: DCDA 37+0, MCDA 36+0 (after steroids), MCMA 32+0–33+6 by caesarean section, triplets 35+0 (NICE).</li>
<li>Twin 1 cephalic: vaginal birth is reasonable; twin 1 non-cephalic → caesarean section (NICE; Merck).</li>
<li>Labour: IV access, group and save, continuous monitoring of both babies, two paediatric teams/resuscitaires, theatre ready; after twin 1, check lie of twin 2 (stabilise longitudinal lie), monitor its heart, oxytocin if contractions stop ${LB.exp()}.</li>
<li>Active management of the third stage + oxytocin infusion — high PPH risk (Merck; Bhutan STG).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Use"], [
[dr("aspirin"), "75–150 mg at night, 12 weeks → birth", "Pre-eclampsia prevention (NICE)"],
["Progesterone (vaginal)", "200 mg at bedtime until 34 weeks", "Cervix ≤ 25 mm (NICE)"],
[dr("dexamethasone"), "6 mg IM every 12 h × 4 doses", "Fetal lung maturity before preterm birth (see pretermlabour-preg)"],
[dr("magnesium_sulfate"), "Neuroprotection regimen < 32 weeks", "Preterm birth (Merck)"],
[dr("nifedipine"), "Tocolysis per preterm labour protocol", "To allow steroids/transfer"],
[dr("oxytocin"), "10 IU IM/IV third stage; infusion after birth", "PPH prevention (Bhutan STG)"],
[dr("ferrous") + " + " + dr("folic_acid"), "Daily", "Anaemia prevention"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["IVF pregnancies", "Highest rates; consider single embryo transfer to prevent (Merck)"],
["Triplets", "Delivery by caesarean section; planned birth 35 weeks; fetal medicine care (NICE)"],
["Co-twin death (monochorionic)", "Surviving twin risks brain injury; urgent fetal medicine referral " + LB.exp()],
["Remote districts", "Plan delivery place by 28 weeks — transport is slow in monsoon " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Booked at 22 weeks, chorionicity unknown", "Use all scan signs; if still unsure treat as monochorionic"],
["MCDA, DVP 1.5 cm in one sac and 9 cm in the other", "TTTS — urgent fetal medicine referral"],
["EFW discordance 27%, smaller twin < 10th centile", "Selective growth restriction — refer"],
["Twin 2 transverse after twin 1 born", "External version or internal podalic version and breech extraction by a skilled obstetrician, or caesarean " + LB.exp()],
["Twins at 30 weeks in labour, twin 1 breech", "Steroids, magnesium; caesarean section (NICE 26–32 weeks)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Preterm birth", "Merck"],
["Pre-eclampsia, GDM, anaemia, hyperemesis", "Merck"],
["Fetal growth restriction, discordant growth", "Merck; NICE"],
["Twin-twin transfusion, TAPS (monochorionic)", "Merck; NICE"],
["Stillbirth and neonatal death", "Merck"],
["Placental abruption after first birth; PPH", "Merck"],
["Postpartum depression", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Antenatal visits and scans per chorionicity (NICE) ${r(2)}.</li>
<li>Postnatal: Hb, mood screening, breastfeeding support for two babies, contraception.</li>
<li>Preterm babies: neonatal follow-up for growth and development.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Lambda (twin-peak) sign = thick triangular chorion between two placentas (dichorionic); T sign = thin membrane meeting a single placenta at a right angle (monochorionic).</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Twins on scan", [F.e("Chorionicity at 11–14 weeks"), F.a, F.b([["Dichorionic", F.e("Scans 20–36 weeks; birth 37 weeks")], ["Monochorionic", F.e("Scans every 2 weeks from 16 weeks; birth 36 weeks (MCMA 32–34)")]]), F.a, F.d("Discordance ≥ 25%, TTTS, TAPS?"), F.a, F.e("Refer to fetal medicine")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not recording chorionicity early", "Signs are lost after 14 weeks", "Lambda/T sign at the dating scan"],
["Same visit schedule as a singleton", "Misses TTTS", "Monochorionic: fortnightly from 16 weeks"],
["Forgetting aspirin", "Pre-eclampsia risk", "Twins = moderate risk factor"],
["No PPH plan", "Atony", "Oxytocin infusion ready"],
["Delivering twins in a small health centre", "Twin 2 complications", "Plan birth in hospital"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which sign shows a dichorionic twin pregnancy?", "Lambda (twin-peak) sign; T sign = monochorionic (NICE).")}
${qa("Student", "Average gestation at birth of twins?", "About 35 weeks; triplets 31 weeks (Merck).")}
${qa("Intern/MO", "How do you calculate EFW discordance?", "(Larger EFW − smaller EFW) ÷ larger EFW × 100; ≥ 25% with a baby < 10th centile → refer (NICE).")}
${qa("Intern/MO", "When should uncomplicated MCDA twins be born?", "Planned birth at 36+0 weeks after corticosteroids (NICE).")}
${qa("Specialist", "Mode of birth if twin 1 is breech?", "Caesarean section (NICE; Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Muñoz JL. Multifetal gestation. Merck Manual Professional Version. Full review Jul 2024. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/approach-to-the-pregnant-woman-and-prenatal-care/multifetal-gestation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">National Institute for Health and Care Excellence. Twin and triplet pregnancy (NG137). 2019, updated 2024. <a href="https://www.nice.org.uk/guidance/ng137/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No twin section; PPH and NEML drugs used"],
["Merck (Jul 2024), NICE NG137", "<span class='pass'>Read directly</span>", "Timings and thresholds from NICE"],
["Twin-2 delivery, laser, co-twin death", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "twinplan"]], "qc")}` }
]
});
