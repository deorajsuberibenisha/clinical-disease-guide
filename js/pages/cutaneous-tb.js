/* Cutaneous tuberculosis — NEW (batch N-151, 22 Dec 2026, session fac334e4). Sources: Bhutan STG 2024 §16.7 (lupus vulgaris red-brown plaque healing with scarring; scrofuloderma extension from lymph node/bone with suppurative nodules, ulcers, sinuses and scars; suspected → skin biopsy at higher centre; start ATT as extrapulmonary non-complicated per national TB guideline) READ from stg-full.txt. Search summaries: paediatric CTB review PMC10315778 (classification; all forms treated with standard 6-month 4-drug ATT; some need debridement); ICMR Standard Treatment Workflow 2022 (suspect: ulcer/sinus over node, bone or joint; red-brown lesion > 6 months with scarring; warty lesion > 6 months; histopathology and culture from biopsy not swab; treat as pulmonary TB; keep DR-TB in mind; no role for steroids); StatPearls NBK482220 (culture gold standard; chest X-ray and sputum); DermNet (lupus vulgaris may develop SCC in scar in up to 10% after 25–30 years); Indian series PMC3221221 (lupus vulgaris 55%, scrofuloderma 25%); PMC7838242 (continue ≥ 2 months after resolution — one source). Marked: therapeutic trial approach (expert). */
registerPage({
id: "cutaneous-tb",
title: "Cutaneous Tuberculosis",
subtitle: "A red-brown plaque on the face that scars and spreads for years, a warty lump on the knee, or a discharging sinus over a neck gland: skin TB is slow, easily mistaken for other diseases, and cured by the standard 6-month TB regimen.",
age: "All ages", specs: ["derm","id"],
keywords: ["cutaneous tuberculosis","skin TB","lupus vulgaris","scrofuloderma","tuberculosis verrucosa cutis","warty TB","papulonecrotic tuberculid","tuberculous chancre","orificial tuberculosis","discharging sinus neck"],
related: ["tb-adult","tb-child","lymphnode-adult","leprosy","skin-cancer","ntm-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect skin TB with a <b>sinus over a lymph node, bone or joint</b>, a <b>red-brown plaque present for more than 6 months that scars</b>, or a <b>warty lesion for more than 6 months</b>.${r(1)} Confirm with a <b>biopsy for histology and culture/Xpert</b> (not a swab).${r(1)} Treat with the <b>standard 6-month TB regimen</b> as extrapulmonary TB (STG).${r(2,3)}</p>
<div class="glance">
<div><h4>Lupus vulgaris</h4><p>Red-brown plaque, face, scars.</p></div>
<div><h4>Scrofuloderma</h4><p>Sinus over neck gland.</p></div>
<div><h4>Warty TB</h4><p>Knee, hands, feet.</p></div>
<div><h4>Test</h4><p>Biopsy: histology + culture.</p></div>
<div><h4>Treat</h4><p>6-month ATT.</p></div>
<div><h4>No</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG §16.7: suspected cases are referred for skin biopsy and started on ATT as extrapulmonary non-complicated TB per the national TB guideline.${r(2)} Register and notify with the national TB programme; look for lung, node and bone TB ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Route", "Look"], [["Lupus vulgaris (commonest)", "Reinfection, haematogenous/lymphatic", "Red-brown 'apple-jelly' plaque, head and neck, scarring"],["Scrofuloderma", "Spread from node/bone", "Cold abscess → ulcer, sinus, cord-like scars"],["TB verrucosa cutis", "Inoculation in sensitised person", "Warty plaque on knees, hands, feet"],["Tuberculous chancre", "Inoculation, non-immune", "Painless ulcer + regional nodes"],["Orificial", "Advanced internal TB", "Painful ulcers at mouth/anus — poor prognosis"],["Tuberculids", "Immune reaction", "Papulonecrotic lesions, erythema induratum"]])}
<p>${r(3,4)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Disease form depends on the route and the patient's immunity: paucibacillary forms (lupus vulgaris, warty TB) in good immunity; multibacillary forms in poor immunity.${r(3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Duration", "6 months for all (review, STG); some extend until 2 months after healing", "6 months; extend only on specialist advice"],["Therapeutic trial", "Used when biopsy unavailable (case reports)", "Only after specialist review " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Slowly growing painless plaque or nodule for months to years.${r(1)}</li><li>Discharging sinuses with puckered scars over neck nodes.${r(2)}</li><li>Look for active lung/node/bone TB and HIV.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Leprosy", "Anaesthetic patches, thick nerves"],["Cutaneous leishmaniasis", "Travel, ulcer with raised edge"],["Discoid lupus, sarcoidosis", "Histology"],["Squamous cell carcinoma", "Biopsy (also arises in old LV scars)"],["Warts, deep fungal infection", "Biopsy, culture"],["NTM skin infection", "Culture species"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Skin biopsy", "Granulomas, AFB; culture and Xpert of tissue"],["Pus from sinus", "AFB, Xpert, culture"],["Chest X-ray, sputum", "Pulmonary TB"],["HIV test", "All TB patients"],["Mantoux/IGRA", "Supportive only"]])}
<p>${r(1,5)}</p>
` },

{ id: "staging", title: "Skin TB tool", html: `
<p>Tick the features: the tool estimates suspicion and lists the next steps.</p>
<div class="calc" data-calc="skintb"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Standard 6-month regimen: 2 months isoniazid, rifampicin, pyrazinamide, ethambutol, then 4 months isoniazid and rifampicin (national TB guideline).${r(2,3)}</li><li>Drug-resistant TB if not improving — culture and susceptibility.${r(1)}</li><li>No oral or topical steroids.${r(1)}</li><li>Surgery/debridement for some scrofuloderma or disfiguring scars after treatment.${r(3)}</li><li>Notify and trace contacts.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("isoniazid"), "Throughout"],[dr("rifampicin"), "Throughout"],[dr("pyrazinamide"), "First 2 months"],[dr("ethambutol"), "First 2 months"],[dr("pyridoxine"), "Neuropathy prevention"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: scrofuloderma and lupus vulgaris common (see tb-child). HIV: atypical, disseminated forms.${r(3)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Teen with draining neck sinus for 4 months", "Pus Xpert/culture, biopsy, CXR — ATT if TB"],["Facial plaque for 3 years, 'eczema' creams failed", "Biopsy for lupus vulgaris"],["Non-healing ulcer in old LV scar", "Biopsy for SCC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disfiguring scars, contractures, squamous cell carcinoma in lupus vulgaris scars (up to 10% after decades).${r(4)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly review during treatment; lesions improve within weeks — reconsider diagnosis or resistance if not ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic skin lesion", [F.s("> 6 months plaque/warty lesion or sinus"), F.a, F.s("Biopsy: histology, culture, Xpert; CXR; HIV"), F.a, F.e("6-month ATT; notify")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Swab instead of biopsy", "Low yield", "Tissue for culture/Xpert"],["Steroid creams for years", "Spread, delay", "Biopsy chronic plaques"],["Stopping ATT when skin looks better", "Relapse", "Complete 6 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest form?", "Lupus vulgaris.")}
${qa("Intern/MO", "Best diagnostic specimen?", "Skin biopsy for histology and culture/Xpert.")}
${qa("Specialist", "Late complication of lupus vulgaris?", "Squamous cell carcinoma in the scar.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ICMR Standard Treatment Workflow: Cutaneous tuberculosis (2022) — summary.</li>
<li id="ref-2">Royal Government of Bhutan, Standard Treatment Guidelines 2024, §16.7 Cutaneous tuberculosis.</li>
<li id="ref-3">Pediatric cutaneous tuberculosis review (PMC10315778) — summary.</li>
<li id="ref-4">DermNet: Cutaneous tuberculosis — summary.</li>
<li id="ref-5">StatPearls NBK482220 — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bhutan STG", "<span class='pass'>Read</span>", "§16.7"],["International", "<span class='warn'>Search summaries</span>", "ICMR, reviews"],["Therapeutic trial", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "skintb"]], "qc")}
` }
]
});
