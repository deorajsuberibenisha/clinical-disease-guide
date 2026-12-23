/* Congenital adrenal hyperplasia (CAH) — NEW (batch N-197, 22 Dec 2026). Related: differences-sex-development, adrenal-insufficiency, puberty-disorders, newborn-examination, hyponatraemia-child, potassium-adult, pcos-adult, short-stature, tall-stature, infertility-adult. Sources (search summaries): Speiser PW, et al. Congenital adrenal hyperplasia due to steroid 21-hydroxylase deficiency: Endocrine Society clinical practice guideline 2018 (JCEM 2018;103:4043; PMC6456929; endocrine.org guideline resources and press release; EurekAlert): universal newborn screening; two-tier (immunoassay then LC-MS/MS), LC-MS/MS labs in QA programme; positive screens to paediatric endocrinologist, cosyntropin testing as needed; hydrocortisone maintenance in growing individuals, against oral suspension and chronic long-acting potent glucocorticoids; monitor mineralocorticoid deficiency/excess; sick-day education — increase glucocorticoid not mineralocorticoid; avoid prenatal dexamethasone except ethics protocols. 2010 guideline (PMC2936060): ~75% classic salt-wasting. Archives Dis Child Education &amp; Practice 2021 (ep.bmj.com 106:354). Hydrocortisone 10–15 mg/m²/day, fludrocortisone 0.05–0.2 mg, salt 1–2 g/day infants, 17-OHP cut-offs, stress dosing, adult prednisolone/dexamethasone, TART, fertility recalled, marked. Calculator: cahcalc. */
registerPage({
id: "congenital-adrenal-hyperplasia",
title: "Congenital adrenal hyperplasia (CAH)",
subtitle: "Congenital adrenal hyperplasia is a group of autosomal recessive defects in cortisol synthesis. Over 95% are 21-hydroxylase deficiency (CYP21A2), affecting about 1 in 15,000 births. In classic CAH, about 75% are salt-wasting: they present at 1–3 weeks with vomiting, dehydration, hyponatraemia, hyperkalaemia and shock. Girls have virilised genitalia (atypical genitalia at birth); boys look normal and are missed without screening. Simple virilising and non-classic forms present later with precocious pubarche, accelerated growth, hirsutism or infertility. Diagnosis is a raised 17-hydroxyprogesterone, with ACTH stimulation if borderline. The Endocrine Society 2018 recommends universal newborn screening and hydrocortisone (not long-acting steroids) in growing children, plus fludrocortisone and salt in salt-wasters. Teach sick-day glucocorticoid rules and emergency IM hydrocortisone, and give multidisciplinary care.",
age: "Neonates to adults", specs: ["endo","paeds","neo","obg"],
keywords: ["congenital adrenal hyperplasia","CAH","21-hydroxylase deficiency","17-hydroxyprogesterone","salt-wasting crisis","ambiguous genitalia","virilisation female newborn","non-classic CAH","hydrocortisone children","fludrocortisone","newborn screening CAH","adrenal crisis neonate"],
related: ["differences-sex-development","adrenal-insufficiency","puberty-disorders","potassium-adult","pcos-adult","short-stature","tall-stature","infertility-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Universal newborn screening; hydrocortisone in growing children (no long-acting potent steroids);${r(1)} increase glucocorticoid in illness;${r(1,2)} ~75% of classic CAH is salt-wasting.${r(3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>CYP21A2.</p></div>
<div><h4>Test</h4><p>17-OHP.</p></div>
<div><h4>Girl</h4><p>Atypical genitalia.</p></div>
<div><h4>Boy</h4><p>Crisis 1–3 wk.</p></div>
<div><h4>Treat</h4><p>HC + fludro.</p></div>
<div><h4>Illness</h4><p>Double/triple.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Newborn screening for CAH is not routine in Bhutan, so suspect it in any neonate with atypical genitalia or a boy with vomiting, poor feeding and low sodium/high potassium at 1–3 weeks ${LB.loc()}. Do not assign sex hastily; refer to JDWNRH paediatrics and give IV hydrocortisone in crisis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Classic CAH ~1:15,000 births; non-classic more common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cortisol deficiency → ACTH excess → adrenal hyperplasia and shunting to androgens; aldosterone deficiency causes salt wasting.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Glucocorticoid choice in adults; prenatal dexamethasone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Virilised 46,XX newborn; salt-wasting crisis; early pubarche, tall then short adult, hirsutism, menstrual irregularity, infertility; testicular adrenal rest tumours.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other DSD, sepsis, pyloric stenosis (alkalosis), renal salt wasting, adrenal hypoplasia, PCOS (non-classic), androgen-secreting tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>17-OHP (after 48 h), U&E, glucose, renin, cortisol, karyotype, pelvic US.</li><li>ACTH stimulation if equivocal; CYP21A2 genetics.</li><li>Bone age in children.</li></ul>
` },

{ id: "staging", title: "CAH dose tool", html: `
<p>Enter height, weight and status: the tool estimates BSA, hydrocortisone and stress doses.</p>
<div class="calc" data-calc="cahcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Crisis: IV saline/dextrose, hydrocortisone IV bolus, correct K⁺.</li><li>Maintenance (children): hydrocortisone ~10–15 mg/m²/day in 3 doses.${r(1)}</li><li>Salt-wasters: fludrocortisone; infants salt supplements.</li><li>Sick-day rules, emergency IM hydrocortisone kit, alert card.${r(1)}</li><li>DSD multidisciplinary team; surgery decisions shared.</li><li>Monitor growth, bone age, 17-OHP/androstenedione, BP, renin.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")}; ${dr("prednisolone")}; ${dr("dexamethasone")}; fludrocortisone, oral hydrocortisone granules (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: specialist; continue hydrocortisone/prednisolone (not dexamethasone), stress dose in labour.</li><li>Adolescents: transition and adherence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["2-week boy, Na 122, K 7.5, shocked", "Salt-wasting CAH: hydrocortisone, saline, glucose"],["Newborn with atypical genitalia", "Defer sex assignment; 17-OHP, karyotype"],["Woman with hirsutism, high 17-OHP", "Non-classic CAH"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, death, short stature, iatrogenic Cushing, infertility, psychosocial issues.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Paediatric endocrine 3–4 monthly in infancy, then 4–6 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Atypical genitalia or salt-wasting infant", [F.s("17-OHP, U&E, glucose, karyotype"), F.a, F.d("CAH?"), F.b([["Crisis", F.e("IV hydrocortisone + saline")], ["Stable", F.e("Hydrocortisone + fludrocortisone + salt; MDT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing boys", "Death in crisis", "Check U&E in vomiting infant"],["Long-acting steroids in children", "Growth suppression", "Hydrocortisone"],["No sick-day plan", "Crisis", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest enzyme defect?", "21-hydroxylase.")}
${qa("Intern/MO", "Electrolytes in salt-wasting?", "Low sodium, high potassium.")}
${qa("Specialist", "Diagnostic marker?", "Raised 17-hydroxyprogesterone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Speiser PW, et al. Endocrine Society CAH guideline 2018 (PMC6456929) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6456929" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Endocrine Society. CAH guideline resources (via search summary). <a href="https://www.endocrine.org/clinical-practice-guidelines/congenital-adrenal-hyperplasia-guideline-resources" target="_blank" rel="noopener">Endocrine Society</a></li>
<li id="ref-3">Speiser PW, et al. CAH guideline 2010 (PMC2936060) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2936060" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening, hydrocortisone, sick-day, prenatal, 75% SW", "<span class='warn'>Search summary</span>", "Endocrine Society"],["Doses, cut-offs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cahcalc"]], "qc")}
` }
]
});
