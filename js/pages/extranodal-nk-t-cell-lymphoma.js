/* Extranodal NK/T-cell lymphoma (nasal type) — NEW (batch N-331, 22 Dec 2026). Related: nasal-obstruction, rhinosinusitis-adult, epistaxis-adult, anca-associated-vasculitis, haemophagocytic-lymphohistiocytosis, infectious-mononucleosis, non-hodgkin-lymphoma, peripheral-t-cell-lymphoma, cutaneous-t-cell-lymphoma, nasal-septum-disorders. Sources (search summaries): ENKTL treatment reviews (PubMed 29602763; Kim et al J Hematol Oncol 2018 — RT first line for localised nasal; non-anthracycline etoposide/asparaginase regimens; SMILE ×2–4 then RT, haematological toxicity in elderly; P-GemOx less toxic, CR 74%); real-world cohort (asparaginase chemoradiotherapy improved 5-y OS in intermediate/high-risk early stage); WHO 2022 renaming; PMC6300911, PMC9941192. Presentation, biopsy technique, EBV DNA, HLH, PD-1 recalled, marked. Calculator: enktlcalc. */
registerPage({
id: "extranodal-nk-t-cell-lymphoma",
title: "Extranodal NK/T-cell lymphoma (nasal type)",
subtitle: "An EBV-associated aggressive lymphoma, commonest in East Asia and Latin America (via search summary). Recalled presentation: destructive midline nasal or upper aerodigestive tract lesions with nasal obstruction, bloody discharge, facial swelling, palatal perforation and necrosis. Treatment (via search summary): Localised nasal disease: radiotherapy first-line combined with non-anthracycline, asparaginase-based chemotherapy (SMILE then RT, or P-GemOx; concurrent, sequential or sandwich); Anthracyclines are ineffective; Asparaginase chemoradiotherapy improves survival in intermediate- and high-risk early stage; WHO 2022 name: extranodal NK/T-cell lymphoma; Recalled: Deep, repeated biopsies because necrosis makes them non-diagnostic; Plasma EBV DNA for prognosis and monitoring; HLH is a feared complication; Advanced disease: asparaginase regimens; PD-1 inhibitors at relapse;",
age: "Adults (40s–50s); men", specs: ["onc","ent"],
keywords: ["extranodal NK T cell lymphoma","nasal type lymphoma","lethal midline granuloma","EBV associated lymphoma","destructive nasal lesion","palatal perforation","asparaginase chemotherapy","SMILE regimen","P-GemOx","radiotherapy nasal lymphoma","plasma EBV DNA","haemophagocytic lymphohistiocytosis lymphoma"],
related: ["nasal-obstruction","rhinosinusitis-adult","epistaxis-adult","anca-associated-vasculitis","haemophagocytic-lymphohistiocytosis","infectious-mononucleosis","non-hodgkin-lymphoma","peripheral-t-cell-lymphoma","cutaneous-t-cell-lymphoma","nasal-septum-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A destructive, necrotic nasal or palatal lesion with obstruction, bloody discharge and facial swelling — not responding to antibiotics — may be extranodal NK/T-cell lymphoma: take deep, generous biopsies (with EBER staining), check plasma EBV DNA, and treat localised disease with radiotherapy plus asparaginase-based, non-anthracycline chemotherapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Nose, midline.</p></div>
<div><h4>Virus</h4><p>EBV.</p></div>
<div><h4>Biopsy</h4><p>Deep, repeat.</p></div>
<div><h4>Local</h4><p>RT + chemo.</p></div>
<div><h4>Drug</h4><p>Asparaginase.</p></div>
<div><h4>Avoid</h4><p>CHOP alone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, this lymphoma is relatively more frequent in Asian populations — ENT biopsy of non-healing nasal lesions at JDWNRH; radiotherapy requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 5–10% of lymphomas in East Asia; rare in West (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>EBV-infected NK or cytotoxic T cells; angiocentric necrosis; P-glycoprotein causes anthracycline resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sequencing of RT and chemotherapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nasal obstruction, epistaxis, ulceration, B symptoms, skin/GI lesions.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GPA, invasive fungal sinusitis, cocaine injury, SCC, TB.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Deep biopsy (CD56, cytotoxic markers, EBER), plasma EBV DNA, PET-CT, marrow, ferritin (HLH).</li></ul>
` },

{ id: "staging", title: "ENKTL tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="enktlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stage-adapted chemoradiotherapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pegaspargase, gemcitabine, oxaliplatin, ${dr("dexamethasone")} (specialist); ${dr("allopurinol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/frail: less toxic regimens (P-GemOx).</li><li>HLH: urgent haematology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Biopsy shows only necrosis", "Repeat deep biopsy"],["Fever, cytopenias, ferritin very high", "HLH work-up"],["Localised stage I", "RT + asparaginase chemo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Palatal perforation, HLH, relapse, haemorrhage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>EBV DNA, imaging; ENT review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Destructive nasal lesion", [F.s("Deep biopsy + EBER"), F.a, F.d("ENKTL, localised?"), F.b([["Yes", F.e("RT + asparaginase chemo")], ["No", F.e("Asparaginase-based chemo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as sinusitis", "Delay", "Biopsy non-healing lesions"],["Superficial biopsy", "Non-diagnostic", "Deep tissue"],["CHOP alone", "Resistant disease", "Asparaginase"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated virus?", "EBV.")}
${qa("Intern/MO", "Classic site?", "Nasal cavity.")}
${qa("Specialist", "Key drug?", "Asparaginase.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ENKTL treatment advances (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29602763/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ENKTL review (via search summary). <a href="https://link.springer.com/10.1186/s13045-018-0687-0" target="_blank" rel="noopener">JHO</a></li>
<li id="ref-3">ENKTL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9941192/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, EBV DNA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "enktlcalc"]], "qc")}
` }
]
});
