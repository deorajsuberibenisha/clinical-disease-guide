/* Small for gestational age infant: newborn care and follow-up — NEW (batch N-259, 22 Dec 2026). Related: fetal-growth-restriction, neonatal-hypoglycaemia, neotherm-child, neonatal-polycythaemia, preterm-child, breastfeeding, growth-monitoring, short-stature, neonatal-thrombocytopenia, nec-child. Sources: no search run for this topic this batch — content recalled from RCOG Green-top 31 (SGA fetus, 2014/2024), BAPM hypoglycaemia framework (SGA at risk), WHO recommendations on care of low-birthweight infants (2022: kangaroo care), INTERGROWTH-21st standards, international consensus on children born SGA (Clayton 2007; growth hormone), marked. Calculator: sgacalc. */
registerPage({
id: "sga-infant",
title: "Small for gestational age infant: newborn care and follow-up",
subtitle: "SGA means birthweight under the 10th centile for gestation and sex (severe: under the 3rd). It includes constitutionally small but healthy babies and growth-restricted (FGR) babies. Very common in South Asia. Causes: Placental insufficiency (pre-eclampsia, hypertension, smoking, high altitude); Maternal undernutrition, anaemia; Infection (CMV, toxoplasma, rubella, malaria); Chromosomal or genetic disorders (trisomy 13/18, Silver–Russell); Multiple pregnancy, drugs or alcohol; Asymmetric SGA (head-sparing) suggests late placental insufficiency; symmetric SGA suggests early insult, infection or genetic cause. Neonatal problems: Hypoglycaemia (poor glycogen stores): monitor pre-feed glucose for at least 24 hours; Hypothermia: keep warm, skin-to-skin, kangaroo care; Polycythaemia and hyperviscosity; Thrombocytopenia, neutropenia; Hypocalcaemia; Feeding difficulties; Perinatal asphyxia, meconium aspiration; NEC (with absent or reversed end-diastolic flow antenatally); Infection; Care: Examine for dysmorphism and congenital infection signs (hepatosplenomegaly, rash, microcephaly); Check FBC (haematocrit, platelets) if significant; glucose monitoring; temperature; Early and frequent breastfeeding; supplement with expressed milk or formula if needed; Plot on WHO or INTERGROWTH charts; Delayed discharge until feeding, temperature and glucose are stable; Long term: most catch up by age 2. About 10% remain short: consider growth hormone (licensed for SGA without catch-up by age 4). Higher risk of neurodevelopmental issues, and adult metabolic syndrome (DOHaD): avoid excessive rapid weight gain; monitor BP.",
age: "Newborns and children", specs: ["neo","paeds"],
keywords: ["small for gestational age","SGA newborn","fetal growth restriction baby","birthweight below 10th centile","asymmetric symmetric growth restriction","SGA hypoglycaemia monitoring","SGA polycythaemia","kangaroo mother care","catch-up growth","growth hormone SGA","INTERGROWTH charts","DOHaD metabolic risk"],
related: ["fetal-growth-restriction","neonatal-hypoglycaemia","neotherm-child","preterm-child","breastfeeding","growth-monitoring","short-stature","neonatal-thrombocytopenia","nec-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Birthweight &lt; 10th centile: monitor glucose for ≥ 24 h, keep warm (skin-to-skin/kangaroo), feed early and often, check haematocrit and platelets if severe, look for congenital infection or syndrome; most catch up by 2 years — refer those who don't for growth review; avoid excessive rapid weight gain.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>&lt; 10th centile.</p></div>
<div><h4>Glucose</h4><p>≥ 24 h.</p></div>
<div><h4>Warmth</h4><p>Kangaroo.</p></div>
<div><h4>Blood</h4><p>Hct, platelets.</p></div>
<div><h4>Look for</h4><p>TORCH, syndrome.</p></div>
<div><h4>Long-term</h4><p>Catch-up by 2.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Low birthweight remains common in Bhutan; kangaroo mother care and early breastfeeding are national priorities; high-altitude residence contributes to lower birthweight ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common; increased short- and long-term risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced substrate supply; fetal adaptation (DOHaD).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Centile charts (customised vs population).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Thin, wasted (asymmetric) or proportionally small.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Preterm AGA; constitutionally small.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, FBC, temperature; TORCH/CMV if symmetric or signs; genetics if dysmorphic.</li></ul>
` },

{ id: "staging", title: "SGA tool", html: `
<p>Enter birthweight centile and features: the tool lists monitoring.</p>
<div class="calc" data-calc="sgacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Warmth, glucose, feeding, review.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Usually none; ${dr("vitamin_k")} at birth.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm + SGA: highest risk.</li><li>Twins: discordant growth.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["2.1 kg term, asymmetric, glucose 1.8", "Gel + feed; monitor"],["Symmetric SGA, microcephaly, hepatosplenomegaly", "Congenital CMV — PCR"],["Age 4, still < 2nd centile height", "Growth hormone referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, hypothermia, polycythaemia, NEC, short stature, metabolic disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth monitoring to age 2–4; neurodevelopment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Birthweight < 10th centile", [F.s("Glucose, temperature, feeding"), F.a, F.d("Symmetric / dysmorphic / signs of infection?"), F.b([["Yes", F.e("TORCH, genetics")], ["No", F.e("Routine SGA care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No glucose checks", "Brain injury", "Monitor 24 h"],["Early discharge", "Hypothermia, poor feeding", "Stable first"],["Overfeeding later", "Metabolic risk", "Steady growth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SGA definition?", "&lt; 10th centile.")}
${qa("Intern/MO", "Key early risk?", "Hypoglycaemia.")}
${qa("Specialist", "GH indication?", "No catch-up by age 4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG Green-top 31. Small-for-gestational-age fetus (recalled, not searched). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-2">WHO recommendations for care of preterm or low-birth-weight infants (2022) (recalled). <a href="https://www.who.int/publications/i/item/9789240058262" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Clayton PE, et al. Consensus on children born SGA (2007) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/17200213/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, risks, care", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "sgacalc"]], "qc")}
` }
]
});
