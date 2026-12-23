/* Moderate acute malnutrition (moderate wasting) in children under 5 — NEW (batch N-269, 22 Dec 2026). Related: sam-child, ftt-child, growth-monitoring, complementary-feeding, breastfeeding, anaemia-child, worms-child, wash-hygiene, immunisation-schedule, vitamin-a-eye. Sources (search summaries): WHO guideline on the prevention and management of wasting and nutritional oedema in infants and children under 5 (2023; briefing note June 2023): not all children with moderate wasting need SFF; all need a health assessment; prioritisation criteria for SFF vs counselling (MUAC 115–119 mm, WAZ &lt; −3, age &lt; 24 months, failure to recover, relapse); SFFs not a long-term solution; WHO eLENA — moderate MUAC ≥ 115 to &lt; 125 mm; no evidence-informed composition recommendations; prioritisation implementation study (PubMed 41353631). Routine care, follow-up/discharge criteria and MAMI recalled, marked. Calculator: mamcalc. */
registerPage({
id: "moderate-acute-malnutrition",
title: "Moderate acute malnutrition (moderate wasting) in children under 5",
subtitle: "Moderate wasting: weight-for-height (or length) z-score between −3 and −2, OR MUAC 115 to under 125 mm (age 6–59 months), WITHOUT nutritional oedema. Severe wasting (SAM: WHZ under −3, MUAC under 115 mm, or bilateral pitting oedema) has a separate page. Moderate wasting affects tens of millions of children worldwide (a high burden in South Asia). It raises the risk of death, severe wasting, infection and stunting. WHO 2023 guideline on wasting and nutritional oedema (key points): Every child with moderate wasting needs a health assessment: check for medical complications, infection (TB, HIV, malaria, diarrhoea, pneumonia), danger signs, feeding problems, and the caregiver's situation; Not every child needs a specially formulated food (SFF). Children at higher risk should be prioritised for SFFs (e.g. ready-to-use supplementary food or fortified blended food): MUAC 115–119 mm, WAZ under −3, age under 24 months, failure to recover with counselling alone, relapse, medical conditions or disability, or adverse social circumstances (caregiver illness, food insecurity, humanitarian settings); Others: nutrient-dense home foods plus nutrition counselling (animal-source foods, legumes, oil, fruit and vegetables; frequent meals; continued breastfeeding to 2 years or beyond); SFFs are a short-term measure, not a long-term solution; Infants under 6 months at risk of poor growth: assess mother and infant; support breastfeeding (the MAMI care pathway); Routine care (national protocols): vitamin A as per schedule; deworming (albendazole) from age 1–2; immunisations up to date; iron-folic acid or micronutrient powders per programme (not in malaria areas without screening); treat infections; WASH counselling. Follow-up every 2 weeks (weight, MUAC, oedema, appetite). Discharge when MUAC is 125 mm or more and/or WHZ is −2 or more on 2 consecutive visits (programme-specific). Refer to SAM management if the child deteriorates (MUAC under 115, oedema, or complications). Prevention: exclusive breastfeeding to 6 months, appropriate complementary feeding, maternal nutrition, WASH, social protection, growth monitoring.",
age: "Children 0–59 months", specs: ["paeds","ph"],
keywords: ["moderate acute malnutrition","moderate wasting","MAM MUAC 115-125 mm","weight for height z-score -2 -3","WHO 2023 wasting guideline","specially formulated foods prioritisation","ready to use supplementary food RUSF","nutrition counselling wasting","MAMI infants under 6 months","discharge criteria MAM","wasting South Asia","supplementary feeding programme"],
related: ["sam-child","ftt-child","growth-monitoring","breastfeeding","anaemia-child","worms-child","wash-hygiene","immunisation-schedule","vitamin-a-eye"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Moderate wasting (WHZ −3 to −2 or MUAC 115–124 mm, no oedema): assess every child for illness and feeding problems; give specially formulated foods to higher-risk children (MUAC 115–119, WAZ &lt; −3, &lt; 2 years, relapse, non-response, social risk) and nutrient-dense home foods with counselling to others; follow up 2-weekly; refer to SAM care if worse.${r(1,2,3)}</p>
<div class="glance">
<div><h4>MUAC</h4><p>115–124 mm.</p></div>
<div><h4>WHZ</h4><p>−3 to −2.</p></div>
<div><h4>Assess</h4><p>Every child.</p></div>
<div><h4>SFF</h4><p>Prioritised.</p></div>
<div><h4>Others</h4><p>Home foods.</p></div>
<div><h4>Review</h4><p>2-weekly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Wasting in Bhutan is lower than regional averages but persists in poorer and remote households; use MUAC tapes at outreach clinics, counsel on local nutrient-dense foods (eggs, dairy, lentils, buckwheat, green vegetables), and link families to social support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Early treatment prevents SAM and death ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inadequate intake and infection cycle; loss of fat and muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MUAC prioritisation thresholds; SFF vs food-based approaches.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Thinness, reduced MUAC, poor weight gain; no oedema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SAM, chronic disease (TB, HIV, cardiac, renal), stunting, constitutional thinness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Anthropometry; Hb, malaria test, TB/HIV screening as indicated.</li></ul>
` },

{ id: "staging", title: "MAM classifier", html: `
<p>Enter measurements: the tool classifies and suggests care.</p>
<div class="calc" data-calc="mamcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Health assessment, SFF if prioritised, counselling, follow-up.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_a")} (per schedule); ${dr("albendazole")} (deworming); ${dr("amoxicillin")} only if infection; micronutrients per programme.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants &lt; 6 months: MAMI pathway, breastfeeding support.</li><li>Children with disability: higher priority.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MUAC 117 mm, 14 months", "High priority — SFF + counselling"],["MUAC 123 mm, 4 years, well, food secure", "Counselling + home foods, 2-weekly review"],["MUAC falls to 112 mm", "SAM pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SAM, infections, stunting, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2-weekly until recovered; then growth monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child 6–59 months", [F.s("MUAC, WHZ, oedema"), F.a, F.d("MUAC 115–124 or WHZ −3 to −2, no oedema?"), F.b([["Yes", F.e("Health assessment → prioritise SFF or counselling")], ["No", F.e("SAM pathway or routine growth monitoring")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing oedema check", "Missed SAM", "Press both feet"],["SFF as long-term", "Dependency", "Food-based plan"],["No medical assessment", "Missed TB/HIV", "Assess every child"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MUAC for moderate wasting?", "115 to &lt; 125 mm.")}
${qa("Intern/MO", "Who gets SFF priority?", "MUAC 115–119, WAZ &lt; −3, &lt; 2 years, relapse/non-response.")}
${qa("Specialist", "WHO 2023 key change?", "Not all children with moderate wasting need SFF.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Guideline on the prevention and management of wasting and nutritional oedema (2023) (via search summary). <a href="https://www.who.int/publications/i/item/9789240082830" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO eLENA: supplementary foods for MAM (via search summary). <a href="https://www.who.int/tools/elena/interventions/food-children-mam" target="_blank" rel="noopener">eLENA</a></li>
<li id="ref-3">Applying WHO prioritisation criteria for moderate wasting (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41353631/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, SFF prioritisation, assessment", "<span class='warn'>Search summary</span>", "WHO 2023"],["Routine care, discharge, MAMI", "<span class='warn'>Recalled</span>", "Check national protocol"],["Calculator", "<span class='pass'>Tested</span>", "mamcalc"]], "qc")}
` }
]
});
