/* Stunting in children — NEW (batch N-379, 22 Dec 2026). Related: growth-monitoring, short-stature, moderate-acute-malnutrition, sam-child, complementary-feeding, breastfeeding, anaemia-child, worms-child, zinc-deficiency, wash-hygiene. Sources (search summaries): WHO Global Nutrition Targets 2025 stunting policy brief (WHO/NMH/NHD/14.3 — definition, first 1000 days, determinants); Our World in Data stunting definition (length vs height, −3 SD severe); Nature 2023 pooled analysis of 32 cohorts (early faltering, prenatal/life-course interventions); UNICEF SDG briefing note. Consequences, drivers, intervention package, pathological short stature red flags recalled, marked. Calculator: stuntcalc. */
registerPage({
id: "stunting-child",
title: "Stunting in children",
subtitle: "WHO definition (via search summary): length/height-for-age more than 2 SD below the WHO Child Growth Standards median (severe below −3 SD); length under 2 years, standing height from 2 years; largely irreversible outcome of poor nutrition and repeated infections in the first 1000 days (conception to age 2); determinants — maternal nutrition, feeding practices, sanitation, infections and health-care access; pooled cohort analysis (Nature 2023) shows linear growth faltering starts before birth and before 6 months, so prenatal and early postnatal interventions and women's nutrition across the life course are needed. Recalled: consequences — poorer cognition and school performance, lower adult earnings, higher later obesity/NCD risk, obstructed labour in short women; drivers — low birth weight/fetal growth restriction, short birth interval, adolescent pregnancy, non-exclusive breastfeeding, poor complementary feeding (diversity, frequency, animal-source foods), diarrhoea, intestinal worms, environmental enteropathy, poverty; interventions — maternal nutrition (iron-folic acid, balanced energy-protein), exclusive breastfeeding 6 months, complementary feeding with diverse foods from 6 months, vitamin A, zinc for diarrhoea, deworming, WASH, immunisation, growth monitoring and counselling; exclude endocrine/genetic causes of short stature if growth velocity low, disproportion, dysmorphism, or no catch-up;",
age: "Children under 5 (focus on first 1000 days)", specs: ["paeds","ph"],
keywords: ["stunting","stunted growth","chronic malnutrition","low height for age","length-for-age z-score","HAZ","first 1000 days","linear growth faltering","short child malnutrition","undernutrition height"],
related: ["growth-monitoring","short-stature","moderate-acute-malnutrition","sam-child","complementary-feeding","breastfeeding","anaemia-child","worms-child","zinc-deficiency","wash-hygiene"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child whose length or height is more than 2 standard deviations below the WHO median for age is stunted — the sign of long-term undernutrition and repeated infections, mostly in pregnancy and the first two years; it is largely irreversible after age 2 and harms learning and adult health, so prevention is key: good maternal nutrition, exclusive breastfeeding for 6 months, diverse complementary foods from 6 months, vitamin A, deworming, zinc for diarrhoea, clean water and sanitation, immunisation and regular growth monitoring.${r(1,2)}</p>
<div class="glance">
<div><h4>Define</h4><p>HAZ &lt; −2.</p></div>
<div><h4>Severe</h4><p>HAZ &lt; −3.</p></div>
<div><h4>Window</h4><p>First 1000 days.</p></div>
<div><h4>Prevent</h4><p>Breastfeed, diverse diet.</p></div>
<div><h4>Plus</h4><p>WASH, deworm.</p></div>
<div><h4>Exclude</h4><p>Disease if no catch-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, stunting has fallen substantially but remains a public-health concern, especially in rural districts; MCH clinics plot length at every visit, counsel on complementary feeding with eggs, pulses and vegetables, and give vitamin A and deworming per national schedule ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About one in five children under 5 worldwide is stunted (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic energy and micronutrient deficit plus infection and environmental enteropathy suppress the GH–IGF-1 axis and growth-plate activity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How much catch-up growth is possible after age 2.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short for age, often proportionate, normal weight-for-height or concurrent wasting.</li><li>Delayed development, anaemia, frequent infections.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Familial/constitutional short stature, hypothyroidism, GH deficiency, coeliac disease, CKD, Turner syndrome, skeletal dysplasia, chronic illness (HIV, TB, heart disease).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Accurate length/height, plot on WHO chart, growth velocity, parental heights.</li><li>Weight-for-height (wasting), MUAC; Hb.</li><li>Further tests (TSH, coeliac, renal, karyotype in girls) if red flags.</li></ul>
` },

{ id: "staging", title: "Stunting tool", html: `
<p>Enter z-score and features: the tool classifies and plans.</p>
<div class="calc" data-calc="stuntcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel: breastfeeding, complementary feeding (diversity, frequency, animal-source foods).${r(1,2)}</li><li>Treat infections, deworm, vitamin A, zinc with ORS for diarrhoea, iron if anaemic.</li><li>WASH and immunisation.</li><li>Treat concurrent wasting per protocol.</li><li>Monthly growth monitoring under 2.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_a")}; ${dr("albendazole")}; ${dr("zinc")} and ${dr("ors")} for diarrhoea; ${dr("ferrous")} for anaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Low birth weight/preterm: use corrected age; close follow-up.</li><li>Adolescent girls/pregnant women: nutrition to break cycle.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["18-month-old HAZ −2.5, eats rice only", "Diet diversity counselling, deworm, follow-up"],["Short 4-year-old with slow velocity, good diet", "Endocrine/coeliac work-up"],["Stunted and wasted child", "Treat wasting first per protocol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cognitive deficit, poor schooling, adult short stature, obstetric risk, NCDs.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly under 2; every 3 months to age 5.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Length plotted", [F.s("HAZ"), F.a, F.d("< −2?"), F.b([["Yes", F.e("Nutrition, infections, WASH; red flags?")], ["No", F.e("Routine monitoring")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Weighing only, not measuring length", "Missed stunting", "Measure length"],["Standing height under 2 years", "Measurement error", "Recumbent length"],["Assuming all short children are malnourished", "Missed disease", "Check red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO definition?", "Height-for-age < −2 SD.")}
${qa("Intern/MO", "Key window?", "First 1000 days.")}
${qa("Specialist", "When investigate for pathology?", "Low velocity, disproportion, dysmorphism, no catch-up.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO Global nutrition targets 2025: stunting policy brief (via search summary). <a href="https://www.who.int/Publications/I/Item/WHO-NMH-NHD-14.3" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">Early-childhood linear growth faltering, Nature 2023 (via search summary). <a href="https://www.nature.com/articles/s41586-023-06418-5.pdf" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, 1000 days, determinants", "<span class='warn'>Search summary</span>", "WHO"],["Interventions, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "stuntcalc"]], "qc")}
` }
]
});
