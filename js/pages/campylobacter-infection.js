/* Campylobacter enteritis — NEW (batch N-364, 22 Dec 2026). Related: ge-adult, ge-child, gbs-adult, reactive-arthritis, shigellosis, nontyphoidal-salmonella, ibs-adult, food-poisoning-approach, travellers-diarrhoea, outbreak-notifiable. Sources (search summaries): CDC Campylobacter clinical overview (most from raw/undercooked poultry; most recover without antibiotics; azithromycin or ciprofloxacin for serious/at-risk; FQ resistance common; AST guides; GBS 0.2–1.7 per 1000); CDC archived antibiotic resistance 2017 (ciprofloxacin resistance 28% C. jejuni, 38% C. coli; azithromycin 3%, 7%); MSD/Merck Campylobacter infections (FQ only if susceptible; reactive arthritis usually knee, resolves weeks–months); PMC6657695 review (macrolides for serious/immunocompromised; birds main reservoir; reactive arthritis ~1%). Incubation, pseudoappendicitis, PI-IBS recalled, marked. Calculator: campycalc. */
registerPage({
id: "campylobacter-infection",
title: "Campylobacter enteritis",
subtitle: "The commonest bacterial gastroenteritis in many countries, mainly from undercooked poultry. Most cases need no antibiotics (via search summary). Treatment: azithromycin is the drug of choice when treatment is needed (severe illness, high risk, immunocompromised). Fluoroquinolone resistance is common: in the US, 28% of C. jejuni and 38% of C. coli are ciprofloxacin-resistant versus 3–7% for azithromycin. Complications: Guillain-Barré syndrome in 0.2–1.7 per 1000 infections; Reactive arthritis in about 1% (knee, monoarticular); Recalled: Incubation 2–5 days; Abdominal pain can mimic appendicitis; Bloody diarrhoea is common; Post-infectious IBS;",
age: "All ages", specs: ["id","gi"],
keywords: ["Campylobacter","Campylobacter jejuni","bacterial gastroenteritis","poultry food poisoning","azithromycin diarrhoea","ciprofloxacin resistance","Guillain-Barre after diarrhoea","reactive arthritis","pseudoappendicitis","bloody diarrhoea","post-infectious IBS","stool culture"],
related: ["ge-adult","ge-child","gbs-adult","reactive-arthritis","shigellosis","nontyphoidal-salmonella","ibs-adult","food-poisoning-approach","travellers-diarrhoea","outbreak-notifiable"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Campylobacter causes fever, crampy abdominal pain (sometimes mimicking appendicitis) and often bloody diarrhoea two to five days after undercooked chicken: most people recover in a week with fluids alone, but give azithromycin to those who are very unwell, pregnant, immunocompromised or have prolonged or bloody illness — not ciprofloxacin, because resistance is common — and warn about rising weakness in the legs (Guillain-Barré) or a swollen knee in the following weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Source</h4><p>Undercooked poultry.</p></div>
<div><h4>Most</h4><p>Fluids only.</p></div>
<div><h4>Treat</h4><p>Azithromycin.</p></div>
<div><h4>Avoid</h4><p>Cipro (resistance).</p></div>
<div><h4>Later</h4><p>GBS ~1/1000.</p></div>
<div><h4>Mimic</h4><p>Appendicitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, stool culture for Campylobacter needs specific media — available at the Royal Centre for Disease Control; treat clinically severe cases with azithromycin per STG ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading bacterial cause of diarrhoea worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Invasive enterocolitis; molecular mimicry of gangliosides causes GBS.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which mild cases benefit from antibiotics.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Prodromal fever, myalgia, then diarrhoea (often bloody), severe cramps.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shigella, Salmonella, STEC, appendicitis, IBD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool culture/PCR; blood culture if septic.</li></ul>
` },

{ id: "staging", title: "Campylobacter tool", html: `
<p>Enter details: the tool says whether to treat.</p>
<div class="calc" data-calc="campycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fluids; azithromycin when indicated.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("azithromycin")} 500 mg daily 3 days (10 mg/kg in children).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat (fetal risk with bacteraemia).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["RIF pain, fever, diarrhoea", "Consider Campylobacter; surgical review"],["Weakness 2 weeks after diarrhoea", "GBS — FVC, neurology"],["Relapse after cipro", "Resistance — azithromycin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>GBS, reactive arthritis, IBS, bacteraemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Advise on GBS symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Campylobacter", [F.s("Fluids"), F.a, F.d("Severe, high-risk, > 7 days?"), F.b([["Yes", F.e("Azithromycin")], ["No", F.e("No antibiotic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ciprofloxacin empirically", "Resistance", "Azithromycin"],["Not warning about GBS", "Delayed diagnosis", "Safety-net"],["Laparotomy for pseudoappendicitis", "Unneeded surgery", "Imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main source?", "Poultry.")}
${qa("Intern/MO", "Drug of choice?", "Azithromycin.")}
${qa("Specialist", "Neurological complication?", "Guillain-Barré syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC Campylobacter clinical overview (via search summary). <a href="https://www.cdc.gov/campylobacter/hcp/clinical-overview/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MSD Manual Campylobacter (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/campylobacter-infections" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Campylobacter review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6657695/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, resistance, GBS", "<span class='warn'>Search summary</span>", "CDC/MSD"],["Incubation, PI-IBS", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "campycalc"]], "qc")}
` }
]
});
