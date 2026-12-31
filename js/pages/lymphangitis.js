/* Acute lymphangitis (red streak up the limb) — NEW (batch N-370, 22 Dec 2026). Related: ssti-adult, ssti-child, lymphoedema, filariasis-lymphoedema, animal-bite-wounds, skin-abscess-adult, necfasc-fournier, sepsis-adult, fungal-skin, staphylococcus-aureus-bacteraemia. Sources (search summaries): MSD/Merck Manual Professional — Lymphangitis (streptococci; parasites in resource-poor settings; rapid spread; antistreptococcal antibiotics; cultures rarely needed; lymphoedema risk; rare pathogens); MedlinePlus lymphangitis (oral/IV antibiotics, analgesia, drain abscess). Entry points, drug choices, nodular and filarial forms recalled, marked. Calculator: lymphcalc. */
registerPage({
id: "lymphangitis",
title: "Acute lymphangitis (red streak up the limb)",
subtitle: "MSD Manual (via search summary): usually streptococcal (less often staphylococcal; parasites in resource-poor settings); spreads within hours — start antibiotics promptly; most respond rapidly to antistreptococcal antibiotics (treat as cellulitis); diagnosis clinical; cultures only if unclear or bacteraemia; systemic features may exceed skin signs; lymphoedema increases risk; consider rare pathogens if poor response. Recalled: entry via wound, bite, tinea between toes; tender red line toward regional nodes, tender lymphadenitis; oral flucloxacillin/cloxacillin or cefalexin; IV if systemic or rapidly spreading; elevate limb; treat tinea pedis; mark the edge; nodular lymphangitis (sporotrichosis, Nocardia, mycobacteria) needs different treatment; filarial lymphangitis spreads away from nodes (retrograde);",
age: "All ages", specs: ["id","derm","emerg"],
keywords: ["lymphangitis","red streak arm","red line up leg","blood poisoning streak","streptococcal lymphangitis","lymphadenitis","nodular lymphangitis","sporotrichosis","filarial lymphangitis","cellulitis streak"],
related: ["ssti-adult","ssti-child","lymphoedema","filariasis-lymphoedema","animal-bite-wounds","skin-abscess-adult","necfasc-fournier","sepsis-adult","fungal-skin","staphylococcus-aureus-bacteraemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tender red streak running up the arm or leg from a wound, bite or cracked skin towards swollen tender glands is acute lymphangitis, usually from streptococci; it can spread within hours and cause bloodstream infection, so start an anti-streptococcal/staphylococcal antibiotic straight away (IV if the patient has fever, rigors or is unwell), mark the edge, elevate the limb and treat the entry point such as athlete's foot.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Red streak.</p></div>
<div><h4>Bug</h4><p>Streptococcus.</p></div>
<div><h4>Speed</h4><p>Hours.</p></div>
<div><h4>Treat</h4><p>Cloxacillin/cefalexin.</p></div>
<div><h4>IV if</h4><p>Systemic signs.</p></div>
<div><h4>Entry</h4><p>Treat tinea, wound.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cloxacillin and cefalexin are on the essential medicines list; ask farmers about thorn injuries and soil contact (sporotrichosis) when streaks are nodular and slow ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common complication of minor skin wounds and cellulitis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bacteria enter lymphatic channels from a break in the skin and spread proximally to regional nodes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for IV versus oral antibiotics in mild cases.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Red, warm, tender streak towards axilla/groin; tender regional nodes.</li><li>Fever, rigors, malaise.</li><li>Nodular form: slowly ascending painless nodules.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Superficial thrombophlebitis, contact dermatitis, cellulitis, necrotising fasciitis (pain out of proportion).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; blood cultures if systemically unwell.</li><li>FBC, CRP; glucose (diabetes).</li><li>Nodular or poor response: biopsy and culture for fungi and mycobacteria.</li></ul>
` },

{ id: "staging", title: "Lymphangitis tool", html: `
<p>Enter findings: the tool gives the treatment level.</p>
<div class="calc" data-calc="lymphcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild, well: oral cloxacillin/flucloxacillin or cefalexin 5–7 days.${r(1,2)}</li><li>Systemic features, rapid spread, immunosuppression: IV antibiotics (cloxacillin, cefazolin; vancomycin if MRSA risk).</li><li>Elevate, analgesia, mark the edge, review in 24–48 h.</li><li>Drain any abscess; treat tinea pedis; update tetanus.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cloxacillin")}, ${dr("cefalexin")}, ${dr("cefazolin")}, ${dr("vancomycin")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lymphoedema: recurrent attacks — consider prophylactic penicillin.</li><li>Children: oral suspension; admit if unwell or facial.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Red streak, fever 39, rigors", "IV antibiotics, blood cultures"],["Slow nodular streak after rose thorn", "Sporotrichosis — biopsy, itraconazole"],["Severe pain, dusky skin", "Necrotising fasciitis — surgeons"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bacteraemia, sepsis, abscess, recurrent cellulitis, lymphoedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review in 48 h; return if spreading or unwell.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red streak up limb", [F.s("Mark edge, check vitals"), F.a, F.d("Systemic signs or rapid spread?"), F.b([["Yes", F.e("IV antibiotics, cultures")], ["No", F.e("Oral antibiotics, review 48 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Watchful waiting", "Rapid spread, sepsis", "Start antibiotics now"],["Ignoring tinea between toes", "Recurrence", "Treat entry site"],["Same antibiotic for nodular streak", "Fungal/mycobacterial cause missed", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism?", "Streptococcus pyogenes.")}
${qa("Intern/MO", "Oral antibiotic choice?", "Cloxacillin/flucloxacillin or cefalexin.")}
${qa("Specialist", "Cause of nodular lymphangitis?", "Sporotrichosis, Nocardia, mycobacteria.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional — Lymphangitis (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/lymphangitis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">MedlinePlus — Lymphangitis (via search summary). <a href="https://medlineplus.gov/ency/article/007296.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, urgency, antistreptococcal treatment", "<span class='warn'>Search summary</span>", "MSD, MedlinePlus"],["Drug choices, durations, nodular forms", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lymphcalc"]], "qc")}
` }
]
});
