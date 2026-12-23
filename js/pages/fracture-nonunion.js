/* Delayed union and nonunion of fractures — NEW (batch N-213, 22 Dec 2026). Related: fracture-adult, tibial-shaft-fracture, prosthetic-joint-infection, bonejoint-adult, tobacco-dependence, vitamin-d-deficiency, dm-adult, fracture-rehab, wrist-fractures, osteoporosis-adult. Sources (search summaries): Nonunion reviews (StatPearls NBK554385; Cleveland Clinic; Delayed union and nonunion review PMC11201148; PMC7017598; PubMed 24857025 epidemiology; Curr Osteoporos Rep s11914-020-00575-6; HSS; Bioengineering 2024 11/6/525; Orthopedic Reviews 129085 state of the nonunion): FDA 1998 definition ≥ 9 months without healing for 3 months; pragmatic, surgeon-dependent; smoking and diabetes most important risk factors; NSAIDs, metabolic disease, nutrition; fracture pattern, soft tissue injury, bone loss, surgical quality, infection; open and high-energy comminuted fractures; oligotrophic intermediate; open fracture commonest risk for infected nonunion; management fixation and grafting tailored to type. Hypertrophic/atrophic management, diamond concept, CT bridging, Masquelet, LIPUS recalled, marked. Calculator: nonucalc. */
registerPage({
id: "fracture-nonunion",
title: "Delayed union and nonunion of fractures",
subtitle: "Nonunion is a fracture that has failed to heal and will not heal without further intervention. The pragmatic FDA definition is no healing at 9 months, with no progress for 3 consecutive months. Delayed union is healing slower than expected for that site. Overall nonunion rates are about 5–10%, higher in the tibia, scaphoid, femoral neck, 5th metatarsal zone 2 and clavicle. Risk factors include smoking and diabetes (the most important modifiable ones), NSAID use, malnutrition, vitamin D deficiency and steroids. Fracture factors are open, high-energy, comminuted fractures, bone loss, poor blood supply, inadequate fixation or excessive gap, and infection. Types: Hypertrophic: abundant callus, a mechanical instability problem, treated with more stable fixation; Atrophic or oligotrophic: little callus, a biological problem, needing biology, i.e. bone graft or debridement; Infected: commonest after open fractures; Features: persistent pain and abnormal movement at the fracture site, inability to bear weight, and implant failure. Investigations: serial X-rays; CT shows bridging best (less than 3 of 4 cortices bridged is concerning). Check CRP, ESR and WCC, with biopsy or cultures if infection is suspected, plus vitamin D, calcium, HbA1c and TSH. Management follows the \"diamond concept\": mechanical stability, osteogenic cells, osteoconductive scaffold, growth factors and a good host. Stop smoking, control diabetes, correct vitamin D and avoid NSAIDs. Hypertrophic nonunions get revision to rigid fixation (exchange nailing, compression plating). Atrophic nonunions get debridement and autograft (iliac crest, RIA). Infected nonunions get staged debridement, implant removal, culture-directed antibiotics, Masquelet or bone transport (Ilizarov). Adjuncts include LIPUS, with limited evidence.",
age: "Adults", specs: ["ortho","surg"],
keywords: ["fracture nonunion","delayed union","non-union","hypertrophic nonunion","atrophic nonunion","infected nonunion","diamond concept","bone graft nonunion","exchange nailing","smoking fracture healing","scaphoid nonunion","Masquelet technique"],
related: ["fracture-adult","tibial-shaft-fracture","prosthetic-joint-infection","bonejoint-adult","tobacco-dependence","vitamin-d-deficiency","dm-adult","fracture-rehab","wrist-fractures","osteoporosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">FDA definition: ≥ 9 months, no progress for 3 months; smoking and diabetes are the key modifiable risks; NSAIDs, nutrition, open/high-energy injuries contribute;${r(1,2)} hypertrophic = stability problem, atrophic = biology problem.</p>
<div class="glance">
<div><h4>Define</h4><p>9 months.</p></div>
<div><h4>Risk</h4><p>Smoking, diabetes.</p></div>
<div><h4>Hypertrophic</h4><p>Stabilise.</p></div>
<div><h4>Atrophic</h4><p>Graft.</p></div>
<div><h4>Infected</h4><p>Debride.</p></div>
<div><h4>Host</h4><p>Optimise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Neglected and traditionally treated fractures and tobacco (including doma and chewing tobacco) raise nonunion risk; refer persistent pain at 3 months for X-ray and orthopaedic review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Nonunion causes prolonged disability and cost ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Healing needs stability, blood supply, cells and signals; failure of any causes nonunion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing definitions.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, movement at fracture, deformity, implant breakage.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delayed union, infection, pathological fracture, malunion.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray, CT for bridging.</li><li>CRP/ESR/WCC; vitamin D, HbA1c, calcium, TSH; cultures/biopsy.</li></ul>
` },

{ id: "staging", title: "Nonunion tool", html: `
<p>Enter details: the tool classifies and lists modifiable risks.</p>
<div class="calc" data-calc="nonucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Optimise host: smoking cessation, glycaemia, vitamin D, nutrition, avoid NSAIDs.${r(1,2)}</li><li>Hypertrophic: rigid fixation.</li><li>Atrophic: debridement + graft.</li><li>Infected: staged debridement, antibiotics, reconstruction.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cholecalciferol")}; ${dr("calcium_vitd")}; ${dr("paracetamol")}; nicotine replacement (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Scaphoid: proximal pole nonunion common.</li><li>Older adults: osteoporosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Broken tibial nail at 8 months", "Exchange nailing, infection screen"],["Heavy smoker, atrophic nonunion", "Cessation, graft"],["Draining sinus over plate", "Infected nonunion — staged"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, deformity, infection, amputation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial X-ray/CT until union.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fracture not healing", [F.s("X-ray/CT, infection screen"), F.a, F.d("Type?"), F.b([["Hypertrophic", F.e("Stabilise")], ["Atrophic/infected", F.e("Graft / debride")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not screening infection", "Failed revision", "CRP, cultures"],["Ignoring smoking", "Recurrence", "Cessation"],["Grafting hypertrophic", "Unnecessary", "Stabilise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "FDA nonunion definition?", "≥ 9 months, no progress 3 months.")}
${qa("Intern/MO", "Two key risk factors?", "Smoking, diabetes.")}
${qa("Specialist", "Hypertrophic treatment?", "More stable fixation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Nonunion (NBK554385) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK554385/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Delayed union and nonunion review (PMC11201148) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11201148/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, risk factors, infected nonunion", "<span class='warn'>Search summary</span>", "Reviews"],["Types management, diamond concept", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nonucalc"]], "qc")}
` }
]
});
