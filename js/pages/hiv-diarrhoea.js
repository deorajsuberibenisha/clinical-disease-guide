/* Chronic diarrhoea in advanced HIV — NEW (batch N-373, 22 Dec 2026). Related: hiv-adult, hiv-child, cryptosporidiosis, hiv-tb-coinfection, chronic-diarrhoea-adult, giardiasis, clostridioides-difficile, moderate-acute-malnutrition, cytomegalovirus, hiv-test-interpretation. Sources (search summaries): US OI guidelines (clinicalinfo.hiv.gov — Cryptosporidium CD4 < 100, ART prevention; nitazoxanide; microsporidia nitazoxanide ≥ 14 days); Merck Manual cryptosporidiosis; South Africa AHD diarrhoea knowledge hub 2024 (Cystoisospora co-trimoxazole 10 days; PI-related diarrhoea; non-infective causes); BHIVA OI GI guidelines 2024. Definitions, stool tests, Cyclospora, CMV, supportive care recalled, marked. Calculator: hivdcalc. */
registerPage({
id: "hiv-diarrhoea",
title: "Chronic diarrhoea in advanced HIV",
subtitle: "US OI guidelines: cryptosporidiosis risk highest with CD4 < 100; ART is the key treatment and starting ART before severe immunosuppression prevents disease; nitazoxanide may improve symptoms but rarely cures in advanced HIV; microsporidiosis — nitazoxanide 500 mg twice daily ≥ 14 days if fumagillin unavailable (minimal effect at low CD4); South African AHD guidance: Cystoisospora — co-trimoxazole 4 tablets (80/400) twice daily for 10 days, ciprofloxacin if allergic; consider drug causes (protease inhibitors, lopinavir > atazanavir), malignancy, IBD, malabsorption (via search summary). Recalled: chronic = > 14 days (WHO stage 4 if > 1 month); stool microscopy with modified Ziehl–Neelsen for Crypto/Cystoisospora/Cyclospora; Cyclospora — co-trimoxazole; CMV colitis (CD4 < 50) — colonoscopy, ganciclovir; MAC, TB enteritis, Giardia, Salmonella, C. difficile; ORS and zinc, nutrition; loperamide when infection excluded; co-trimoxazole prophylaxis reduces Cystoisospora;",
age: "Adults and children with HIV (usually CD4 < 200)", specs: ["id","gi","medicine"],
keywords: ["HIV diarrhoea","chronic diarrhoea HIV","cryptosporidium HIV","isospora","cystoisospora","cyclospora","microsporidia","CMV colitis","AIDS wasting diarrhoea","nitazoxanide","HIV enteropathy","advanced HIV disease"],
related: ["hiv-adult","hiv-child","cryptosporidiosis","hiv-tb-coinfection","chronic-diarrhoea-adult","giardiasis","clostridioides-difficile","moderate-acute-malnutrition","cytomegalovirus","hiv-test-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diarrhoea lasting more than two weeks in a person with HIV and a low CD4 count is usually caused by parasites (Cryptosporidium, Cystoisospora, Cyclospora, microsporidia), CMV, TB or MAC, or by antiretroviral drugs; send stools for modified Ziehl–Neelsen staining, rehydrate with ORS and zinc, treat Cystoisospora and Cyclospora with co-trimoxazole, and above all start or fix effective ART — that is the only real cure for Cryptosporidium and microsporidia.${r(1,2)}</p>
<div class="glance">
<div><h4>Chronic</h4><p>&gt; 14 days.</p></div>
<div><h4>CD4</h4><p>&lt; 200, often &lt; 100.</p></div>
<div><h4>Stool</h4><p>Modified ZN.</p></div>
<div><h4>Isospora</h4><p>Co-trimoxazole.</p></div>
<div><h4>Crypto</h4><p>ART is cure.</p></div>
<div><h4>Support</h4><p>ORS, zinc, food.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, HIV care is through the national programme (NACP); check CD4 and viral load, request modified ZN stool staining at the hospital laboratory, start co-trimoxazole prophylaxis and ART without delay ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diarrhoea affects up to half of people with advanced HIV in low-resource settings and drives wasting (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of mucosal CD4 cells allows opportunistic infection; HIV enteropathy and drugs add.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of nitazoxanide in advanced HIV.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Watery large-volume diarrhoea (Crypto), weight loss, dehydration.</li><li>Bloody stool, fever (CMV, Shigella, TB).</li><li>Malabsorption, wasting.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug-related (PIs), lactose intolerance, Giardia, C. difficile, lymphoma, Kaposi sarcoma, pancreatic insufficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool microscopy ×3 incl. modified ZN; culture; C. difficile if antibiotics.</li><li>CD4, viral load, electrolytes, albumin.</li><li>Colonoscopy with biopsy if negative and persistent (CMV, MAC, TB, KS).</li></ul>
` },

{ id: "staging", title: "HIV diarrhoea tool", html: `
<p>Enter details: the tool suggests likely causes and plan.</p>
<div class="calc" data-calc="hivdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rehydration (ORS, IV if severe), zinc, nutrition support.${r(1,2)}</li><li>Start ART promptly (or switch failing regimen).</li><li>Cystoisospora/Cyclospora: co-trimoxazole 960 mg twice daily (or four times daily) 7–10 days, then secondary prophylaxis.</li><li>Cryptosporidium: ART; nitazoxanide optional.</li><li>CMV colitis: ganciclovir/valganciclovir.</li><li>Loperamide only when invasive infection excluded.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cotrimoxazole")}; ${dr("ciprofloxacin")} if sulfa allergy; ${dr("ors")}; ${dr("zinc")}; ${dr("loperamide")}; ${dr("metronidazole")} for Giardia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: severe dehydration and malnutrition — WHO protocols.</li><li>Pregnancy: avoid some antiparasitics; ART priority.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CD4 40, watery diarrhoea 6 weeks, oocysts on ZN", "Crypto — ART, fluids"],["Bloody diarrhoea, CD4 30", "Colonoscopy — CMV"],["Diarrhoea started with lopinavir", "Drug cause — switch"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, AKI, electrolyte loss, wasting, cholangiopathy (Crypto), death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly until settled; weight, CD4/viral load at 6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HIV + diarrhoea > 14 days", [F.s("Stool ZN, culture; CD4"), F.a, F.d("Organism found?"), F.b([["Yes", F.e("Specific Rx + ART")], ["No", F.e("Colonoscopy; review drugs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ordinary stool microscopy only", "Misses Crypto/Isospora", "Ask for modified ZN"],["Delaying ART", "Persistent diarrhoea", "Start ART"],["Loperamide in bloody diarrhoea", "Toxic megacolon", "Exclude invasive infection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Stain for Cryptosporidium?", "Modified Ziehl–Neelsen.")}
${qa("Intern/MO", "Treatment of Cystoisospora?", "Co-trimoxazole.")}
${qa("Specialist", "Cure for Cryptosporidium in AIDS?", "Immune reconstitution with ART.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">US OI guidelines — Cryptosporidiosis (via search summary). <a href="https://clinicalinfo.hiv.gov/en/node/9396" target="_blank" rel="noopener">ClinicalInfo</a></li>
<li id="ref-2">AHD diarrhoea knowledge hub, South Africa 2024 (via search summary). <a href="https://knowledgehub.health.gov.za/system/files/2024-04/AHD%20Diarrhoea%20Knowledge%20hub_Apr24.pdf" target="_blank" rel="noopener">SA DoH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Crypto, microsporidia, Isospora treatment", "<span class='warn'>Search summary</span>", "US OI, SA"],["Cyclospora, CMV, supportive", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hivdcalc"]], "qc")}
` }
]
});
