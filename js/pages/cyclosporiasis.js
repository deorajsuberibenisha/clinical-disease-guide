/* Cyclosporiasis — NEW (batch N-291, 22 Dec 2026). Related: giardiasis, cryptosporidiosis, ge-adult, ge-child, chronic-diarrhoea-adult, travel-medicine, hiv-adult, wash-hygiene, fever-returned-traveller, amoebiasis. Sources (search summaries): CDC Clinical overview and clinical care of cyclosporiasis (TMP-SMX 160/800 mg bd 7–10 days drug of choice; no highly effective alternative; ciprofloxacin modest activity (Haiti HIV study); nitazoxanide case report; most immunocompetent recover untreated; specifically request testing; watery explosive diarrhoea, anorexia, weight loss, cramps, flatus; fresh produce outbreaks; boil water, avoid unpeeled fruit, cook vegetables). Nepal seasonality, oocyst size, autofluorescence, paediatric dose, HIV regimen and chlorine resistance recalled, marked. Calculator: cyclocalc. */
registerPage({
id: "cyclosporiasis",
title: "Cyclosporiasis",
subtitle: "Intestinal infection with the coccidian protozoan Cyclospora cayetanensis, acquired from contaminated fresh produce or water. It is endemic in South Asia, with seasonal peaks before and during the monsoon (in Nepal, recalled), and is a cause of traveller's diarrhoea. Clinical (CDC, via search summary): watery diarrhoea with frequent, sometimes explosive stools, anorexia, weight loss, cramping, bloating and flatus, nausea, fatigue, and low-grade fever. It is often prolonged (weeks) and relapsing if untreated (recalled). Most immunocompetent people recover without treatment. Illness is more severe in people with HIV. Diagnosis: specifically request it, as routine ova and parasite tests may miss it. Modified acid-fast staining shows 8–10 µm oocysts (larger than Cryptosporidium) that autofluoresce under UV (recalled). Multiplex PCR panels also detect it. Treatment (CDC, via search summary): Trimethoprim-sulfamethoxazole 160/800 mg twice daily for 7–10 days in immunocompetent adults (children 5/25 mg/kg twice daily, recalled). People with HIV may need longer treatment and secondary prophylaxis (recalled); No highly effective alternative for sulfa allergy. Ciprofloxacin has modest activity; nitazoxanide has case-report support; Oral rehydration; Prevention: boil drinking water; avoid unpeeled fruit; cook vegetables. Chlorination does not reliably kill oocysts (recalled).",
age: "All ages (travellers, children in endemic areas, HIV)", specs: ["id","gi"],
keywords: ["cyclosporiasis","Cyclospora cayetanensis","prolonged watery diarrhoea traveller","fresh produce outbreak","monsoon diarrhoea Nepal South Asia","modified acid-fast oocysts autofluorescence","co-trimoxazole 7-10 days","sulfa allergy ciprofloxacin nitazoxanide","HIV chronic diarrhoea coccidia","relapsing diarrhoea fatigue weight loss","boil water chlorine resistant","multiplex PCR stool panel"],
related: ["giardiasis","cryptosporidiosis","ge-adult","ge-child","chronic-diarrhoea-adult","travel-medicine","hiv-adult","wash-hygiene","fever-returned-traveller","amoebiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Prolonged, relapsing watery diarrhoea with fatigue and weight loss after fresh produce or travel in South Asia (especially before and during the monsoon) suggests Cyclospora — request specific testing (modified acid-fast or PCR), treat with co-trimoxazole twice daily for 7–10 days (longer in HIV), rehydrate, and advise boiling water since chlorine does not reliably kill it.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Weeks of diarrhoea.</p></div>
<div><h4>Season</h4><p>Pre-monsoon.</p></div>
<div><h4>Test</h4><p>Ask specifically.</p></div>
<div><h4>Drug</h4><p>Co-trimoxazole.</p></div>
<div><h4>Allergy</h4><p>Cipro/NTZ.</p></div>
<div><h4>Prevent</h4><p>Boil water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cyclospora is well documented in neighbouring Nepal and likely under-diagnosed in Bhutan — ask the laboratory for modified acid-fast staining in prolonged diarrhoea, and treat with co-trimoxazole, which is widely available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable cause of persistent diarrhoea ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oocysts sporulate in environment (days) → ingestion → jejunal infection, villous blunting.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Alternative agents (weak evidence).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Watery diarrhoea, anorexia, fatigue, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Giardiasis, cryptosporidiosis, Cystoisospora, tropical sprue, coeliac disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool modified acid-fast, UV microscopy, PCR panel; electrolytes; HIV test.</li></ul>
` },

{ id: "staging", title: "Cyclosporiasis treatment tool", html: `
<p>Enter age and weight: the tool calculates dosing.</p>
<div class="calc" data-calc="cyclocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Co-trimoxazole, rehydration.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cotrimoxazole")}; ${dr("ciprofloxacin")}; nitazoxanide; ORS.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: longer course, secondary prophylaxis.</li><li>Pregnancy: specialist advice on co-trimoxazole near term.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Trekker, 3 weeks diarrhoea", "Request Cyclospora test; co-trimoxazole"],["Sulfa allergy", "Ciprofloxacin or nitazoxanide"],["HIV with chronic diarrhoea", "Treat; prophylaxis; ART"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, weight loss, relapse, Guillain–Barré (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom resolution; relapse needs retreatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent diarrhoea > 7 days", [F.s("Stool O&P + specific tests"), F.a, F.d("Cyclospora?"), F.b([["Yes", F.e("Co-trimoxazole 7–10 days")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine O&P only", "Missed", "Ask specifically"],["Metronidazole empirically", "Ineffective", "Co-trimoxazole"],["Relying on chlorination", "Persistent risk", "Boil"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Organism type?", "Coccidian protozoan.")}
${qa("Intern/MO", "Treatment?", "Co-trimoxazole 7–10 days.")}
${qa("Specialist", "Stain?", "Modified acid-fast; autofluorescence.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical care of cyclosporiasis (via search summary). <a href="https://www.cdc.gov/cyclosporiasis/hcp/clinical-care/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC. Yellow Book — cyclosporiasis (via search summary). <a href="https://wwwnc.cdc.gov/travel/yellowbook/2024/infections-diseases/cyclosporiasis" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, features, prevention", "<span class='warn'>Search summary</span>", "CDC"],["Seasonality, staining, HIV", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cyclocalc"]], "qc")}
` }
]
});
