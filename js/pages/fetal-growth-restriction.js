/* Fetal growth restriction and small-for-gestational-age fetus — NEW disease (batch N-98, 14 Dec 2026).
   Related: antenatal-care, preeclampsia-preg, multiple-pregnancy, pretermlabour-preg, hypo-child, preterm-child, induction-prolonged-pregnancy, labour-preg.
   Sources read: Bhutan STG 2024 — no FGR/IUGR section (grep 0). Merck Manual Professional, Small-for-Gestational-Age (SGA) Infant
   (definition < 10th centile; symmetric vs asymmetric causes; complications asphyxia, meconium aspiration, hypoglycaemia, polycythaemia,
   hypothermia, infection; monitor before and during labour). Caetano ACR et al. Fetal Growth Restriction: Contemporary Evidence to Guide
   Delivery Timing and Intrapartum Management. Diagnostics (Basel) 2026 (PMC12984162), read via Europe PMC full text: Delphi definitions,
   EFW/AC < 3rd centile, early vs late onset at 32 weeks, PORTO (UA Doppler + < 3rd centile best predictors), TRUFFLE (DV/cCTG triggers
   < 32 weeks), Caradeux meta-analysis (fetal death exceeds neonatal risk: AEDF from 33–34 weeks, REDF/DV from 30 weeks, DV from 28),
   DIGITAT, Pilliod (≥ 38 weeks), delivery 37 weeks with abnormal CPR/UtA, 34 weeks where surveillance unavailable, mechanical ripening
   preferred (FIGO), caesarean for AEDF/REDF and DV abnormality, twice-weekly surveillance, repeat MCA/CPR within 24 h.
   SMFM 2020 timings (38–39 / 37 / 33–34 / 30–32 weeks) are quoted as summarised there and in common practice — marked LB.exp where the
   exact figure was not seen in a read source. No image used. */
registerPage({
id: "fetal-growth-restriction",
title: "Fetal growth restriction (small fetus)",
subtitle: "A fetus whose estimated weight or abdominal circumference is below the 10th centile is small for gestational age; growth restriction means it is small because the placenta is failing — shown by a very small size (below the 3rd centile) or abnormal Doppler. Growth-restricted babies risk stillbirth, asphyxia and neonatal problems; the timing of birth balances the risk of staying in against the risk of prematurity.",
age: "Pregnancy, newborn", specs: ["obg", "neo"],
keywords: ["fetal growth restriction", "FGR", "IUGR", "intrauterine growth restriction", "small for gestational age", "SGA", "umbilical artery Doppler", "absent end-diastolic flow", "reversed end-diastolic flow", "AEDF", "REDF", "ductus venosus", "cerebroplacental ratio", "placental insufficiency", "symmetric growth restriction", "asymmetric growth restriction", "low birth weight"],
related: ["antenatal-care", "preeclampsia-preg", "multiple-pregnancy", "pretermlabour-preg", "induction-prolonged-pregnancy", "labour-preg", "hypo-child", "preterm-child", "asphyxia-child", "antiphospholipid-syndrome"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fundal height lagging → growth scan. <b>SGA</b> = EFW/AC &lt; 10th centile; <b>FGR</b> = &lt; 3rd centile, or &lt; 10th with abnormal Doppler (Delphi consensus, in Caetano 2026).${r(2)} Umbilical artery Doppler is the key test — it decides surveillance and when to deliver.${r(2)}</p>
<div class="glance">
<div><h4>Early FGR</h4><p>&lt; 32 weeks; with pre-eclampsia; UA Doppler worsens.</p></div>
<div><h4>Late FGR</h4><p>≥ 32 weeks; subtle — MCA/CPR changes.</p></div>
<div><h4>Normal Doppler SGA</h4><p>Deliver 38–39 weeks.</p></div>
<div><h4>&lt; 3rd centile / raised UA PI</h4><p>Deliver ~37 weeks.</p></div>
<div><h4>AEDF / REDF</h4><p>~33–34 / ~30–32 weeks, caesarean.</p></div>
<div><h4>Newborn</h4><p>Watch glucose, temperature, feeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No FGR section in the Bhutan STG 2024 ${r(3)}. Doppler and fetal medicine are available at JDWNRH and the regional referral hospitals; where only fundal height is available, measure it at every visit after 24 weeks and refer a lagging fundus for a scan ${LB.loc()}. Where Doppler surveillance cannot be done, delivering from 34 weeks has been suggested — weigh this against prematurity (Caetano 2026) ${r(2)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Term", "Meaning"], [
["SGA", "EFW or birth weight &lt; 10th centile for gestation — many are constitutionally small and healthy (Merck)"],
["FGR (Delphi)", "Early (&lt; 32 wk): AC/EFW &lt; 3rd centile or absent UA end-diastolic flow, or &lt; 10th with abnormal UA/uterine Doppler. Late (≥ 32 wk): &lt; 3rd centile, or &lt; 10th / crossing centiles with abnormal CPR or UA PI (Caetano 2026)"],
["Symmetric", "Head, length and weight all small; early fetal cause — chromosomal, infection (CMV, rubella, toxoplasma) (Merck)"],
["Asymmetric", "Weight most affected, head spared; late placental cause — pre-eclampsia, hypertension, kidney disease, APS, diabetes, twins, malnutrition, smoking/alcohol (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Placental insufficiency", [F.s("Poor spiral artery remodelling → high placental resistance"), F.a, F.e("Raised umbilical artery PI → AEDF → REDF"), F.a, F.e("Brain sparing: low MCA PI, low CPR"), F.a, F.e("Ductus venosus a-wave absent/reversed, reduced CTG variability = acidosis"), F.a, F.e("Stillbirth")])}
<p>Each contraction briefly stops placental perfusion — a growth-restricted fetus tolerates labour poorly, so monitor continuously (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Positions (Caetano 2026 summary)", "This guide"], [
["Definition", "&lt; 10th centile alone vs Delphi (size + Doppler)", "Delphi: separates FGR from SGA"],
["Late FGR, normal UA", "Expectant to 38–39 weeks vs induction at 37 weeks", "37 weeks if &lt; 3rd centile or abnormal CPR; else 38–39"],
["No Doppler available", "Some deliver from 34 weeks", "Refer for Doppler first"],
["Ripening method", "FIGO: mechanical preferred", "Balloon where possible"],
["Delivery triggers &lt; 32 weeks", "DV changes or cCTG (TRUFFLE) vs UA alone", "DV/cCTG in tertiary units"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fundal height &gt; 2–3 cm below the gestation in weeks; poor maternal weight gain ${LB.exp()}.</li>
<li>Reduced fetal movements; oligohydramnios.</li>
<li>Risk factors: previous SGA baby, hypertension/pre-eclampsia, kidney disease, APS, diabetes with vasculopathy, smoking, alcohol, heavy chewing tobacco, malnutrition, teenage or &gt; 35 years, twins (Merck) ${r(1)}.</li>
<li>Newborn: thin, little fat, wizened face, thin cord; alert and feeding keenly (Merck).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Wrong dates", "Check the dating scan"],
["Constitutionally small (healthy SGA)", "Normal Doppler, steady growth along a centile, small parents"],
["Chromosomal/genetic", "Symmetric, early, anomalies, polyhydramnios"],
["Congenital infection", "CMV, toxoplasma, rubella, syphilis serology; echogenic bowel, calcification"],
["Oligohydramnios from ruptured membranes", "History, speculum"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose", "Source"], [
["Growth scan: EFW, AC, centile", "Diagnosis; repeat every 2–3 weeks (not sooner — measurement error)", "Caetano 2026 " + LB.exp("interval")],
["Umbilical artery Doppler", "PI, AEDF, REDF — main guide to timing", "Caetano 2026"],
["MCA Doppler, CPR", "Late FGR; repeat abnormal values within 24 h", "Caetano 2026"],
["Ductus venosus Doppler, computerised CTG", "Early FGR in tertiary centres", "Caetano 2026 (TRUFFLE)"],
["Amniotic fluid (DVP)", "Oligohydramnios < 2 cm", "Caetano 2026"],
["Detailed anomaly scan; infection serology; karyotype/microarray", "Early or symmetric FGR", "Caetano 2026; Merck"],
["Maternal BP, urine protein, creatinine, platelets", "Pre-eclampsia", "Merck"]])}
` },

{ id: "staging", title: "Classification and timing tool", html: `
<p>Enter gestation, size centile and umbilical artery Doppler; tick other findings. The tool separates SGA from FGR and gives surveillance and suggested birth timing (Caetano 2026 summary of FIGO, ISUOG, SMFM and ACOG).</p>
<div class="calc" data-calc="fgrplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause where possible: control BP, stop smoking/alcohol/chewing tobacco, nutrition ${r(1)}.</li>
<li>${dr("aspirin")} 75–150 mg at night from 12–16 weeks in the <b>next</b> pregnancy after placental FGR or pre-eclampsia ${LB.exp()}; it does not treat established FGR.</li>
<li>No drug improves fetal growth once restricted; bed rest does not help ${LB.exp()}.</li>
<li><b>Surveillance</b> by Doppler stage; <b>timing</b> as in the tool (Caetano 2026) ${r(2)}.</li>
<li>Before planned birth &lt; 34–35 weeks: ${dr("dexamethasone")} 6 mg IM every 12 h × 4; ${dr("magnesium_sulfate")} for neuroprotection &lt; 32 weeks.</li>
<li>Mode: induction is possible with normal or raised-PI UA Doppler — continuous CTG, balloon ripening preferred (FIGO); caesarean section for AEDF/REDF or DV abnormality (Caetano 2026).</li>
<li>Paediatrician at birth; early feeding, glucose checks, keep warm (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Use"], [
[dr("aspirin"), "75–150 mg at night, 12–16 weeks → 36 weeks", "Prevention in high-risk women " + LB.exp()],
[dr("dexamethasone"), "6 mg IM every 12 h × 4 doses", "Before preterm delivery"],
[dr("magnesium_sulfate"), "Neuroprotection regimen", "Delivery &lt; 32 weeks"],
[dr("labetalol") + " / " + dr("nifedipine"), "Per pre-eclampsia page", "Maternal hypertension"],
[dr("oxytocin"), "Low-dose infusion", "Induction after ripening, with CTG"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Twins", "Discordance ≥ 25% + a baby &lt; 10th centile = selective FGR; refer (see multiple-pregnancy)"],
["Pre-eclampsia", "Maternal indication may set the delivery date"],
["Antiphospholipid syndrome", "Aspirin + heparin in later pregnancies (see antiphospholipid-syndrome)"],
["Newborn SGA", "Hypoglycaemia, polycythaemia, hypothermia, infection, meconium aspiration (Merck); see hypo-child"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["34 weeks, EFW 5th centile, normal UA and CPR", "SGA: growth 2–3 weekly, Doppler 1–2 weekly; birth 38–39 weeks"],
["31 weeks, AEDF, pre-eclampsia", "Steroids, magnesium; deliver by ~33–34 weeks or earlier for mother; caesarean"],
["28 weeks, REDF and DV a-wave reversed", "Steroids, magnesium; deliver now by caesarean in tertiary unit"],
["37 weeks, EFW 2nd centile, district hospital without Doppler", "Induce with continuous CTG or refer; paediatrician ready"],
["Newborn 1.9 kg at term, jittery at 2 h", "Check glucose; feed; see hypo-child"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Stillbirth", "Caetano 2026"],
["Perinatal asphyxia, meconium aspiration", "Merck"],
["Hypoglycaemia, hypothermia, polycythaemia", "Merck"],
["Iatrogenic prematurity", "Caetano 2026"],
["Later: short stature, metabolic risk, neurodevelopmental delay", "Merck " + LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Postnatal: BP and kidney checks if pre-eclampsia; screen for APS after severe early FGR ${LB.exp()}.</li>
<li>Next pregnancy: early dating, aspirin if placental cause, serial growth scans from 26–28 weeks ${LB.exp()}.</li>
<li>Baby: growth and development checks (growth-monitoring).</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Umbilical artery Doppler: normal = forward flow throughout diastole; AEDF = no flow at end of diastole; REDF = flow below the baseline.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fundus small for dates", [F.e("Growth scan: EFW/AC centile, fluid, UA Doppler"), F.a, F.d("< 3rd centile or abnormal Doppler?"), F.a, F.b([["No (3rd–9th, normal)", F.e("SGA: monitor; birth 38–39 weeks")], ["Yes", F.e("FGR: stage by UA/DV Doppler")]]), F.a, F.e("Raised PI ~37 wk · AEDF ~33–34 wk · REDF ~30–32 wk · DV abnormal from 28 wk")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not measuring fundal height", "FGR missed", "Every visit from 24 weeks"],
["Scanning growth every week", "Measurement error looks like no growth", "2–3 week interval"],
["Inducing FGR with no CTG", "Poor labour tolerance", "Continuous CTG"],
["Delivering at 28 weeks for AEDF alone", "Prematurity harms outweigh", "Use DV/cCTG triggers"],
["Forgetting newborn glucose", "Hypoglycaemic brain injury", "Feed early, check glucose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define SGA.", "Estimated or birth weight below the 10th centile for gestational age (Merck).")}
${qa("Student", "Asymmetric growth restriction usually means?", "Late placental insufficiency with head sparing (Merck).")}
${qa("Intern/MO", "Best predictors of poor outcome in PORTO?", "EFW below the 3rd centile and abnormal umbilical artery Doppler (Caetano 2026).")}
${qa("Intern/MO", "Neonatal risks of SGA babies?", "Asphyxia, meconium aspiration, hypoglycaemia, polycythaemia, hypothermia, infection (Merck).")}
${qa("Specialist", "From when does reversed a-wave in the ductus venosus outweigh prematurity risks?", "From about 28–30 weeks (Caradeux meta-analysis, in Caetano 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Small-for-gestational-age (SGA) infant. <a href="https://www.merckmanuals.com/professional/pediatrics/perinatal-problems/small-for-gestational-age-sga-infant" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Caetano ACR, Zamarian ACP, Nardozza LMM, et al. Fetal growth restriction: contemporary evidence to guide delivery timing and intrapartum management. Diagnostics (Basel) 2026;16(5):806. <a href="https://europepmc.org/article/PMC/PMC12984162" target="_blank" rel="noopener">PMC12984162</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025 (no FGR section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Not covered"],
["Merck SGA, Caetano 2026", "<span class='pass'>Read directly</span>", "Definitions and Doppler-based timing"],
["Exact SMFM week ranges, aspirin, scan interval", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fgrplan"]], "qc")}` }
]
});
