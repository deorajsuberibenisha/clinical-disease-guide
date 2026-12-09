/* Allergic bronchopulmonary aspergillosis (ABPA). NEW disease (batch N-88, 9 Dec 2026). Related: asthma-adult, bronchiectasis-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: prednisolone; itraconazole not listed.
   Merck Manual Professional, ABPA (Dec 2025, read directly 9 Dec 2026: hypersensitivity to Aspergillus in asthma or cystic fibrosis;
   pooled prevalence ~11% of adults with asthma and ~10% with CF; untreated → bronchiectasis and fibrosis; symptoms of asthma/CF
   exacerbation with brown or dirty-green mucus plugs, occasionally haemoptysis; essential criteria — asthma or CF, raised
   Aspergillus-specific IgE or positive skin test, total IgE > 1000 ng/mL (> 417 IU/mL); other — precipitins/Aspergillus IgG,
   radiographic opacities, eosinophils > 500/microL; fleeting infiltrates, bronchiectasis; stage I prednisone once daily 2–4 weeks then
   taper over 4–6 months; itraconazole twice daily for 16 weeks as substitute or steroid-sparing; biologics (omalizumab, dupilumab,
   mepolizumab) emerging). Liu P et al. Biologics 2026 (PMC13820975: 2024 revised ISHAM-ABPA guidelines recommend low-to-moderate dose
   oral prednisolone or oral itraconazole as initial therapy for acute ABPA; biologics not first-line; combination reserved for
   recurrent exacerbations; reduce fungal exposure — compost, mouldy environments, farming/gardening). */
registerPage({
id: "abpa",
title: "Allergic Bronchopulmonary Aspergillosis (ABPA)",
subtitle: "An allergic reaction to a common mould, Aspergillus, growing in the airways of people with asthma or cystic fibrosis. Asthma becomes hard to control, with coughing up brown mucus plugs, and over time the airways widen and scar (bronchiectasis). A very high IgE level and a positive Aspergillus test confirm it. Steroid tablets or itraconazole settle it, and early treatment prevents permanent lung damage.",
age: "Adults and children with asthma or cystic fibrosis", specs: ["resp", "id"],
keywords: ["allergic bronchopulmonary aspergillosis", "ABPA", "Aspergillus asthma", "brown mucus plugs", "central bronchiectasis", "IgE asthma", "difficult asthma", "fungal asthma", "itraconazole asthma", "mucoid impaction"],
related: ["asthma-adult", "asthma-child", "bronchiectasis-adult", "tb-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Poorly controlled asthma with brown mucus plugs, fleeting chest X-ray shadows or bronchiectasis → check total IgE and Aspergillus-specific IgE. Total IgE &gt; 1000 ng/mL (&gt; 417 IU/mL) supports ABPA (Merck).${r(1)} Start oral prednisolone or itraconazole (ISHAM 2024, via Liu 2026).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>~11% of adults with asthma (Merck).</p></div>
<div><h4>Clue</h4><p>Brown/green mucus plugs (Merck).</p></div>
<div><h4>Test</h4><p>IgE &gt; 417 IU/mL; Aspergillus IgE (Merck).</p></div>
<div><h4>Imaging</h4><p>Fleeting shadows, central bronchiectasis.</p></div>
<div><h4>Treat</h4><p>Prednisolone or itraconazole (ISHAM).</p></div>
<div><h4>Untreated</h4><p>Bronchiectasis, fibrosis (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has prednisolone; itraconazole is not listed. Total IgE and Aspergillus tests may need a referral laboratory. ABPA causes chest X-ray shadows (Merck), so test sputum for TB, and think of ABPA in an asthmatic with mucus plugs, raised eosinophils or very high IgE.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Cause", "Hypersensitivity to Aspergillus in airways (Merck)"],
["Background disease", "Asthma or cystic fibrosis (Merck)"],
["Prevalence", "~11% asthma, ~10% CF adults (Merck)"],
["Untreated", "Bronchiectasis, pulmonary fibrosis (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("ABPA", [F.s("Aspergillus colonises airways"), F.a, F.e("IgE/IgG and cellular hypersensitivity"), F.a, F.e("Mucus plugs, eosinophilic inflammation"), F.a, F.e("Bronchiectasis, fibrosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "ISHAM 2024 (Liu 2026)", "This guide"], [
["First treatment", "Prednisone; itraconazole for refractory or as substitute", "Prednisolone or itraconazole", "Either"],
["Biologics", "Emerging", "Not first-line", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Worsening asthma: breathlessness, wheeze, chest tightness", "Merck"],
["Brown or dirty-green mucus plugs", "Merck"],
["Occasional haemoptysis", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pulmonary tuberculosis", "Sputum AFB/GeneXpert"],
["Eosinophilic granulomatosis with polyangiitis", "Vasculitis features"],
["Simple severe asthma", "IgE not markedly raised"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Threshold (Merck)"], [
["Total serum IgE", "&gt; 1000 ng/mL (&gt; 417 IU/mL)"],
["Aspergillus-specific IgE or skin test", "Positive"],
["Aspergillus precipitins / IgG", "Supportive"],
["Blood eosinophils", "&gt; 500/µL supportive"],
["Chest X-ray / HRCT", "Opacities, bronchiectasis"]])}
` },

{ id: "staging", title: "ABPA criteria check", html: `
<p>Tick the findings; the tool checks Merck's essential and supporting criteria.</p>
<div class="calc" data-calc="abpacrit"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>${dr("prednisolone")} once daily for 2–4 weeks, then taper over 4–6 months (Merck); low-to-moderate dose (ISHAM 2024).${r(1)}${r(2)}</li>
<li>Itraconazole twice daily for 16 weeks — alternative or steroid-sparing (Merck).</li>
<li>Combined steroid + itraconazole for recurrent exacerbations (ISHAM via Liu 2026).</li>
<li>Continue asthma treatment; reduce mould exposure (compost, mouldy buildings, farming) (Liu 2026).</li>
<li>Biologics (omalizumab, dupilumab, mepolizumab) — specialist (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Regimen", "Notes"], [
[dr("prednisolone"), "Daily 2–4 weeks, taper 4–6 months (Merck)", "mg dose not given in sources read"],
["Itraconazole", "Twice daily for 16 weeks (Merck)", "Not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Cystic fibrosis", "~10% (Merck)"],
["Farmers, gardeners", "Mould exposure (Liu 2026)"],
["Long-term steroids", "Steroid-sparing itraconazole (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Asthmatic farmer with brown plugs, eosinophils 1200", "IgE, Aspergillus IgE; prednisolone"],
["Started on TB treatment, sputum negative, worse asthma", "Think ABPA"],
["Relapses on stopping steroid", "Add itraconazole; specialist"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Bronchiectasis", "Merck"],
["Pulmonary fibrosis", "Merck"],
["Steroid side effects", "—"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Chest physician follow-up during the steroid taper (4–6 months — Merck); watch asthma control and relapse.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Central bronchiectasis on CT", src: "images/abpa-ct-bronchiectasis.png", mod: "Chest CT", ctx: "Bronchiectasis with mucoid impaction", loc: "Both lungs, central airways", find: "'Signet ring' (short arrow) and 'string of pearls' (long arrow) dilated bronchi with mucus impaction", interp: "Central bronchiectasis with mucus plugs in an asthmatic suggests ABPA (Merck)", by: "Patel AR, Patel AR, Singh S, Singh S, Khawaja I", page: "https://commons.wikimedia.org/wiki/File:Article_river_a52123f05cfb11e9afb233c9de065d31-fig-3.png", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Difficult asthma", [F.e("Total IgE + Aspergillus IgE"), F.a, F.d("IgE > 417 IU/mL + Aspergillus positive?"), F.a, F.b([["Yes", F.e("ABPA — prednisolone or itraconazole")], ["No", F.ok("Other causes of poor control")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as TB without proof", "Missed ABPA", "Sputum testing"],
["Stopping steroid abruptly", "Relapse", "Taper over months (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Background diseases?", "Asthma and cystic fibrosis (Merck).")}
${qa("Intern/MO", "Total IgE threshold?", "&gt; 1000 ng/mL (&gt; 417 IU/mL) (Merck).")}
${qa("Specialist", "Itraconazole duration?", "16 weeks, twice daily (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Allergic bronchopulmonary aspergillosis (ABPA). Dec 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/asthma-and-related-disorders/allergic-bronchopulmonary-aspergillosis-abpa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Liu P, et al. Biologic therapy for allergic bronchopulmonary aspergillosis. Biologics 2026. PMC13820975. <a href="https://europepmc.org/article/PMC/PMC13820975" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; itraconazole not on NEML"],
["Merck, Liu 2026", "<span class='pass'>Read directly</span>", ""],
["mg doses", "<span class='unv'>Not read</span>", "Sources give regimen, not mg"],
["Calculator", "<span class='pass'>Tested</span>", "abpacrit"]], "qc")}` }
]
});
