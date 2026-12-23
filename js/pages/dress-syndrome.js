/* DRESS (drug reaction with eosinophilia and systemic symptoms) — NEW (batch N-209, 22 Dec 2026). Related: sjs-adult, sjs-child, adverse-drug-reactions, urticaria, epilepsy-adult, gout-adult, acute-liver-failure-adult, aki-adult, hypereosinophilic-syndrome, tb-adult. Sources (search summaries): RegiSCAR scoring tables (PMC12210004 EAACI paediatric position paper 2025 table 3; Karger view-large; PMC5486066 table; PMC7123670 table): nine items; &lt; 2 excluded, 2–3 possible, 4–5 probable, ≥ 6 definite; rash resolution ≥ 15 days item; adult guidelines recommend severity-based stepwise treatment; very limited evidence. MDCalc RegiSCAR management: stop culprits, avoid new drugs, supportive care, monitor labs, topical or systemic corticosteroids, document drug. DRESS reviews (PMC5486066; PMC5722807; PMC9201940; PubMed 35176506; Frontiers Med 2023; PMC5878892; PMC10338933; PMC7927043): onset 2–8 weeks (3 weeks–3 months); anticonvulsants, allopurinol, sulphonamides, vancomycin; HLA-B*58:01 allopurinol (Han Chinese, gene dose), HLA-B*13:01 dapsone, HLA-B*32:01 vancomycin; HHV-6 reactivation 2–3 weeks after rash, relapse 2–4 weeks with HHV-6/EBV/CMV; HHV-6 in Japanese DIHS but not RegiSCAR criteria; systemic steroids mainstay for organ involvement. Steroid dose/taper, ciclosporin, thyroiditis/diabetes sequelae recalled, marked. Calculator: regiscar. */
registerPage({
id: "dress-syndrome",
title: "DRESS (drug reaction with eosinophilia and systemic symptoms)",
subtitle: "DRESS (also called drug-induced hypersensitivity syndrome, DIHS) is a severe, potentially fatal delayed drug reaction. It starts typically 2–8 weeks (up to 3 months) after starting the culprit drug. Common culprits: anticonvulsants (carbamazepine, phenytoin, lamotrigine, phenobarbital), allopurinol (HLA-B*58:01, especially in Asian populations), sulfonamides and dapsone (HLA-B*13:01), vancomycin (HLA-B*32:01), minocycline and anti-TB drugs. Features: fever, a widespread morbilliform rash that becomes oedematous (facial oedema), lymphadenopathy, eosinophilia and atypical lymphocytes, and internal organ involvement, most often liver, then kidney, lung, heart and thyroid. The RegiSCAR score grades the diagnosis: < 2 excluded, 2–3 possible, 4–5 probable, ≥ 6 definite. Reactivation of HHV-6, EBV or CMV is characteristic and can cause relapses 2–4 weeks into the illness. Management: stop all suspected culprits immediately, avoid new drugs, give supportive care with emollients and potent topical steroids for mild disease, and systemic corticosteroids (e.g. prednisolone 0.5–1 mg/kg/day, tapered slowly over 6–12 weeks) when organs are involved. Use specialist second-line options (ciclosporin) for refractory cases. Long-term risks include autoimmune thyroiditis and diabetes. Document the allergy and avoid cross-reacting aromatic anticonvulsants.",
age: "All ages", specs: ["derm","medicine","emerg"],
keywords: ["DRESS syndrome","drug reaction with eosinophilia","DIHS","RegiSCAR score","eosinophilia rash fever","carbamazepine hypersensitivity","allopurinol HLA-B*58:01","facial oedema rash","HHV-6 reactivation","severe cutaneous adverse reaction","SCAR","anticonvulsant hypersensitivity"],
related: ["sjs-adult","sjs-child","adverse-drug-reactions","urticaria","epilepsy-adult","gout-adult","acute-liver-failure-adult","aki-adult","hypereosinophilic-syndrome","tb-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Onset 2–8 weeks after drug;${r(3)} RegiSCAR &lt; 2 excluded, 2–3 possible, 4–5 probable, ≥ 6 definite;${r(1)} stop culprit, avoid new drugs, systemic steroids if organ involvement.${r(2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>2–8 weeks.</p></div>
<div><h4>Look</h4><p>Facial oedema.</p></div>
<div><h4>Labs</h4><p>Eosinophils, LFT.</p></div>
<div><h4>Score</h4><p>RegiSCAR.</p></div>
<div><h4>Act</h4><p>Stop drug.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carbamazepine, phenytoin, allopurinol and anti-TB drugs are common culprits; check FBC with differential and LFTs in anyone with rash and fever weeks after starting these drugs ${LB.loc()}. Start allopurinol low and avoid it for asymptomatic hyperuricaemia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mortality about 2–10%, mainly from liver failure ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Drug-specific T-cell response (HLA-restricted) with herpesvirus reactivation amplifying inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>RegiSCAR vs J-SCAR criteria (HHV-6).${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, spreading rash, facial oedema, lymphadenopathy, hepatitis, nephritis, pneumonitis, myocarditis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SJS/TEN, viral exanthem, AGEP, lymphoma, hypereosinophilic syndrome, sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC with eosinophils and atypical lymphocytes; LFT, U&E, urine, troponin, TSH.</li><li>Viral PCR (HHV-6, EBV, CMV) if available; skin biopsy.</li></ul>
` },

{ id: "staging", title: "RegiSCAR tool", html: `
<p>Tick features: the tool totals RegiSCAR.</p>
<div class="calc" data-calc="regiscar"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop all suspected drugs; avoid new ones.${r(2)}</li><li>Mild: potent topical steroid, emollients, monitoring.</li><li>Organ involvement: prednisolone 0.5–1 mg/kg/day, slow taper.${r(3)}</li><li>Refractory: specialist (ciclosporin, IVIG).</li><li>Allergy documentation; HLA-B*58:01 testing before allopurinol in high-risk groups.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("ciclosporin")}; ${dr("cetirizine")} (itch). Culprits: ${dr("carbamazepine")}, ${dr("phenytoin")}, ${dr("allopurinol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: anticonvulsants and antibiotics main culprits.</li><li>Epilepsy: switch to non-aromatic AED (levetiracetam, valproate).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Relapse during steroid taper", "Slow taper; check viral reactivation"],["Rash + ALT 800 on carbamazepine", "Stop, admit, steroids"],["Needs epilepsy treatment", "Levetiracetam"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, AKI, myocarditis, autoimmune thyroiditis, type 1 diabetes, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>TSH, glucose, autoimmune screen over months to years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash + fever weeks after new drug", [F.s("FBC eosinophils, LFT, U&E"), F.a, F.d("RegiSCAR ≥ 4?"), F.b([["Yes", F.e("Stop drug, steroids if organs")], ["No", F.e("Consider other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing late onset", "Drug continued", "Ask 3 months' drugs"],["Fast steroid taper", "Relapse", "Taper over weeks"],["Switching to another aromatic AED", "Cross-reaction", "Levetiracetam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical onset?", "2–8 weeks after the drug.")}
${qa("Intern/MO", "Organ most involved?", "Liver.")}
${qa("Specialist", "HLA allele with allopurinol?", "HLA-B*58:01.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAACI paediatric DRESS position paper (RegiSCAR table) (PMC12210004) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12210004" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MDCalc. RegiSCAR score for DRESS (via search summary). <a href="https://www.mdcalc.com/calc/10084" target="_blank" rel="noopener">MDCalc</a></li>
<li id="ref-3">DRESS review (PMC5486066) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5486066" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Latency, culprits, HLA, RegiSCAR, HHV-6, steroids mainstay", "<span class='warn'>Search summary</span>", "Reviews/MDCalc"],["Steroid dose/taper, sequelae", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "regiscar"]], "qc")}
` }
]
});
