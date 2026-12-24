/* Acute food poisoning: approach by incubation period — NEW (batch N-364, 22 Dec 2026). Related: ge-adult, ge-child, botulism, mushroom-poisoning, nontyphoidal-salmonella, campylobacter-infection, norovirus-infection, anaphylaxis-adult, outbreak-notifiable, stec-infection. Sources (search summaries): CDC Confirming the cause of foodborne outbreaks (S. aureus 30 min–8 h, usually 2–4 h; B. cereus emetic 1–6 h, diarrhoeal 6–24 h; C. perfringens 6–24 h; ciguatoxin criteria); Washington State DOH food chart 2025 (S. aureus 1–6 h; C. perfringens 8–16 h); Wisconsin DHS P01257 (scombroid minutes–1 h, flushing, mouth burning; temperature-abused tuna, mackerel, mahi mahi); FoodSafety.gov; East Devon guide; AMBOSS food poisoning (scombroid often confused with fish allergy). Neuro/hepatic syndromes, management, reporting recalled, marked. Calculator: foodpcalc. */
registerPage({
id: "food-poisoning-approach",
title: "Acute food poisoning: approach by incubation period",
subtitle: "Incubation period (via search summary): Minutes to 1 h: scombroid (histamine) from spoiled fish (tuna, mackerel), with flushing, mouth burning and headache; often mistaken for allergy; 1–6 h (up to 8): Staphylococcus aureus or emetic Bacillus cereus (fried rice); vomiting predominates; 6–24 h: Clostridium perfringens or diarrhoeal B. cereus; diarrhoea and cramps; Over 1–3 days: Salmonella, Campylobacter, Shigella, STEC, norovirus; Recalled: Neurological symptoms suggest botulism, ciguatera or mushrooms; liver or kidney failure after a 6–24 h delay suggests Amanita; Most toxin cases settle in 24 h with fluids; Antihistamines for scombroid; Report clusters;",
age: "All ages", specs: ["id","gi","emerg","ph"],
keywords: ["food poisoning","incubation period","Staphylococcus aureus toxin","Bacillus cereus fried rice","Clostridium perfringens","scombroid","histamine fish poisoning","ciguatera","botulism","mushroom poisoning","foodborne outbreak","vomiting after meal"],
related: ["ge-adult","ge-child","botulism","mushroom-poisoning","nontyphoidal-salmonella","campylobacter-infection","norovirus-infection","anaphylaxis-adult","outbreak-notifiable","stec-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When people fall ill after a shared meal, the time from eating to symptoms points to the cause: flushing and burning within an hour of fish suggests scombroid (treat with antihistamine); vomiting within one to six hours suggests a preformed toxin from Staphylococcus or Bacillus cereus (rice); diarrhoea after 6–24 hours suggests Clostridium perfringens; and illness after one to three days suggests Salmonella, Campylobacter, Shigella, STEC or norovirus — most need only fluids, but weakness, double vision, liver or kidney failure, blood in the stool or a cluster of cases needs urgent action and reporting.${r(1,2,3)}</p>
<div class="glance">
<div><h4>&lt; 1 h, fish</h4><p>Scombroid.</p></div>
<div><h4>1–6 h vomiting</h4><p>Staph, B. cereus.</p></div>
<div><h4>6–24 h diarrhoea</h4><p>C. perfringens.</p></div>
<div><h4>&gt; 1 day</h4><p>Infective.</p></div>
<div><h4>Neuro</h4><p>Botulism, mushrooms.</p></div>
<div><h4>Cluster</h4><p>Report.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, mass food poisoning after religious ceremonies, weddings and school feeding is regularly reported — note the incubation period, keep food samples and notify the district health office and RCDC ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Huge global burden of foodborne disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Preformed toxins (short), toxins formed in gut (intermediate), invasive infection (long).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Incubation ranges overlap.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Vomiting, diarrhoea, cramps; flushing (scombroid); neurological signs (botulism).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Food allergy, appendicitis, DKA, other poisoning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually none; stool and vomit samples and food samples in outbreaks; U&E if dehydrated.</li></ul>
` },

{ id: "staging", title: "Food poisoning tool", html: `
<p>Enter onset time and features: the tool suggests the cause.</p>
<div class="calc" data-calc="foodpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fluids; specific treatment for scombroid, botulism, mushrooms.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("ondansetron")}; ${dr("cetirizine")} for scombroid.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: listeriosis risk with soft cheese, deli meats.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wedding guests vomiting 3 h after meal", "Toxin; fluids; report"],["Ptosis and dysphagia after home-preserved food", "Botulism — antitoxin, ICU"],["Vomiting 12 h after wild mushrooms", "Amanita — LFT, poison centre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, AKI, HUS, liver failure (mushroom).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Public health investigation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Illness after a meal", [F.s("Time from eating; main symptom"), F.a, F.d("Neuro, liver or blood?"), F.b([["Yes", F.e("Urgent — botulism, mushroom, STEC")], ["No", F.e("Fluids; report clusters")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling scombroid allergy", "Wrong label", "Fish + many affected"],["Reassuring delayed mushroom vomiting", "Missed Amanita", "Ask about mushrooms"],["Not reporting cluster", "Ongoing exposure", "Notify"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Fried rice vomiting 2 h?", "Bacillus cereus emetic toxin.")}
${qa("Intern/MO", "Flushing after tuna?", "Scombroid.")}
${qa("Specialist", "Delayed vomiting + liver failure?", "Amanita mushrooms.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC confirming foodborne outbreak causes (via search summary). <a href="https://www.cdc.gov/foodborne-outbreaks/php/confirming-cause/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Washington DOH food chart (via search summary). <a href="https://doh.wa.gov/sites/default/files/2025-08/foodchart.pdf" target="_blank" rel="noopener">WA DOH</a></li>
<li id="ref-3">Wisconsin DHS foodborne illness chart (via search summary). <a href="https://www.dhs.wisconsin.gov/publications/p01257.pdf" target="_blank" rel="noopener">Wisconsin</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incubation periods", "<span class='warn'>Search summary</span>", "CDC/state charts"],["Neuro/hepatic syndromes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "foodpcalc"]], "qc")}
` }
]
});
