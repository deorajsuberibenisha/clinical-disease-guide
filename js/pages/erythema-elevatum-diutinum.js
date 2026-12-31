/* Erythema elevatum diutinum — NEW (batch N-407, 22 Dec 2026). Related: cutaneous-small-vessel-vasculitis, vasculitis-adult, sweet-syndrome, granuloma-annulare, hiv-adult, mgus, myeloma-adult, coeliac-malabsorption, ra-adult, g6pd-deficiency. Sources (search summaries): PubMed 30074624 (retrospective review 1990–2014 associations); StatPearls (statpearls.com 21294 — morphology on extensors); PMC4976413 (13-patient series, IgA gammopathy, 7.8 years before MPD); PMC6063113 (dapsone 50–150 mg/day, G6PD); PMC10363373 (HIV viraemia, resolution on ART); PMC7059476; PMC pmid 28443312 (associations list). Distribution, evolution, further associations, histology, investigations, IgA-ANCA, alternative treatments recalled, marked. Calculator: eedcalc. */
registerPage({
id: "erythema-elevatum-diutinum",
title: "Erythema elevatum diutinum",
subtitle: "Reviews and StatPearls (via search summary): rare chronic leukocytoclastic vasculitis thought to be immune-complex driven; red-violet to red-brown papules, plaques and nodules on extensor surfaces; associations — haematological (IgA gammopathy most common, myeloma, myeloproliferative disorders; EED preceded myeloproliferative disease by ~7.8 years in one series), infections (HIV, TB), immunological conditions; HIV-associated EED can resolve with ART; dapsone most used and most effective (50–150 mg/day), exclude G6PD deficiency first. Recalled: symmetrical over knuckles, hands, knees, elbows, buttocks, Achilles; early lesions soft and tender, later firm fibrotic nodules; burning/pain, worse with cold; also associated with coeliac disease, IBD, rheumatoid arthritis, streptococcal infection, hepatitis B; biopsy — early LCV with neutrophils, late fibrosis (\"onion-skin\"); investigations — serum protein electrophoresis with immunofixation, HIV, coeliac serology, ANCA (often IgA-ANCA positive); alternatives — niacinamide/tetracycline, colchicine, sulfapyridine, intralesional steroid; gluten-free diet if coeliac; nodules may need excision.",
age: "Adults (30–60 years)", specs: ["derm","rheum"],
keywords: ["erythema elevatum diutinum","eed","extensor nodules vasculitis","knuckle nodules purple","chronic leukocytoclastic vasculitis","iga gammopathy skin","dapsone vasculitis","hiv skin nodules"],
related: ["cutaneous-small-vessel-vasculitis","vasculitis-adult","sweet-syndrome","granuloma-annulare","hiv-adult","mgus","myeloma-adult","coeliac-malabsorption","ra-adult","g6pd-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent, symmetrical red-purple to brown papules and nodules over the knuckles, hands, knees and elbows that become firm over time are erythema elevatum diutinum, a chronic small-vessel vasculitis; biopsy to confirm, then look for an associated condition — IgA paraprotein/myeloma, HIV, coeliac disease, inflammatory arthritis or infection — and treat with dapsone after checking G6PD.${r(1,2)}</p>
<div class="glance">
<div><h4>Lesions</h4><p>Extensor nodules.</p></div>
<div><h4>Type</h4><p>Chronic LCV.</p></div>
<div><h4>Look for</h4><p>IgA, HIV.</p></div>
<div><h4>Biopsy</h4><p>Vasculitis/fibrosis.</p></div>
<div><h4>Treat</h4><p>Dapsone.</p></div>
<div><h4>First</h4><p>G6PD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check HIV and TB status in patients with persistent extensor nodules; G6PD deficiency testing before dapsone is available at JDWNRH; protein electrophoresis may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; diutinum means "long-lasting" (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune complex deposition in dermal vessels at sites of repeated trauma, with neutrophilic vasculitis evolving into fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Strength of individual associations remains uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Symmetrical papules/nodules over joints and extensors.</li><li>Tender or burning, worse with cold; may ulcerate.</li><li>Late firm fibrotic nodules.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Granuloma annulare", "Annular, no vasculitis"],["Sweet syndrome", "Acute, fever, neutrophilia"],["Rheumatoid nodules", "Subcutaneous, RA"],["Xanthomas", "Yellow, high lipids"],["Kaposi sarcoma", "HIV, HHV-8 histology"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy with direct immunofluorescence.</li><li>SPEP/immunofixation, FBC, HIV, hepatitis B/C, coeliac serology, ANCA, RF, ASO, TB screen.</li></ul>
` },

{ id: "staging", title: "EED tool", html: `
<p>Tick findings: the tool suggests work-up and treatment.</p>
<div class="calc" data-calc="eedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dapsone 50–150 mg/day after G6PD check.${r(1,2)}</li><li>Treat association (ART, gluten-free diet, haematology).</li><li>Alternatives: ${dr("colchicine")}, tetracycline/niacinamide, intralesional steroid.</li><li>Excise persistent fibrotic nodules.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dapsone: haemolysis, methaemoglobinaemia, agranulocytosis — FBC weekly first month, then monthly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: ART may clear lesions.</li><li>Pregnancy: avoid dapsone near term where possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nodules with IgA paraprotein", "Haematology review"],["G6PD deficient patient", "Colchicine or tetracycline"],["Fibrotic nodules unresponsive", "Excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulceration, scarring; underlying malignancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dermatology; periodic SPEP if paraprotein.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symmetrical extensor nodules", [F.s("Biopsy"), F.a, F.d("LCV/EED?"), F.b([["Yes", F.e("SPEP, HIV, coeliac; G6PD → dapsone")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No paraprotein screen", "Missed myeloma", "SPEP/immunofixation"],["Dapsone without G6PD", "Haemolysis", "Test first"],["Missing HIV", "Untreated infection", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Type of vasculitis?", "Chronic leukocytoclastic vasculitis.")}
${qa("Intern/MO", "Commonest haematological association?", "IgA gammopathy.")}
${qa("Specialist", "First-line drug?", "Dapsone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Erythema elevatum diutinum associations review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30074624/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls. Erythema elevatum diutinum (via search summary). <a href="https://www.statpearls.com/point-of-care/21294" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Morphology, associations, dapsone, HIV", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Distribution, investigations, alternatives", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eedcalc"]], "qc")}
` }
]
});
