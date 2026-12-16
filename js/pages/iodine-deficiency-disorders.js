/* Iodine deficiency disorders (IDD) — NEW (batch N-120, 16 Dec 2026).
   Related: goitre, thyroid-adult, thyroid-child, thyroid-pregnancy, antenatal-care, devdelay-child, growth-monitoring.
   Sources read: Merck Manual Professional, Iodine deficiency (May 2025): iodine in T4/T3; ~80% of absorbed iodide trapped by thyroid; people far
   from the sea and at altitude at risk; iodised salt (typically 70 mcg/g) gives adequate intake 150 mcg/day; pregnancy 220, lactation 290 mcg/day;
   deficiency when intake < 20 mcg/day; colloid goitre, usually euthyroid; severe — hypothyroidism (endemic myxoedema), reduced fertility,
   stillbirth, miscarriage, infant mortality; maternal deficiency → impaired fetal growth/brain, cretinism (intellectual disability, deaf-mutism,
   gait problems, short stature); diagnosis TSH, goitre exam, imaging; neonatal TSH screening; treatment — infants levothyroxine 3 mcg/kg/day for
   1 week + iodide 50–90 mcg/day for weeks; children iodide 90–120 mcg + levothyroxine until able; adults iodide 150 mcg; pregnancy/lactation
   225–375 mcg/day where iodised salt not used; monitor TSH until < 5. Goitre chapter ref: Hatch-McChesney & Lieberman 2022 (population median
   urinary iodine 100–199 µg/L adequate; 150–249 pregnancy). Marked: Bhutan IDD history and salt programme (local), WHO grading of goitre. */
registerPage({
id: "iodine-deficiency-disorders",
title: "Iodine deficiency disorders (IDD)",
subtitle: "Himalayan countries were once among the most iodine-deficient places on earth: goitre, cretinism, deafness and lost IQ points. Iodised salt changed that, but only if every household keeps using it. Know who is at risk, how to check a population, and how to treat a deficient mother, infant or child.",
age: "All ages; pregnancy", specs: ["endo", "paeds", "obg", "ph"],
keywords: ["iodine deficiency", "IDD", "iodine deficiency disorders", "endemic goitre", "cretinism", "endemic cretinism", "iodised salt", "iodized salt", "urinary iodine", "salt iodisation", "neonatal TSH"],
related: ["goitre", "thyroid-adult", "thyroid-child", "thyroid-pregnancy", "antenatal-care", "devdelay-child", "growth-monitoring"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">People living far from the sea and <b>at high altitude</b> are at particular risk of iodine deficiency (Merck).${r(1)} Iodised salt gives the adult need of <b>150 µg/day</b>; pregnancy needs 220 and breastfeeding 290 µg/day (Merck).${r(1)} Deficiency causes goitre and, when severe in pregnancy, impaired fetal brain development and cretinism (Merck).${r(1)} Population status is judged by median urinary iodine 100–199 µg/L (150–249 in pregnancy).${r(2)}</p>
<div class="glance">
<div><h4>At risk</h4><p>Mountains, far from sea.</p></div>
<div><h4>Need</h4><p>150 µg/day adult.</p></div>
<div><h4>Pregnancy</h4><p>220 µg/day.</p></div>
<div><h4>Sign</h4><p>Goitre.</p></div>
<div><h4>Worst</h4><p>Cretinism.</p></div>
<div><h4>Prevent</h4><p>Iodised salt.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan was historically severely iodine-deficient, with endemic goitre and cretinism in mountain valleys; universal salt iodisation since the 1980s brought IDD under control, and monitoring of household salt and urinary iodine continues ${LB.loc()}. Check that families use packaged iodised salt, not raw rock or crystal salt ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The spectrum of IDD", html: `
${tbl(["Stage", "Effect (Merck)"], [
["Fetus", "Miscarriage, stillbirth, congenital anomalies, impaired brain growth"],
["Neonate", "Congenital hypothyroidism, infant mortality"],
["Child", "Goitre, impaired cognition, cretinism (intellectual disability, deaf-mutism, gait problems, short stature)"],
["Adult", "Goitre (usually euthyroid), hypothyroidism (endemic myxoedema), reduced fertility"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>About 80% of absorbed iodide is trapped by the thyroid for T4/T3 (Merck).${r(1)} With low intake, TSH drives the gland to hypertrophy — colloid goitre (Merck).${r(1)} Deficiency develops below about 20 µg/day (Merck).${r(1)} Goitrogens (cassava, brassicas) worsen it.${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Pregnancy supplement", "150 µg daily (US/Canada)", "225–375 µg where salt not iodised", "Both cited by Merck — depends on salt use"],
["Individual diagnosis", "Urinary iodine", "TSH + goitre exam", "Urinary iodine is a population measure " + LB.exp() + "; individuals: TSH (Merck)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Diffuse goitre, sometimes nodular later (Merck).</li>
<li>Hypothyroid symptoms if severe (Merck).</li>
<li>Children: poor school performance, short stature, deafness (Merck).</li>
<li>Goitre grading: 0 none; 1 palpable not visible with neck normal; 2 visible with neck normal ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hashimoto thyroiditis", "Anti-TPO positive " + LB.exp()],
["Graves disease", "Low TSH, eye signs " + LB.exp()],
["Nodular goitre / cancer", "Ultrasound, FNA (see goitre)"],
["Congenital hypothyroidism (dysgenesis)", "Neonatal screening (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Use"], [
["TSH (± free T4)", "Individual diagnosis (Merck)"],
["Neonatal TSH screening", "All neonates (Merck)"],
["Thyroid ultrasound", "Structure (Merck)"],
["Median urinary iodine", "Population status: 100–199 µg/L adequate; < 50 moderate–severe " + LB.exp()],
["Salt iodine test kit", "Household salt " + LB.exp()]])}` },

{ id: "staging", title: "Iodine status and dose tool", html: `
<p>Choose the group, add urinary iodine (population) or tick findings: the tool interprets and gives the Merck replacement dose.</p>
<div class="calc" data-calc="iodinechk"></div>
` },

{ id: "manage", title: "Treatment", html: `
${tbl(["Group", "Treatment (Merck)"], [
["Infant", "Levothyroxine 3 µg/kg once daily for 1 week + iodide 50–90 µg daily for several weeks"],
["Child", "Iodide 90–120 µg daily + levothyroxine until able to make T4"],
["Adult", "Iodide 150 µg daily; levothyroxine for hypothyroidism"],
["Pregnancy/lactation (no iodised salt)", "225–375 µg iodine daily"]])}
<p>Monitor TSH until normal (< 5 mIU/L) (Merck).${r(1)} Population: universal salt iodisation; iodised oil in severe areas.${r(3)}</p>
` },

{ id: "drugs", title: "Medicines", html: `<p>Potassium iodide/iodate tablets or iodine-containing prenatal vitamins; levothyroxine for hypothyroidism (Merck).${r(1)} Avoid excess iodine (contrast, amiodarone, seaweed supplements) in people with nodular goitre — may cause hyperthyroidism ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnant and breastfeeding", "Highest need; fetal brain at stake (Merck)"],
["Infants", "Rely on breast milk iodine — mother's intake matters " + LB.exp()],
["Remote highland families", "Rock salt use " + LB.exp()],
["Vegans/no salt diets", LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Herder family using rock salt; child with goitre", "TSH, iodised salt, iodide supplement"],
["Pregnant woman with goitre", "TSH, iodine supplement, ANC"],
["Older adult, nodular goitre, given iodine", "Watch for iodine-induced hyperthyroidism"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Cretinism, intellectual disability", "Merck"],
["Compressive goitre", "See goitre"],
["Iodine-induced hyperthyroidism", "After repletion in old nodular goitre " + LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>TSH every 4–8 weeks until normal (Merck target); repeat goitre examination; school surveys and salt monitoring at population level ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected iodine deficiency", [F.s("Ask: salt type, pregnancy, goitre"), F.a, F.s("TSH"), F.a, F.b([["High", F.e("Iodide ± levothyroxine")], ["Normal", F.e("Iodised salt, iodide 150 µg")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Spot urinary iodine for one patient", "Highly variable", "Use TSH (Merck)"],
["Assuming salt iodisation reached everyone", "Pockets remain", "Ask about rock salt"],
["Ignoring pregnancy needs", "Fetal brain harm", "220 µg/day (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Daily iodine need in pregnancy?", "220 µg (Merck).")}
${qa("Intern/MO", "Features of cretinism?", "Intellectual disability, deaf-mutism, gait problems, short stature (Merck).")}
${qa("Specialist", "Adequate population median urinary iodine?", "100–199 µg/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Iodine deficiency (May 2025). <a href="https://www.merckmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/iodine-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Hatch-McChesney A, Lieberman HR. Iodine and iodine deficiency: a comprehensive review of a re-emerging issue. Nutrients 2022;14:3474. <a href="https://europepmc.org/article/PMC/PMC9459956" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Merck Manual Professional. Simple nontoxic goiter (Jan 2026) — as summarised in this guide's goitre chapter.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck iodine deficiency", "<span class='pass'>Read directly</span>", "Needs, doses"],
["Urinary iodine thresholds", "<span class='pass'>From review</span>", "Population"],
["Bhutan history", "<span class='warn'>Local knowledge</span>", "Verify with MoH nutrition programme"],
["Calculator", "<span class='pass'>Tested</span>", "iodinechk"]], "qc")}` }
]
});
