/* Prescribing in pregnancy and breastfeeding — NEW (batch N-116, 15 Dec 2026).
   Related: antenatal-care, breastfeeding, preeclampsia-preg, dm-pregnancy, thyroid-pregnancy, epilepsy-adult, uti-preg, prescribing-renal-hepatic.
   Sources read: AAFP 2003 editorial by FDA staff (Uhl, Kennedy, Kweder), Information on medication use in pregnancy (> 80% of pregnant women use
   a medication; women and doctors overestimate the risk of birth defects since thalidomide; untreated serious illness and needless termination
   are harms; assess the woman's illness and risk tolerance). Search summaries: Merck Drug safety in pregnancy (FDA removed letter categories
   A–X from Dec 2014 — Pregnancy and Lactation Labeling Rule; before day 20 after fertilisation, all-or-nothing effect), CMAJ 2002 clinical
   teratology review (organogenesis ~day 18–60; warfarin 6–9 weeks; lithium Ebstein; carbamazepine, valproate), review (valproate highest
   AED risk; isotretinoin, high-dose methotrexate). Bhutan STG 2024: drug-specific pregnancy notes within chapters (no general section).
   Marked: individual drug advice not from these sources, ~3% background rate, folate doses (expert). No image used. */
registerPage({
id: "prescribing-pregnancy",
title: "Prescribing in pregnancy and breastfeeding",
subtitle: "Most medicines can be used safely in pregnancy, and untreated illness often harms the baby more than the drug. A few drugs — valproate, isotretinoin, warfarin, methotrexate, ACE inhibitors, tetracyclines — must be avoided. Timing matters: the embryo is most vulnerable between 3 and 8 weeks after conception.",
age: "Pregnant and breastfeeding women; women who may become pregnant", specs: ["obg", "medicine"],
keywords: ["prescribing in pregnancy", "drugs in pregnancy", "teratogen", "teratogenic drugs", "medication safety pregnancy", "drugs in breastfeeding", "lactation prescribing", "pregnancy category", "PLLR", "accidental drug exposure pregnancy"],
related: ["antenatal-care", "breastfeeding", "preeclampsia-preg", "dm-pregnancy", "thyroid-pregnancy", "epilepsy-adult", "uti-preg", "prescribing-renal-hepatic"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Over 80% of pregnant women take a medicine; the risk of birth defects is widely <b>overestimated</b>, and under-treatment or needless termination are real harms (AAFP/FDA).${r(1)} Exposure before ~day 20 after fertilisation is 'all-or-nothing'; <b>organogenesis (~3–8 weeks after conception)</b> is the highest-risk window (Merck; CMAJ).${r(2)} FDA letter categories were withdrawn in 2015 — use drug-specific information (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Most drugs</h4><p>Safe enough.</p></div>
<div><h4>Window</h4><p>3–8 wk post-conception.</p></div>
<div><h4>Avoid</h4><p>Valproate, ACEi.</p></div>
<div><h4>Avoid</h4><p>Warfarin, isotretinoin.</p></div>
<div><h4>Illness</h4><p>Treat it.</p></div>
<div><h4>Childbearing age</h4><p>Ask, test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG gives pregnancy notes inside each chapter rather than one general section ${r(3)}. ${dr("folic_acid")} is given in ANC; women on antiseizure drugs need 5 mg ${LB.exp()}. Many women attend for illness before ANC registration — ask about LMP and pregnancy before prescribing ${LB.loc()}. Consult the Drug library monograph (pregnancy row) for each drug.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Principles", html: `
<ul>
<li>Ask every woman of childbearing age about pregnancy before prescribing ${LB.exp()}.</li>
<li>Use the drug with the longest safety record at the lowest effective dose (expert).</li>
<li>Balance the risk of the illness (seizures, asthma, depression, hypertension, infection) against drug risk (AAFP/FDA).</li>
<li>Plan pregnancy in chronic disease — switch drugs before conception (expert).</li>
</ul>
` },

{ id: "patho", title: "Timing of exposure", html: `
${tbl(["Period", "Effect"], [
["0–2 weeks after conception", "All-or-nothing (Merck; review)"],
["3–8 weeks", "Organogenesis — structural defects (CMAJ)"],
["Fetal period", "Growth, function: kidneys (ACEi), ductus (NSAIDs), teeth (tetracyclines) " + LB.exp()],
["Near term", "Neonatal effects: withdrawal, respiratory depression, haemolysis " + LB.exp()]])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old", "Current", "This guide"], [
["Risk labels", "FDA A/B/C/D/X", "Narrative PLLR (Merck)", "Use drug-specific text"],
["Co-trimoxazole in HIV", "Avoid 1st trimester", "Programmes continue prophylaxis", "Follow national HIV programme " + LB.loc()]])}
` },

{ id: "presentation", title: "Common situations", html: `
<ul>
<li>Woman found pregnant after taking a drug — assess timing and drug, counsel; most need no action (AAFP/FDA).</li>
<li>Chronic disease (epilepsy, hypertension, diabetes, thyroid) — review drugs before or early in pregnancy.</li>
<li>Acute illness — choose drugs with good safety record.</li>
</ul>
` },

{ id: "ddx", title: "Known teratogens (selected)", html: `
${tbl(["Drug", "Risk"], [
["Valproate", "Highest AED risk: neural tube, cognitive (review)"],
["Warfarin", "Embryopathy 6–9 weeks (CMAJ)"],
["Isotretinoin", "Severe embryopathy (review)"],
["Methotrexate", "Malformations, miscarriage (review)"],
["Lithium", "Ebstein anomaly (CMAJ)"],
["ACE inhibitors / ARBs", "Fetal renal failure 2nd–3rd trimester " + LB.exp()],
["Tetracyclines", "Teeth, bone after ~15 weeks " + LB.exp()],
["Misoprostol", "Miscarriage, Möbius " + LB.exp()]])}
` },

{ id: "invest", title: "Before prescribing", html: `${tbl(["Check", "Why"], [
["LMP / pregnancy test", "Unknown early pregnancy"],
["Gestation", "Timing of risk"],
["Breastfeeding, infant age", "Infant exposure"]])}` },

{ id: "staging", title: "Pregnancy drug checker", html: `
<p>Choose a common medicine and enter weeks: the tool gives the advice and the risk window (sources marked in each line).</p>
<div class="calc" data-calc="pregrx"></div>
` },

{ id: "manage", title: "Safer choices", html: `
${tbl(["Need", "Usually preferred"], [
["Pain, fever", dr("paracetamol")],
["Infection", `${dr("amoxicillin")}, ${dr("cefalexin")}, ${dr("nitrofurantoin")} (not near term)`],
["Hypertension", `${dr("labetalol")}, ${dr("nifedipine")}, ${dr("methyldopa")}`],
["Anticoagulation", dr("enoxaparin")],
["Diabetes", `insulin, ${dr("metformin")}`],
["Epilepsy", "Lamotrigine/levetiracetam preferred over valproate; specialist " + LB.exp()]])}
<p>All choices ${LB.exp()} unless marked otherwise.</p>
` },

{ id: "drugs", title: "Medicines to stop or switch", html: `
${tbl(["Drug", "Switch to"], [
[dr("warfarin"), dr("enoxaparin") + " (specialist for mechanical valves)"],
[dr("valproate"), "Specialist review before pregnancy; never stop abruptly"],
["Enalapril / losartan", `${dr("labetalol")} or ${dr("nifedipine")}`],
["Statins", "Stop"]])}
<p>${LB.exp()}</p>
` },

{ id: "populations", title: "Breastfeeding", html: `
<ul>
<li>Most drugs pass into milk in small amounts; most are compatible ${LB.exp()}.</li>
<li>Caution: codeine/tramadol (infant sedation), lithium, amiodarone, cytotoxics ${LB.exp()}.</li>
<li>Preterm or sick infants are more vulnerable ${LB.exp()}.</li>
<li>See breastfeeding.</li>
</ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Took doxycycline at 4 weeks LMP", "All-or-nothing period; reassure"],
["Epilepsy on valproate, planning pregnancy", "Specialist switch before conception; folic acid 5 mg"],
["Asthma, stopped inhalers in fear", "Restart — uncontrolled asthma is the risk"]])}
` },

{ id: "complications", title: "Harms of getting it wrong", html: `${tbl(["Error", "Harm"], [
["Teratogen continued", "Birth defect"],
["Needed drug stopped", "Seizures, pre-eclampsia, maternal death"],
["Unnecessary termination", "Loss of wanted pregnancy (AAFP/FDA)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>After a significant exposure: early anomaly scan, specialist counselling ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prescribing for a woman of childbearing age", [F.s("Could she be pregnant?"), F.a, F.d("Drug a known teratogen?"), F.a, F.b([["Yes", F.e("Alternative / specialist")], ["No", F.e("Lowest effective dose; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about pregnancy", "Teratogen exposure", "Ask"],
["Stopping essential drugs", "Maternal harm", "Weigh illness"],
["Relying on letter categories", "Outdated", "Drug-specific data"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When is the embryo most vulnerable?", "Organogenesis, about 3–8 weeks after conception (CMAJ).")}
${qa("Intern/MO", "Which antiseizure drug has the highest risk?", "Valproate.")}
${qa("Specialist", "What replaced FDA categories?", "The Pregnancy and Lactation Labeling Rule narrative (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Uhl K, Kennedy DL, Kweder SL. Information on medication use in pregnancy. Am Fam Physician 2003;67:2476. <a href="https://www.aafp.org/pubs/afp/issues/2003/0615/p2476.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">Merck Manual Professional Version. Drug safety in pregnancy (via search summary); Koren G et al. Clinical teratology, CMAJ 2002;167:265 (via summary).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AAFP/FDA editorial", "<span class='pass'>Read directly</span>", "Principles"],
["Merck, CMAJ", "<span class='warn'>Search summaries</span>", "Timing, teratogens"],
["Individual drug advice", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pregrx"]], "qc")}` }
]
});
