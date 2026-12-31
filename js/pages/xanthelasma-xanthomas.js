/* Xanthelasma and xanthomas — NEW (batch N-415, 22 Dec 2026). Related: lipids-adult, familial-hypercholesterolaemia, hypertriglyceridaemia, primary-biliary-cholangitis, syringoma, diabetes-skin-manifestations, pancreatitis-adult, subclinical-hypothyroidism, proteinuria-approach, myeloma-adult. Sources (search summaries): StatPearls (statpearls 32797 — 50% abnormal lipids, fasting lipid profile); CCID 2018 Xanthelasma palpebrarum brief review (Dovepress — IHD risk, treatments, laser, argon recurrence, surgical indications, cryotherapy avoided); PMC3705817 (cardiovascular profile); PMC5739544, PMC6848656; Malekzadeh systematic review (PMC10208694); EyeWiki; Wikipedia (recurrence percentages — secondary). Clinical appearance, xanthoma subtypes and lipid associations, workup, lipid therapy, regression patterns, differential recalled, marked. Calculator: xancalc. */
registerPage({
id: "xanthelasma-xanthomas",
title: "Xanthelasma and xanthomas",
subtitle: "Reviews and StatPearls (via search summary): about half of adults with xanthelasma have abnormal lipids — fasting lipid profile advised; xanthelasma may be an independent risk factor for ischaemic heart disease/atherosclerosis regardless of lipids; frequently coexists with smoking, central obesity, hypertension, diabetes, dyslipidaemia; treatments — surgical excision, laser, topical trichloroacetic acid (TCA); recurrence high (reported 40% after primary excision, 60% secondary, 80% if four eyelids — secondary source); laser vessel coagulation may reduce recurrence; argon laser high recurrence at 12–16 months; surgery for familial hyperlipoproteinaemia, four-lid involvement, repeated recurrence; cryotherapy avoided (eyelid swelling). Recalled: yellow soft plaques on medial upper/lower eyelids, middle age, women more; types — eruptive xanthomas (crops of yellow papules with red halo on buttocks/extensors; triglycerides often > 10 mmol/L — pancreatitis risk), tendinous (Achilles, extensor tendons of hands; familial hypercholesterolaemia), tuberous (elbows, knees; dysbetalipoproteinaemia, FH), palmar crease xanthomas (dysbetalipoproteinaemia), plane xanthomas (cholestasis — PBC; diffuse normolipaemic with paraproteinaemia/myeloma); check TSH, glucose/HbA1c, LFTs, renal function/urine protein, family history; treat lipids — statin, triglyceride lowering (fibrate, omega-3), diet, alcohol reduction, diabetes control; eruptive xanthomas resolve with TG lowering; xanthelasma rarely regresses with lipid therapy; differential — syringoma, sebaceous hyperplasia, necrobiotic xanthogranuloma (paraprotein), milia.",
age: "Adults (middle age); children with familial hypercholesterolaemia", specs: ["derm","endo","cardio","eye"],
keywords: ["xanthelasma","xanthelasma palpebrarum","xanthoma","eruptive xanthoma","tendon xanthoma","tuberous xanthoma","yellow plaques eyelids","cholesterol deposits eyelid","palmar crease xanthoma","plane xanthoma"],
related: ["lipids-adult","familial-hypercholesterolaemia","hypertriglyceridaemia","primary-biliary-cholangitis","syringoma","diabetes-skin-manifestations","pancreatitis-adult","subclinical-hypothyroidism","proteinuria-approach","myeloma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Soft yellow plaques on the inner eyelids (xanthelasma) or yellow skin/tendon deposits elsewhere (xanthomas) are a prompt to check fasting lipids, glucose, thyroid, liver and kidney function and cardiovascular risk; crops of small yellow-red papules (eruptive xanthomas) mean very high triglycerides and pancreatitis risk; tendon xanthomas suggest familial hypercholesterolaemia; treat the lipid disorder, and remove eyelid lesions by excision, laser or trichloroacetic acid if wanted — recurrence is common.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyelid</h4><p>Xanthelasma.</p></div>
<div><h4>Check</h4><p>Lipids.</p></div>
<div><h4>Eruptive</h4><p>High TG.</p></div>
<div><h4>Tendon</h4><p>FH.</p></div>
<div><h4>Treat</h4><p>Lipids, CV risk.</p></div>
<div><h4>Remove</h4><p>Laser/TCA/excision.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, xanthelasma is a useful trigger for cardiovascular risk assessment (lipids, BP, HbA1c, smoking, alcohol); start ${dr("atorvastatin")} where indicated; eruptive xanthomas need urgent triglyceride lowering and pancreatitis advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Xanthelasma is the commonest xanthoma (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lipoproteins leak from vessels and are taken up by dermal macrophages forming foam cells; the type and site reflect the lipoprotein abnormality.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Independent cardiovascular risk of normolipaemic xanthelasma debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Xanthelasma: soft yellow plaques, medial eyelids.</li><li>Eruptive: sudden crops, buttocks/extensors, itchy.</li><li>Tendinous: firm nodules on Achilles/hand tendons.</li><li>Tuberous: nodules on elbows/knees; palmar crease streaks.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Syringoma", "Skin-coloured papules, lower lids"],["Sebaceous hyperplasia", "Central dell"],["Necrobiotic xanthogranuloma", "Indurated, ulcerating, paraprotein"],["Milia", "Tiny white cysts"],["Rheumatoid nodules", "RA, elbows"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting lipid profile.</li><li>HbA1c/glucose, TSH, LFTs, creatinine, urine protein.</li><li>Paraprotein if plane xanthomas with normal lipids; family screening if FH.</li></ul>
` },

{ id: "staging", title: "Xanthoma tool", html: `
<p>Enter lipid values and xanthoma type: the tool suggests cause and treatment.</p>
<div class="calc" data-calc="xancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat lipids: ${dr("atorvastatin")}; fibrate/omega-3 for high triglycerides.${r(1,2)}</li><li>Lifestyle: diet, weight, alcohol, smoking cessation; control diabetes/hypothyroidism.</li><li>Xanthelasma removal: TCA, laser, excision (oculoplastic).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Statin side effects: myalgia, liver enzymes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with tendon xanthomas: homozygous FH — urgent lipid clinic.</li><li>Pregnancy: lipid drugs mostly avoided.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Eruptive xanthomas, TG 25 mmol/L", "Urgent TG lowering, pancreatitis watch"],["Recurrent xanthelasma after excision", "Laser/TCA, lipid control"],["Plane xanthomas, normal lipids", "Check for paraprotein"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pancreatitis (eruptive), premature coronary disease, cosmetic distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lipids 6–12 weeks after starting treatment; CV risk review yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Xanthelasma/xanthoma", [F.s("Fasting lipids, glucose, TSH, LFTs"), F.a, F.d("Lipid type?"), F.b([["High LDL/tendon", F.e("FH workup, statin")], ["High TG/eruptive", F.e("TG lowering, pancreatitis advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Cosmetic removal only", "Missed CV risk", "Check lipids"],["Ignoring eruptive lesions", "Pancreatitis", "Urgent TG"],["Cryotherapy on eyelids", "Severe swelling", "Use TCA/laser/excision"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First test for xanthelasma?", "Fasting lipid profile.")}
${qa("Intern/MO", "Eruptive xanthomas indicate?", "Very high triglycerides.")}
${qa("Specialist", "Tendon xanthomas suggest?", "Familial hypercholesterolaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Xanthelasma palpebrarum: a brief review (via search summary). <a href="https://www.dovepress.com/xanthelasma-palpebrarum-a-brief-review-peer-reviewed-fulltext-article-CCID" target="_blank" rel="noopener">CCID</a></li>
<li id="ref-2">Cardiovascular profile of xanthelasma palpebrarum (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3705817/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Lipid prevalence, CV risk, treatments, recurrence", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Xanthoma subtypes, workup, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "xancalc"]], "qc")}
` }
]
});
