/* Human African trypanosomiasis (sleeping sickness) — NEW (batch N-323, 22 Dec 2026). Related: fever-returned-traveller, travel-medicine, malaria-adult, japanese-encephalitis, fever-unknown-origin, cutaneous-leishmaniasis, meningitis-adult, lymphnode-adult, coma-adult, yaws. Sources (search summaries): WHO Guidelines for the treatment of human African trypanosomiasis (June 2024; 9789240096035 — fexinidazole both forms; gambiense ≥ 6 y/≥ 20 kg stage 1–2 with CSF WBC < 100; rhodesiense replaces suramin/melarsoprol, LP not required; < 6 y/< 20 kg suramin or melarsoprol; take with food, full 10 days); WHO 2019 interim gambiense guidelines; CDC HCP clinical care (relapse monitoring 24 months); NBK545514. Geography, clinical stages, signs, diagnostics, NECT, acoziborole recalled, marked. Calculator: hatcalc. */
registerPage({
id: "human-african-trypanosomiasis",
title: "Human African trypanosomiasis (sleeping sickness)",
subtitle: "A tsetse fly-borne infection of sub-Saharan Africa (recalled): T. b. gambiense (West and Central Africa): chronic course over months to years; T. b. rhodesiense (East Africa, safari visitors): acute course over weeks; Recalled stages: stage 1 (haemolymphatic) with chancre, fever, lymphadenopathy (posterior cervical, Winterbottom sign) and pruritus; stage 2 (meningoencephalitic) with sleep inversion, behaviour change and coma. Diagnosis by serology (CATT/RDT for gambiense), parasites in blood, node or CSF, and CSF staging. Treatment (via search summary; WHO 2024): Oral fexinidazole for 10 days with food, for age ≥ 6 years and weight ≥ 20 kg; Gambiense: stage 1 or 2 with CSF WBC < 100/µL; Rhodesiense: replaces suramin and melarsoprol, and no LP is needed for staging; Younger or lighter children still need suramin or melarsoprol; Follow for relapse up to 24 months; Recalled: NECT (nifurtimox-eflornithine) for severe gambiense with CSF WBC ≥ 100; acoziborole single dose is an emerging option.",
age: "Any age; travellers to East African parks", specs: ["id","neuro","ph"],
keywords: ["human African trypanosomiasis","sleeping sickness","tsetse fly bite chancre","Trypanosoma brucei gambiense rhodesiense","Winterbottom sign posterior cervical nodes","sleep inversion encephalopathy Africa","fexinidazole oral 10 days","NECT nifurtimox eflornithine","melarsoprol suramin","CSF staging white cells","safari traveller fever","neglected tropical disease Africa"],
related: ["fever-returned-traveller","travel-medicine","malaria-adult","japanese-encephalitis","fever-unknown-origin","cutaneous-leishmaniasis","meningitis-adult","lymphnode-adult","coma-adult","yaws"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever with a bite chancre after an East African safari (rhodesiense), or months of fever, posterior neck nodes, itching and later sleep disturbance and personality change in someone from West/Central Africa (gambiense), suggest sleeping sickness — find trypanosomes in blood, node or CSF, stage with lumbar puncture where needed, and treat with oral fexinidazole for 10 days with food (suramin/melarsoprol for small children), then follow for relapse for 2 years.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Vector</h4><p>Tsetse fly.</p></div>
<div><h4>Rhodesiense</h4><p>Acute, East.</p></div>
<div><h4>Gambiense</h4><p>Chronic, West.</p></div>
<div><h4>Stage 2</h4><p>Sleep, behaviour.</p></div>
<div><h4>Rx</h4><p>Fexinidazole.</p></div>
<div><h4>Follow</h4><p>24 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, HAT does not occur; consider only in returned travellers or UN peacekeepers from sub-Saharan Africa; drugs are obtained through WHO ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cases have fallen dramatically; elimination targeted ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antigenic variation evades immunity; CNS invasion in stage 2.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for LP in gambiense on fexinidazole.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Chancre, fever, nodes, hepatosplenomegaly, pruritus; sleep inversion, psychosis, coma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Malaria, typhoid, HIV, TB meningitis, psychiatric illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood films (thick/buffy coat), node aspirate, CATT/RDT, CSF WBC and trypanosomes.</li></ul>
` },

{ id: "staging", title: "HAT tool", html: `
<p>Enter details: the tool suggests a regimen.</p>
<div class="calc" data-calc="hatcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fexinidazole; staging-based alternatives.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Fexinidazole, NECT, suramin, melarsoprol (WHO-supplied; specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children &lt; 6 y/&lt; 20 kg: suramin/melarsoprol or NECT.</li><li>Pregnancy: specialist advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Safari traveller, fever, chancre", "Blood film — rhodesiense"],["Gambiense, CSF WBC 200", "NECT"],["Vomiting, cannot take with food", "Alternative regimen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Coma, death untreated; melarsoprol encephalopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical ± CSF review up to 24 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever after sub-Saharan Africa", [F.s("Exclude malaria; blood film for trypanosomes"), F.a, F.d("HAT confirmed?"), F.b([["Yes", F.e("Fexinidazole (if eligible)")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing chancre", "Delay", "Examine skin"],["Fexinidazole without food", "Failure", "With meal"],["No follow-up", "Missed relapse", "24 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Tsetse fly.")}
${qa("Intern/MO", "Neck sign?", "Winterbottom sign.")}
${qa("Specialist", "Oral first-line?", "Fexinidazole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO HAT treatment guidelines 2024 (via search summary). <a href="https://www.who.int/publications/i/item/9789240096035" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">CDC sleeping sickness clinical care (via search summary). <a href="https://www.cdc.gov/sleeping-sickness/hcp/clinical-care/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">WHO HAT guidelines (NCBI) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK545514/pdf/Bookshelf_NBK545514.pdf" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fexinidazole eligibility", "<span class='warn'>Search summary</span>", "WHO 2024"],["Clinical stages, NECT", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hatcalc"]], "qc")}
` }
]
});
