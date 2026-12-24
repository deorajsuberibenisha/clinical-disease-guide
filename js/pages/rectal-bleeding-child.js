/* Rectal bleeding in children — NEW (batch N-355, 22 Dec 2026). Related: constipation-child, meckel-diverticulum, acute-abdomen-child, cows-milk-allergy, ibd-child, colorectal-polyps, hsp-child, ttp-hus, anal-fissure, child-abuse. Sources (search summaries): Patient.info Rectal bleeding in children (bright red = lower source; fissure visible, no tests; juvenile polyps painless, colonoscopy; Meckel exclude in massive painless bleed, Meckel scan, resection; intussusception colicky pain/vomiting, red-currant jelly late, 4–10 months; CMPA colitis, improves in 72 h; neonatal swallowed blood; teenagers adult-like causes); Perth Children's Hospital ED lower GI bleeding guideline; PMC10660323 (Kashmir series — polyps 33.5%, fissure 15.1%, CMPA 8.7%). Haemodynamics, investigations, safeguarding recalled, marked. Calculator: rbchildcalc. */
registerPage({
id: "rectal-bleeding-child",
title: "Rectal bleeding in children",
subtitle: "Usually benign; causes vary by age (via search summary). By age: Neonates: swallowed maternal blood, NEC; Infants: cow's milk protein colitis (mucousy blood in a well baby, improves within about 72 h of exclusion), fissure, intussusception (4–10 months; colicky pain and vomiting; red-currant jelly stool is late); Toddlers and children: anal fissure (from constipation), juvenile polyp (painless), Meckel diverticulum (massive painless bleeding), infectious colitis, HSP, HUS; Teenagers: IBD, fissure, haemorrhoids; Recalled: Check haemodynamics and Hb; Stool culture if there is diarrhoea; Ultrasound for intussusception; Meckel scan; colonoscopy for polyps or IBD; Consider sexual abuse if there is anal trauma;",
age: "Neonates to adolescents", specs: ["paeds","gi","surg"],
keywords: ["rectal bleeding child","blood in stool child","anal fissure child","juvenile polyp","Meckel diverticulum","intussusception","cow's milk protein colitis","red currant jelly","haemolytic uraemic syndrome","IBD child","swallowed maternal blood","Meckel scan"],
related: ["constipation-child","meckel-diverticulum","acute-abdomen-child","cows-milk-allergy","ibd-child","colorectal-polyps","hsp-child","ttp-hus","anal-fissure","child-abuse"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most children with blood in the stool have an anal fissure from constipation (streaks on hard stool, pain on passing) or, in infants, cow's milk protein colitis (mucousy blood in a thriving baby): look at the anus, check the child is well and not pale or shocked, and investigate further for painless large bleeds (Meckel diverticulum, polyp), colicky pain with vomiting (intussusception — urgent ultrasound), bloody diarrhoea with low urine output (HUS), or chronic symptoms with weight loss (IBD).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Fissure.</p></div>
<div><h4>Infant</h4><p>CMP colitis.</p></div>
<div><h4>Painless large</h4><p>Meckel.</p></div>
<div><h4>Painless small</h4><p>Polyp.</p></div>
<div><h4>Colic, vomit</h4><p>Intussusception.</p></div>
<div><h4>Teen</h4><p>IBD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bloody diarrhoea in children is often dysentery (Shigella, amoeba) — send stool microscopy and culture and watch urine output for HUS ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly benign (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal tear, inflammation, ectopic gastric mucosa ulceration, ischaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Polyp vs fissure frequency by setting.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Amount, colour, mixed vs on surface, pain, diarrhoea, systemic signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Food colouring, beetroot, iron (black), swallowed blood (epistaxis).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Inspection; FBC, CRP; stool culture; ultrasound; Meckel scan; colonoscopy.</li></ul>
` },

{ id: "staging", title: "Rectal bleeding tool", html: `
<p>Enter details: the tool suggests likely cause and urgency.</p>
<div class="calc" data-calc="rbchildcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; resuscitate if needed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Macrogol or ${dr("lactulose")} for constipation with fissure.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breastfed infant with colitis: maternal dairy exclusion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shock + painless bleed", "Resuscitate, Meckel scan/surgery"],["Bloody diarrhoea + low urine", "HUS — renal function, film"],["Anal trauma unexplained", "Safeguarding"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaemia, shock, bowel necrosis (intussusception).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after constipation treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blood in stool, child", [F.s("Well? amount? pain?"), F.a, F.d("Unwell or large bleed?"), F.b([["Yes", F.e("Resuscitate; ultrasound/Meckel scan")], ["No", F.e("Inspect: fissure/CMPA/polyp")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No anal inspection", "Missed fissure", "Look"],["Waiting for red-currant jelly", "Late intussusception", "Ultrasound early"],["Missing HUS", "AKI", "Urine output, FBC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Anal fissure.")}
${qa("Intern/MO", "Massive painless bleed?", "Meckel diverticulum.")}
${qa("Specialist", "Meckel test?", "Technetium scan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rectal bleeding in children (via search summary). <a href="https://patient.info/doctor/rectal-bleeding-in-children" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-2">PCH lower GI bleeding guideline (via search summary). <a href="https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Gastrointestinal-bleeding-lower-GIT" target="_blank" rel="noopener">PCH</a></li>
<li id="ref-3">Paediatric rectal bleeding series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10660323/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes by age", "<span class='warn'>Search summary</span>", "Guides"],["Investigations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rbchildcalc"]], "qc")}
` }
]
});
