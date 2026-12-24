/* Lipohypertrophy and lipodystrophy — NEW (batch N-292, 22 Dec 2026). Related: insulin-therapy-adult, type-1-diabetes-adult, hiv-adult, inpatient-hyperglycaemia, diabetes-older-adults, lumps-lipoma-cyst, hypoglycaemia-adult, monogenic-diabetes-mody, prediabetes, perioperative-diabetes. Sources (search summaries): Diabetes Technology Society update / PMC10658672 (risk factors — injections per day, needle reuse, lack of rotation; LH reduces absorption, increases variability; only 48% taught rotation); FITTER Forum recommendations (2015, based on 2014–15 ITQ); Canadian FIT recommendations; Frid et al. 2010 new injection recommendations; RCH Melbourne injection sites. Dose reduction %, HIV and genetic lipodystrophies recalled, marked. Calculator: lhcalc. */
registerPage({
id: "lipodystrophy-lipohypertrophy",
title: "Lipohypertrophy and lipodystrophy",
subtitle: "Abnormal fat distribution. Lipohypertrophy (LH) at insulin injection sites is the commonest complication of injected insulin (recalled; FITTER 2015, via search summary). Risk factors: no site rotation, needle reuse, many daily injections, cold insulin, large volumes, long or thick needles; Effects: injecting into LH reduces and delays insulin absorption, raises post-prandial glucose and greatly increases glucose variability. This leads to rising doses, then hypoglycaemia when the patient switches to healthy tissue; It is often missed: only about half of patients report having been taught site rotation (via search summary); Assessment: inspect AND palpate injection sites (abdomen, thighs, buttocks, arms) at every review, with the patient lying and standing. Lipoatrophy (rare with modern insulins) is the opposite: dents at the sites. Management (FITTER, via search summary): Stop injecting into LH; rotate systematically (divide each site into quadrants, inject about 1 cm apart); Use 4 mm pen needles at 90°, single-use; Reduce the insulin dose (often 10–20%, recalled) when moving to healthy tissue, and monitor glucose closely for hypoglycaemia; LH may regress over months; Other lipodystrophies (recalled): HIV-associated: older ART such as stavudine and zidovudine caused lipoatrophy; protease inhibitors caused fat accumulation. Switch to modern ART (dolutegravir-based), and consider facial fillers; Congenital generalised (Berardinelli–Seip) and familial partial lipodystrophies: severe insulin resistance, hypertriglyceridaemia (pancreatitis), fatty liver; metreleptin for generalised forms; Acquired partial (Barraquer–Simons) lipodystrophy;",
age: "Adults and children on insulin; people with HIV", specs: ["endo","id"],
keywords: ["lipohypertrophy insulin injection","injection site rotation","needle reuse lipohypertrophy","glycaemic variability unexplained hypoglycaemia","palpate injection sites","4 mm pen needle","FITTER injection technique","lipoatrophy insulin","HIV lipodystrophy stavudine","congenital generalised lipodystrophy metreleptin","familial partial lipodystrophy insulin resistance","reduce insulin dose new site"],
related: ["insulin-therapy-adult","type-1-diabetes-adult","hiv-adult","inpatient-hyperglycaemia","diabetes-older-adults","lumps-lipoma-cyst","hypoglycaemia-adult","monogenic-diabetes-mody","prediabetes","perioperative-diabetes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained high or erratic glucose on insulin — check injection sites by touch for lipohypertrophy; stop using lumps, rotate systematically, use single-use 4 mm needles, and reduce the dose when moving to healthy tissue to avoid hypoglycaemia; in people with HIV or genetic syndromes, lipodystrophy signals insulin resistance and lipid risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Insulin LH.</p></div>
<div><h4>Cause</h4><p>No rotation.</p></div>
<div><h4>Effect</h4><p>Erratic glucose.</p></div>
<div><h4>Find</h4><p>Palpate.</p></div>
<div><h4>Fix</h4><p>Rotate, 4 mm.</p></div>
<div><h4>Caution</h4><p>Cut dose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Needle reuse is common in Bhutan because of supply constraints — teach site rotation at every diabetes clinic visit, palpate sites, and advocate adequate needle supply through the national NCD programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A hidden cause of poor glycaemic control ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Local lipogenic effect of insulin plus repeated trauma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dose reduction amount.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Soft rubbery swellings; painless (so preferred by patients).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lipoma, amyloid deposits (insulin-derived amyloidoma), abscess.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical palpation; ultrasound if uncertain; glucose profile/CGM.</li></ul>
` },

{ id: "staging", title: "Lipohypertrophy dose adjustment tool", html: `
<p>Enter dose: the tool suggests the new-site dose.</p>
<div class="calc" data-calc="lhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rotation, needles, dose adjustment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")} (insulin resistance); ${dr("dolutegravir")} (modern ART); metreleptin (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: smaller areas, parental education.</li><li>Elderly: carer technique.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HbA1c rising, 120 units/day", "Palpate sites; LH found — rotate, reduce dose"],["Hypo after switching site", "Dose was not reduced — cut 10–20%"],["Facial wasting on old ART", "Switch to dolutegravir regimen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, hyperglycaemia, increased insulin cost.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Check sites every visit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Erratic glucose on insulin", [F.s("Inspect + palpate sites"), F.a, F.d("LH found?"), F.b([["Yes", F.e("Rotate, new needles, reduce dose")], ["No", F.e("Review timing, doses, diet")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only looking", "LH missed", "Palpate"],["Raising dose", "Later hypos", "Fix site first"],["Reusing needles", "LH, pain", "Single use"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause of LH?", "Lack of site rotation.")}
${qa("Intern/MO", "Effect on glucose?", "Erratic absorption, variability.")}
${qa("Specialist", "Dose when switching to healthy tissue?", "Reduce, typically 10–20%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Diabetes Technology Society. Lipohypertrophy update (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10658672/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Frid A et al. New injection recommendations (2010) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20933208/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">RCH Melbourne. Insulin injection sites (via search summary). <a href="https://www.rch.org.au/diabetes/type-1-diabetes-toolkit/Insulin_injection_sites_and_insulin_storage/" target="_blank" rel="noopener">RCH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["LH risk, effects, technique", "<span class='warn'>Search summary</span>", "DTS, FITTER"],["Dose %, other lipodystrophies", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lhcalc"]], "qc")}
` }
]
});
