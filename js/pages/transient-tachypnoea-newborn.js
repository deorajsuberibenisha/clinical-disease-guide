/* Transient tachypnoea of the newborn (TTN) — NEW (batch N-202, 22 Dec 2026). Related: rds-child, meconium-aspiration-syndrome, neosepsis-child, pphn-child, cpap-child, preterm-child, idm-child, previous-caesarean-vbac, chd-child, neotherm-child. Sources (search summaries): TTN reviews and guidelines (PMC9260080; WA CAHS Neonatology TTN guideline; Frontiers in Pediatrics 2022 10.3389/fped.2022.878536; Stony Brook Renaissance TTN; ClinicalTrials NCT01082900 prophylactic delivery-room CPAP; UH Hospitals health library; Wikipedia): most common after caesarean without labour &gt; 35 weeks; elective CS before 39 weeks risk; self-limiting up to ~3 days; withhold oral feeds if RR &gt; 60 to prevent aspiration; oxygen and CPAP; CPAP mainstay (questions remain); late-preterm betamethasone reduced TTN, CPAP and FiO2 need; postnatal steroid evidence inconclusive (Cochrane). CXR features, diagnosis of exclusion, sepsis screen, no diuretics/salbutamol routinely (Cochrane), resolution 24–72 h, red flags (FiO2 &gt; 0.4, worsening beyond 6 h) recalled, marked. Calculator: ttncalc. */
registerPage({
id: "transient-tachypnoea-newborn",
title: "Transient tachypnoea of the newborn (TTN)",
subtitle: "Transient tachypnoea of the newborn is self-limiting respiratory distress from delayed clearance of fetal lung fluid. It is the commonest cause of neonatal respiratory distress at term. Risk factors are caesarean section without labour (especially elective before 39 weeks), late preterm birth, maternal diabetes or asthma, male sex and macrosomia. Tachypnoea (> 60/min) starts within hours of birth, with mild grunting and recession and modest oxygen need. It usually resolves within 24–72 hours. CXR shows perihilar streaking, fluid in the fissures and hyperinflation. TTN is a diagnosis of exclusion: rule out sepsis (risk factors, CRP, culture with antibiotics if concerned), RDS, pneumonia, MAS, pneumothorax and congenital heart disease. Management is supportive: oxygen to target saturations, CPAP if needed, and tube or IV feeds when respiratory rate is very high (> 60–80). Avoid routine diuretics or salbutamol. Prevention: plan elective caesarean at ≥ 39 weeks. Antenatal corticosteroids in late preterm or early-term elective caesarean reduce TTN in some studies.",
age: "Newborns (term and late preterm)", specs: ["neo","paeds"],
keywords: ["transient tachypnoea of the newborn","TTN","wet lung","retained fetal lung fluid","elective caesarean respiratory distress","newborn tachypnoea","neonatal respiratory distress term","CPAP newborn","perihilar streaking","late preterm breathing","grunting newborn","caesarean 39 weeks"],
related: ["rds-child","meconium-aspiration-syndrome","neosepsis-child","pphn-child","cpap-child","preterm-child","idm-child","previous-caesarean-vbac","chd-child","neotherm-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest after caesarean without labour; elective CS &lt; 39 weeks is a risk factor;${r(1)} self-limiting, ~3 days; oxygen and CPAP; hold oral feeds if RR &gt; 60;${r(1,2)} late-preterm betamethasone reduced TTN.${r(3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Lung fluid.</p></div>
<div><h4>Risk</h4><p>CS no labour.</p></div>
<div><h4>Onset</h4><p>Hours.</p></div>
<div><h4>Lasts</h4><p>24–72 h.</p></div>
<div><h4>Treat</h4><p>O₂, CPAP.</p></div>
<div><h4>Exclude</h4><p>Sepsis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bubble CPAP is available in many district hospital newborn units; observe tachypnoeic babies with SpO₂ monitoring and give antibiotics if any sepsis risk factor ${LB.loc()}. Refer if FiO₂ &gt; 0.4 or worsening after 6 hours ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5–6 per 1000 term births; higher after elective caesarean ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Labour catecholamines activate epithelial sodium channels that clear lung fluid; absent labour leaves fluid, reducing compliance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroids before term elective CS; prophylactic CPAP.${r(3,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>RR &gt; 60, mild grunting/recession, minimal cyanosis, improving over 24–72 h.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis/pneumonia, RDS, MAS, pneumothorax, CHD, PPHN, metabolic acidosis, hypoglycaemia, hypothermia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR (perihilar streaks, fissure fluid); blood gas if worsening.</li><li>Sepsis screen if risk factors; glucose.</li></ul>
` },

{ id: "staging", title: "TTN tool", html: `
<p>Enter observations: the tool assesses severity and red flags.</p>
<div class="calc" data-calc="ttncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oxygen to SpO₂ 91–95%; CPAP if increased work of breathing.${r(1,2)}</li><li>Hold oral feeds if RR &gt; 60–80; NG/IV fluids.${r(1)}</li><li>Antibiotics if sepsis cannot be excluded; stop at 36–48 h if cultures negative.</li><li>No routine diuretics or salbutamol.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ampicillin")}; ${dr("gentamicin")}; ${dr("dextrose")}; ${dr("dexamethasone")} (antenatal, selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infant of diabetic mother: check glucose; higher risk.</li><li>Late preterm: overlap with RDS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elective CS 37 weeks, RR 80, FiO₂ 0.3", "CPAP, NG feeds, sepsis screen"],["Worse at 12 h, FiO₂ 0.5", "Not typical TTN — reassess (RDS, PPHN, pneumothorax)"],["Well baby, RR 65 at 2 h", "Observe, recheck"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Usually none; air leak, PPHN rarely.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>None needed after resolution.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Term baby tachypnoeic after birth", [F.s("SpO₂, CXR, sepsis risk"), F.a, F.d("Improving in 24–72 h?"), F.b([["Yes", F.e("TTN — supportive")], ["No/worse", F.e("Reassess differential")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling sepsis TTN", "Missed sepsis", "Screen if risk"],["Feeding at RR 90", "Aspiration", "Hold feeds"],["Elective CS at 37 weeks", "More TTN", "Plan ≥ 39 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Caesarean without labour.")}
${qa("Intern/MO", "Usual duration?", "24–72 hours.")}
${qa("Specialist", "Prevention?", "Elective CS at ≥ 39 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">TTN review (PMC9260080) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9260080" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WA CAHS. Transient tachypnoea of the newborn guideline (via search summary). <a href="https://cahs.health.wa.gov.au/~/media/HSPs/CAHS/Documents/Health-Professionals/Neonatology-guidelines/Transient-Tachypnoea-of-the-Newborn.pdf" target="_blank" rel="noopener">CAHS</a></li>
<li id="ref-3">TTN review (Front Pediatr 2022) (via search summary). <a href="https://www.frontiersin.org/journals/pediatrics/articles/10.3389/fped.2022.878536/pdf" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-4">Prophylactic delivery-room CPAP for TTN (NCT01082900) (via search summary). <a href="https://clinicaltrials.gov/study/NCT01082900" target="_blank" rel="noopener">ClinicalTrials.gov</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors, course, CPAP, feeds, steroid evidence", "<span class='warn'>Search summary</span>", "Reviews/CAHS"],["Red flags, no diuretics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ttncalc"]], "qc")}
` }
]
});
