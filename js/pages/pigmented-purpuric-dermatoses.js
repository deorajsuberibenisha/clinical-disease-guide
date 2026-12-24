/* Pigmented purpuric dermatoses (capillaritis, Schamberg disease) — NEW (batch N-337, 22 Dec 2026). Related: cutaneous-small-vessel-vasculitis, easy-bruising-approach, thrombocytopenia-approach, itp, stasis-dermatitis, varicose-veins-adult, drug-eruptions, hyperpigmentation-approach, livedoid-vasculopathy, erythema-ab-igne. Sources (search summaries): Spigariolo CB et al. Pigmented purpuric dermatoses: a complete narrative review (J Clin Med 2021; PMC8197337 — subtypes; drug triggers paracetamol, NSAIDs, antibiotics, antidiabetics; alcohol/liver); StatPearls NBK519562; Patient.info (chronic relapsing benign; no consistent treatment; topical steroids/antihistamines; PUVA/NB-UVB; avoid oral steroids; compression); Int J Mol Sci 2024 review. Normal labs, cayenne pepper, differentials, rutoside recalled, marked. Calculator: ppdcalc. */
registerPage({
id: "pigmented-purpuric-dermatoses",
title: "Pigmented purpuric dermatoses (capillaritis, Schamberg disease)",
subtitle: "A group of chronic, benign capillaritis disorders that cause petechiae and golden-brown patches, usually on the legs (via search summary). Via search summary: Subtypes: Schamberg disease (commonest), lichen aureus (golden, in the young), Majocchi disease, and Gougerot-Blum disease; Possible drug triggers: paracetamol, NSAIDs, antibiotics, oral antidiabetics; also alcohol use; No consistently effective treatment: topical steroids or antihistamines for itch, phototherapy (NB-UVB/PUVA); compression for venous stasis; Oral steroids are avoided; Course is chronic and relapsing; Recalled: Platelets and coagulation are normal (this is not a bleeding disorder); \"Cayenne pepper\" petechiae; Exclude vasculitis (palpable purpura), thrombocytopenia and mycosis fungoides (in persistent lesions); Rutoside with vitamin C is used in some places;",
age: "Adults (Schamberg); children/young adults (lichen aureus)", specs: ["derm"],
keywords: ["pigmented purpuric dermatosis","capillaritis","Schamberg disease","lichen aureus","cayenne pepper petechiae","golden brown leg patches","Majocchi disease","non-palpable purpura legs","drug induced capillaritis","normal platelets purpura","venous stasis purpura","mycosis fungoides mimic"],
related: ["cutaneous-small-vessel-vasculitis","easy-bruising-approach","thrombocytopenia-approach","itp","stasis-dermatitis","varicose-veins-adult","drug-eruptions","hyperpigmentation-approach","livedoid-vasculopathy","erythema-ab-igne"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Flat, non-itchy or mildly itchy orange-brown patches with pinpoint "cayenne pepper" spots on the shins, with a normal platelet count, are a pigmented purpuric dermatosis (capillaritis): check FBC, review drugs (stop a likely trigger), use compression if there is venous disease and a topical steroid for itch, and reassure — it is harmless but often persists; biopsy persistent widespread patches to exclude mycosis fungoides.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Cayenne pepper spots.</p></div>
<div><h4>Site</h4><p>Shins.</p></div>
<div><h4>Labs</h4><p>Normal platelets.</p></div>
<div><h4>Trigger</h4><p>Drugs.</p></div>
<div><h4>Treat</h4><p>Steroid, compression.</p></div>
<div><h4>Course</h4><p>Chronic, benign.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, capillaritis is often mistaken for bleeding disorders — a normal platelet count and non-palpable lesions point to it; dermatology at JDWNRH can biopsy if needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest in middle-aged men (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphocytic capillaritis with red cell extravasation and haemosiderin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment options.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Petechiae, golden-brown patches, mild itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vasculitis (palpable), thrombocytopenia, stasis dermatitis, mycosis fungoides.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, coagulation; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "Capillaritis tool", html: `
<p>Enter details: the tool helps exclude mimics.</p>
<div class="calc" data-calc="ppdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop triggers; compression; topical steroid.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical steroid; ${dr("cetirizine")} for itch; phototherapy for extensive disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: lichen aureus, self-limiting.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Palpable purpura", "Vasculitis work-up"],["Platelets 30", "Not capillaritis"],["Widespread persistent", "Biopsy for MF"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic; rarely MF association.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Petechial leg patches", [F.s("FBC normal? Non-palpable?"), F.a, F.d("Atypical?"), F.b([["No", F.e("Capillaritis — reassure")], ["Yes", F.e("Biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Haematology referral", "Unneeded", "Check platelets"],["Oral steroids", "Harm", "Avoid"],["Missing vasculitis", "Organ damage", "Palpate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest subtype?", "Schamberg.")}
${qa("Intern/MO", "Platelets?", "Normal.")}
${qa("Specialist", "Mimic to biopsy for?", "Mycosis fungoides.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PPD narrative review 2021 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8197337/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls PPD (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK519562" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Patient.info PPD (via search summary). <a href="https://patient.info/doctor/dermatology/pigmented-purpuric-dermatoses" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Subtypes, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Labs, mimics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppdcalc"]], "qc")}
` }
]
});
