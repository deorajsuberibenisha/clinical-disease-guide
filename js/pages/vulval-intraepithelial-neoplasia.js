/* Vulval intraepithelial neoplasia (vulval HSIL and dVIN) — NEW (batch N-319, 22 Dec 2026). Related: vulval-cancer, lichen-sclerosus, hpv-vaccination, cervical-screening-results, anal-cancer, vulvodynia, pruritus-ani, lichen-planus, tobacco-dependence, anogenital-warts. Sources (search summaries): NHS GGC VIN management and follow-up guideline (HSIL concurrent cancer up to 20%; dVIN excision, imiquimod ineffective; laser; punch biopsy); 2024 BASHH UK national guideline on vulval conditions (PubMed 39837649); reviews (PMC9232287, PMC7748053, PMC7515486 — LS 2–4% lifetime SCC; dVIN higher, faster risk; imiquimod for HSIL); Gloucestershire patient information (stop smoking). Symptoms, multizonal exam, follow-up, LS steroid, vaccination recalled, marked. Calculator: vincalc. */
registerPage({
id: "vulval-intraepithelial-neoplasia",
title: "Vulval intraepithelial neoplasia (vulval HSIL and dVIN)",
subtitle: "Premalignant vulval lesions of two types (via search summary): HPV-associated vulval HSIL (usual type): younger women and smokers; Differentiated VIN (dVIN): HPV-independent, usually on lichen sclerosus, older women; higher and faster cancer risk; Risk (via search summary): concurrent occult cancer in up to 20% of HSIL; lichen sclerosus carries a 2–4% lifetime vulval SCC risk. Management (via search summary): Punch biopsy (not excision biopsy) before treatment; dVIN: excise with clear margins; imiquimod does not work; HSIL: imiquimod 5% is a safe alternative to excision or laser; Stop smoking; Recalled: Symptoms: itch, burning, raised white, red or pigmented plaques; Examine the whole lower anogenital tract (multizonal HPV disease: cervix, vagina, anus); Long-term follow-up because recurrence is common; Treat lichen sclerosus with potent topical steroid to reduce cancer risk; HPV vaccination prevents HSIL;",
age: "Women (HSIL 30–50; dVIN older)", specs: ["obg","derm"],
keywords: ["vulval intraepithelial neoplasia","vulval HSIL","differentiated VIN lichen sclerosus","vulval itch plaque biopsy","imiquimod vulva","wide local excision vulva","laser vaporisation VIN","vulval cancer precursor","multizonal HPV disease","smoking cessation VIN","punch biopsy vulva","BASHH vulval guideline"],
related: ["vulval-cancer","lichen-sclerosus","hpv-vaccination","cervical-screening-results","anal-cancer","vulvodynia","pruritus-ani","lichen-planus","tobacco-dependence","anogenital-warts"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A persistent itchy or burning vulval plaque — white, red or pigmented — needs a punch biopsy: HPV-associated HSIL in a younger smoker is treated with imiquimod, excision or laser (examine cervix, vagina and anus too), while differentiated VIN on lichen sclerosus in an older woman needs excision because cancer risk is higher; stop smoking, treat lichen sclerosus with potent steroid, and follow up long term.${r(1,2,3)}</p>
<div class="glance">
<div><h4>HSIL</h4><p>HPV, younger.</p></div>
<div><h4>dVIN</h4><p>Lichen sclerosus.</p></div>
<div><h4>Biopsy</h4><p>Punch first.</p></div>
<div><h4>HSIL Rx</h4><p>Imiquimod/excise.</p></div>
<div><h4>dVIN Rx</h4><p>Excise.</p></div>
<div><h4>Advise</h4><p>Stop smoking.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, vulval biopsy is possible at district/regional hospitals with histology at JDWNRH; HPV vaccination and cervical screening programmes help prevention ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising incidence of HSIL in younger women ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HPV16 oncogenes (HSIL) or p53 mutation in chronic inflammation (dVIN).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Imiquimod vs surgery first for HSIL.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Itch, soreness, plaques, ulcer (suspect cancer).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lichen sclerosus, lichen simplex, warts, Paget's, SCC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Vulvoscopy, punch biopsies, cervical screening, anal exam, HIV test.</li></ul>
` },

{ id: "staging", title: "VIN tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="vincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Type-specific treatment; follow-up.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Imiquimod 5% (specialist); potent topical steroid for LS.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV/immunosuppressed: multifocal, recurrent — close follow-up.</li><li>Pregnancy: defer imiquimod.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcer in LS plaque", "Urgent biopsy — exclude SCC"],["Multifocal HSIL in smoker", "Imiquimod, stop smoking"],["Recurrent after excision", "Re-biopsy; repeat treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Invasive SCC, scarring, sexual dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Vulval clinic 6–12 monthly long term.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent vulval plaque", [F.s("Punch biopsy"), F.a, F.d("Type?"), F.b([["HSIL", F.e("Imiquimod/excision/laser")], ["dVIN", F.e("Excision with margins")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating without biopsy", "Missed cancer", "Biopsy"],["Imiquimod for dVIN", "Ineffective", "Excise"],["No cervical/anal check", "Missed disease", "Multizonal exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two types?", "HSIL and dVIN.")}
${qa("Intern/MO", "dVIN background?", "Lichen sclerosus.")}
${qa("Specialist", "Topical for HSIL?", "Imiquimod 5%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS GGC VIN guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/ggc-clinical-guidelines/gynaecology/gynaecology-guidelines/guidelines-a-z-all-gynaecology-guidelines/vulval-intraepithelial-neoplasia-vin-management-and-follow-up-1230" target="_blank" rel="noopener">NHS GGC</a></li>
<li id="ref-2">BASHH vulval conditions guideline 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39837649/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Vulval HSIL/dVIN review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9232287/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, risks, treatment", "<span class='warn'>Search summary</span>", "Guidelines"],["Follow-up, multizonal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vincalc"]], "qc")}
` }
]
});
