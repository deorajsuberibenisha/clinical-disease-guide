/* Steroid-induced hyperglycaemia — NEW (batch N-167, 22 Dec 2026). Related: dm-adult, long-term-steroid-therapy, dka-adult, hypo-adult, copd-adult, covid-19, ra-adult, chemo-symptoms, brain-tumour-adult, perioperative-diabetes. Sources (search summaries): JBDS-IP steroid-induced hyperglycaemia guideline 3rd edition (Diabetes UK 2023): target 6–10 mmol/L (acceptable 6–12); capillary glucose guides treatment, not HbA1c; morning steroid causes afternoon/evening rise. JBDS 2014 algorithm/quick reference (MKUH): gliclazide 40 mg → titrate (evening 80 mg added in older algorithm), or morning NPH starting 10 units titrated 10–20% daily; reduce treatment in tandem with steroid reduction. NHS Dumfries & Galloway: basal-bolus increase ~40% from 12 h after first steroid dose; very high doses (&gt; 30 mg prednisolone) may need ~40% increase. Screening threshold (&gt; 12 mmol/L twice), dexamethasone longer action recalled, marked. Calculator: sihcalc. */
registerPage({
id: "steroid-induced-hyperglycaemia",
title: "Steroid-induced hyperglycaemia",
subtitle: "Glucocorticoids such as prednisolone and dexamethasone raise blood glucose, mainly in the afternoon and evening after a morning dose. This can unmask new diabetes or worsen existing diabetes. Monitor glucose before lunch or the evening meal. Treat with a morning sulfonylurea or morning NPH insulin titrated daily. Reduce treatment as the steroid dose falls to avoid hypoglycaemia.",
age: "Adults", specs: ["endo","medicine","onc"],
keywords: ["steroid-induced hyperglycaemia","steroid induced diabetes","glucocorticoid hyperglycaemia","prednisolone high sugar","dexamethasone hyperglycaemia","steroid diabetes","afternoon hyperglycaemia","NPH insulin steroid"],
related: ["dm-adult","long-term-steroid-therapy","dka-adult","hypo-adult","copd-adult","covid-19","ra-adult","chemo-symptoms","brain-tumour-adult","perioperative-diabetes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Target glucose 6–10 mmol/L (6–12 acceptable);${r(1)} morning steroid → afternoon/evening hyperglycaemia; morning sulfonylurea or NPH titrated 10–20% daily;${r(2)} reduce as steroid tapers.${r(2)}</p>
<div class="glance">
<div><h4>Test</h4><p>Pre-lunch / pre-dinner.</p></div>
<div><h4>Treat if</h4><p>&gt; 12 twice.</p></div>
<div><h4>Tablet</h4><p>Morning gliclazide.</p></div>
<div><h4>Insulin</h4><p>Morning NPH.</p></div>
<div><h4>Titrate</h4><p>10–20% daily.</p></div>
<div><h4>Taper</h4><p>Reduce with steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Gliclazide and NPH insulin are available on the essential list ${LB.loc()}. Patients on long steroid courses (COPD, cancer, TB meningitis, autoimmune disease) should have glucose checked — glucometer strips are available at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in inpatients on steroids; most return to normal after stopping, but some have persistent diabetes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Increased hepatic glucose output and insulin resistance; prednisolone peaks 4–8 h after a morning dose; dexamethasone lasts longer (24–36 h) ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting insulin doses vary (fixed 10 units vs weight/steroid-dose-based).${r(2,3)}</p>
` },

{ id: "presentation", title: "Who to monitor", html: `
<ul><li>Anyone on ≥ moderate-dose glucocorticoids for more than a few days, especially with diabetes, obesity, prediabetes, previous gestational diabetes.</li><li>Check capillary glucose once daily before lunch or evening meal; more often in known diabetes.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-existing undiagnosed diabetes (HbA1c), HHS/DKA (very high glucose with ketones or dehydration), stress hyperglycaemia of illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Capillary glucose profile; HbA1c to detect pre-existing diabetes; ketones if &gt; 14 mmol/L in type 1 or unwell.</li></ul>
` },

{ id: "staging", title: "Insulin/sulfonylurea dosing tool", html: `
<p>Enter steroid dose and glucose: the tool suggests a starting plan.</p>
<div class="calc" data-calc="sihcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Glucose persistently &gt; 12 mmol/L: start morning gliclazide 40 mg, titrate to max 240 mg (morning) ${LB.exp()}; or morning NPH insulin 10 units (or ~0.1 units/kg per 10 mg prednisolone, max ~0.4 units/kg) ${LB.exp()}, titrated 10–20% daily.${r(2)}</li><li>Existing basal-bolus insulin: increase doses (often ~20–40%), especially daytime.${r(3)}</li><li>As steroids are reduced: reduce sulfonylurea/insulin in parallel to avoid hypoglycaemia.${r(2)}</li><li>Type 1 diabetes: never stop basal insulin; check ketones.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("insulin_nph")}; ${dr("insulin_soluble")} correction per protocol; ${dr("metformin")} has limited effect on afternoon peaks; gliclazide (plain text where not listed).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>End of life: relax targets (6–15 mmol/L), avoid symptomatic hyperglycaemia ${LB.exp()}.</li><li>Outpatients on short courses: home glucose testing and sick-day advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD exacerbation, prednisolone 40 mg, glucose 16 at 5 pm", "Morning gliclazide or NPH, titrate"],["Taper to 10 mg, glucose 4.5 before dinner", "Reduce NPH/gliclazide"],["Dexamethasone for brain tumour, glucose high all day", "NPH twice daily or basal insulin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HHS, infection, delayed wound healing, hypoglycaemia during taper.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Check HbA1c/fasting glucose 3 months after steroids stop for persistent diabetes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient on steroids", [F.s("Glucose before lunch/dinner daily"), F.a, F.d("&gt; 12 mmol/L twice?"), F.b([["Yes", F.e("Morning gliclazide or NPH; titrate daily; reduce with taper")], ["No", F.e("Continue monitoring")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Fasting glucose only", "Misses afternoon peak", "Test pre-lunch/dinner"],["Evening insulin for morning steroid", "Nocturnal hypoglycaemia", "Morning NPH"],["Not reducing during taper", "Hypoglycaemia", "Reduce in parallel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When is glucose highest after morning prednisolone?", "Afternoon/evening.")}
${qa("Intern/MO", "Insulin of choice?", "Morning NPH (isophane).")}
${qa("Specialist", "JBDS target range?", "6–10 mmol/L (6–12 acceptable).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">JBDS-IP. Management of hyperglycaemia and steroid (glucocorticoid) therapy, 3rd ed. Diabetes UK 2023 (via search summary). <a href="https://diabetes.org.uk/sites/default/files/2023-03/JBDS%2008%20Steroids%20and%20DM%20Guideline%20with%20qr%20code.pdf" target="_blank" rel="noopener">Diabetes UK</a></li>
<li id="ref-2">JBDS steroids and diabetes quick reference guide (MKUH) (via search summary). <a href="https://www.mkuh.nhs.uk/wp-content/uploads/2022/07/JBDS-Steroids-DM-Guideline-Quick-Reference-Guide.pdf" target="_blank" rel="noopener">MKUH</a></li>
<li id="ref-3">NHS Dumfries &amp; Galloway. Steroid-induced hyperglycaemia (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/dgrefhelp-nhs-dumfries-galloway/diabetes/steroid-induced-hyperglycaemia/" target="_blank" rel="noopener">NHS D&amp;G</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Targets, NPH start/titration, taper, basal-bolus", "<span class='warn'>Search summary</span>", "JBDS/NHS"],["Weight-based NPH, gliclazide max", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sihcalc"]], "qc")}
` }
]
});
