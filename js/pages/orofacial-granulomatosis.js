/* Orofacial granulomatosis (granulomatous cheilitis) — NEW (batch N-345, 22 Dec 2026). Related: lip-disorders, crohns-adult, ibd-child, sarcoidosis, hereditary-angioedema, oral-lesions, tongue-disorders, bells-palsy-adult, facial-swelling-approach, recurrent-aphthous-stomatitis. Sources (search summaries): PCDS clinical guidance OFG; PMC4022933, PMC5871368 (Crohn and sarcoid differentials; idiopathic is exclusion); UCL OFG manuscript; An Bras Dermatol diet review (cinnamon/benzoate-free diet; 3-month trial; reduced scores at 8 weeks); Medscape (diet benefit 54–78%); Medicine Today 2017 (intralesional steroid repeated 6–12 weeks); triamcinolone 40 mg weekly ×3 case; azathioprine-responsive child with Crohn. Features, MRS, work-up, paediatric Crohn risk recalled, marked. Calculator: ofgcalc. */
registerPage({
id: "orofacial-granulomatosis",
title: "Orofacial granulomatosis (granulomatous cheilitis)",
subtitle: "Persistent or recurrent non-caseating granulomatous swelling of the lips and face without systemic disease; a diagnosis of exclusion (Crohn disease and sarcoidosis) (via search summary). Via search summary: A cinnamon- and benzoate-free diet for 3 months helps 54–78%; Intralesional steroid is repeated every 6–12 weeks; Associated Crohn disease needs gastroenterology care (it may respond to azathioprine); Recalled: Painless lip swelling, angular cheilitis, gingival hyperplasia, cobblestoning, fissured tongue; Melkersson-Rosenthal triad: swelling, facial palsy, fissured tongue; Biopsy; Tests: FBC, ferritin, B12, folate, CRP, ACE, faecal calprotectin, ± patch testing; Children have a higher risk of Crohn disease;",
age: "Children, adolescents and young adults", specs: ["derm","gi"],
keywords: ["orofacial granulomatosis","granulomatous cheilitis","lip swelling persistent","Melkersson-Rosenthal syndrome","cinnamon benzoate free diet","intralesional triamcinolone lip","oral Crohn disease","cobblestone mucosa","fissured tongue facial palsy","faecal calprotectin","lip biopsy granuloma","sarcoidosis lip"],
related: ["lip-disorders","crohns-adult","ibd-child","sarcoidosis","hereditary-angioedema","oral-lesions","tongue-disorders","bells-palsy-adult","facial-swelling-approach","recurrent-aphthous-stomatitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent, painless swelling of the lips (or face) with mouth cracks, gum swelling or cobblestoned lining — not the come-and-go swelling of allergy — suggests orofacial granulomatosis: biopsy, screen for Crohn disease (especially in children) and sarcoidosis, try a strict cinnamon- and benzoate-free diet for 3 months, and use intralesional steroid injections for persistent swelling; refer to gastroenterology if gut symptoms or raised calprotectin.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Swelling</h4><p>Persistent lips.</p></div>
<div><h4>Exclude</h4><p>Crohn, sarcoid.</p></div>
<div><h4>Test</h4><p>Biopsy, calprotectin.</p></div>
<div><h4>Diet</h4><p>No cinnamon/benzoate.</p></div>
<div><h4>Inject</h4><p>Intralesional steroid.</p></div>
<div><h4>Triad</h4><p>Melkersson-Rosenthal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many processed foods and drinks contain benzoate preservatives; a dietitian-supported label-reading plan helps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; strong overlap with Crohn disease in children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Granulomatous inflammation with lymphoedema; possible hypersensitivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diet vs steroid first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lip swelling, fissures, angular cheilitis, gingivitis, mucosal tags, facial palsy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Angioedema, Crohn disease, sarcoidosis, TB, foreign body, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy; FBC, haematinics, CRP, ACE, calprotectin; chest X-ray.</li></ul>
` },

{ id: "staging", title: "OFG tool", html: `
<p>Enter details: the tool suggests work-up.</p>
<div class="calc" data-calc="ofgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diet; intralesional steroid; systemic therapy if severe.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Intralesional triamcinolone; topical tacrolimus; ${dr("azathioprine")} (with Crohn, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: colonoscopy threshold low.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Episodic swelling with urticaria", "Angioedema pathway"],["Weight loss, diarrhoea", "Gastroenterology"],["Facial palsy", "Melkersson-Rosenthal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent lip enlargement, psychosocial burden.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3 months after diet trial.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent lip swelling", [F.s("Biopsy; Crohn screen"), F.a, F.d("Crohn/sarcoid?"), F.b([["No", F.e("Diet 3 months ± injection")], ["Yes", F.e("Treat systemic disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antihistamines", "No effect", "Biopsy"],["Missing Crohn", "Delay", "Calprotectin"],["Short diet trial", "False failure", "3 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main exclusion?", "Crohn disease.")}
${qa("Intern/MO", "Diet?", "Cinnamon- and benzoate-free.")}
${qa("Specialist", "Triad?", "Melkersson-Rosenthal.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PCDS orofacial granulomatosis (via search summary). <a href="https://www.pcds.org.uk/clinical-guidance/orofacial-granulomatosis" target="_blank" rel="noopener">PCDS</a></li>
<li id="ref-2">OFG review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4022933/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">OFG and diet therapy (via search summary). <a href="https://www.scielo.br/j/abd/a/6cghLbp5j44bKYddvQ7j5BC/?lang=en" target="_blank" rel="noopener">SciELO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diet, injection", "<span class='warn'>Search summary</span>", "Reviews"],["Features, work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ofgcalc"]], "qc")}
` }
]
});
