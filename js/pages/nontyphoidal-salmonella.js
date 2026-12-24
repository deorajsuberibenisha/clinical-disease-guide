/* Non-typhoidal Salmonella (gastroenteritis and invasive disease) — NEW (batch N-363, 22 Dec 2026). Related: ge-child, ge-adult, enteric-adult, enteric-child, sickle-cell-disease, bonejoint-child, hiv-adult, sepsis-child, shigellosis, outbreak-notifiable. Sources (search summaries): CDC Yellow Book 2024 Salmonellosis, nontyphoidal (antibiotics not recommended for most uncomplicated cases; do not shorten illness, prolong shedding); BMC Med 2020 systematic review invasive NTS in sub-Saharan Africa (PMC7367361 — infants, malnourished, malaria, HIV; 79% of 535,000 cases 2017; no high-quality treatment evidence or supranational guidelines; Access ampicillin/TMP-SMX/chloramphenicol and Watch ceftriaxone/cefotaxime/ciprofloxacin first choice; FQ or azithromycin oral switch; 3GC and FQ resistance in all regions); paediatric guidance (treat only if risk of invasive disease); Nairobi NTS study PMC1764016. High-risk list, sickle osteomyelitis, sources recalled, marked. Calculator: ntscalc. */
registerPage({
id: "nontyphoidal-salmonella",
title: "Non-typhoidal Salmonella (gastroenteritis and invasive disease)",
subtitle: "Uncomplicated gastroenteritis: antibiotics are not recommended. They do not shorten illness and they prolong shedding; treat only where invasive disease is a risk (via search summary). Invasive NTS: Mainly infants, malnourished children, and people with malaria or HIV; About 79% of 535,000 cases (2017) were in sub-Saharan Africa; Treatment (national guidance): ceftriaxone, ciprofloxacin, ampicillin, co-trimoxazole or chloramphenicol by susceptibility, with oral fluoroquinolone or azithromycin as step-down; Resistance to third-generation cephalosporins and fluoroquinolones is present in all regions; Recalled: Also treat infants under 3 months, over-50s with vascular grafts or atheroma, sickle cell disease and immunosuppressed patients; Osteomyelitis in sickle cell disease; Source: poultry, eggs, reptiles;",
age: "All ages; invasive disease in infants, HIV, malaria, sickle cell", specs: ["id","gi","paeds"],
keywords: ["non-typhoidal Salmonella","salmonellosis","Salmonella gastroenteritis","invasive NTS","Salmonella bacteraemia","sickle cell osteomyelitis","food poisoning eggs poultry","antibiotics not recommended diarrhoea","ceftriaxone bacteraemia","azithromycin Salmonella","reptile Salmonella","HIV bacteraemia"],
related: ["ge-child","ge-adult","enteric-adult","enteric-child","sickle-cell-disease","bonejoint-child","hiv-adult","sepsis-child","shigellosis","outbreak-notifiable"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Salmonella food poisoning (from poultry, eggs or reptiles) causes fever, cramps and diarrhoea that usually settle in a week with fluids alone — antibiotics do not help and prolong carriage — but treat infants under three months, people with sickle cell disease, HIV, immunosuppression, vascular grafts or bacteraemia, and in a febrile child with malaria, malnutrition or HIV think of invasive non-typhoidal Salmonella and give ceftriaxone after blood cultures.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Usual</h4><p>Self-limiting.</p></div>
<div><h4>Antibiotics</h4><p>Not routinely.</p></div>
<div><h4>Treat if</h4><p>Infant, SCD, HIV.</p></div>
<div><h4>Invasive</h4><p>Ceftriaxone.</p></div>
<div><h4>SCD</h4><p>Osteomyelitis.</p></div>
<div><h4>Source</h4><p>Eggs, poultry.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, food-borne outbreaks after festivals or tshechus should be reported; culture stools and blood in clusters, and avoid routine antibiotics for mild cases ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest causes of bacterial food poisoning (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ileocolitis; bacteraemia in impaired cell-mediated immunity or haemolysis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>High-risk thresholds; choice in invasive disease.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Diarrhoea 12–72 h after exposure, fever, cramps, vomiting; invasive: fever without diarrhoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Enteric fever, Shigella, Campylobacter, viral GE, malaria.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool culture; blood cultures in high-risk or febrile; bone imaging in SCD with bone pain.</li></ul>
` },

{ id: "staging", title: "NTS tool", html: `
<p>Enter details: the tool advises on antibiotics.</p>
<div class="calc" data-calc="ntscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fluids; targeted antibiotics for high-risk/invasive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("ceftriaxone")} for invasive; ${dr("azithromycin")} or ${dr("ciprofloxacin")} oral in high-risk.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Sickle cell: Salmonella osteomyelitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant 6 weeks, Salmonella in stool", "Blood culture, treat"],["Older adult with aortic graft, bacteraemia", "Prolonged IV; imaging for endovascular infection"],["SCD child, bone pain, fever", "Cover Salmonella and Staph"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bacteraemia, osteomyelitis, mycotic aneurysm, reactive arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Food handler clearance per local rules.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Salmonella gastroenteritis", [F.s("Fluids; check risk"), F.a, F.d("High-risk or bacteraemic?"), F.b([["Yes", F.e("Blood culture, ceftriaxone/oral FQ/azithro")], ["No", F.e("No antibiotics; hygiene")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for all", "Prolonged carriage, resistance", "Risk-based"],["Missing invasive NTS", "Death", "Blood cultures in febrile child with HIV/malaria"],["Ignoring SCD bone pain", "Osteomyelitis", "Image, cover"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Antibiotics in mild cases?", "No.")}
${qa("Intern/MO", "Who to treat?", "Infants, SCD, HIV, immunosuppressed, bacteraemia.")}
${qa("Specialist", "iNTS risk groups?", "Infants, malnutrition, malaria, HIV.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC Yellow Book NTS (via search summary). <a href="https://wwwnc.cdc.gov/travel/yellowbook/2024/infections%E2%80%90diseases/salmonellosis%E2%80%90nontyphoidal" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">iNTS systematic review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7367361/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Nairobi NTS study (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1764016/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotic policy, iNTS", "<span class='warn'>Search summary</span>", "CDC/review"],["High-risk list", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ntscalc"]], "qc")}
` }
]
});
