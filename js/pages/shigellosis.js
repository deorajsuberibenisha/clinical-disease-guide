/* Shigellosis (bacillary dysentery) — NEW (batch N-363, 22 Dec 2026). Related: ge-child, ge-adult, amoebiasis, ttp-hus, reactive-arthritis, sam-child, enteric-child, outbreak-notifiable, nontyphoidal-salmonella, fever-returned-traveller. Sources (search summaries): Systematic review "Guidelines for the treatment of dysentery (shigellosis)" 2018 (PubMed 29790845, PMC6021764 — WHO 2005 ciprofloxacin first-line incl. children, ceftriaxone/pivmecillinam where resistant, azithromycin second-line adults; lack of current research); WHO EMRO Shigella risk communication guidance (consider antibiotics in acute bloody diarrhoea and immunocompromised; most recover in 5–7 days; zinc 6 months–5 years); CDC HAN 2023 han00486 (XDR definition — azithromycin, ciprofloxacin, ceftriaxone, TMP-SMX, ampicillin resistant; no optimal regimen; UK pivmecillinam/fosfomycin, carbapenem/colistin; specialist); California CAHAN (empiric azithromycin, ciprofloxacin or ceftriaxone). ORS, antimotility, complications, exclusion recalled, marked. Calculator: shigcalc. */
registerPage({
id: "shigellosis",
title: "Shigellosis (bacillary dysentery)",
subtitle: "Acute bloody diarrhoea with fever and cramps. Most recover in 5–7 days without antibiotics (via search summary). Antibiotics: Consider for bloody diarrhoea and for immunocompromised patients; WHO 2005: ciprofloxacin first line; ceftriaxone or pivmecillinam where there is resistance; azithromycin second line in adults; Current empiric options: azithromycin, ciprofloxacin or ceftriaxone, guided by local resistance; XDR Shigella (resistant to all five usual drugs): specialist advice; Zinc for children 6 months to 5 years. Recalled: ORS; Avoid antimotility drugs; Complications: HUS (S. dysenteriae type 1), seizures, rectal prolapse, reactive arthritis, toxic megacolon; Hand hygiene; exclude food handlers until clear;",
age: "All ages; highest burden in children under 5", specs: ["id","gi","paeds"],
keywords: ["shigella","shigellosis","bacillary dysentery","bloody diarrhoea","dysentery antibiotics","ciprofloxacin dysentery","azithromycin dysentery","XDR Shigella","zinc diarrhoea","haemolytic uraemic syndrome","febrile seizure dysentery","food handler exclusion"],
related: ["ge-child","ge-adult","amoebiasis","ttp-hus","reactive-arthritis","sam-child","enteric-child","outbreak-notifiable","nontyphoidal-salmonella","fever-returned-traveller"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, cramps and small frequent stools with blood and mucus suggest shigella dysentery: give ORS (and zinc for under-5s), avoid antimotility drugs, send a stool culture, and treat bloody diarrhoea with an antibiotic chosen by local resistance — azithromycin or ciprofloxacin orally, ceftriaxone if severe or vomiting — while watching young children for seizures, dehydration and haemolytic uraemic syndrome (falling urine, pallor, low platelets), and keeping food handlers off work until cleared.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Picture</h4><p>Blood, mucus, fever.</p></div>
<div><h4>Fluids</h4><p>ORS + zinc.</p></div>
<div><h4>Oral</h4><p>Azithro/cipro.</p></div>
<div><h4>Severe</h4><p>Ceftriaxone.</p></div>
<div><h4>Avoid</h4><p>Loperamide.</p></div>
<div><h4>Watch</h4><p>HUS, seizures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dysentery outbreaks follow the monsoon and are notifiable; treat per national STG with ciprofloxacin or azithromycin, send stool culture from clusters, and report through the surveillance system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major cause of diarrhoeal deaths in young children worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Very low infectious dose; colonic invasion; Shiga toxin (S. dysenteriae 1).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line choice given rising resistance.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, tenesmus, bloody mucoid stools, abdominal pain; seizures in young children.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Amoebiasis, Campylobacter, STEC, Salmonella, IBD, intussusception.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool culture and sensitivity; FBC, U&E, film if HUS suspected.</li></ul>
` },

{ id: "staging", title: "Dysentery tool", html: `
<p>Enter details: the tool gives fluids and antibiotic plan.</p>
<div class="calc" data-calc="shigcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rehydrate, antibiotic for bloody diarrhoea, hygiene.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("zinc")}; ${dr("azithromycin")} or ${dr("ciprofloxacin")}; ${dr("ceftriaxone")} for severe.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Malnourished children: treat all; higher mortality.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with dysentery, reduced urine, pallor", "FBC, film, creatinine — HUS"],["Failure after 48 h", "Culture; switch antibiotic"],["MSM with recurrent shigella", "XDR risk; sexual health"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, HUS, seizures, rectal prolapse, reactive arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 48 h; stool clearance for food handlers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloody diarrhoea", [F.s("Assess dehydration; ORS"), F.a, F.d("Severe/toxic?"), F.b([["Yes", F.e("Admit, IV ceftriaxone, fluids")], ["No", F.e("Oral azithro/cipro, ORS, zinc")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Loperamide", "Toxic megacolon", "Avoid"],["Ignoring resistance", "Treatment failure", "Local antibiogram"],["Missing HUS", "Renal failure", "Check urine, FBC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hallmark stool?", "Small, bloody, mucoid.")}
${qa("Intern/MO", "Child first-line?", "Per local resistance: azithromycin or ciprofloxacin.")}
${qa("Specialist", "XDR definition?", "Resistant to azithro, cipro, ceftriaxone, TMP-SMX, ampicillin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Shigellosis treatment systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29790845/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WHO EMRO Shigella guidance (via search summary). <a href="https://www.emro.who.int/cpi/publications/shigella-risk-communication-and-community-engagement-guidance.html" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">CDC HAN XDR Shigella (via search summary). <a href="https://cdc.gov/han/2023/han00486.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotics, XDR, zinc", "<span class='warn'>Search summary</span>", "WHO/CDC"],["Complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "shigcalc"]], "qc")}
` }
]
});
