/* Mucous membrane pemphigoid (including ocular cicatricial pemphigoid) — NEW (batch N-301, 22 Dec 2026). Related: bullous-skin, lichen-planus, stomatitis, recurrent-aphthous-stomatitis, dry-eye, redeye-adult, g6pd-deficiency, hoarseness-laryngeal, achalasia-dysphagia, vulvodynia. Sources (search summaries): Schmidt E et al. EADV S3 guideline on MMP Part II (JEADV 2021, PMC8518905, PubMed 34309078 — diagnosis by clinical + anti-BMZ antibodies via DIF/IIF/ELISA/immunoblot; ocular monosite after excluding > 25 causes; mild/moderate: dapsone, methotrexate or tetracyclines ± topical steroids; severe: dapsone + cyclophosphamide and/or oral steroids; site-specific advice; no high-quality RCTs); 2021 diagnostic cohort (mucosal DIF most sensitive; repeat biopsies); Merck Manual. Demographics, laminin 332–malignancy, mycophenolate/rituximab/IVIG, G6PD recalled, marked. Calculator: mmpcalc. */
registerPage({
id: "mucous-membrane-pemphigoid",
title: "Mucous membrane pemphigoid (including ocular cicatricial pemphigoid)",
subtitle: "A chronic autoimmune subepithelial blistering disease that predominantly affects mucous membranes (mouth, eyes, nose, pharynx, larynx, oesophagus, genitals). Scarring risks blindness, airway stenosis and oesophageal stricture. Mostly older adults (recalled). Clinical: desquamative gingivitis and oral erosions (commonest), conjunctivitis progressing to symblepharon, fornix shortening, trichiasis and corneal scarring; also hoarseness or stridor, dysphagia, and genital erosions. Diagnosis (EADV S3 guideline 2021, via search summary): Clinical picture plus anti-basement membrane zone autoantibodies; Direct immunofluorescence of perilesional mucosa (linear IgG, IgA and/or C3) is most sensitive. Repeat biopsies, including skin, if negative; Serology (indirect IF on salt-split skin, ELISA for BP180, laminin 332) is supportive; Anti-laminin 332 MMP is associated with malignancy, so screen for cancer (recalled); Ocular-only disease may be diagnosed after excluding more than 25 other causes of cicatrising conjunctivitis; Treatment (via search summary; no high-quality RCTs): Mild or moderate disease (oral or skin only): topical corticosteroids, dapsone, methotrexate or tetracyclines; Severe disease (ocular, laryngeal, oesophageal, rapid progression): dapsone plus oral corticosteroids and/or cyclophosphamide. Mycophenolate, rituximab and IVIG for refractory disease (recalled); Check G6PD before dapsone; Multidisciplinary care: ophthalmology, ENT, gastroenterology, dental. Oral hygiene; lubricants; avoid ocular surgery during active inflammation;",
age: "Older adults (60–80)", specs: ["derm","eye","ent"],
keywords: ["mucous membrane pemphigoid","ocular cicatricial pemphigoid","desquamative gingivitis","symblepharon conjunctival scarring","subepithelial blistering autoimmune","direct immunofluorescence linear IgG C3","anti-laminin 332 malignancy","dapsone G6PD","cyclophosphamide rituximab pemphigoid","laryngeal stenosis oesophageal stricture","EADV S3 guideline 2021","blindness scarring conjunctivitis"],
related: ["bullous-skin","lichen-planus","stomatitis","recurrent-aphthous-stomatitis","dry-eye","redeye-adult","g6pd-deficiency","hoarseness-laryngeal","achalasia-dysphagia","vulvodynia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older adult with desquamative gingivitis and chronic conjunctivitis forming adhesions (symblepharon) has mucous membrane pemphigoid until proven otherwise — confirm with perilesional mucosal direct immunofluorescence, check for laryngeal/oesophageal involvement and (anti-laminin 332) malignancy, and treat by severity: topical steroids, dapsone, methotrexate or doxycycline for mild disease; systemic steroids with dapsone or cyclophosphamide (then rituximab) for eye, airway or oesophageal disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mouth</h4><p>Desquamative gingivitis.</p></div>
<div><h4>Eye</h4><p>Symblepharon.</p></div>
<div><h4>Test</h4><p>Mucosal DIF.</p></div>
<div><h4>Mild</h4><p>Dapsone, topical.</p></div>
<div><h4>Severe</h4><p>Steroids + CYC/RTX.</p></div>
<div><h4>Risk</h4><p>Blindness, airway.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, DIF testing requires referral of biopsy specimens in special transport medium abroad; ocular involvement needs urgent ophthalmology at JDWNRH — check G6PD before dapsone ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1–2 per million/year) but sight-threatening ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoantibodies to BP180, laminin 332, α6β4 integrin → subepithelial split → scarring.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Escalation sequence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oral erosions, gum bleeding, red gritty eyes, scarring, hoarseness, dysphagia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Oral lichen planus, pemphigus vulgaris, Stevens–Johnson sequelae, drug-induced pseudopemphigoid, trachoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Perilesional DIF, serology, G6PD, ophthalmology, ENT endoscopy, cancer screen if laminin 332.</li></ul>
` },

{ id: "staging", title: "MMP severity tool", html: `
<p>Tick sites: the tool grades severity and treatment.</p>
<div class="calc" data-calc="mmpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Severity-based immunosuppression; MDT.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dapsone; ${dr("doxycycline")}; ${dr("methotrexate")}; ${dr("prednisolone")}; cyclophosphamide; rituximab; ${dr("ivig")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: steroid toxicity, bone protection.</li><li>G6PD deficiency: avoid dapsone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Progressive symblepharon", "Severe — systemic steroids + CYC/RTX"],["Gingivitis only", "Topical steroid trays, dapsone/doxycycline"],["Stridor", "ENT airway assessment urgently"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, airway stenosis, oesophageal stricture, malignancy (laminin 332).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology every 3 months if ocular.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Desquamative gingivitis/scarring conjunctivitis", [F.s("Perilesional DIF"), F.a, F.d("High-risk site (eye, larynx, oesophagus)?"), F.b([["Yes", F.e("Systemic steroids + dapsone/CYC")], ["No", F.e("Topical + dapsone/MTX/doxycycline")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy of blister/erosion for DIF", "False negative", "Perilesional tissue"],["Treating red eye as conjunctivitis", "Blindness", "Look for symblepharon"],["Dapsone without G6PD", "Haemolysis", "Test first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest oral sign?", "Desquamative gingivitis.")}
${qa("Intern/MO", "Diagnostic test?", "Perilesional DIF.")}
${qa("Specialist", "Antigen linked to cancer?", "Laminin 332.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Schmidt E et al. EADV S3 MMP guideline Part II (2021) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8518905/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MMP guideline (PubMed) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34309078/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Merck Manual. MMP (via search summary). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/bullous-diseases/mucous-membrane-pemphigoid" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, first-line treatment", "<span class='warn'>Search summary</span>", "EADV S3"],["Refractory agents, malignancy, G6PD", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mmpcalc"]], "qc")}
` }
]
});
