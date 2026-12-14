/* Leech bites and leech infestation (hirudiniasis: nasal, pharyngeal, laryngeal, genital) — NEW (batch N-103, 14 Dec 2026).
   Related: epistaxis-adult, epistaxis-child, ent-foreignbody, anaemia-adult, anaemia-child, wounds, insect-stings, wash-hygiene.
   Sources read: Bhutan STG 2024 — no leech section (searched). Laryngeal leech as a live foreign body: case reports and safe removal
   technique, Case Rep Otolaryngol 2026 (PMC13100643: dysphonia and haemoptysis 5–10 days after drinking spring water; removal under GA
   with rigid laryngoscopy and 10% lidocaine spray; avoid rupture — hirudin causes bleeding; alternatives saline, lidocaine,
   hypertonic saline, vinegar, topical anaesthetic). Nasopharyngeal live leech infestation, Int J Surg Case Rep 2026 (PMC13456854:
   posterior bloody nasal discharge, nasopharyngoscopy, transoral removal, hirudin/calin/vasodilators, epistaxis, haemoptysis, chronic
   anaemia, antibiotic prophylaxis). Europe PMC search of 2025–26 case reports (severe anaemia, shock and heart failure in children;
   airway obstruction; vaginal and scrotal leeches). Merck has no leech page. Marked: skin removal technique, salt/tobacco, Aeromonas,
   prevention, Bhutan points (expert/local). No image used. */
registerPage({
id: "leech-bites",
title: "Leech bites and internal leech infestation",
subtitle: "Land leeches bite trekkers, farmers and herders in Bhutan's monsoon forests; the bites bleed for hours but are usually harmless. Aquatic leeches swallowed with stream or spring water can attach in the nose, throat or larynx and cause repeated nosebleeds, blood-stained spit, hoarseness, anaemia and occasionally airway obstruction — easily missed unless you ask about drinking untreated water.",
age: "All ages (children drinking from streams)", specs: ["ent", "emerg", "paeds", "medicine"],
keywords: ["leech", "leech bite", "hirudiniasis", "nasal leech", "leech in nose", "leech in throat", "laryngeal leech", "pharyngeal leech", "vaginal leech", "unexplained epistaxis", "haemoptysis", "stream water", "spring water", "monsoon trekking", "hirudin", "land leech"],
related: ["epistaxis-adult", "epistaxis-child", "ent-foreignbody", "anaemia-adult", "anaemia-child", "wounds", "insect-stings", "wash-hygiene"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Skin leech bites: remove by sliding a fingernail under the sucker, apply pressure — bleeding lasts hours because of <b>hirudin</b> ${LB.exp()}. <b>Internal leeches</b>: think of them in unexplained nosebleeds, blood-stained saliva, hoarseness or haemoptysis days to weeks after drinking stream or spring water; find them by endoscopy and remove whole after lidocaine or saline makes them release (case series 2026).${r(1)}${r(2)} Check haemoglobin — children can present in shock.${r(2)}</p>
<div class="glance">
<div><h4>Skin bite</h4><p>Flick off; pressure.</p></div>
<div><h4>Nose/throat</h4><p>Ask about stream water.</p></div>
<div><h4>Remove</h4><p>Lidocaine 10% spray, forceps.</p></div>
<div><h4>Don't</h4><p>Tear it; leave parts.</p></div>
<div><h4>Check</h4><p>Hb; airway.</p></div>
<div><h4>Prevent</h4><p>Boil/filter water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers leeches ${r(3)}. Land leeches are very common on trekking routes and in farmland from June to September; herders, students and soldiers drinking from streams are at risk of nasal and pharyngeal leeches ${LB.loc()}. ENT services with endoscopes are at JDWNRH and regional referral hospitals; district staff can remove a visible nasal leech after lidocaine spray and refer if it cannot be seen or reached ${LB.loc()}. Water safety messages (boil or filter) fit the national WASH programme (see wash-hygiene).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features", "Source"], [
["External (land leech) bite", "Painless; Y-shaped wound bleeding for hours; itchy afterwards", LB.exp()],
["Nasal/nasopharyngeal", "Recurrent unilateral epistaxis, posterior bloody discharge, sensation of movement", "Int J Surg Case Rep 2026"],
["Pharyngeal/laryngeal", "Haemoptysis, hoarseness, cough, dysphagia, stridor", "Case Rep Otolaryngol 2026"],
["Genital/urethral/rectal", "Unexplained bleeding after bathing in streams/ponds", "Case reports 2025–26"],
["Conjunctival", "Rare; bleeding red eye", LB.exp()]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Why leeches cause bleeding (case series 2026)", [F.e("Leech attaches by suckers"), F.a, F.e("Saliva: hirudin (thrombin inhibitor), calin (platelet inhibitor), vasodilators, anaesthetic"), F.a, F.b([["Skin", F.e("Painless bite, prolonged ooze")], ["Internal", F.e("Repeated feeding for weeks → epistaxis, haemoptysis, anaemia")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Traditional practice", "Case literature / expert", "This guide"], [
["Removing skin leeches", "Salt, tobacco, flame, pulling", "Fingernail technique; irritants may cause regurgitation", "Fingernail first; salt acceptable if stuck " + LB.exp()],
["Internal leech", "Gargling salt water", "Endoscopic removal after topical lidocaine", "Topical lidocaine/saline, then forceps under vision"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Recent drinking from streams/springs, bathing in ponds, or trekking (ask directly) ${r(1)}.</li>
<li>Recurrent epistaxis, blood-stained saliva, 'something moving' in the nose or throat ${r(2)}.</li>
<li>Hoarseness, haemoptysis, cough, dysphagia, foreign body sensation; stridor in severe cases.</li>
<li>Pallor, fatigue; children may present with severe anaemia or shock (case reports).</li>
<li>Skin: small triangular bite marks, prolonged oozing, later itchy papules.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Ordinary epistaxis", "Anterior Little's area, no water exposure (see epistaxis-adult)"],
["Nasal foreign body", "Children, unilateral smelly discharge (see ent-foreignbody)"],
["Nasopharyngeal cancer / angiofibroma", "Adolescent boys or adults, mass on endoscopy"],
["Pulmonary TB, bronchiectasis", "Chronic cough, sputum (true haemoptysis)"],
["Bleeding disorder", "Bleeding from many sites"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Anterior rhinoscopy / nasal endoscopy", "Leech often visible; may hide when light is shone " + LB.exp()],
["Indirect/flexible laryngoscopy", "Pharyngeal, laryngeal leeches (Case Rep Otolaryngol 2026)"],
["Haemoglobin, cross-match", "Anaemia, shock"],
["Coagulation tests", "Usually normal (local effect) " + LB.exp()]])}
` },

{ id: "staging", title: "Leech management tool", html: `
<p>Choose the site and tick danger signs: the tool gives removal steps and urgency (case series; expert).</p>
<div class="calc" data-calc="leechplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Skin bites ${LB.exp()}</h4>
<ul>
<li>Slide a fingernail or card under the front (narrow) sucker, then the rear one, and flick off.</li>
<li>Firm pressure for 10–15 min; clean; plaster; ${dr("cetirizine")} for itch.</li>
</ul>
<h4>Internal leech (case series 2026)</h4>
<ul>
<li>Airway first if stridor; resuscitate if anaemic/shocked ${r(2)}.</li>
<li>Topical 10% lidocaine spray (or saline/hypertonic saline) so the leech releases, then grasp with forceps and remove whole under direct vision; general anaesthesia for laryngeal leeches ${r(1)}.</li>
<li>Do not tear it — remaining parts keep bleeding ${r(1)}.</li>
<li>Pressure or packing for bleeding afterwards; antibiotic prophylaxis per case series ${r(2)} ${LB.exp("routine need")}.</li>
<li>Treat anaemia: ${dr("ferrous")}; transfusion if severe.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Lidocaine 10% spray / 4% topical", "Detaches internal leeches", "Case Rep Otolaryngol 2026"],
[dr("cetirizine"), "Itchy bite reactions", LB.exp()],
[dr("ferrous"), "Iron-deficiency anaemia after chronic bleeding", "Standard dose"],
[dr("amoxicillin"), "If wound infected", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Most internal cases; anaemia and shock reported (case reports)"],
["Herders, soldiers, trekkers", "Stream water; teach boiling/filtering " + LB.loc()],
["Girls with vaginal bleeding after bathing", "Leech is possible, but also consider sexual abuse (case reports)"],
["Anticoagulated patients", "Longer bleeding from skin bites " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Herder with 2 weeks of right-sided nosebleeds", "Ask about stream water; endoscopy; lidocaine and forceps"],
["Child pale, Hb 5, blood-stained saliva", "Resuscitate; look in the throat; ENT removal under GA"],
["Hoarse voice and haemoptysis after a trek", "Laryngoscopy for laryngeal leech"],
["Trekker's ankle bite still oozing after 3 h", "Pressure dressing; reassure"],
["Leech tears during removal", "Remove the rest under vision; control bleeding"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Severe anaemia, hypovolaemic shock, heart failure", "Case reports 2025–26"],
["Airway obstruction", "Case reports 2025–26"],
["Secondary infection of bite", LB.exp()],
["Allergic reactions to bites", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recheck Hb after anaemia; look for a second leech if bleeding recurs ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained nose/throat bleeding", [F.s("Ask: stream/spring water, trekking?"), F.a, F.d("Airway or shock?"), F.a, F.b([["Yes", F.e("Resuscitate; ENT/anaesthesia")], ["No", F.e("Endoscopy; lidocaine; remove whole")]]), F.a, F.e("Hb; iron; water safety advice")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about water source", "Months of missed diagnosis", "Ask in every unexplained bleed"],
["Pulling a leech without anaesthetic", "Tears, bleeding, parts left", "Lidocaine first"],
["Cauterising the 'bleeding point'", "Leech remains", "Look for the leech"],
["Ignoring anaemia", "Shock in children", "Check Hb"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does a leech bite keep bleeding?", "Hirudin and other anticoagulants in leech saliva (case series 2026).")}
${qa("Student", "Key history clue for an internal leech?", "Drinking untreated stream or spring water days–weeks earlier.")}
${qa("Intern/MO", "How is a nasal leech removed?", "Topical lidocaine (or saline) to make it release, then forceps under direct vision, removing it whole.")}
${qa("Specialist", "Life-threatening presentations reported?", "Airway obstruction, severe anaemia with shock or heart failure in children.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Laryngeal leech as a live foreign body: case reports and a safe removal technique. Case Rep Otolaryngol 2026. <a href="https://europepmc.org/article/PMC/PMC13100643" target="_blank" rel="noopener">PMC13100643</a></li>
<li id="ref-2">Nasopharyngeal live leech infestation: an unusual cause of posterior bloody nasal discharge — two cases. Int J Surg Case Rep 2026. <a href="https://europepmc.org/article/PMC/PMC13456854" target="_blank" rel="noopener">PMC13456854</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no leech section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Two 2026 case series read directly; 2025–26 case reports screened", "<span class='pass'>Read</span>", "Evidence is case-level only"],
["Skin removal, prevention, Bhutan points", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "leechplan"]], "qc")}` }
]
});
