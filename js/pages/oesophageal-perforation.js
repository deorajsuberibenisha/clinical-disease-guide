/* Oesophageal perforation — NEW (batch N-148, 22 Dec 2026, session fac334e4). Sources (search summaries): Cureus 2024 review PMC10977004 (barium oesophagram or contrast CT; Pittsburgh severity score guides treatment); Wikipedia (10% of perforations from vomiting = Boerhaave; Mackler triad in 14%; diagnosis suggested by CXR, confirmed by CT; untreated mortality ~100%); Cureus 2023 PMC10202041 (Mackler triad; mortality up to 40%); Teh ICVTS 2007 (classic triad uncommon → delay); Ann R Coll Surg Engl PMC2758430 (late referral > 24 h: leak 78% vs 12.5%, mortality 40% vs 0%; surgery better when late); EJCTS (late diagnosis > 24 h main poor-outcome factor); Int J Emerg Med 2014 (CT thorax and upper abdomen; distal posterolateral site). Bhutan STG: no section. Marked: antibiotic regimen, stent selection (expert). */
registerPage({
id: "oesophageal-perforation",
title: "Oesophageal Perforation and Boerhaave Syndrome",
subtitle: "A tear through the oesophageal wall after forceful vomiting, endoscopy, a swallowed bone or trauma. Chest pain after vomiting is not always 'gastritis': delay beyond 24 hours sharply raises leak and death rates.",
age: "Adults", specs: ["surg","gi","emerg"],
keywords: ["oesophageal perforation","Boerhaave syndrome","oesophageal rupture","spontaneous oesophageal rupture","Mackler triad","mediastinitis","pneumomediastinum","surgical emphysema after vomiting","iatrogenic perforation"],
related: ["thoracic-trauma","achalasia-dysphagia","caustic-ingestion","fish-bone-throat","ugib-adult","sepsis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect perforation in anyone with <b>chest or upper abdominal pain after vomiting, endoscopy or a swallowed bone</b>, especially with surgical emphysema. The classic Mackler triad (vomiting, chest pain, subcutaneous emphysema) is present in only about 14%.${r(1)} <b>CT chest with oral contrast</b> confirms it.${r(1,2)} Diagnosis after 24 h raises mortality from near 0% to about 40%.${r(3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Pain after vomiting/endoscopy.</p></div>
<div><h4>Sign</h4><p>Neck/chest crepitus.</p></div>
<div><h4>Test</h4><p>CT with oral contrast.</p></div>
<div><h4>Now</h4><p>Nil by mouth, antibiotics.</p></div>
<div><h4>Refer</h4><p>Thoracic/upper GI surgeon.</p></div>
<div><h4>Clock</h4><p>< 24 h best.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Heavy alcohol-related vomiting and fish/meat bones are likely local causes ${LB.loc()}. Endoscopy, CT and surgery are at JDWNRH; refer the same day, nil by mouth with IV antibiotics and fluids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Typical site"], [["Iatrogenic (endoscopy, dilatation) — most common", "Cervical oesophagus above upper sphincter"],["Boerhaave (forceful vomiting)", "Distal left posterolateral wall"],["Foreign body, bone", "Narrow points"],["Trauma, caustics, tumour", "Variable"]])}
<p>${r(1,4)}</p>
` },

{ id: "patho", title: "Why it kills", html: `
<p>Saliva, acid and food leak into the mediastinum and pleura → mediastinitis, empyema, sepsis; untreated mortality approaches 100%.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Conservative care", "Selected contained small leaks (Pittsburgh score low)", "Only in a specialist centre"],["Late (> 24 h) presentation", "Surgery better than conservative (Ann R Coll Surg)", "Specialist surgical referral"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe chest, back or epigastric pain after vomiting; painful swallowing; fever.</li><li>Surgical emphysema in neck/chest; crunching sound with heartbeat (Hamman).</li><li>Shock and sepsis when late.${r(5)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Myocardial infarction", "ECG, troponin"],["Aortic dissection", "Tearing pain, pulse difference, CT"],["Perforated ulcer, pancreatitis", "Abdominal signs, lipase"],["Mallory–Weiss tear", "Haematemesis, no free air"],["Pneumothorax", "No vomiting history; X-ray"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding"], [["Chest X-ray", "Pneumomediastinum, effusion (left), surgical emphysema"],["CT chest + upper abdomen with oral contrast", "Confirms leak and collections"],["Contrast swallow", "Water-soluble first"],["Bloods", "CBC, CRP, lactate, cultures"],["Pleural fluid", "Food particles, high amylase, low pH"]])}
` },

{ id: "staging", title: "Perforation risk tool", html: `
<p>Tick the features: the tool estimates suspicion and lists immediate actions and urgency.</p>
<div class="calc" data-calc="oesperf"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Nil by mouth; IV fluids; oxygen.</li><li>Broad-spectrum IV antibiotics (e.g. ${dr("piptazo")} or ${dr("ceftriaxone")} + ${dr("metronidazole")}) and antifungal in severe cases ${LB.exp()}.</li><li>IV PPI ${dr("ppi_iv")}.</li><li>Drain pleural collections.</li><li>Urgent referral: primary repair, stent or drainage chosen by a specialist (Pittsburgh score).${r(2)}</li><li>Nutrition by jejunostomy/parenteral if prolonged ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("piptazo"), "Broad-spectrum cover"],[dr("ceftriaxone") + " + " + dr("metronidazole"), "Alternative"],[dr("ppi_iv"), "Acid suppression"],[dr("fluconazole"), "Severe/late " + LB.exp()],[dr("morphine"), "Analgesia"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Heavy drinkers and people with eating disorders vomit forcefully; elderly present atypically.${r(5)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Binge drinker, vomited, now chest pain and neck crepitus", "CXR, CT with contrast, NBM, antibiotics, surgeon"],["After oesophageal dilatation, fever and neck pain", "Iatrogenic perforation — CT, NBM, antibiotics"],["Fish bone, painful swallowing 2 days, fever", "CT neck/chest, endoscopy referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Mediastinitis, empyema, sepsis, fistula, stricture.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Contrast study before restarting feeding; stricture surveillance ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected perforation", [F.s("Pain after vomiting/endoscopy/bone"), F.a, F.s("CXR + CT with oral contrast"), F.a, F.e("NBM, IV antibiotics, PPI, surgeon same day")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it gastritis", "Late diagnosis, death", "Ask about vomiting; examine neck"],["Oral fluids before imaging", "Worse leak", "NBM"],["Barium first", "Mediastinal barium", "Water-soluble contrast/CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mackler triad?", "Vomiting, chest pain, subcutaneous emphysema.")}
${qa("Intern/MO", "Best test?", "CT chest with oral contrast.")}
${qa("Specialist", "Why does timing matter?", "After 24 h leak and mortality rise sharply.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wikipedia: Esophageal rupture (citing reviews) — summary.</li>
<li id="ref-2">Cureus 2024 oesophageal perforation review (PMC10977004) — summary.</li>
<li id="ref-3">Boerhaave's syndrome outcomes, Ann R Coll Surg Engl (PMC2758430) — abstract.</li>
<li id="ref-4">Int J Emerg Med 2014;7:27 — summary.</li>
<li id="ref-5">Cureus 2023 Mackler's triad (PMC10202041); Teh, ICVTS 2007 — summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Reviews"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["Antibiotics", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "oesperf"]], "qc")}
` }
]
});
