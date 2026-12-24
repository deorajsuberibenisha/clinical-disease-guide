/* Shiga toxin-producing E. coli (STEC/VTEC, including O157) — NEW (batch N-364, 22 Dec 2026). Related: ttp-hus, aki-child, ge-child, ge-adult, shigellosis, campylobacter-infection, food-poisoning-approach, outbreak-notifiable, aki-adult, isolation-precautions. Sources (search summaries): UKHSA/PHE VTEC complications guidance (supportive; antibiotics not recommended, may exacerbate sequelae); StatPearls NBK519509 (antibiotics avoided — toxin release; beta-lactams may increase HUS; HUS progression 12.9% < 5 y, 6.8% 5–10 y, 8% > 10 y); Pediatr Nephrol 2025 s00467-025-06930-y (urine dipstick haemoglobinuria every 12–24 h; triad platelets < 150, haemolysis, creatinine; possible early azithromycin role); CDC E. coli clinician information (early IV fluids within 4 days may reduce renal failure); Health Protection Scotland STEC guideline 2019; AAFP 2006. Sources, afebrile, exclusion recalled, marked. Calculator: steccalc. */
registerPage({
id: "stec-infection",
title: "Shiga toxin-producing E. coli (STEC/VTEC, including O157)",
subtitle: "Bloody diarrhoea; HUS develops in about 13% of children under 5 (6.8–8% in older children). Via search summary. Management is supportive; avoid antibiotics (especially beta-lactams) and antimotility drugs because they may raise HUS risk. Early azithromycin is under study; Early IV fluids (within 4 days of onset) may reduce renal failure; Monitoring: urine dipstick for haemoglobinuria every 12–24 h; if positive, check platelets, haemolysis (LDH, haptoglobin, film) and creatinine; Recalled: Sources: undercooked beef, unpasteurised milk, petting farms, contaminated vegetables; Often afebrile with severe cramps; Exclude children under 5 from nursery until 2 negative stools;",
age: "All ages; HUS mainly children under 5 and older adults", specs: ["id","gi","paeds","neph"],
keywords: ["STEC","VTEC","E. coli O157","Shiga toxin","haemolytic uraemic syndrome","bloody diarrhoea child","antibiotics HUS","IV fluids HUS prevention","petting farm","undercooked beef","haemoglobinuria monitoring","nursery exclusion"],
related: ["ttp-hus","aki-child","ge-child","ge-adult","shigellosis","campylobacter-infection","food-poisoning-approach","outbreak-notifiable","aki-adult","isolation-precautions"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bloody diarrhoea with severe cramps and little fever, especially in a young child after undercooked beef, raw milk or a farm visit, may be STEC (E. coli O157): send stool for Shiga toxin testing, avoid antibiotics and antidiarrhoeals, keep the child well hydrated (early IV fluids may protect the kidneys), and check urine daily and blood counts, LDH and creatinine for haemolytic uraemic syndrome (falling platelets, haemolysis and rising creatinine), which follows in about one in eight children under five.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Picture</h4><p>Bloody, little fever.</p></div>
<div><h4>Avoid</h4><p>Antibiotics, loperamide.</p></div>
<div><h4>Fluids</h4><p>Early IV helps.</p></div>
<div><h4>HUS</h4><p>~13% under 5.</p></div>
<div><h4>Monitor</h4><p>Urine, FBC, creatinine.</p></div>
<div><h4>Exclude</h4><p>Nursery, food handlers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Shiga toxin PCR is not routinely available — in a child with bloody diarrhoea and no fever, avoid routine antibiotics unless shigella is likely, and check FBC and creatinine if urine output falls ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading cause of HUS in children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shiga toxin damages glomerular endothelium → thrombotic microangiopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Azithromycin early; fluid volume.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Watery then bloody diarrhoea, severe pain, vomiting; HUS 5–10 days after onset.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shigella, Campylobacter, intussusception, IBD, ischaemic colitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool culture + Shiga toxin PCR; FBC, film, LDH, U&E, urine dipstick.</li></ul>
` },

{ id: "staging", title: "STEC/HUS tool", html: `
<p>Enter results: the tool flags HUS.</p>
<div class="calc" data-calc="steccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; nephrology for HUS (dialysis).${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; avoid antibiotics; ${dr("paracetamol")} (avoid NSAIDs).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: HUS/TTP-like picture.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 90, creatinine rising", "HUS — paediatric nephrology"],["Seizures in HUS", "Neurological involvement — PICU"],["Nursery outbreak", "Notify; exclusion, screening"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HUS, AKI, neurological injury, colonic perforation, long-term CKD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP, urine protein, renal function for years after HUS.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloody diarrhoea, afebrile child", [F.s("Stool STEC test; fluids"), F.a, F.d("HUS signs?"), F.b([["Yes", F.e("Admit, nephrology")], ["No", F.e("Daily urine, FBC/creatinine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotic for bloody diarrhoea", "May trigger HUS", "Consider STEC"],["Fluid restriction", "Worse renal outcome", "Hydrate early"],["NSAIDs", "Renal harm", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "HUS triad?", "Haemolytic anaemia, low platelets, AKI.")}
${qa("Intern/MO", "Antibiotics?", "Avoid.")}
${qa("Specialist", "Protective intervention?", "Early IV fluids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">UKHSA VTEC complications (via search summary). <a href="https://www.gov.uk/government/publications/vero-cytotoxin-producing-escherichia-coli-vtec-complications/vero-cytotoxin-producing-escherichia-coli-complications" target="_blank" rel="noopener">UKHSA</a></li>
<li id="ref-2">StatPearls E. coli O157 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK519509/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Pediatric Nephrology 2025 STEC-HUS (via search summary). <a href="https://link.springer.com/article/10.1007/s00467-025-06930-y" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotics, fluids, HUS rate", "<span class='warn'>Search summary</span>", "UKHSA/CDC"],["Sources, exclusion", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "steccalc"]], "qc")}
` }
]
});
