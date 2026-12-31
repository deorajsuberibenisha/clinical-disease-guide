/* Congenital hypothyroidism — NEW (batch N-375, 22 Dec 2026). Related: thyroid-child, newborn-blood-spot-screening, thyroid-function-tests, thyroid-pregnancy, down-child, growth-monitoring, developmental-regression, jaundice-adult-approach, newborn-examination, sick-euthyroid-syndrome. Sources (search summaries): ENDO-ERN/ESPE congenital hypothyroidism consensus 2020 update (Thyroid 2021; PubMed 33272083 — start ≤ 2 weeks, immediate if low fT4/high TSH, borderline TSH 6–20 retest); ESPE 2014 guideline (JCEM 99:363 — 10–15 µg/kg/day); pediatric review (TSH < 5, fT4 upper half). Features, causes, screening, administration, monitoring schedule, re-evaluation recalled, marked. Calculator: chtcalc. */
registerPage({
id: "congenital-hypothyroidism",
title: "Congenital hypothyroidism",
subtitle: "ESPE/ENDO-ERN 2020 update (via search summary): start levothyroxine as soon as possible and no later than 2 weeks after birth or immediately after confirmatory serum results; treat at once if serum free T4 low and TSH clearly high; borderline TSH 6–20 mU/L after day 21 — treat and retest, or retest in 1–2 weeks; ESPE 2014: initial dose 10–15 µg/kg/day; aim TSH < 5 and free T4 in the upper half of the age range. Recalled: commonest preventable cause of intellectual disability; most babies look normal at birth — prolonged jaundice, poor feeding, constipation, large tongue, umbilical hernia, large fontanelle, hypotonia later; screening by heel-prick TSH (day 2–5); causes — dysgenesis (most), dyshormonogenesis, iodine deficiency, maternal antithyroid drugs/antibodies (transient); crush tablet in small amount of water/milk, avoid soy/iron/calcium at same time; check free T4/TSH 1–2 weeks after starting, every 1–2 months in first 6 months, every 3–4 months to age 3; re-evaluate at age 3 if no permanent cause;",
age: "Newborns and infants", specs: ["neo","paeds","endo"],
keywords: ["congenital hypothyroidism","newborn thyroid screening","heel prick TSH","cretinism","prolonged jaundice thyroid","levothyroxine baby","thyroid dysgenesis","transient hypothyroidism newborn","large tongue baby","neonatal hypothyroidism"],
related: ["thyroid-child","newborn-blood-spot-screening","thyroid-function-tests","thyroid-pregnancy","down-child","growth-monitoring","developmental-regression","jaundice-adult-approach","newborn-examination","sick-euthyroid-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Babies born with an underactive or missing thyroid usually look normal at first but, untreated, lose IQ permanently — so the heel-prick screen measures TSH in the first days of life; any positive screen needs same-week serum TSH and free T4, and levothyroxine (about 10–15 µg/kg/day, crushed in a little water or milk) should start within the first two weeks, with frequent blood tests to keep TSH below 5 and free T4 in the upper half of normal.${r(1,2)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Heel-prick TSH.</p></div>
<div><h4>Positive</h4><p>Serum TSH, fT4.</p></div>
<div><h4>Start</h4><p>≤ 2 weeks.</p></div>
<div><h4>Dose</h4><p>10–15 µg/kg.</p></div>
<div><h4>Target</h4><p>TSH &lt; 5.</p></div>
<div><h4>Review</h4><p>Age 3.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborn screening is expanding; where screening is not yet available, check TSH in any baby with prolonged jaundice, poor feeding, constipation or a large tongue, and ensure iodised salt in pregnancy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 2,000–3,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thyroid hormone is essential for brain myelination and growth in the first 2–3 years.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting dose (10 vs 15 µg/kg) and management of borderline TSH.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often none at birth.</li><li>Prolonged jaundice, sleepiness, poor feeding, constipation, hoarse cry, macroglossia, umbilical hernia, wide posterior fontanelle, dry skin, hypotonia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Transient hypothyroidism (maternal drugs/antibodies, iodine), central hypothyroidism (low TSH, low fT4), sick euthyroid, prematurity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum TSH and free T4 (age-specific ranges).</li><li>Thyroid ultrasound or scintigraphy (optional, don't delay treatment).</li><li>Maternal thyroid history; thyroglobulin.</li></ul>
` },

{ id: "staging", title: "Congenital hypothyroidism tool", html: `
<p>Enter weight and results: the tool gives the starting dose and plan.</p>
<div class="calc" data-calc="chtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Levothyroxine 10–15 µg/kg once daily, crushed, same time daily.${r(1,2)}</li><li>Avoid soy formula, iron, calcium within 4 h.</li><li>Recheck 1–2 weeks after starting and after any dose change.</li><li>Re-evaluate at 3 years (trial off) if no permanent cause proven.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thyroxine")} (levothyroxine).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: delayed TSH rise — repeat screen.</li><li>Down syndrome: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Screen TSH 80, baby well", "Serum test; start treatment same day"],["TSH 12 at 3 weeks, fT4 normal", "Treat and retest, or retest in 1–2 weeks"],["Poor adherence at 1 year", "Counsel; IQ at stake"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intellectual disability, short stature, delayed development if untreated or under-treated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 1–2 months to 6 months, every 3–4 months to 3 years; growth and development checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Positive newborn TSH screen", [F.s("Serum TSH + fT4 same week"), F.a, F.d("fT4 low / TSH clearly high?"), F.b([["Yes", F.e("Start levothyroxine now")], ["Borderline", F.e("Treat + retest or retest 1–2 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for scan before treating", "Lost IQ", "Treat first"],["Liquid mixed in full bottle", "Dose lost", "Small volume"],["Ignoring prolonged jaundice", "Missed diagnosis", "Check TSH"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening test?", "Heel-prick TSH.")}
${qa("Intern/MO", "Starting dose?", "10–15 µg/kg/day levothyroxine.")}
${qa("Specialist", "Latest start time?", "Within 2 weeks of birth.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ENDO-ERN/ESPE congenital hypothyroidism consensus 2020 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33272083/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESPE congenital hypothyroidism guideline 2014 (via search summary). <a href="https://academic.oup.com/jcem/article/99/2/363/2536748" target="_blank" rel="noopener">JCEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Timing, dose, targets", "<span class='warn'>Search summary</span>", "ESPE 2014/2020"],["Features, follow-up schedule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chtcalc"]], "qc")}
` }
]
});
