/* Adult-onset Still disease — NEW (batch N-187, 22 Dec 2026). Related: jia-child, haemophagocytic-lymphohistiocytosis, fever-approach, periodic-fever-child, hodgkin-lymphoma, ra-adult, sle-adult, raised-crp-esr-approach, non-hodgkin-lymphoma. Sources (search summaries): Fautrel B, et al. EULAR/PReS recommendations for diagnosis and management of Still's disease, comprising sJIA and AOSD (Ann Rheum Dis 2024;83:1614–1627; PubMed 39317417; PMC11672000; White Rose; Utrecht; EurekAlert): sJIA and AOSD one disease, "Still's disease"; 4 principles, 14 recommendations; targets clinically inactive disease and remission (CID ≥ 6 months); IL-1 (anakinra/canakinumab) or IL-6R (tocilizumab) inhibitors; GC for high activity, tapered; MAS risk — detect promptly, treat rapidly with high-dose GC, IL-1 inhibitors, ciclosporin, IFN-γ inhibitors. Drugs 2024 review (s40265-024-01993-x); JCM 2025 review: ferritin 3–5× typical; IL-18, glycosylated ferritin, S100 proteins investigational. Yamaguchi criteria (major: fever ≥ 39 °C ≥ 1 week, arthralgia ≥ 2 weeks, typical rash, WBC ≥ 10 with ≥ 80% neutrophils; minor: sore throat, lymphadenopathy/splenomegaly, abnormal LFTs, negative RF/ANA; ≥ 5 incl. ≥ 2 major after exclusions), glycosylated ferritin &lt; 20%, NSAIDs, methotrexate, ferritin &gt; 10,000 MAS concern recalled, marked. Calculator: aosdcalc. */
registerPage({
id: "adult-onset-still-disease",
title: "Adult-onset Still disease",
subtitle: "Adult-onset Still disease is a rare systemic autoinflammatory disease of young adults. EULAR/PReS 2024 regards it as the same disease as systemic JIA, now called \"Still's disease\". Typical features are daily spiking fevers ≥ 39 °C, an evanescent salmon-pink rash with the fever, arthralgia or arthritis, sore throat, lymphadenopathy, splenomegaly, neutrophilic leucocytosis, abnormal LFTs and very high ferritin. It is a diagnosis of exclusion (infection, malignancy especially lymphoma, other rheumatic disease), usually by Yamaguchi criteria. Treat with IL-1 (anakinra, canakinumab) or IL-6 (tocilizumab) blockade, using glucocorticoids short-term. Watch for macrophage activation syndrome.",
age: "16–35 years (second peak 36–46)", specs: ["rheum","medicine","id"],
keywords: ["adult-onset Still disease","AOSD","Still's disease","quotidian fever","salmon rash","hyperferritinaemia","Yamaguchi criteria","macrophage activation syndrome","anakinra","canakinumab","tocilizumab Still","fever unknown origin young adult"],
related: ["jia-child","haemophagocytic-lymphohistiocytosis","fever-approach","periodic-fever-child","hodgkin-lymphoma","ra-adult","sle-adult","raised-crp-esr-approach","non-hodgkin-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">sJIA and AOSD are one disease — "Still's disease";${r(1)} IL-1 or IL-6 blockade with short glucocorticoid use;${r(1)} detect and treat MAS rapidly.${r(1,2)}</p>
<div class="glance">
<div><h4>Fever</h4><p>Daily spikes ≥ 39 °C.</p></div>
<div><h4>Rash</h4><p>Salmon, evanescent.</p></div>
<div><h4>Joints</h4><p>Arthralgia/arthritis.</p></div>
<div><h4>Lab</h4><p>Ferritin very high.</p></div>
<div><h4>Exclude</h4><p>Infection, lymphoma.</p></div>
<div><h4>Danger</h4><p>MAS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rule out typhoid, scrub typhus, TB, brucellosis, malaria/dengue, HIV, endocarditis and lymphoma before labelling Still's disease ${LB.loc()}. Biologics may be unavailable; glucocorticoids plus methotrexate are the practical option with specialist input ${LB.loc()}.</p>${LB.bt()}`)}
<h4>Yamaguchi criteria</h4>
<p>Major: fever ≥ 39 °C for ≥ 1 week, arthralgia ≥ 2 weeks, typical rash, WBC ≥ 10 × 10⁹/L with ≥ 80% neutrophils. Minor: sore throat, lymphadenopathy/splenomegaly, abnormal LFTs, negative RF and ANA. ≥ 5 criteria with ≥ 2 major, after exclusions ${LB.exp()}.</p>
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~0.2–0.4/100,000; monocyclic, polycyclic or chronic articular courses ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Innate immune dysregulation with IL-1, IL-6 and IL-18 driving fever, neutrophilia and hyperferritinaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification criteria (Yamaguchi vs Fautrel) and first-line biologic vs steroids.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Quotidian fever, salmon-pink macular rash on trunk/limbs (Koebner), arthritis (wrists, knees), sore throat, myalgia, lymphadenopathy, hepatosplenomegaly, serositis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infections, lymphoma/leukaemia, SLE, vasculitis, reactive arthritis, drug reaction (DRESS), autoinflammatory syndromes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (neutrophilia), CRP/ESR, ferritin, LFTs, LDH, triglycerides, fibrinogen (MAS).${r(2)}</li><li>Blood cultures, serology, malaria/dengue, HIV, TB tests, ANA, RF.</li><li>CT/PET or lymph node/bone marrow biopsy to exclude lymphoma when indicated.</li></ul>
` },

{ id: "staging", title: "Still disease tool", html: `
<p>Tick criteria: the tool applies Yamaguchi criteria and flags MAS.</p>
<div class="calc" data-calc="aosdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild: NSAIDs ± short glucocorticoid.</li><li>Moderate–severe: prednisolone 0.5–1 mg/kg (taper) with early IL-1 (anakinra, canakinumab) or IL-6 (tocilizumab) inhibitor.${r(1)}</li><li>Methotrexate for chronic articular disease or steroid sparing.</li><li>MAS: high-dose IV methylprednisolone, anakinra, ciclosporin; ICU.${r(1)}</li><li>Treat to target: clinically inactive disease, then remission.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("methotrexate")}; ${dr("ciclosporin")}; anakinra, canakinumab, tocilizumab (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: flares possible; anakinra data limited but reassuring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, rash, ferritin 25,000, falling platelets", "MAS — urgent high-dose steroids, anakinra, ICU"],["Young adult with fever 3 weeks, arthralgia, sore throat", "Exclude infection/lymphoma, apply criteria"],["Relapse on prednisolone taper", "Add IL-1/IL-6 inhibitor or methotrexate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>MAS (~10–15%), DIC, hepatitis, myocarditis/pericarditis, chronic destructive arthritis, amyloidosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical activity, CRP, ferritin, FBC, LFTs; steroid tapering.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Spiking fever + rash + arthralgia", [F.s("Exclude infection, malignancy; ferritin"), F.a, F.d("Yamaguchi criteria met?"), F.b([["Yes", F.e("GC + IL-1/IL-6 blockade; MAS watch")], ["No", F.e("Continue work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling AOSD without excluding lymphoma", "Missed cancer", "Biopsy if doubt"],["Ignoring falling ESR with rising ferritin", "Missed MAS", "Check platelets, fibrinogen"],["Prolonged high-dose steroids alone", "Toxicity", "Early biologic/MTX"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical rash?", "Evanescent salmon-pink rash with fever.")}
${qa("Intern/MO", "Hallmark lab finding?", "Very high ferritin.")}
${qa("Specialist", "Life-threatening complication?", "Macrophage activation syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fautrel B, et al. EULAR/PReS recommendations for Still's disease (Ann Rheum Dis 2024) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11672000" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AOSD diagnosis and treatment review (J Clin Med 2025) (via search summary). <a href="https://www.mdpi.com/2077-0383/14/3/981/html" target="_blank" rel="noopener">MDPI</a></li>
<li id="ref-3">EULAR/PReS Still's disease recommendations (PubMed 39317417) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39317417/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["One-disease concept, IL-1/IL-6, targets, MAS", "<span class='warn'>Search summary</span>", "EULAR/PReS 2024"],["Yamaguchi criteria, doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aosdcalc"]], "qc")}
` }
]
});
