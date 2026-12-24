/* Travellers' diarrhoea — NEW (batch N-364, 22 Dec 2026). Related: travel-medicine, fever-returned-traveller, ge-adult, campylobacter-infection, shigellosis, giardiasis, amoebiasis, cholera, ibs-adult, enteric-adult. Sources (search summaries): Riddle et al. ISTM expert panel guideline 2017, J Travel Med (PMC5731448 — severity definitions incl. all dysentery = severe; azithromycin preferred, first-line for dysentery/febrile; single-dose antibiotics for moderate/severe; loperamide monotherapy for moderate, adjunct for moderate/severe; prophylaxis only high-risk, rifaximin first, BSS second; FQ not recommended for prophylaxis); MSD Manual Traveler's diarrhoea citing CDC Yellow Book 2024 (azithromycin or rifaximin; azithromycin preferred in pregnancy and children); TrEAT TD trial (single-dose azithromycin 500 mg, levofloxacin 500 mg, rifaximin 1650 mg + loperamide); Cornell algorithm. Organisms, persistent diarrhoea, hygiene recalled, marked. Calculator: tdcalc. */
registerPage({
id: "travellers-diarrhoea",
title: "Travellers' diarrhoea",
subtitle: "ISTM 2017 (via search summary). Severity: Severe means incapacitating, or any dysentery; Mild: fluids; Moderate: loperamide alone, or a single-dose antibiotic; Severe: single-dose antibiotic, with loperamide allowed in non-dysenteric cases; Antibiotic choice: azithromycin is preferred and first line for dysentery or fever (and for children and pregnancy); rifaximin is an alternative for non-invasive diarrhoea. Prophylaxis: only for high-risk travellers (rifaximin first, then bismuth); no fluoroquinolones. Recalled: Usual causes: ETEC, Campylobacter; Persistent diarrhoea over 14 days: Giardia or post-infectious IBS; Food and water hygiene;",
age: "Travellers of all ages", specs: ["id","gi"],
keywords: ["travellers diarrhoea","traveler's diarrhea","ETEC","azithromycin single dose","loperamide","rifaximin","dysentery travel","ISTM guideline","prophylaxis travel","persistent diarrhoea after travel","giardia","bismuth"],
related: ["travel-medicine","fever-returned-traveller","ge-adult","campylobacter-infection","shigellosis","giardiasis","amoebiasis","cholera","ibs-adult","enteric-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diarrhoea during or soon after travel is usually bacterial (ETEC, Campylobacter) and self-limiting: drink fluids for mild cases, use loperamide for moderate cases, and take a single dose of azithromycin (1 g) when diarrhoea is disabling, bloody or febrile — azithromycin is also the choice in children and pregnancy — while symptoms beyond two weeks need stool tests for Giardia and other parasites; preventive antibiotics are only for high-risk travellers.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mild</h4><p>Fluids.</p></div>
<div><h4>Moderate</h4><p>Loperamide.</p></div>
<div><h4>Severe</h4><p>Azithro 1 g once.</p></div>
<div><h4>Blood/fever</h4><p>No loperamide alone.</p></div>
<div><h4>&gt; 14 days</h4><p>Giardia, stool tests.</p></div>
<div><h4>Prophylaxis</h4><p>High-risk only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, both incoming tourists and Bhutanese travelling to India commonly get travellers' diarrhoea; ORS and a standby azithromycin dose are reasonable advice for longer trips ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects 30–70% of travellers to high-risk areas (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Enterotoxigenic or invasive bacteria; less often viruses or parasites.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Rifaximin vs azithromycin for watery diarrhoea.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Watery diarrhoea, cramps, nausea; dysentery in a minority.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Giardia, amoebiasis, enteric fever, malaria (fever!), C. difficile after antibiotics.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually none; stool tests if severe, bloody or persistent; malaria test if febrile from endemic area.</li></ul>
` },

{ id: "staging", title: "Travellers' diarrhoea tool", html: `
<p>Enter details: the tool gives advice.</p>
<div class="calc" data-calc="tdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fluids, loperamide, single-dose antibiotic by severity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("loperamide")}; ${dr("azithromycin")} 1 g single dose (10 mg/kg children); ${dr("rifaximin")}; ${dr("bismuth")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: azithromycin; no loperamide under 12 (or per local rules).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever after return from malaria area", "Malaria test first"],["Diarrhoea 3 weeks after trip", "Giardia, stool microscopy/PCR"],["Bloody diarrhoea on trip", "Azithromycin; no loperamide alone"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, post-infectious IBS, reactive arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if persists > 14 days.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Travellers' diarrhoea", [F.s("Grade severity"), F.a, F.d("Severe or dysentery?"), F.b([["Yes", F.e("Azithromycin single dose")], ["No", F.e("Fluids ± loperamide")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ciprofloxacin in South Asia", "High resistance", "Azithromycin"],["Missing malaria", "Death", "Test febrile travellers"],["Routine prophylaxis", "Resistance, side effects", "High-risk only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "ETEC.")}
${qa("Intern/MO", "Severe TD treatment?", "Azithromycin 1 g once.")}
${qa("Specialist", "Prophylaxis first choice?", "Rifaximin (high-risk only).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ISTM travellers' diarrhoea guideline 2017 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5731448/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual traveler's diarrhea (via search summary). <a href="https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastroenteritis/travelers-diarrhea" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Cornell TD algorithm (via search summary). <a href="https://health.cornell.edu/sites/health/files/pdf-library/travelers-diarrhea-algorithm.pdf" target="_blank" rel="noopener">Cornell</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Severity, treatment, prophylaxis", "<span class='warn'>Search summary</span>", "ISTM"],["Organisms, persistent", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tdcalc"]], "qc")}
` }
]
});
