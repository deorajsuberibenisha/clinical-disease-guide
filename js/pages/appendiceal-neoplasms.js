/* Appendiceal neoplasms (mucinous neoplasms, pseudomyxoma peritonei, appendiceal NET) — NEW (batch N-309, 22 Dec 2026). Related: appendicitis-adult, appendicitis-child, neuroendocrine-tumours, colorectal-cancer-adult, ovarian-cancer, malignant-ascites, carcinoma-unknown-primary, colorectal-polyps, epiploic-appendagitis, ovarian-adult. Sources (search summaries): ASCO Educational Book Current management of appendiceal neoplasms (PSOGI/AJCC 8th; three-tier PMP grade; non-perforated low-grade fully excised → surveillance; grade 2–3 → right hemicolectomy); PSOGI consensus (Carr 2016); LAMN outcomes series (PMC8010208 — RHC for involved margins; CRS/HIPEC for perforation/seeding); PMC12458021 (CRS/HIPEC in non-mucinous poorly defined). Incidence, NET criteria (ENETS), imaging/rupture recalled, marked. Calculator: appxcalc. */
registerPage({
id: "appendiceal-neoplasms",
title: "Appendiceal neoplasms (mucinous neoplasms, pseudomyxoma peritonei, appendiceal NET)",
subtitle: "Found in about 1% of appendicectomy specimens (recalled), often unexpectedly. Main types: Mucinous neoplasms, PSOGI classification (via search summary; adopted by AJCC 8th): serrated polyps, low-grade appendiceal mucinous neoplasm (LAMN), high-grade (HAMN), mucinous adenocarcinoma; Neuroendocrine tumours (NETs): the commonest overall; often small, at the tip (recalled); Goblet cell adenocarcinoma and colonic-type adenocarcinoma; Pseudomyxoma peritonei (PMP): mucinous ascites, usually from perforated LAMN. Graded low-grade, high-grade or signet-ring (via search summary). Management (via search summary): Non-perforated low-grade tumour fully excised by appendicectomy: surveillance; Grade 2–3 tumours: right hemicolectomy; Involved margins: further resection; Perforation or peritoneal disease: refer to a peritoneal malignancy centre for cytoreductive surgery plus HIPEC; Appendiceal NET (recalled; ENETS): 2 cm or smaller and completely resected usually needs appendicectomy only. Over 2 cm, or with mesoappendiceal invasion, lymphovascular invasion, base involvement or grade 2, consider right hemicolectomy. Imaging (recalled): CT may show a dilated mucin-filled appendix (mucocele). Avoid rupture at surgery.",
age: "Adults (any age for NETs)", specs: ["surg","onc","gi"],
keywords: ["appendiceal mucinous neoplasm LAMN","pseudomyxoma peritonei","appendiceal mucocele CT","PSOGI classification","cytoreductive surgery HIPEC","appendiceal neuroendocrine tumour","incidental appendix tumour histology","right hemicolectomy appendix cancer","goblet cell adenocarcinoma","jelly belly mucinous ascites","HAMN high-grade appendiceal","surveillance after appendicectomy"],
related: ["appendicitis-adult","appendicitis-child","neuroendocrine-tumours","colorectal-cancer-adult","ovarian-cancer","malignant-ascites","carcinoma-unknown-primary","colorectal-polyps","epiploic-appendagitis","ovarian-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tumour found in an appendicectomy specimen, or a dilated mucin-filled appendix on CT, needs specialist review — classify (NET vs LAMN/HAMN vs adenocarcinoma), and decide on surveillance, right hemicolectomy or referral to a peritoneal malignancy centre (cytoreduction + HIPEC for pseudomyxoma); small completely excised NETs (≤ 2 cm, no adverse features) usually need nothing more.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Found</h4><p>~1% appendicectomies.</p></div>
<div><h4>Mucinous</h4><p>LAMN/HAMN.</p></div>
<div><h4>Spread</h4><p>PMP.</p></div>
<div><h4>PMP Rx</h4><p>CRS + HIPEC.</p></div>
<div><h4>NET</h4><p>≤ 2 cm → appendix only.</p></div>
<div><h4>Surgery</h4><p>Avoid rupture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, all appendicectomy specimens should go for histology at JDWNRH; pseudomyxoma and CRS/HIPEC require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but increasingly recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucinous epithelium obstructs lumen → mucocele → perforation → peritoneal mucin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intensity; NET hemicolectomy criteria.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Appendicitis-like, incidental, abdominal distension (PMP), ovarian mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ovarian mucinous tumour, colorectal cancer, peritoneal carcinomatosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT abdomen/pelvis, CEA, CA19-9, CA-125, colonoscopy, chromogranin for NET (selected).</li></ul>
` },

{ id: "staging", title: "Appendix tumour tool", html: `
<p>Enter pathology: the tool suggests next step.</p>
<div class="calc" data-calc="appxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pathology-driven surgery and surveillance.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Systemic chemotherapy for high-grade/adenocarcinoma (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: ovarian involvement — check appendix in mucinous ovarian tumours.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental 8 mm tip NET", "No further surgery"],["Perforated LAMN with mucin", "Peritoneal centre referral"],["Mucocele on CT", "Careful laparoscopic/open resection avoiding rupture"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PMP, bowel obstruction, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT and markers for mucinous neoplasms (years).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Appendix tumour on histology", [F.s("Type + grade + margins + perforation"), F.a, F.d("Perforation/peritoneal disease?"), F.b([["Yes", F.e("Peritoneal malignancy centre (CRS/HIPEC)")], ["No", F.e("Surveillance or right hemicolectomy by grade")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not reading histology", "Missed tumour", "Review all reports"],["Rupturing mucocele", "PMP", "Careful surgery"],["Over-treating small NET", "Unneeded hemicolectomy", "Use criteria"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Jelly belly?", "Pseudomyxoma peritonei.")}
${qa("Intern/MO", "Classification?", "PSOGI.")}
${qa("Specialist", "PMP treatment?", "Cytoreductive surgery + HIPEC.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASCO. Current management of appendiceal neoplasms (via search summary). <a href="https://ascopubs.org/doi/10.1200/EDBK_321009" target="_blank" rel="noopener">ASCO</a></li>
<li id="ref-2">PSOGI consensus (via search summary). <a href="https://docs.bvsalud.org/biblioref/2020/08/1117236/psogi_guidelines-1.pdf" target="_blank" rel="noopener">PSOGI</a></li>
<li id="ref-3">LAMN outcomes (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8010208/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, surgery, PMP", "<span class='warn'>Search summary</span>", "ASCO/PSOGI"],["NET criteria, incidence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "appxcalc"]], "qc")}
` }
]
});
