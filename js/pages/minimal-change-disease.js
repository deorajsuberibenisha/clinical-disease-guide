/* Minimal change disease (adults) — NEW (batch N-189, 22 Dec 2026). Related: glomerular-adult, nephrotic-child, membranous-nephropathy, fsgs, hodgkin-lymphoma, aki-adult, oedema-adult, proteinuria-approach, vte-adult, long-term-steroid-therapy. Sources (search summaries): KDIGO 2021 glomerular diseases guideline MCD chapter (Kidney Int 100(4S) S161–) and key takeaways for clinicians (KDIGO PDF): glucocorticoids initial therapy for adults without contraindications; alternatives cyclophosphamide, CNIs, mycophenolate with reduced-dose GC, rituximab (?); infrequent relapse treated like initial with shorter course; GC-refractory managed like GC-refractory FSGS; patient choice/cost. Korbet & Whittier review (PMC6556731): relapses 65–80% in adults, mostly in 3–6 months; most ≤ 1/year. Rituximab studies (PMC10768774 ultra-low dose; PMC10134665 low-dose; PMC8247102 375 mg/m² weekly × 4 — relapse 1.43 → 0.1; PMC10735323; PMC12722937 rituximab monotherapy). PMC8397036 adult outcomes. Prednisolone 1 mg/kg daily (max 80) or 2 mg/kg alternate days ≥ 4 weeks up to 16 weeks, taper over 6 months total, steroid resistance after 16 weeks, AKI in elderly, statin/anticoagulation, biopsy necessary in adults recalled, marked. Calculator: mcdcalc. */
registerPage({
id: "minimal-change-disease",
title: "Minimal change disease (adults)",
subtitle: "Minimal change disease (MCD) causes abrupt-onset nephrotic syndrome. Light microscopy is normal and electron microscopy shows podocyte foot-process effacement. It causes 10–15% of adult and most childhood nephrotic syndrome, and secondary causes include NSAIDs, lithium, Hodgkin lymphoma and atopy. AKI can occur in older adults. KDIGO 2021 recommends glucocorticoids first for adults, usually prednisolone 1 mg/kg/day (max 80 mg) until remission and then a taper. Remission is slower than in children, and relapses are common (65–80%). Frequently relapsing or steroid-dependent disease is treated with cyclophosphamide, calcineurin inhibitors, rituximab or mycophenolate.",
age: "Adults any age (bimodal)", specs: ["neph","medicine"],
keywords: ["minimal change disease","MCD adult","nephrotic syndrome adult","podocytopathy","steroid-sensitive nephrotic","frequently relapsing nephrotic","steroid-dependent nephrotic","rituximab minimal change","NSAID nephrotic","Hodgkin nephrotic","foot process effacement","KDIGO 2021 MCD"],
related: ["glomerular-adult","nephrotic-child","membranous-nephropathy","fsgs","hodgkin-lymphoma","aki-adult","oedema-adult","proteinuria-approach","vte-adult","long-term-steroid-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glucocorticoids first in adults;${r(1)} relapse in 65–80%, mostly in 3–6 months;${r(2)} rituximab, cyclophosphamide, CNI or MMF for frequent relapses/steroid dependence.${r(1,3)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Abrupt nephrotic.</p></div>
<div><h4>Biopsy</h4><p>Normal LM.</p></div>
<div><h4>Causes</h4><p>NSAIDs, lymphoma.</p></div>
<div><h4>Treat</h4><p>Prednisolone.</p></div>
<div><h4>Relapse</h4><p>Common.</p></div>
<div><h4>Spare</h4><p>RTX / CNI / CYC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Adults with nephrotic syndrome need a kidney biopsy (unlike children) — refer to JDWNRH nephrology; stop NSAIDs and ask about traditional medicines ${LB.loc()}. Screen for TB, strongyloides and HBV before long steroid courses ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Kidney prognosis excellent if steroid-sensitive; steroid resistance suggests FSGS ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Podocyte injury (anti-nephrin antibodies, T-cell cytokines) → selective proteinuria.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of rituximab as first-line alternative vs steroid-sparing only.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden heavy oedema, weight gain, frothy urine; AKI (elderly, hypertensive); VTE; infections (cellulitis, peritonitis).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>FSGS, membranous nephropathy, amyloidosis, diabetic kidney disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>uPCR, albumin, lipids, creatinine; urinalysis (bland).</li><li>Kidney biopsy (LM normal, EM effacement).</li><li>Secondary: drug history, FBC, LDH, chest imaging if lymphoma suspected.</li></ul>
` },

{ id: "staging", title: "MCD tool", html: `
<p>Enter values: the tool calculates steroid dose and response status.</p>
<div class="calc" data-calc="mcdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prednisolone 1 mg/kg/day (max 80 mg) until remission (often 4–16 weeks), then taper over ~6 months total.${r(1)}</li><li>Steroid contraindicated/relapsing: CNI (tacrolimus), cyclophosphamide, rituximab, MMF.${r(1,3)}</li><li>Supportive: diuretics, salt restriction, ACEi if hypertensive, statin while nephrotic, VTE prophylaxis if albumin very low.</li><li>Steroid-resistant (&gt; 16 weeks): rebiopsy/genetic testing; treat like FSGS.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("furosemide")}; ${dr("cyclophosphamide")}; ${dr("enoxaparin")}; ${dr("omeprazole")}; ${dr("alendronate")}; tacrolimus, rituximab, mycophenolate (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: AKI risk; steroid toxicity — consider CNI.</li><li>Diabetes: steroid-sparing first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third relapse within a year", "Frequently relapsing — rituximab or CNI"],["No remission after 16 weeks", "Steroid-resistant — rebiopsy (FSGS?)"],["MCD with neck nodes", "Exclude Hodgkin lymphoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>VTE, infection, AKI, hyperlipidaemia, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Home dipstick for relapse; uPCR, albumin; bone and glucose monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult nephrotic syndrome, biopsy MCD", [F.s("Prednisolone 1 mg/kg"), F.a, F.d("Remission by 16 weeks?"), F.b([["Yes", F.e("Taper; treat relapses; steroid-sparing if frequent")], ["No", F.e("Steroid-resistant → FSGS pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping steroids too early", "Early relapse", "Taper over months"],["Missing NSAID cause", "Persisting disease", "Drug history"],["No infection screen", "Disseminated TB/strongyloides", "Screen before steroids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Light microscopy finding?", "Normal.")}
${qa("Intern/MO", "First-line therapy?", "Prednisolone.")}
${qa("Specialist", "Options for frequent relapse?", "Rituximab, CNI, cyclophosphamide, MMF.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO GD guideline key takeaways for clinicians: minimal change disease (via search summary). <a href="https://kdigo.org/wp-content/uploads/2017/02/KDIGO-GD-Guideline-Key-Takeaways-for-Clinicians-Minimal-Change-Disease.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">Korbet SM, Whittier WL. Management of adult MCD (PMC6556731) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6556731" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Extended rituximab with steroids in adult MCD (PMC8247102) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8247102/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GC first, alternatives, relapse rates", "<span class='warn'>Search summary</span>", "KDIGO/reviews"],["Dose, duration, resistance definition", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mcdcalc"]], "qc")}
` }
]
});
