/* Medication-related osteonecrosis of the jaw (MRONJ) — NEW (batch N-327, 22 Dec 2026). Related: osteoporosis-adult, bone-metastases, myeloma-adult, dental-caries, oral-health, toothache, jaw-tumours-cysts, osteonecrosis, impacted-teeth-pericoronitis, dental-emergency-procedures. Sources (search summaries): Ruggiero SL et al. AAOMS position paper on MRONJ 2022 update (J Oral Maxillofac Surg 2022; PubMed 35300956 — staging retained; surgery valued at all stages; risk > 2 years antiresorptive, antiangiogenic combination, periodontitis, dentures; prevention: oral hygiene, invasive dental work before therapy, smoking, diabetes; denosumab effects diminish within 6 months); ADA oncology agents and MRONJ (no compelling data for drug holidays); AAOMS press release. Definition, incidence by dose, stage definitions, denosumab rebound, conservative measures recalled, marked. Calculator: mronjcalc. */
registerPage({
id: "mronj",
title: "Medication-related osteonecrosis of the jaw (MRONJ)",
subtitle: "Exposed or probeable jawbone for more than 8 weeks in someone on antiresorptive (bisphosphonate, denosumab) or antiangiogenic drugs, with no jaw radiotherapy or metastasis (recalled definition). Risk (via search summary; AAOMS 2022): higher with antiresorptives for > 2 years, combined antiangiogenic drugs, periodontitis, dentures and extractions; it can occur spontaneously. Recalled: much higher risk with oncology doses (zoledronic acid, denosumab 120 mg) than osteoporosis doses (about 1 in 1,000–10,000). Prevention (via search summary): dental assessment and high-risk procedures before starting treatment, oral hygiene, stopping smoking, diabetes control. Recalled: antiresorptive drug holidays for extractions in osteoporosis are controversial; do not stop denosumab abruptly (rebound vertebral fractures). Treatment: Staging is retained from 2009/2014 (via search summary); Recalled stages: 0 (symptoms, no exposed bone), 1 (asymptomatic exposed bone), 2 (with infection), 3 (fracture, fistula, extensive); Surgery to viable bone is valued at all stages (via search summary); Recalled: chlorhexidine rinses, antibiotics for infection, pain control;",
age: "Adults on antiresorptives (cancer > osteoporosis)", specs: ["ent","onc","endo"],
keywords: ["medication-related osteonecrosis of the jaw","MRONJ","bisphosphonate jaw necrosis","denosumab osteonecrosis","exposed jawbone","dental extraction antiresorptive","zoledronic acid dental","AAOMS 2022 staging","drug holiday bisphosphonate","chlorhexidine mouthwash","antiangiogenic drugs jaw","dental check before bisphosphonate"],
related: ["osteoporosis-adult","bone-metastases","myeloma-adult","dental-caries","oral-health","toothache","jaw-tumours-cysts","osteonecrosis","impacted-teeth-pericoronitis","dental-emergency-procedures"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exposed jawbone that does not heal for 8 weeks in someone on a bisphosphonate, denosumab or antiangiogenic drug is MRONJ — prevent it by dental review and extractions before starting (especially for cancer doses), stage it, treat with chlorhexidine, antibiotics for infection and surgical removal of necrotic bone, and never stop denosumab abruptly without a plan.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Drugs</h4><p>BP, denosumab.</p></div>
<div><h4>Sign</h4><p>Exposed bone 8 wk.</p></div>
<div><h4>Risk</h4><p>Cancer doses.</p></div>
<div><h4>Prevent</h4><p>Dental first.</p></div>
<div><h4>Treat</h4><p>Rinse, debride.</p></div>
<div><h4>Caution</h4><p>Denosumab stop.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, zoledronic acid is used for cancer and osteoporosis; arrange a dental check at the district dental unit before starting; maxillofacial surgery is at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare in osteoporosis; 1–5% with oncology antiresorptives (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Suppressed bone remodelling, infection, angiogenesis inhibition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drug holidays; stage-based surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exposed bone, pain, swelling, pus, loose teeth, numb lip.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Osteoradionecrosis, metastasis, osteomyelitis, periodontal disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OPG, CT jaw, biopsy if malignancy suspected.</li></ul>
` },

{ id: "staging", title: "MRONJ tool", html: `
<p>Enter details: the tool stages and advises.</p>
<div class="calc" data-calc="mronjcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention; stage-based care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Chlorhexidine 0.12–0.2% rinse; ${dr("amoxicillin")}; ${dr("metronidazole")}; ${dr("doxycycline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Myeloma/bone metastases: highest risk.</li><li>Osteoporosis: benefits usually outweigh risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Needs extraction on oral alendronate 5 years", "Atraumatic surgery; consider holiday (controversial)"],["Denosumab, needs extraction", "Time surgery before next dose; don't stop abruptly"],["Exposed bone + pus", "Stage 2: antibiotics, rinse, debride"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pathological fracture, fistula, sinus involvement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dental review 6-monthly on therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exposed jawbone on antiresorptive", [F.s("Stage; OPG/CT"), F.a, F.d("Infection?"), F.b([["Yes", F.e("Antibiotics, rinse, debride")], ["No", F.e("Rinse, review; surgery if progressive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No dental check before zoledronic acid", "MRONJ", "Dental first"],["Stopping denosumab suddenly", "Rebound fractures", "Plan transition"],["Missing metastasis", "Wrong diagnosis", "Biopsy if atypical"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration for diagnosis?", "8 weeks.")}
${qa("Intern/MO", "Highest risk group?", "Cancer doses.")}
${qa("Specialist", "Key prevention?", "Dental work before therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAOMS MRONJ 2022 position paper (via search summary). <a href="https://aaoms.org/wp-content/uploads/2024/03/mronj_position_paper.pdf" target="_blank" rel="noopener">AAOMS</a></li>
<li id="ref-2">AAOMS 2022 update (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35300956/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ADA oncology agents and MRONJ (via search summary). <a href="https://www.ada.org/resources/ada-library/oral-health-topics/oncology-agents-and-medication-related-osteonecrosis-of-the-jaw" target="_blank" rel="noopener">ADA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk, prevention, surgery", "<span class='warn'>Search summary</span>", "AAOMS 2022"],["Stages, incidence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mronjcalc"]], "qc")}
` }
]
});
