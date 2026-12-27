/* Intrahepatic cholestasis of pregnancy (obstetric cholestasis). NEW disease (batch N-87, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: ursodeoxycholic acid not listed.
   Merck Manual Professional, Cholestatic liver disease of pregnancy (Mar 2024: pruritus in 2nd/3rd trimester; fasting serum bile
   acids > 10 (page prints mmol/L; standard unit is micromol/L); fetal demise more likely when > 40; ursodeoxycholic acid 5 mg/kg
   orally 2–3 times daily (up to 7.5 mg/kg twice daily) relieves itch but does not reduce fetal complications; delivery — bile acids
   < 100 micromol/L: 36–39 weeks; ≥ 100: 36 weeks; recurs in later pregnancies and with oral contraceptives; highest in Bolivia and
   Chile). RCOG Green-top Guideline 43 (2022: severity by peak bile acids — mild 19–39, moderate 40–99, severe ≥ 100 micromol/L).
   Xu W et al. J Clin Med 2026 (PMC13466305; pooled global incidence ~2.9%, ~0.1% Northern Europe to 15% South America; severe ICP
   defined as total bile acids ≥ 40 micromol/L — intensified monitoring, early delivery when necessary). */
registerPage({
id: "cholestasis-pregnancy",
title: "Intrahepatic Cholestasis of Pregnancy",
subtitle: "A liver condition of late pregnancy that causes intense itching — classically of the palms and soles, worse at night — without a rash. Bile acids build up in the mother's blood, and very high levels raise the risk of stillbirth. Blood bile acids are measured to judge severity; ursodeoxycholic acid eases the itch, and the baby is delivered early (36–39 weeks, earlier if levels are very high). It clears after birth but often returns in later pregnancies.",
age: "Pregnant women (second and third trimester)", specs: ["obg"],
keywords: ["intrahepatic cholestasis of pregnancy", "ICP", "obstetric cholestasis", "itching in pregnancy", "pruritus pregnancy", "bile acids pregnancy", "ursodeoxycholic acid pregnancy", "stillbirth risk itching", "cholestasis pregnancy delivery timing"],
related: ["preeclampsia-preg", "hyperemesis-preg", "labour-preg", "gallstones-adult", "generalised-pruritus"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Itching without a rash in the second or third trimester = check fasting serum bile acids and liver tests. RCOG (2022) diagnoses cholestasis with itching and a random (non-fasting) bile acid of 19 µmol/L or more; Merck uses a fasting level above 10. fetal death is more likely above 40, and delivery is planned at 36 weeks when bile acids reach 100 µmol/L or more (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>Itch, 2nd/3rd trimester, no rash (Merck).</p></div>
<div><h4>Test</h4><p>Bile acids ≥ 19 µmol/L, non-fasting (RCOG).</p></div>
<div><h4>Severe</h4><p>≥ 40 µmol/L — closer monitoring (Xu 2026).</p></div>
<div><h4>Itch relief</h4><p>Ursodeoxycholic acid (Merck).</p></div>
<div><h4>Delivery</h4><p>36–39 weeks; 36 if ≥ 100 (Merck).</p></div>
<div><h4>Recurs</h4><p>Next pregnancies, oral contraceptives (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and ursodeoxycholic acid is not on the NEML 2025 — it may need special procurement. Bile acid testing is not available everywhere; send samples to a referral laboratory and keep checking liver tests. The key action in any hospital is the same: a woman with itching in late pregnancy needs liver tests, bile acids if possible, fetal monitoring and a delivery plan with the obstetrician.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["What", "Cholestasis in pregnancy; bile acids rise (Merck)"],
["When", "Second and third trimester (Merck)"],
["How common", "Pooled global incidence ~2.9%; 0.1% Northern Europe to 15% South America (Xu 2026)"],
["Highest", "Bolivia and Chile (Merck)"],
["After birth", "Resolves; recurs in later pregnancies and with oral contraceptives (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cholestasis of pregnancy", [F.s("Pregnancy hormones + genetic susceptibility"), F.a, F.e("Reduced bile flow; bile acids rise"), F.a, F.b([["Mother", F.e("Itch")], ["Baby", F.e("Stillbirth risk rises with bile acids")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "RCOG 2022", "This guide"], [
["Severity", "&gt; 40 µmol/L higher fetal risk", "Mild 19–39, moderate 40–99, severe ≥ 100", "Use both"],
["UDCA", "Relieves itch; does not reduce fetal complications", "—", "For symptoms"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Note"], [
["Pruritus", "Second/third trimester (Merck)"],
["No primary rash", "Pruritus is the main symptom (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pre-eclampsia / HELLP", "Hypertension, proteinuria, low platelets"],
["Acute fatty liver of pregnancy", "Unwell, vomiting, hypoglycaemia"],
["Viral hepatitis, gallstones", "Serology, ultrasound"],
["Pregnancy skin rashes", "Visible primary rash"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Fasting serum bile acids", "≥ 19 µmol/L non-fasting (RCOG 2022); &gt; 10 fasting (Merck); repeat to guide delivery"],
["Liver enzymes", "Often raised"],
["Hepatitis serology, liver ultrasound", "Exclude other causes"],
["Fetal monitoring", "Per obstetric unit"]])}
` },

{ id: "staging", title: "ICP severity and delivery planner", html: `
<p>Enter the peak bile acid level (µmol/L) and gestation; the tool gives severity band and delivery timing (Merck; RCOG).</p>
<div class="calc" data-calc="obcholplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Ursodeoxycholic acid 5 mg/kg orally 2–3 times daily (up to 7.5 mg/kg twice daily) for itch — it does not reduce fetal complications (Merck).${r(1)}</li>
<li>Repeat bile acids and liver tests; fetal surveillance.</li>
<li><b>Delivery</b>: bile acids &lt; 100 µmol/L → 36–39 weeks; ≥ 100 µmol/L → 36 weeks (Merck).</li>
<li>Severe (≥ 40) → intensified monitoring, early delivery when necessary (Xu 2026).${r(3)}</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (Merck)", "Notes"], [
["Ursodeoxycholic acid", "5 mg/kg 2–3 times daily (max 7.5 mg/kg twice daily)", "Not on NEML; <span class='unv'>1 source</span>"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Previous ICP", "High recurrence (Merck)"],
["After delivery", "Avoid oestrogen contraception if ICP recurred with it (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["32 weeks, itchy palms at night, bile acids 25", "UDCA, monitoring, plan delivery 36–39 weeks"],
["34 weeks, bile acids 120", "Plan delivery at 36 weeks (Merck)"],
["Bile acids not available", "Liver tests, refer sample, obstetric plan"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Stillbirth", "More likely with bile acids &gt; 40 (Merck)"],
["Preterm birth", "Partly from planned early delivery"],
["Recurrence", "Later pregnancies (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Counsel about recurrence in later pregnancies and with oral contraceptives (Merck). Persisting abnormal liver tests after delivery need a liver work-up.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cholestasis on liver histology", src: "images/cholestasis-histology.jpg", mod: "Micrograph, H&amp;E", ctx: "Liver cholestasis (general, not pregnancy-specific)", loc: "Liver lobule", find: "Brown-green bile pigment plugs within canaliculi and hepatocytes", interp: "Shows what 'cholestasis' means — reduced bile flow. ICP is diagnosed by bile acids; liver biopsy is not needed (Merck)", by: "Nephron", page: "https://commons.wikimedia.org/wiki/File:Cholestasis_high_mag.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itch in late pregnancy, no rash", [F.e("Fasting bile acids + liver tests"), F.a, F.d("Bile acids ≥ 19?"), F.a, F.b([["≥ 100", F.e("UDCA; deliver at 36 weeks")], ["19–99", F.e("UDCA; deliver 36–39 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating itch with creams only", "Missed stillbirth risk", "Check bile acids"],
["Believing UDCA protects the baby", "Merck: it does not", "Plan delivery timing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic symptom?", "Itching without rash in the 2nd/3rd trimester (Merck).")}
${qa("Intern/MO", "Bile acid level above which fetal demise is more likely?", "40 µmol/L (Merck).")}
${qa("Specialist", "Delivery when bile acids ≥ 100?", "36 weeks (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cholestatic liver disease of pregnancy. Mar 2024. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/liver-disorders-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Royal College of Obstetricians and Gynaecologists. Intrahepatic cholestasis of pregnancy (Green-top Guideline 43). 2022. <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/intrahepatic-cholestasis-of-pregnancy-green-top-guideline-no-43/" target="_blank" rel="noopener">rcog.org.uk</a></li>
<li id="ref-3">Xu W, et al. Early precise prediction and severe risk stratification of intrahepatic cholestasis of pregnancy. J Clin Med 2026. PMC13466305. <a href="https://europepmc.org/article/PMC/PMC13466305" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; UDCA not listed"],
["Merck, RCOG, Xu 2026", "<span class='pass'>Read directly</span>", "Merck unit printed as mmol/L — standard is µmol/L"],
["UDCA dose", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "obcholplan"]], "qc")}` }
]
});
