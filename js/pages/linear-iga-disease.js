/* Linear IgA bullous dermatosis (chronic bullous disease of childhood) — NEW (batch N-316, 22 Dec 2026). Related: bullous-skin, mucous-membrane-pemphigoid, chickenpox-child, sjs-child, dermatitis-herpetiformis, coeliac-malabsorption, penicillin-allergy, epidermolysis-bullosa, varicella-adult, hailey-hailey-disease. Sources (search summaries): Linear IgA bullous dermatosis in children (Front Pediatr 2022, PMC9304959 — first described as CBDC; DIF gold standard; linear IgA vs BP IgG vs DH granular; strings of pearls; dapsone most common; remission 68%); drug-induced LABD (vancomycin most common, then amiodarone, cephalosporins, diuretics; TEN-like case improved with dapsone 100 mg); reviews PMC5259662, PMC6904154. G6PD, monitoring, alternatives, ocular recalled, marked. Calculator: labdcalc. */
registerPage({
id: "linear-iga-disease",
title: "Linear IgA bullous dermatosis (chronic bullous disease of childhood)",
subtitle: "An autoimmune subepidermal blistering disease with linear IgA along the basement membrane zone on direct immunofluorescence, the diagnostic gold standard (via search summary). DIF separates it from bullous pemphigoid (linear IgG) and dermatitis herpetiformis (granular IgA in papillae). Forms (via search summary): Children (preschool): tense blisters in a \"string of pearls\" or rosette arrangement around new lesions, typically perioral, perineal and lower trunk; Adults: often drug-induced, most commonly vancomycin, then amiodarone, cephalosporins and diuretics. May be TEN-like; Treatment (via search summary): dapsone is the most common first-line (e.g. 100 mg daily in adults); stop the culprit drug in drug-induced cases. Childhood disease remits in most. Recalled: check G6PD before dapsone and monitor for haemolysis and methaemoglobinaemia; prednisolone or sulfapyridine as alternatives; mucosal/ocular involvement needs ophthalmology.",
age: "Preschool children; older adults", specs: ["derm","paeds"],
keywords: ["linear IgA bullous dermatosis","chronic bullous disease of childhood","string of pearls blisters","vancomycin-induced bullous","direct immunofluorescence linear IgA","dapsone blistering","G6PD before dapsone","subepidermal blister child","perineal perioral blisters child","TEN-like linear IgA","bullous pemphigoid differential","ocular scarring IgA"],
related: ["bullous-skin","mucous-membrane-pemphigoid","chickenpox-child","sjs-child","dermatitis-herpetiformis","coeliac-malabsorption","penicillin-allergy","epidermolysis-bullosa","varicella-adult","hailey-hailey-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tense blisters arranged in a "string of pearls" around the mouth or groin of a young child — or a new blistering eruption in an adult on vancomycin — suggests linear IgA disease: biopsy for direct immunofluorescence (linear IgA), stop any culprit drug, check G6PD and start dapsone, and refer eye involvement promptly.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Child</h4><p>String of pearls.</p></div>
<div><h4>Adult</h4><p>Vancomycin.</p></div>
<div><h4>DIF</h4><p>Linear IgA.</p></div>
<div><h4>Rx</h4><p>Dapsone.</p></div>
<div><h4>Check</h4><p>G6PD.</p></div>
<div><h4>Eyes</h4><p>Scarring risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, skin biopsy is available at JDWNRH but immunofluorescence may need referral; dapsone is available (leprosy programme) — check G6PD first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; commonest autoimmune bullous disease in children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgA autoantibodies to LAD-1/BP180 fragments → neutrophilic subepidermal split.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Alternatives to dapsone.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tense blisters, rosettes, itch, mucosal erosions.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bullous impetigo, varicella, BP, DH, SJS/TEN, EB.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lesional biopsy (histology) + perilesional DIF, G6PD, FBC, LFT.</li></ul>
` },

{ id: "staging", title: "LABD tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="labdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop drug; dapsone.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dapsone (specialist); ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: usually remits within years.</li><li>Pregnancy: specialist advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blisters day 7 of vancomycin", "Stop vancomycin; biopsy"],["G6PD deficient", "Avoid dapsone; alternatives"],["Eye redness", "Ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, ocular scarring, dapsone haemolysis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC/methaemoglobin on dapsone; taper when clear.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tense blisters", [F.s("Biopsy + DIF; drug history"), F.a, F.d("Linear IgA?"), F.b([["Yes", F.e("Stop drug; G6PD → dapsone")], ["No", F.e("BP/DH/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as impetigo", "Delay", "Biopsy if atypical"],["Dapsone without G6PD", "Haemolysis", "Test first"],["Continuing vancomycin", "Progression", "Stop"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Child sign?", "String of pearls.")}
${qa("Intern/MO", "Commonest drug trigger?", "Vancomycin.")}
${qa("Specialist", "First-line drug?", "Dapsone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LABD in children review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9304959/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">LABD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5259662/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Drug-induced LABD (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6904154/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DIF, drugs, dapsone", "<span class='warn'>Search summary</span>", "Reviews"],["Monitoring, alternatives", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "labdcalc"]], "qc")}
` }
]
});
