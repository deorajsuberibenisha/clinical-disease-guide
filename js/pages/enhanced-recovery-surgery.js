/* Enhanced recovery after surgery (ERAS) — NEW (batch N-220, 22 Dec 2026). Related: perioperative-care, postoperative-ileus, ponv, acute-postoperative-pain, perioperative-diabetes, vte-prophylaxis, nutrition-adult, tobacco-dependence, anaemia-adult, frailty. Sources (search summaries): ERAS reviews (JAMA Surg 2017 review PubMed 28097305; PubMed 41877250; PMC10654132; ACS Bulletin May 2025 ERAS protocols effective but implementation challenging; Nicholson 2014 meta-analysis of 38 trials/5099 participants — reduced LOS, poor study quality; 2024 meta-analysis LOS −2 days; 2026 orthopaedic carbohydrate-loading meta-analysis −0.36 days; Nottingham repository; PMC9900519 table): core elements — preoperative education/optimisation, shortened fasting with carbohydrate loading (up to 2 h), multimodal opioid-sparing analgesia, fluid management, early oral intake, early mobilisation; prolonged fasting promotes catabolism; carbohydrate-loading evidence strongest for metabolic/comfort outcomes. Specific element list, compliance effect, low-resource note recalled, marked. Calculator: erascalc. */
registerPage({
id: "enhanced-recovery-surgery",
title: "Enhanced recovery after surgery (ERAS)",
subtitle: "Enhanced recovery after surgery (ERAS) is a multimodal, evidence-based perioperative pathway that reduces the surgical stress response, speeds recovery and shortens hospital stay (about 2 days on average in meta-analyses) without increasing readmission, and often reduces complications. The ERAS Society publishes procedure-specific guidelines (colorectal, gynaecological, caesarean, liver, pancreas, orthopaedic and others). Core elements: Preoperative: patient education and expectations; optimisation (anaemia correction, smoking and alcohol cessation, nutrition screening, diabetes control, prehabilitation); no routine bowel preparation (procedure-dependent); shortened fasting (solids until 6 h, clear fluids until 2 h before anaesthesia); carbohydrate loading (not in poorly controlled diabetes); Intraoperative: minimally invasive surgery where possible; short-acting anaesthesia; regional techniques; goal-directed or zero-balance fluids; normothermia; PONV prophylaxis; antibiotic and VTE prophylaxis; avoid routine drains and nasogastric tubes; Postoperative: opioid-sparing multimodal analgesia (paracetamol, NSAIDs if safe, regional or wound catheters); early oral intake (within 24 h); early mobilisation (day 0–1); early catheter removal; stop IV fluids early; glucose control; chewing gum or coffee for ileus; clear discharge criteria; Compliance with more elements improves outcomes, so audit it. ERAS works in low-resource settings because most elements are low-cost practice changes.",
age: "Adults (surgical)", specs: ["surg","obg"],
keywords: ["enhanced recovery after surgery","ERAS","ERAS Society","fast-track surgery","carbohydrate loading","preoperative fasting 2 hours","early feeding after surgery","early mobilisation","multimodal analgesia","prehabilitation","goal-directed fluid","length of stay surgery"],
related: ["perioperative-care","postoperative-ileus","ponv","acute-postoperative-pain","perioperative-diabetes","nutrition-adult","tobacco-dependence","anaemia-adult","frailty"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ERAS bundles (education, short fasting + carbohydrate drink, multimodal analgesia, goal-directed fluids, early feeding and mobilisation) cut length of stay by ~2 days.${r(1,2)}</p>
<div class="glance">
<div><h4>Before</h4><p>Educate, optimise.</p></div>
<div><h4>Fasting</h4><p>Clear fluids to 2 h.</p></div>
<div><h4>During</h4><p>Warm, euvolaemic.</p></div>
<div><h4>Pain</h4><p>Opioid-sparing.</p></div>
<div><h4>After</h4><p>Eat, walk day 1.</p></div>
<div><h4>Audit</h4><p>Compliance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most ERAS elements cost nothing — shorter fasting, early feeding, early mobilisation and stopping IV fluids early can be adopted at all surgical hospitals; ERAS for caesarean section is particularly relevant ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>ERAS turns evidence into a standard pathway ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduces catabolism, insulin resistance, ileus and immobility harms.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Carbohydrate loading benefit for hard outcomes.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — care pathway.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Preoperative Hb, glucose/HbA1c, nutrition screen.</li><li>Compliance audit.</li></ul>
` },

{ id: "staging", title: "ERAS tool", html: `
<p>Tick elements delivered: the tool scores compliance.</p>
<div class="calc" data-calc="erascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Implement full bundle.${r(1)}</li><li>Multidisciplinary team, audit.</li><li>Discharge criteria: pain controlled orally, eating, mobile, bowels.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("ondansetron")}; ${dr("dexamethasone")}; ${dr("enoxaparin")}; ${dr("cefazolin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/frail: prehabilitation, delirium prevention.</li><li>Diabetes: carbohydrate loading caution.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient fasted from midnight", "Allow clear fluids to 2 h"],["Ileus day 3", "Gum, mobilise, review opioids/fluids"],["Poor compliance", "Audit, team champion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Readmission if discharged without criteria.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Phone follow-up after early discharge.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Elective surgery", [F.s("Pre-op education, optimisation"), F.a, F.s("Intra-op: MIS, warm, fluids, PONV prophylaxis"), F.a, F.e("Post-op: eat, walk, multimodal analgesia")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Nil by mouth from midnight", "Catabolism, discomfort", "2 h clear fluids"],["Routine NG tubes/drains", "Delay recovery", "Avoid"],["Opioid-only analgesia", "Ileus, PONV", "Multimodal"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Clear fluids allowed until?", "2 hours before anaesthesia.")}
${qa("Intern/MO", "Average LOS reduction?", "About 2 days.")}
${qa("Specialist", "Why carbohydrate loading?", "Reduce insulin resistance and catabolism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ljungqvist O, et al. Enhanced Recovery After Surgery: a review (JAMA Surg 2017) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28097305/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ERAS evidence review (PMC10654132) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10654132" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ACS Bulletin. ERAS protocols proven effective, implementation challenging (2025) (via search summary). <a href="https://www.facs.org/for-medical-professionals/news-publications/news-and-articles/bulletin/2025/may-2025-volume-110-issue-5/eras-protocols-are-proven-effective-but-implementation-is-challenging/" target="_blank" rel="noopener">ACS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core elements, LOS reduction, carbohydrate evidence", "<span class='warn'>Search summary</span>", "Reviews/meta-analyses"],["Detailed element list, fasting times", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "erascalc"]], "qc")}
` }
]
});
