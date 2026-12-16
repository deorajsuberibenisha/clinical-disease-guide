/* Fever in the returned traveller — NEW (batch N-131, 16 Dec 2026). Related: malaria-adult, dengue-adult, enteric-adult, scrub-adult, fever-approach, travel-medicine, sepsis-adult. Sources (search summaries): CDC Yellow Book post-travel evaluation (incubation categories — 2–6 weeks: viral hepatitis, acute HIV, leishmaniasis, malaria, typhoid; vaccination history makes hepatitis A/yellow fever unlikely), NHS Scotland CEM and Right Decisions flowcharts (always test for malaria regardless of prophylaxis; thrombocytopenia → malaria, dengue, HIV; anaemia → malaria, leishmaniasis; deranged LFT → hepatitis, leptospirosis; enteric fever, meningococcal sepsis), RCH Melbourne (P. falciparum < 10 days; typhoid 8–14 days; arboviruses; altered consciousness), Springer chapter (≥ 3 weeks excludes dengue/VHF), AAFP 2013. Marked: repeat smears, Bhutan context (expert/local). No image used. */
registerPage({
id: "fever-returned-traveller",
title: "Fever after travel",
subtitle: "Many Bhutanese travel to India for pilgrimage, study, work and treatment. A fever after return may be malaria, dengue, typhoid, scrub typhus, hepatitis or leptospirosis. Test for malaria every time, think about incubation periods, and treat severe illness without waiting.",
age: "All ages", specs: ["id","medicine","emerg"],
keywords: ["fever returned traveller","fever after travel","imported malaria","travel fever","post-travel illness","fever after India trip"],
related: ["malaria-adult","dengue-adult","enteric-adult","scrub-adult","fever-approach","travel-medicine","sepsis-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Always test for malaria</b>, even after prophylaxis (NHS).${r(1)} Use incubation period and clues: low platelets → malaria/dengue/HIV; abnormal LFT → hepatitis/leptospirosis (NHS); 2–6 weeks → hepatitis, HIV, malaria, typhoid (CDC).${r(1)}</p>
<div class="glance">
<div><h4>Always</h4><p>Malaria test.</p></div>
<div><h4>< 2 wk</h4><p>Dengue, Pf.</p></div>
<div><h4>2–6 wk</h4><p>Typhoid, hepatitis.</p></div>
<div><h4>Platelets</h4><p>Malaria/dengue.</p></div>
<div><h4>Severe</h4><p>Treat now.</p></div>
<div><h4>Ask</h4><p>Where, when.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Imported malaria from India and returning labourers is an important source of Bhutan's remaining cases — notify the VDCP ${LB.loc()}. Pilgrims to Indian plains return with dengue, typhoid and hepatitis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "By incubation", html: `
${tbl(["Period", "Causes"], [["< 14 days", "Pf malaria, dengue, chikungunya, rickettsia, typhoid (RCH)"],["2–6 weeks", "Malaria, typhoid, hepatitis A/E, acute HIV (CDC)"],["> 6 weeks", "Vivax, TB, leishmaniasis, schistosomiasis " + LB.exp()]])}
` },

{ id: "patho", title: "Note", html: `
<p>Sources disagree on exact incubation bands — use as guide only (summaries).</p>
` },

{ id: "conflicts", title: "Incubation tables", html: `
<p>RCH and Springer differ on dengue limits (summaries).</p>
` },

{ id: "presentation", title: "History", html: `
<ul><li>Dates, places, activities (fresh water, animals, sex, rural), vaccines, prophylaxis (CDC).</li></ul>
` },

{ id: "ddx", title: "Clues (NHS)", html: `
${tbl(["Finding", "Think"], [["Low platelets", "Malaria, dengue, HIV"],["Anaemia", "Malaria, leishmaniasis"],["High ALT/bilirubin", "Hepatitis, leptospirosis"],["Eschar", "Scrub typhus " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [["Malaria RDT/film", "Always"],["FBC, LFT, creatinine", "Clues"],["Blood cultures", "Typhoid, sepsis"],["Dengue NS1/IgM, HIV", "As indicated"]])}
` },

{ id: "staging", title: "Travel fever tool", html: `
<p>Enter days since return and tick features: the tool gives likely causes and tests (CDC; NHS).</p>
<div class="calc" data-calc="travfever"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Severe: ${dr("artesunate")} if malaria possible, ${dr("ceftriaxone")} ${LB.exp()}.</li><li>Treat specific cause: ${dr("artemether_lumefantrine")}, ${dr("doxycycline")}, ${dr("azithromycin")}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("artemether_lumefantrine"), "Pf malaria"],[dr("doxycycline"), "Scrub, leptospirosis"],[dr("azithromycin"), "Enteric fever"]])}
` },

{ id: "populations", title: "Children and pregnancy", html: `
<p>Malaria more severe — low threshold for admission (see malaria-pregnancy) ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Fever 10 days after Kolkata trip, platelets 60", "Malaria test, dengue"],
["Fever 3 weeks after Bihar, gradual, abdominal pain", "Typhoid"],
["Confused, jaundiced, from Assam", "Severe malaria — IV artesunate"]])}
` },

{ id: "complications", title: "If missed", html: `
<p>Death from falciparum malaria within days ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat malaria tests if fever persists ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever after travel", [F.s("Severe? Malaria test"), F.a, F.e("Incubation + clues"), F.a, F.e("Targeted tests and treatment")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["'Took prophylaxis, not malaria'", "Missed malaria", "Test anyway"],
["NSAIDs for fever", "Dengue bleeding", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First test?", "Malaria (NHS).")}
${qa("Intern/MO", "Low platelets suggest?", "Malaria, dengue, HIV (NHS).")}
${qa("Specialist", "2–6 week causes?", "Hepatitis, HIV, malaria, typhoid (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC Yellow Book. Post-travel evaluation of the ill traveler; NHS Scotland fever in the returning traveller; RCH Melbourne clinical guideline; AAFP 2013 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["CDC/NHS/RCH", "<span class='warn'>Search summaries</span>", "Approach"],
["Bhutan context", "<span class='warn'>Local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "travfever"]], "qc")}
` }
]
});
