/* Juvenile dermatomyositis (JDM) — NEW (batch N-312, 22 Dec 2026). Related: myositis-adult, jia-child, neuromuscular-child, sle-adult, ild-adult, leg-pain-child, limping-child, cutaneous-lupus, mixed-connective-tissue-disease, undifferentiated-connective-tissue-disease. Sources (search summaries): Enders FB et al. Consensus-based recommendations for the management of JDM (SHARE, Ann Rheum Dis 2017, PubMed 27515057/PMC5284351 — 33 diagnosis and 19 therapy recommendations; RCT prednisolone + MTX ± ciclosporin); UCL review (corticosteroids + MTX typical; cyclophosphamide severe/ulceration; calcinosis with longer active disease and inadequate steroid); antibody frequencies (NXP2 15–25%, MDA5 6–38%). Clinical features, TIF1γ, investigations, refractory options recalled, marked. Calculator: jdmcalc. */
registerPage({
id: "juvenile-dermatomyositis",
title: "Juvenile dermatomyositis (JDM)",
subtitle: "The commonest childhood idiopathic inflammatory myopathy; median onset about 7 years (recalled). A small-vessel vasculopathy affecting skin and muscle. Features (recalled): heliotrope rash, Gottron papules, nailfold capillary changes, proximal weakness (difficulty with stairs, Gowers sign), raised muscle enzymes (CK, LDH, ALT, aldolase). Dysphagia or dysphonia, ILD, GI vasculopathy, calcinosis and lipodystrophy can occur. Myositis-specific antibodies (via search summary): Anti-NXP2 (15–25%): calcinosis, weakness, dysphagia; Anti-MDA5 (6–38%; commoner in Japan): rapidly progressive ILD; Recalled: anti-TIF1γ is the commonest, chronic skin disease, not linked to malignancy in children; Diagnosis (recalled): MRI of thighs (oedema); muscle biopsy if atypical; ILD and cardiac screen. Treatment (via search summary; SHARE 2017): corticosteroids plus methotrexate for typical disease; cyclophosphamide for severe disease, systemic involvement or ulceration. Calcinosis is linked to longer active disease and inadequate treatment. Recalled: IV methylprednisolone pulses for moderate–severe disease; IVIG, MMF, rituximab, JAK inhibitors for refractory disease; sun protection, physiotherapy, calcium/vitamin D.",
age: "Children (median ~7 years)", specs: ["paeds","rheum","derm"],
keywords: ["juvenile dermatomyositis","heliotrope rash Gottron papules child","proximal muscle weakness Gowers sign","raised CK child weakness rash","nailfold capillaroscopy","anti-NXP2 calcinosis","anti-MDA5 interstitial lung disease","anti-TIF1 gamma","MRI thigh muscle oedema","methotrexate corticosteroids JDM","SHARE recommendations myositis","calcinosis cutis child"],
related: ["myositis-adult","jia-child","neuromuscular-child","sle-adult","ild-adult","leg-pain-child","limping-child","cutaneous-lupus","mixed-connective-tissue-disease","undifferentiated-connective-tissue-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a violaceous eyelid rash, Gottron papules and proximal weakness (difficulty climbing stairs, Gowers sign) with raised muscle enzymes has juvenile dermatomyositis — check swallowing and lungs, test myositis antibodies and thigh MRI, and start corticosteroids (IV pulses if moderate–severe) with methotrexate early, because prompt control reduces calcinosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Heliotrope, Gottron.</p></div>
<div><h4>Muscle</h4><p>Proximal weakness.</p></div>
<div><h4>Labs</h4><p>CK, LDH, ALT.</p></div>
<div><h4>Red flag</h4><p>Dysphagia, ILD.</p></div>
<div><h4>Rx</h4><p>Steroid + MTX.</p></div>
<div><h4>Late</h4><p>Calcinosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CK and paediatric review at JDWNRH; myositis antibodies and MRI may need referral — start steroids and methotrexate with paediatric rheumatology advice, and assess swallowing urgently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~2–4 per million children/year (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Type I interferon-driven complement-mediated microangiopathy of skin and muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid tapering speed; second-line agents.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rash, weakness, fatigue, fever, dysphagia, calcinosis, ulceration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral myositis, muscular dystrophy, SLE, overlap, psoriasis/eczema (rash).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK, LDH, ALT/AST, aldolase, myositis antibodies, MRI thighs, capillaroscopy, swallow assessment, PFT/HRCT, ECG.</li></ul>
` },

{ id: "staging", title: "JDM tool", html: `
<p>Enter findings: the tool grades severity.</p>
<div class="calc" data-calc="jdmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroid + MTX; escalate for severity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("methotrexate")}; ${dr("ivig")}; ${dr("hydroxychloroquine")} (skin).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anti-MDA5: monitor lungs closely.</li><li>Adolescents: adherence and body image.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Choking on fluids", "NBM, swallow assessment, IV methylprednisolone"],["Skin ulcers", "Severe vasculopathy — cyclophosphamide"],["Persistent rash, muscle better", "Hydroxychloroquine, topical"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Calcinosis, lipodystrophy, contractures, aspiration, GI perforation, ILD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CMAS/MMT, enzymes, skin, growth, bone health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash + proximal weakness in child", [F.s("CK/LDH, MRI, antibodies"), F.a, F.d("Severe (dysphagia, ulcers, ILD)?"), F.b([["Yes", F.e("IV methylpred + MTX ± CYC/IVIG")], ["No", F.e("Oral pred + MTX")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating rash as eczema", "Delay", "Look for Gottron + weakness"],["Ignoring dysphagia", "Aspiration", "Swallow check"],["Under-treating", "Calcinosis", "Early MTX"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic eyelid rash?", "Heliotrope.")}
${qa("Intern/MO", "First-line treatment?", "Corticosteroids + methotrexate.")}
${qa("Specialist", "Antibody with calcinosis?", "Anti-NXP2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SHARE JDM recommendations (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27515057/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SHARE JDM (PMC full text) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5284351/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">JDM latest advances (UCL) (via search summary). <a href="https://discovery-pp.ucl.ac.uk/10041447/1/Wedderburn_Juvenile%20dermatomyositis%20Latest%20advances_combined.pdf" target="_blank" rel="noopener">UCL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, antibodies", "<span class='warn'>Search summary</span>", "SHARE/reviews"],["Clinical, refractory", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "jdmcalc"]], "qc")}
` }
]
});
