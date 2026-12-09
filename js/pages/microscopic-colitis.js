/* Microscopic colitis (lymphocytic and collagenous colitis). NEW disease (batch N-89, 9 Dec 2026). Related: ibs-adult, coeliac-malabsorption.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: budesonide only as nasal spray; loperamide not confirmed.
   Egbo O et al. Cureus 2026 (PMC13660783; chronic non-bloody watery diarrhoea with normal or near-normal colonoscopy — diagnosis needs
   colonic biopsies; lymphocytic colitis ≥ 20 intraepithelial lymphocytes per 100 surface epithelial cells; incomplete LC > 10 but < 20;
   middle-aged and older adults, incidence rises with age, female predominance; associated coeliac disease ~6.3% — test serology;
   drugs most consistently associated — PPIs, NSAIDs, SSRIs: review and withdraw; smoking increases risk (adjusted OR 3.81 for LC) —
   stop smoking; budesonide preferred first-line (RCT: 9 mg daily for 6 weeks, remission 86% vs 48% placebo); differential includes
   functional diarrhoea, IBS-D, coeliac, infection, IBD, bile acid diarrhoea (may coexist), pancreatic insufficiency).
   Lagarteira J et al. Cureus 2026 (PMC12880579; collagenous colitis — subepithelial collagen band > 10 µm; classically middle-aged
   and older women; NSAIDs, PPIs, SSRIs implicated; budesonide first-line, high remission — 9 mg/day, tapered over 12 weeks). */
registerPage({
id: "microscopic-colitis",
title: "Microscopic Colitis",
subtitle: "A common, often-missed cause of long-lasting watery diarrhoea in middle-aged and older people, especially women. The bowel looks normal at colonoscopy — the inflammation is seen only under the microscope, so biopsies must be taken. Common medicines such as acid-suppressing tablets (PPIs), painkillers (NSAIDs) and SSRI antidepressants can trigger it, as can smoking. Stopping the trigger and a course of budesonide usually settles it.",
age: "Adults, mostly middle-aged and older", specs: ["gi", "medicine"],
keywords: ["microscopic colitis", "lymphocytic colitis", "collagenous colitis", "chronic watery diarrhoea", "normal colonoscopy diarrhoea", "budesonide colitis", "PPI diarrhoea", "NSAID colitis", "intraepithelial lymphocytes", "collagen band"],
related: ["ibs-adult", "coeliac-malabsorption", "uc-adult", "crohns-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic, watery, non-bloody diarrhoea with a normal-looking colonoscopy: take biopsies from several sites, or microscopic colitis will be missed (Egbo 2026).${r(1)} Stop PPIs, NSAIDs or SSRIs if timing fits, stop smoking, check coeliac serology, and treat with budesonide 9 mg daily (Egbo 2026; Lagarteira 2026).${r(2)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>Watery, non-bloody diarrhoea.</p></div>
<div><h4>Who</h4><p>Older adults, women more (Egbo 2026).</p></div>
<div><h4>Colon</h4><p>Looks normal — biopsy (Egbo 2026).</p></div>
<div><h4>Triggers</h4><p>PPIs, NSAIDs, SSRIs, smoking.</p></div>
<div><h4>Linked</h4><p>Coeliac ~6% (Egbo 2026).</p></div>
<div><h4>Treat</h4><p>Budesonide 9 mg daily.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Budesonide capsules for the gut are not on the NEML (only the nasal spray), so they may need special procurement. Colonoscopy with biopsy is done at referral hospitals — ask the endoscopist to take biopsies even when the colon looks normal. Before referral, rule out infection (stool tests) and review medicines such as omeprazole and NSAIDs.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Histology"], [
["Lymphocytic colitis", "≥ 20 intraepithelial lymphocytes / 100 epithelial cells (Egbo 2026)"],
["Collagenous colitis", "Subepithelial collagen band &gt; 10 µm (Lagarteira 2026)"],
["Incomplete", "&gt; 10 but &lt; 20 IELs (Egbo 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Microscopic colitis", [F.s("Drug, smoking or immune trigger"), F.a, F.e("Mucosal inflammation (lymphocytes / collagen band)"), F.a, F.e("Reduced water absorption"), F.a, F.e("Chronic watery diarrhoea")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Budesonide course", "9 mg daily 6 weeks (RCT, Egbo); 9 mg then taper over 12 weeks (Lagarteira case)", "9 mg daily; taper per gastroenterologist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Chronic watery, non-bloody diarrhoea", "Egbo 2026"],
["Normal or near-normal colonoscopy", "Egbo 2026"],
["Middle-aged/older, female", "Egbo 2026; Lagarteira 2026"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition (Egbo 2026)", "Clue"], [
["IBS-D / functional diarrhoea", "Normal biopsies"],
["Coeliac disease", "Serology — also associated"],
["Infection", "Stool tests"],
["IBD", "Visible inflammation, blood"],
["Bile acid diarrhoea", "May coexist; persistent despite treatment"],
["Pancreatic insufficiency", "Fatty stools"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Stool infection tests", "Exclude infection"],
["Coeliac serology", "Association (Egbo 2026)"],
["Colonoscopy with biopsies from multiple sites", "Diagnosis (Egbo 2026)"],
["Medicine review", "PPIs, NSAIDs, SSRIs"]])}
` },

{ id: "staging", title: "Microscopic colitis helper", html: `
<p>Tick the features; the tool gives the next steps (Egbo 2026; Lagarteira 2026).</p>
<div class="calc" data-calc="mccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop associated drugs (PPI, NSAID, SSRI) when appropriate (Egbo 2026).${r(1)}</li>
<li>Stop smoking (Egbo 2026).</li>
<li><b>Budesonide 9 mg daily</b> — remission 86% vs 48% placebo at 6 weeks in lymphocytic colitis (Egbo 2026); also first-line for collagenous colitis (Lagarteira 2026).${r(2)}</li>
<li>Persistent: look for bile acid diarrhoea or coeliac disease; refractory cases — gastroenterologist (advanced therapies) (Egbo 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Budesonide (oral, gut-release)", "9 mg daily (Egbo 2026; Lagarteira 2026)", "Not on NEML"],
["Loperamide", "Symptomatic (used by patient in Egbo case)", "Dose not in sources read"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older women", "Commonest group (Lagarteira 2026)"],
["Younger adults", "Increasingly recognised (Lagarteira 2026)"],
["People with coeliac disease", "Higher risk (Egbo 2026)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["65-year-old woman on omeprazole, 4 months watery diarrhoea, normal colonoscopy, no biopsies", "Repeat with biopsies; consider stopping PPI"],
["Diarrhoea persists on budesonide", "Check bile acid diarrhoea, coeliac (Egbo 2026)"],
["Smoker with lymphocytic colitis", "Stop smoking (Egbo 2026)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Dehydration, poor quality of life", "Chronic diarrhoea"],
["Relapse after budesonide", "Gastroenterologist follow-up"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after the budesonide course; relapse needs specialist plan.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Collagenous colitis — trichrome stain", src: "images/collagenous-colitis.jpg", mod: "Micrograph, trichrome stain", ctx: "Collagenous colitis", loc: "Colonic mucosa", find: "Blue-staining thickened collagen band directly under the surface epithelium", interp: "A subepithelial collagen band &gt; 10 µm defines collagenous colitis (Lagarteira 2026)", by: "Ed Uthman", page: "https://commons.wikimedia.org/wiki/File:Collagenous_Colitis,_Trichrome_Stain_(3884931660).jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic watery diarrhoea", [F.e("Stool tests, coeliac serology, drug review"), F.a, F.e("Colonoscopy WITH biopsies"), F.a, F.d("Microscopic colitis?"), F.a, F.b([["Yes", F.e("Stop triggers + budesonide 9 mg")], ["No", F.ok("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No biopsies because colon looks normal", "Missed diagnosis (Egbo 2026)", "Always biopsy"],
["Labelling as IBS", "Untreated", "Biopsy older patients"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Collagenous colitis histology?", "Collagen band &gt; 10 µm (Lagarteira 2026).")}
${qa("Intern/MO", "Three drug classes linked?", "PPIs, NSAIDs, SSRIs (Egbo 2026).")}
${qa("Specialist", "First-line drug and dose?", "Budesonide 9 mg daily (Egbo 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Egbo O, et al. Current evidence, diagnostic challenges, and contemporary management of lymphocytic colitis. Cureus 2026. PMC13660783. <a href="https://europepmc.org/article/PMC/PMC13660783" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Lagarteira J, et al. Collagenous colitis in a young adult: a case report. Cureus 2026. PMC12880579. <a href="https://europepmc.org/article/PMC/PMC12880579" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Europe PMC (2)", "<span class='pass'>Read directly</span>", "2026"],
["Budesonide dose", "<span class='pass'>2 sources</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "mccheck"]], "qc")}` }
]
});
