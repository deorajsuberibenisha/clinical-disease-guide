/* Stercoral colitis and stercoral perforation — NEW (batch N-399, 22 Dec 2026). Related: constipation-adult, faecal-incontinence, bowel-obstruction-adult, acute-abdomen-adult, mesenteric-ischaemia, sigmoid-volvulus, caecal-volvulus, frailty, delirium-adult, pressure-ulcer. Sources (search summaries): PMC3022300 (CT findings, perforation mortality 32–57%); Chakravartty et al., Colorectal Dis 2013 systematic review (PubMed 23331762 — 137 patients, mortality 34%, CT 90%); Int J Emerg Med 2023 (s12245-023-00578-x — no guidelines, mortality up to 63%); Cureus 2023 cohort of 885 (PMC10335362); PMC10759528 ED review; PMC8193071 (early disimpaction); PMC4567767 (surgery for perforation); JBR-BTR 2015. Pathophysiology, risk factors, presentation, disimpaction techniques, enema cautions, operation choice and prevention recalled, marked. Calculator: sterccalc. */
registerPage({
id: "stercoral-colitis",
title: "Stercoral colitis and stercoral perforation",
subtitle: "Reviews and cohorts (via search summary): CT shows faecal impaction, focal colonic wall thickening and pericolonic fat stranding; extraluminal gas or abscess suggests perforation; CT diagnosed 90% in a systematic review (faecal impaction with extraluminal air); perforation mortality 32–57%, systematic review of 137 patients 34%, severe complications up to 63%; ED cohort of 885 — 1-month mortality 7.8% (10.8% if admitted); most common in elderly, bedbound or nursing-home patients with chronic constipation, but median age 62 in perforation review; no evidence-based guidelines; early disimpaction may avoid surgery; surgery for perforation — treat sepsis, remove all ulcerated diseased bowel, extensive lavage. Recalled: pressure necrosis from hard faecaloma, mostly rectosigmoid (antimesenteric border); risk factors — opioids, anticholinergics, antipsychotics, immobility, dementia, hypothyroidism, CKD, spinal injury; presentation — abdominal pain, distension, overflow diarrhoea, fever, rectal bleeding; elderly may have few signs; management — manual disimpaction if low, enemas (avoid phosphate in CKD), oral osmotic laxatives once impaction cleared, avoid stimulant/high-pressure enemas when perforation suspected, antibiotics for colitis; Hartmann's procedure for perforation; prevention — bowel charts, laxatives with opioids.",
age: "Older adults (bedbound, care homes) and any age with severe chronic constipation", specs: ["surg","gi","medicine","emerg"],
keywords: ["stercoral colitis","stercoral perforation","faecal impaction colitis","fecaloma","faecaloma perforation","constipation perforation elderly","impacted stool ulcer","stercoral ulcer","severe constipation complication"],
related: ["constipation-adult","faecal-incontinence","bowel-obstruction-adult","acute-abdomen-adult","mesenteric-ischaemia","sigmoid-volvulus","caecal-volvulus","frailty","delirium-adult","pressure-ulcer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In a frail, bedbound or elderly person with long-standing constipation (often on opioids), new abdominal pain, fever, overflow diarrhoea or bleeding may mean a hard faecal mass is ulcerating the colon wall (stercoral colitis) — or has perforated it; get a CT (faecal mass with bowel wall thickening and fat stranding; free gas means perforation), relieve impaction early and gently, give antibiotics for colitis, and call the surgeons urgently for perforation, which kills about a third of patients.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Frail, constipated.</p></div>
<div><h4>Clue</h4><p>Pain + impaction.</p></div>
<div><h4>CT</h4><p>Wall thickening.</p></div>
<div><h4>Free gas</h4><p>Perforation.</p></div>
<div><h4>Treat</h4><p>Disimpact, antibiotics.</p></div>
<div><h4>Prevent</h4><p>Laxatives with opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bedbound older people cared for at home and patients on opioids for pain are at risk; health workers should keep bowel charts, prescribe ${dr("lactulose")} or ${dr("senna")} with opioids, and refer elderly patients with constipation plus abdominal pain or fever to hospital for CT and surgical review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon but increasingly recognised with CT; stercoral perforation accounts for a few percent of colonic perforations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A hard faecaloma raises pressure on the colonic wall (usually rectosigmoid), reducing blood flow and causing pressure ulceration, inflammation and eventually perforation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>There are no evidence-based guidelines; reported mortality varies widely by study population.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abdominal pain and distension, constipation, overflow diarrhoea.</li><li>Fever, rectal bleeding, delirium in older patients.</li><li>Peritonitis and shock with perforation (may be subtle in the elderly).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Ischaemic colitis", "Watershed segment, bloody diarrhoea, no faecaloma"],["Diverticulitis", "Diverticula, LIF pain"],["Colorectal cancer obstruction", "Mass, transition point"],["Sigmoid volvulus", "Twisted loop, coffee bean sign"],["Clostridioides difficile colitis", "Antibiotic history, toxin positive"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT abdomen/pelvis: faecaloma, wall thickening, fat stranding, mucosal discontinuity, free gas, abscess.</li><li>Blood count, CRP, lactate, electrolytes, calcium, thyroid function, renal function.</li><li>Rectal examination (cautious).</li></ul>
` },

{ id: "staging", title: "Stercoral tool", html: `
<p>Tick the findings: the tool suggests severity and management.</p>
<div class="calc" data-calc="sterccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stercoral colitis without perforation: gentle disimpaction (manual if low), cautious enemas, ${dr("glycerin_supp")}; then osmotic laxatives (${dr("lactulose")}, macrogol).${r(1,2)}</li><li>Antibiotics for colitis with systemic signs (${dr("ceftriaxone")} + ${dr("metronidazole")} or ${dr("piptazo")}).</li><li>Perforation: resuscitation, broad-spectrum antibiotics, emergency surgery (resection of ulcerated segment, often Hartmann's), lavage.</li><li>Review constipating drugs; bowel regimen; mobility, fluids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid phosphate enemas in kidney disease; avoid high-volume or forceful enemas if perforation suspected.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia and spinal cord injury: may not report pain — low threshold for CT.</li><li>Palliative care: prophylactic laxatives with every opioid.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Care-home resident with fever, distension, 'diarrhoea'", "Think overflow — CT for impaction/colitis"],["CT: faecaloma + free gas", "Emergency surgery"],["Frail patient unfit for surgery with perforation", "Senior discussion, possibly conservative/palliative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, faecal peritonitis, sepsis, abscess, death, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bowel regimen review, medication changes, prevention plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Constipated frail patient with pain/fever", [F.s("Contrast CT"), F.a, F.d("Free gas/abscess?"), F.b([["Yes", F.e("Emergency surgery + antibiotics")], ["No", F.e("Disimpaction, antibiotics if colitis, laxatives")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating overflow as diarrhoea (loperamide)", "Worse impaction", "Rectal exam, consider CT"],["Forceful enemas with suspected perforation", "Peritonitis", "CT first"],["Opioids without laxatives", "Impaction", "Co-prescribe laxatives"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual site of stercoral perforation?", "Rectosigmoid colon.")}
${qa("Intern/MO", "Key CT findings?", "Faecal impaction, wall thickening, fat stranding; free gas if perforated.")}
${qa("Specialist", "Approximate mortality of stercoral perforation?", "About one third.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chakravartty S et al. A systematic review of stercoral perforation, Colorectal Dis 2013 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23331762/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Stercoral colitis in the emergency department: review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10759528/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CT findings, mortality, management principles", "<span class='warn'>Search summary</span>", "Reviews/cohorts"],["Risk factors, disimpaction details, operations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sterccalc"]], "qc")}
` }
]
});
