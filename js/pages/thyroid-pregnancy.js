/* Thyroid disease in pregnancy and postpartum — NEW (batch N-101, 14 Dec 2026).
   Related: thyroid-adult, thyroid-child, hyperemesis-preg, antenatal-care, preeclampsia-preg, miscarriage-preg, gestational-trophoblastic,
   infertility-adult, subacute-thyroiditis, thyroid-eye-disease, multiple-pregnancy.
   Sources read: Bhutan STG 2024 sections 5.1 Hyperthyroidism (carbimazole 15–60 mg/day, propranolol) and 5.2 Hypothyroidism (thyroxine) —
   no pregnancy advice (grep 0). Summary of the ATA 2026 and RCOG 2025 updates (Case Rep Womens Health 2026, PMC13542375): risk-based
   (not universal) TSH testing; laboratory-specific ranges or TSH threshold 4.0 mU/L (no more 2.5/3.0 trimester targets for diagnosis);
   TSH target 0.5–2.5 on levothyroxine; women on levothyroxine increase dose 20–30% at positive test (or double dose 2 days/week); SCH
   in 1st trimester — confirm within 3 weeks, consider treatment; after 1st trimester monitor every 4–6 weeks; TSH > 10 treat;
   TPOAb-positive euthyroid — no levothyroxine (TABLET); cessation trial postpartum; PTU first line preconception and 1st trimester;
   TFTs every 2–4 weeks first half, 4–8 weeks after 20 weeks; surgery ideally 2nd trimester; postpartum thyroiditis (beta-blocker then
   levothyroxine). Overview of thyroid disorders in pregnancy (Matern Health Neonatol Perinatol 2025, PMC11963318): physiology, GTT
   (hCG, hyperemesis, twins/mole, settles by 14–20 weeks, no ATD), Graves complications, fetal/neonatal hyperthyroidism (~1%, TRAb > 3–4×
   ULN), fetal ultrasound from 20 weeks, PTU 100–300 mg / MMI 5–30 mg, iodine 150 µg supplement, postpartum thyroiditis phases, RAI and
   breastfeeding. Merck Thyroid disorders in pregnancy: PTU crosses placenta, no block-and-replace, RAI contraindicated, postpartum
   dysfunction 4–7%. Marked: PTU→carbimazole switch timing, starting levothyroxine dose, NEML availability (expert/local). No image used. */
registerPage({
id: "thyroid-pregnancy",
title: "Thyroid disease in pregnancy and after birth",
subtitle: "Hypothyroidism, hyperthyroidism (Graves disease and the transient hCG-related form) and postpartum thyroiditis. The baby depends on the mother's thyroxine early in pregnancy, so known hypothyroidism needs a higher dose as soon as the test is positive. Antithyroid drugs are chosen to protect the fetus.",
age: "Pregnant and postpartum women", specs: ["obg", "endo", "medicine"],
keywords: ["thyroid pregnancy", "hypothyroidism in pregnancy", "subclinical hypothyroidism", "hyperthyroidism in pregnancy", "Graves pregnancy", "gestational transient thyrotoxicosis", "gestational thyrotoxicosis", "hyperemesis thyroid", "postpartum thyroiditis", "TSH pregnancy", "levothyroxine pregnancy", "thyroxine dose pregnancy", "propylthiouracil", "PTU", "TPO antibodies", "TRAb", "neonatal thyrotoxicosis"],
related: ["thyroid-adult", "thyroid-child", "hyperemesis-preg", "antenatal-care", "preeclampsia-preg", "miscarriage-preg", "gestational-trophoblastic", "infertility-adult", "thyroid-eye-disease", "subacute-thyroiditis"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Test TSH only in women with risk factors. TSH above <b>4.0 mU/L</b> (or the lab's pregnancy range) is raised; women already on ${dr("thyroxine", "levothyroxine")} should <b>increase the dose by 20–30% as soon as the pregnancy test is positive</b> and keep TSH 0.5–2.5 (ATA 2026/RCOG 2025).${r(1)} Low TSH in the first trimester is usually the harmless hCG effect; Graves disease needs <b>propylthiouracil in the first trimester</b> (ATA 2026).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Already on LT4</h4><p>+20–30% at positive test.</p></div>
<div><h4>Target on LT4</h4><p>TSH 0.5–2.5 mU/L.</p></div>
<div><h4>Overt hypo</h4><p>TSH &gt; 10, or raised with low FT4 → treat.</p></div>
<div><h4>Low TSH, T1</h4><p>Usually gestational (hCG) — no ATD.</p></div>
<div><h4>Graves T1</h4><p>PTU, lowest dose.</p></div>
<div><h4>Postpartum</h4><p>Back to pre-pregnancy dose; TFT at 6 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers hyperthyroidism (${dr("carbimazole")} 15–60 mg/day, ${dr("propranolol")}) and hypothyroidism (thyroxine replacement) but has <b>no pregnancy advice</b> ${r(3)}. Propylthiouracil is <b>not on the Bhutan NEML 2025</b> (carbimazole 5 mg and thyroxine are) ${r(6)} — arrange supply early and plan a switch before conception in women on carbimazole ${LB.loc()}. Iodised salt is universal in Bhutan and iodine deficiency is now uncommon, but goitre persists in some older women ${LB.loc()}. Thyroid function tests are available at regional and many district hospitals.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Condition", "Key points"], [
["Overt hypothyroidism", "TSH raised with low free T4, or TSH &gt; 10; mostly Hashimoto; linked to miscarriage, pre-eclampsia, preterm birth, low IQ in child (review 2025)"],
["Subclinical hypothyroidism (SCH)", "TSH above range, normal free T4; treat selectively (ATA 2026)"],
["TPO-antibody positive, euthyroid", "Risk of hypothyroidism later and postpartum thyroiditis; levothyroxine does not raise live births (TABLET)"],
["Gestational transient thyrotoxicosis (GTT)", "hCG stimulates the thyroid; weeks 4–9 onward, settles by 14–20 weeks; linked to hyperemesis, twins, molar pregnancy (review 2025)"],
["Graves disease", "TRAb positive; goitre, eye signs; risk of pre-eclampsia, FGR, preterm birth, stillbirth, thyroid storm (review 2025)"],
["Postpartum thyroiditis", "Within 1 year after birth; thyrotoxic 2–3 months then hypothyroid 3–6 months; 4–7% of women (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pregnancy changes thyroid tests (review 2025)", [F.b([["hCG ↑ (peak 10–12 weeks)", F.e("Stimulates TSH receptor → TSH falls, FT4 ↑")], ["Oestrogen ↑", F.e("More binding globulin → total T4 ↑; need more thyroxine")]]), F.a, F.e("Fetal thyroid works from ~12 weeks; before that the baby relies on maternal T4")])}
<p>TRAb crosses the placenta: high levels can cause fetal and neonatal hyperthyroidism (~1% of babies of Graves mothers), even after the mother's thyroid was removed or ablated (review 2025) ${r(2)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "ATA 2026 / RCOG 2025", "Older practice", "This guide"], [
["Diagnostic TSH", "Lab pregnancy range; otherwise 4.0 mU/L", "2.5 (T1) / 3.0 (T2–3)", "4.0 unless lab range"],
["Screening", "Risk-based, not universal", "Universal in some countries", "Risk-based"],
["Mild SCH", "Consider treatment in T1 after confirming; monitor later", "Treat all", "As ATA"],
["Antithyroid drug in T1", "PTU", "Carbimazole/MMI throughout", "PTU in T1; switch to carbimazole later " + LB.exp("timing")],
["Bhutan STG", "—", "No pregnancy section", "Follow ATA/RCOG"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Hypothyroidism: often none; tiredness, constipation, weight gain, cold intolerance overlap with normal pregnancy.</li>
<li>Thyrotoxicosis: palpitations, heat intolerance, tremor, weight loss or poor weight gain, vomiting; resting pulse &gt; 100.</li>
<li>Graves clues: goitre with bruit, eye signs (see thyroid-eye-disease), pretibial myxoedema, symptoms before pregnancy (review 2025) ${r(2)}.</li>
<li>Thyroid storm: fever, confusion, tachycardia, heart failure — emergency.</li>
<li>Who to test (ATA 2026): thyroid history or surgery/radioiodine, goitre, TPO antibodies, type 1 diabetes or other autoimmune disease, family history, infertility or miscarriage, head/neck radiation, amiodarone/lithium, iodine-deficient area ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Picture", "Consider"], [
["Low TSH + vomiting in T1", "GTT vs Graves (TRAb, goitre, eye signs, history)"],
["Very high hCG, early severe thyrotoxicosis", "Molar pregnancy (see gestational-trophoblastic)"],
["Thyrotoxic after birth", "Postpartum thyroiditis (no bruit, TRAb negative) vs Graves relapse"],
["Tachycardia", "Normal pregnancy, anaemia, infection, PE, cardiac disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["TSH (± free T4)", "First test; same lab through pregnancy (ATA 2026)"],
["TPO antibodies", "In SCH — guides treatment and postpartum follow-up"],
["TRAb", "Graves vs GTT; repeat at 18–22 weeks and in T3 if positive — fetal risk if &gt; 3× ULN (review 2025)"],
["Fetal ultrasound from 20 weeks", "Fetal goitre, tachycardia, growth if TRAb high (review 2025)"],
["Neonatal TFT", "Babies of Graves mothers and mothers on ATD"]])}
` },

{ id: "staging", title: "Thyroid test interpreter", html: `
<p>Enter weeks, TSH and free T4 status: the tool classifies the result and gives the plan (ATA 2026/RCOG 2025). Starting doses are expert estimates ${LB.exp()}.</p>
<div class="calc" data-calc="thyrpreg"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Hypothyroidism (ATA 2026)</h4>
<ul>
<li>Known hypothyroid: raise ${dr("thyroxine", "levothyroxine")} 20–30% at positive test (or double dose 2 days/week); TSH every 4–6 weeks to 20 weeks, then once at 24–28 weeks; target 0.5–2.5 ${r(1)}.</li>
<li>New overt hypothyroidism: start levothyroxine about 1.6 µg/kg/day ${LB.exp("dose")}; recheck in 4 weeks.</li>
<li>SCH in T1: confirm within 3 weeks; consider 25–50 µg/day ${LB.exp("dose")}. SCH after T1: monitor every 4–6 weeks. TSH &gt; 10: always treat.</li>
<li>Take levothyroxine on an empty stomach, 4 h apart from ${dr("ferrous", "iron")} and ${dr("calcium_carbonate", "calcium")} tablets ${LB.exp()}.</li>
<li>After birth: return to pre-pregnancy dose; TFT at 6 weeks. If started in pregnancy for mild SCH, try stopping (ATA 2026).</li>
</ul>
<h4>Hyperthyroidism</h4>
<ul>
<li>GTT: supportive care for vomiting (see hyperemesis-preg); ${dr("propranolol")} short-term if very symptomatic; no antithyroid drug (review 2025) ${r(2)}.</li>
<li>Graves: propylthiouracil 50–100 mg every 8 h in T1 (and preconception), lowest dose keeping free T4 at the top of normal; ${dr("carbimazole")} after T1 ${LB.exp("switch timing")}; TFTs every 2–4 weeks in the first half, 4–8 weeks after 20 weeks (ATA 2026).</li>
<li>No block-and-replace (thyroxine + ATD) — it causes fetal hypothyroidism (Merck) ${r(4)}.</li>
<li>Radioactive iodine is contraindicated in pregnancy and breastfeeding; surgery if needed in the 2nd trimester (ATA 2026; Merck).</li>
<li>Carbimazole planning pregnancy: switch to PTU before conception or test early and switch at once ${LB.exp()}.</li>
<li>Thyroid storm: ICU, PTU, propranolol, steroids, iodine after PTU, deliver only when stable ${LB.exp()}.</li>
</ul>
<h4>Postpartum thyroiditis (ATA 2026)</h4>
<ul><li>Thyrotoxic phase: propranolol for symptoms (no ATD). Hypothyroid phase: levothyroxine if symptomatic, breastfeeding or planning pregnancy; yearly TSH afterwards (risk of permanent hypothyroidism).</li></ul>
<h4>All women</h4>
<ul><li>Iodine about 250 µg/day in pregnancy and lactation — iodised salt; 150 µg supplement where diet is poor (review 2025).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("thyroxine", "Levothyroxine"), "Usual dose + 20–30%; new: ~1.6 µg/kg/day", "Safe in pregnancy and breastfeeding"],
["Propylthiouracil", "50–100 mg every 8 h (max ~300 mg/day)", "T1 drug; liver toxicity — check LFT if symptoms (Merck)"],
[dr("carbimazole"), "5–30 mg/day (lowest effective)", "After T1; early exposure linked to birth defects (aplasia cutis, choanal/oesophageal atresia) " + LB.exp()],
[dr("propranolol"), "10–40 mg 3–4 times daily, short term", "Prolonged use → FGR, neonatal hypoglycaemia " + LB.exp()],
["Both antithyroid drugs in breastfeeding", "Carbimazole ≤ 15 mg/day (MMI ≤ 20) or PTU ≤ 300 mg/day", "Compatible " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Women planning pregnancy", "TSH &lt; 2.5 before conception if on LT4; switch carbimazole → PTU; no radioactive iodine if pregnancy is planned within 4–6 months (NICE NG145)"],
["Twins / molar pregnancy", "Higher hCG → more GTT (review 2025)"],
["Previous Graves treated with RAI/surgery", "TRAb can persist — check TRAb even if mother is euthyroid on LT4"],
["Newborn of Graves mother", "TFT on day 3–5 and 10–14 " + LB.exp("timing") + "; watch for irritability, tachycardia, poor weight gain (see thyroid-child)"],
["Women with type 1 diabetes", "3× risk of postpartum thyroiditis — TSH at 3 and 6 months postpartum " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["On 100 µg LT4, just had a positive test, next clinic in 6 weeks", "Take 125 µg daily (or 200 µg on 2 days/week) now; TSH in 4 weeks"],
["9 weeks, vomiting, TSH 0.02, FT4 slightly high, no goitre", "GTT likely — fluids/antiemetics, no ATD; recheck at 16–18 weeks"],
["On carbimazole 20 mg, 6 weeks pregnant", "Switch to PTU now (about 200 mg/day in divided doses) " + LB.exp("conversion") + "; TFT in 2 weeks"],
["TSH 5.1 at 22 weeks, FT4 normal, TPO negative", "Monitor every 4–6 weeks; no automatic treatment"],
["3 months postpartum, palpitations, weight loss, no goitre", "Postpartum thyroiditis likely — propranolol; TSH in 4–8 weeks"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Miscarriage, pre-eclampsia, preterm birth, low birth weight (untreated hypo/hyper)", "Review 2025"],
["Impaired child neurodevelopment (maternal hypothyroxinaemia)", "Review 2025"],
["Thyroid storm, heart failure (untreated Graves)", "Review 2025"],
["Fetal/neonatal hyperthyroidism or hypothyroidism (TRAb, ATD over-treatment)", "Review 2025; Merck"],
["PTU liver failure", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>TSH every 4–6 weeks until 20 weeks on treatment, then once at 24–28 weeks (ATA 2026).</li>
<li>Graves: TFT every 2–4 weeks to 20 weeks, every 4–8 weeks after; TRAb at 18–22 weeks.</li>
<li>Postpartum: TFT at 6 weeks; TPO-positive women — TSH at 6 weeks and 6 months; yearly after postpartum thyroiditis.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TSH in pregnancy", [F.d("On levothyroxine?"), F.a, F.b([["Yes", F.e("Target 0.5–2.5 → adjust dose 25%")], ["No", F.d("TSH result")]]), F.a, F.b([["> 4.0", F.e("Overt → treat; SCH → confirm, consider in T1")], ["0.1–4.0", F.e("Normal (low-normal common in T1)")], ["< 0.1", F.e("GTT vs Graves: TRAb, goitre, eyes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for the booking visit to raise LT4", "Fetal hypothyroxinaemia in weeks 6–12", "Self-increase at positive test"],
["Treating GTT with antithyroid drugs", "Fetal hypothyroidism", "Supportive care; TRAb"],
["Carbimazole in the first trimester", "Embryopathy", "PTU in T1"],
["Block-and-replace in pregnancy", "Fetal goitre/hypothyroidism", "Lowest ATD dose alone"],
["LT4 for euthyroid TPO-positive women", "No benefit", "Monitor TSH instead"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does TSH fall in the first trimester?", "hCG stimulates the TSH receptor, raising T4 and suppressing TSH.")}
${qa("Student", "Diagnostic TSH threshold if no lab pregnancy range?", "4.0 mU/L (ATA 2026/RCOG 2025).")}
${qa("Intern/MO", "What should a woman on levothyroxine do at a positive pregnancy test?", "Increase the dose by 20–30% (or double the dose 2 days a week) and check TSH (ATA 2026).")}
${qa("Intern/MO", "Which antithyroid drug in the first trimester?", "Propylthiouracil (ATA 2026).")}
${qa("Specialist", "When is fetal hyperthyroidism likely?", "Maternal TRAb > 3× upper limit — fetal tachycardia, goitre, growth restriction (review 2025).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Navigating the RCOG 2025 and ATA 2026 guideline updates on the management of thyroid disorders during pregnancy. Case Rep Womens Health 2026. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13542375/" target="_blank" rel="noopener">PMC13542375</a></li>
<li id="ref-2">Overview of thyroid disorders in pregnancy. Matern Health Neonatol Perinatol 2025. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11963318/" target="_blank" rel="noopener">PMC11963318</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, sections 5.1–5.2 (no pregnancy advice).</li>
<li id="ref-4">Merck Manual Professional Version. Thyroid disorders in pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/thyroid-disorders-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">NICE NG145. Thyroid disease: assessment and management (pregnancy-planning points). <a href="https://www.nice.org.uk/guidance/ng145/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-6">Department of Medical Supplies and Health Technology, Bhutan. National Essential Medicines List 2025 (propylthiouracil not listed).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Thyroid sections; no pregnancy advice"],
["ATA 2026/RCOG 2025 summary, 2025 overview, Merck, NICE NG145", "<span class='pass'>Read directly</span>", "Thresholds, targets, drugs"],
["PTU→carbimazole switch timing, starting doses, breastfeeding limits, neonatal TFT timing", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "thyrpreg"]], "qc")}` }
]
});
