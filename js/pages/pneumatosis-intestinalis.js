/* Pneumatosis intestinalis (adults) — NEW (batch N-415, 22 Dec 2026). Related: mesenteric-ischaemia, bowel-obstruction-adult, nec-child, systemic-sclerosis, copd-adult, perforated-peptic-ulcer, acute-abdomen-adult, mesenteric-venous-thrombosis, caecal-volvulus, long-term-steroid-therapy. Sources (search summaries): Contemporary systematic review (PMC10890206 — 49.2% conservative, 36.9% surgery, lactate > 2, PVG, instability); management review (PMC4334205 — predictors list, 66% emergent surgery); BMC Surg 2016 (s12893-016-0158-x — poor predictors); PMC4938969 (necrosis risk cohort); J Nippon Med Sch 2021 (PVG series 32% conservative success); PMC10914074, PMC4932613, PMC7377522, PMC11415091; Springer postoperative PI/PVG. Benign vs dangerous causes, CT patterns, conservative measures, oxygen, drug withdrawal, balanced pneumoperitoneum recalled, marked. Calculator: picalc. */
registerPage({
id: "pneumatosis-intestinalis",
title: "Pneumatosis intestinalis (adults)",
subtitle: "Systematic review and reviews (via search summary): 2022-literature systematic review — conservative management 49.2%, surgery 36.9%, surgery concentrated in unstable patients with bowel ischaemia signs, lactate > 2 mmol/L and portal venous gas (PVG); haemodynamic instability associated with ischaemia/necrosis/perforation; predictors of surgery — hypotension, acute abdomen, raised lactate, low bicarbonate, high WCC, age ≥ 60, rising creatinine, CT ascites/PVG/bowel dilatation; emergent surgery in up to 66% in some series; other data — lactate, pH, WCC, bicarbonate poor predictors of ischaemia; adult PVG series — conservative success 32%, markers insufficient to avoid non-therapeutic laparotomy; PVG historically 75% mortality (1978); PI and PVG coexist in 60–80%; optimal strategy debated. Recalled: gas in bowel wall — sign not disease; benign causes — COPD/asthma, steroids, chemotherapy/targeted drugs, immunosuppression/transplant, connective tissue disease (scleroderma), alpha-glucosidase inhibitors, endoscopy, pneumatosis cystoides (colon, cystic); life-threatening — mesenteric ischaemia, volvulus, obstruction, toxic megacolon, necrotising enterocolitis; CT — linear vs cystic (cystic more benign), assess bowel wall enhancement, mesenteric vessels; management — stable, benign pattern: bowel rest, IV fluids, antibiotics (metronidazole), oxygen (high-flow/hyperbaric for cystoides), stop causative drugs, serial exam and lactate; unstable or peritonitis: laparotomy/laparoscopy; pneumoperitoneum from ruptured cysts may be benign (\"balanced pneumoperitoneum\") if patient well.",
age: "Adults (also neonates — NEC)", specs: ["surg","gi","emerg"],
keywords: ["pneumatosis intestinalis","pneumatosis coli","pneumatosis cystoides intestinalis","gas in bowel wall","intramural gas","portal venous gas","benign pneumoperitoneum","bowel wall air ct"],
related: ["mesenteric-ischaemia","bowel-obstruction-adult","nec-child","systemic-sclerosis","copd-adult","perforated-peptic-ulcer","acute-abdomen-adult","mesenteric-venous-thrombosis","caecal-volvulus","long-term-steroid-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gas in the bowel wall on CT is a sign, not a diagnosis — it ranges from harmless (cystic pneumatosis with COPD, steroids, chemotherapy or scleroderma in a well patient) to fatal (bowel ischaemia); decide by the patient: hypotension, peritonism, lactate above 2 mmol/L, portal venous gas, ascites or a non-enhancing bowel point to ischaemia and need surgery, whereas a stable patient with a soft abdomen can be managed with bowel rest, antibiotics, oxygen and close review.${r(1,2)}</p>
<div class="glance">
<div><h4>CT</h4><p>Gas in wall.</p></div>
<div><h4>Benign</h4><p>Cystic, well.</p></div>
<div><h4>Danger</h4><p>Lactate, PVG.</p></div>
<div><h4>Unstable</h4><p>Surgery.</p></div>
<div><h4>Stable</h4><p>Bowel rest.</p></div>
<div><h4>Review</h4><p>Serial exams.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT reports of pneumatosis need immediate surgical review in regional and referral hospitals; a well patient can be observed with IV fluids, ${dr("metronidazole")} plus ${dr("ceftriaxone")}, oxygen and repeat lactate; unstable patients need laparotomy at JDWNRH or a regional hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found more often with widespread CT use; most adult cases benign (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gas enters the bowel wall through mucosal breaks (ischaemia, trauma), bacterial gas production, or from alveolar rupture tracking along vessels (pulmonary theory).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Predictive value of lactate and other markers is contested.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often incidental or mild: bloating, diarrhoea, mucus, rectal bleeding.</li><li>Dangerous: severe pain, peritonism, sepsis, shock.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mesenteric ischaemia", "Pain out of proportion, lactate, vessel occlusion"],["Volvulus/obstruction", "Dilated loops, whirl sign"],["Pseudopneumatosis", "Gas trapped between stool and wall"],["Perforation", "Free gas with peritonitis"],["NEC (neonate)", "Preterm, feeding intolerance"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT abdomen with contrast (pattern, PVG, enhancement, vessels).</li><li>Lactate, VBG (bicarbonate), FBC, creatinine.</li></ul>
` },

{ id: "staging", title: "Pneumatosis tool", html: `
<p>Enter lactate, age and findings: the tool estimates risk and suggests management.</p>
<div class="calc" data-calc="picalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Unstable/peritonitis/ischaemia signs: surgery.${r(1,2)}</li><li>Stable: nil by mouth, IV fluids, broad-spectrum antibiotics, serial exam and lactate.</li><li>Stop causative drugs; oxygen therapy for pneumatosis cystoides.</li><li>Treat underlying cause (COPD, scleroderma).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review steroids, chemotherapy, targeted agents and alpha-glucosidase inhibitors.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant/chemotherapy patients: often benign but monitor closely.</li><li>Neonates: see NEC.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental cystic PI, asymptomatic", "Observe, treat cause"],["PI + PVG, lactate 4, hypotension", "Laparotomy"],["Free gas but well patient with PI", "Possible benign pneumoperitoneum — careful observation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel necrosis, perforation, sepsis, death; obstruction from large cysts.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review; repeat CT only if symptoms persist.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pneumatosis on CT", [F.s("Vitals, exam, lactate, CT features"), F.a, F.d("Unstable/peritonism/PVG + lactate > 2?"), F.b([["Yes", F.e("Surgery")], ["No", F.e("Bowel rest, antibiotics, serial review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Operating on every PI", "Non-therapeutic laparotomy", "Judge clinically"],["Dismissing PI in sick patient", "Missed ischaemia", "Lactate, exam"],["Not stopping culprit drug", "Persistence", "Medication review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is PI a disease?", "No — a radiological sign.")}
${qa("Intern/MO", "Ominous associated finding?", "Portal venous gas with raised lactate.")}
${qa("Specialist", "Benign cystic colonic form treatment?", "Oxygen therapy, treat cause.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">The challenge of pneumatosis intestinalis: contemporary systematic review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10890206/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Pneumatosis intestinalis management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4334205" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Management proportions, predictors, PVG data", "<span class='warn'>Search summary</span>", "Systematic review/series"],["Causes, CT patterns, conservative measures", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "picalc"]], "qc")}
` }
]
});
