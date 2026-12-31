/* Gallstone ileus — NEW (batch N-381, 22 Dec 2026). Related: bowel-obstruction-adult, gallstones-adult, acute-abdomen-adult, mirizzi-syndrome, acalculous-cholecystitis, postoperative-ileus, abdominal-xray-interpretation, hollow-viscus-injury, falls-older-adults, perforated-peptic-ulcer. Sources (search summaries): Gallstone ileus reviews (PMC3889000, PMC3494548, PMC12301750 case-based review — Rigler triad minority, CT gold standard, enterolithotomy vs one-stage mortality, recurrence 5–8%, fistula risks); US national database (62% isolated enterolithotomy). Mechanism, demographics, impaction site, Bouveret, operative technique recalled, marked. Calculator: gsicalc. */
registerPage({
id: "gallstone-ileus",
title: "Gallstone ileus",
subtitle: "Reviews (via search summary): Rigler triad (pneumobilia, small bowel obstruction, ectopic gallstone) on plain film in a minority — CT is the diagnostic gold standard; enterolithotomy alone (or with delayed cholecystectomy) recommended for most patients, who are elderly with comorbidities, because one-stage surgery (with fistula repair) had higher mortality in older series (16.9% vs 11.7%), later series similar; recurrence after enterolithotomy alone about 5–8%; unrepaired fistula may cause cholangitis or recurrent ileus; isolated enterolithotomy is done in about 62% of US cases with lower mortality. Recalled: mechanical obstruction by a large gallstone (> 2–2.5 cm) entering bowel through cholecystoduodenal fistula; elderly women; impaction commonly terminal ileum; intermittent \"tumbling\" obstruction; Bouveret syndrome — gastric outlet obstruction from duodenal stone; resuscitate, NG, correct electrolytes; milk stone proximally, enterotomy proximal to stone, search for further stones; laparoscopic-assisted possible; endoscopic removal for Bouveret;",
age: "Older adults (mostly women over 65)", specs: ["surg","gi"],
keywords: ["gallstone ileus","Rigler triad","pneumobilia obstruction","cholecystoduodenal fistula","enterolithotomy","Bouveret syndrome","gallstone bowel obstruction","tumbling obstruction","biliary enteric fistula","terminal ileum stone"],
related: ["bowel-obstruction-adult","gallstones-adult","acute-abdomen-adult","mirizzi-syndrome","acalculous-cholecystitis","postoperative-ileus","abdominal-xray-interpretation","hollow-viscus-injury","falls-older-adults","perforated-peptic-ulcer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An elderly woman with intermittent bowel obstruction and air in the bile ducts may have gallstone ileus — a large gallstone that has eroded from the gallbladder into the bowel and jammed, usually at the terminal ileum; confirm with CT (Rigler triad: obstruction, pneumobilia, ectopic stone), resuscitate, then remove the stone through a small bowel enterotomy — for most frail patients the fistula is left alone or dealt with later.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Elderly women.</p></div>
<div><h4>Signs</h4><p>Obstruction, pneumobilia.</p></div>
<div><h4>Test</h4><p>CT.</p></div>
<div><h4>Site</h4><p>Terminal ileum.</p></div>
<div><h4>Treat</h4><p>Enterolithotomy.</p></div>
<div><h4>Fistula</h4><p>Leave/later.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider gallstone ileus in elderly patients with known gallstones and bowel obstruction without previous surgery; resuscitate, decompress and refer for CT and laparotomy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Causes 1–4% of small bowel obstruction overall, up to 25% in those over 65 without hernia/adhesions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic cholecystitis causes adhesion and fistula to duodenum; large stone migrates and impacts at the narrow ileocaecal region.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>One-stage vs enterolithotomy alone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Intermittent colicky pain, vomiting, distension.</li><li>Previous biliary symptoms; dehydration.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adhesive obstruction, hernia, tumour, volvulus, Bouveret syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT abdomen (stone, pneumobilia, fistula).</li><li>U&amp;E, LFT, lactate.</li></ul>
` },

{ id: "staging", title: "Ileus tool", html: `
<p>Enter details: the tool suggests the operation.</p>
<div class="calc" data-calc="gsicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate, NG, correct electrolytes, VTE prophylaxis.${r(1,2)}</li><li>Enterolithotomy (proximal enterotomy), check for other stones.</li><li>One-stage cholecystectomy/fistula repair only in fit, selected patients.</li><li>Bouveret: endoscopic extraction/lithotripsy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics perioperatively (${dr("ceftriaxone")} + ${dr("metronidazole")}); analgesia; ${dr("ondansetron")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail elderly: minimal surgery.</li><li>Young fit: consider single-stage.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["88-year-old, CT gallstone ileus", "Enterolithotomy alone"],["Fit 60-year-old", "Discuss one-stage"],["Recurrent obstruction after enterolithotomy", "Second stone — search entire bowel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, recurrence, cholangitis, wound and chest infections, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Interval cholecystectomy if symptomatic and fit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("SBO in elderly with gallstones", [F.s("CT"), F.a, F.d("Ectopic stone + pneumobilia?"), F.b([["Yes", F.e("Enterolithotomy")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing pneumobilia", "Delay", "Look on CT/AXR"],["Not checking for second stone", "Recurrence", "Run bowel"],["Major one-stage in frail", "Higher mortality", "Enterolithotomy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Rigler triad?", "Pneumobilia, SBO, ectopic gallstone.")}
${qa("Intern/MO", "Commonest impaction site?", "Terminal ileum.")}
${qa("Specialist", "Bouveret syndrome?", "Gastric outlet obstruction by duodenal gallstone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gallstone ileus: case-based review of surgical options (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12301750/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Gallstone ileus review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3889000/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, operation choice, recurrence", "<span class='warn'>Search summary</span>", "Reviews"],["Mechanism, Bouveret", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gsicalc"]], "qc")}
` }
]
});
