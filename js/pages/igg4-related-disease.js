/* IgG4-related disease — NEW (batch N-188, 22 Dec 2026). Related: retroperitoneal-fibrosis, chronic-pancreatitis-adult, pancreatic-cancer, primary-sclerosing-cholangitis, biliary-tract-cancer, sjogren-syndrome, thyroid-adult, ckd-adult, pancreatic-cystic-lesions, jaundice-adult-approach. Sources (search summaries): Wallace ZS, et al. 2019 ACR/EULAR classification criteria for IgG4-RD (PubMed 31793250; EurekAlert): 86-physician international multispecialty group; derivation/validation 1,879 subjects (1,086 cases, 793 mimickers); entry criteria → exclusion → 32 weighted clinical, serologic, radiologic, pathologic items; biopsy not strictly required; not diagnostic criteria. Treatment reviews (PMC10654302; Rheumatol Adv Pract rkae020 PMC11003820; Nat Rev Rheumatol s41584-020-0500-7 and s41584-019-0367-7; Rheumatol Ther 2023; MDPI 2025): GC and rituximab induce remission in most; GC toxicity; flares on taper/off; rituximab reduces flares; CD19 plasmablasts; inebilizumab (CD19) trial (MITIGATE). Prednisolone 0.6 mg/kg (30–40 mg) 2–4 weeks then taper over 3–6 months, maintenance low-dose in Asia, urgent treatment for organ-threatening disease, exclude malignancy (pancreatic/biliary cancer, lymphoma), stents for biliary obstruction recalled, marked. Calculator: igg4check. */
registerPage({
id: "igg4-related-disease",
title: "IgG4-related disease",
subtitle: "IgG4-related disease is an immune-mediated fibroinflammatory condition causing tumour-like swelling of one or more organs. Common sites are the pancreas (type 1 autoimmune pancreatitis), bile ducts (IgG4 sclerosing cholangitis), salivary and lacrimal glands, orbit, retroperitoneum (periaortitis, retroperitoneal fibrosis), kidney (tubulointerstitial nephritis) and lung. It mimics cancer, so biopsy is often needed: dense IgG4+ plasma cells, storiform fibrosis and obliterative phlebitis. Serum IgG4 is supportive but not diagnostic. The 2019 ACR/EULAR criteria are for classification only. Glucocorticoids induce remission in most patients. Relapse is common, and rituximab or other steroid-sparing agents are used for maintenance.",
age: "Middle-aged and older men (M:F ~3:1)", specs: ["rheum","gi","medicine"],
keywords: ["IgG4-related disease","IgG4-RD","autoimmune pancreatitis type 1","IgG4 sclerosing cholangitis","Mikulicz disease","retroperitoneal fibrosis","storiform fibrosis","serum IgG4","orbital pseudotumour","tubulointerstitial nephritis IgG4","rituximab IgG4","ACR EULAR 2019 IgG4 criteria"],
related: ["retroperitoneal-fibrosis","chronic-pancreatitis-adult","pancreatic-cancer","primary-sclerosing-cholangitis","biliary-tract-cancer","sjogren-syndrome","thyroid-adult","ckd-adult","pancreatic-cystic-lesions","jaundice-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2019 ACR/EULAR criteria are for classification, not diagnosis;${r(1)} glucocorticoids induce remission in most;${r(2)} relapses common — rituximab reduces flares.${r(2,3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Cancer.</p></div>
<div><h4>Sites</h4><p>Pancreas, ducts, glands.</p></div>
<div><h4>Blood</h4><p>IgG4 ↑ (supportive).</p></div>
<div><h4>Biopsy</h4><p>Storiform fibrosis.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Relapse</h4><p>Rituximab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Before diagnosing IgG4-RD in a pancreatic or biliary "mass", exclude cancer with CT/MRI, CA 19-9 and tissue where possible — refer to JDWNRH or tertiary centres for EUS biopsy ${LB.loc()}. A rapid response to steroids (2–4 weeks) supports the diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; multiorgan in ~60%; incidence rising with awareness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CD4+ cytotoxic T cells and plasmablasts drive fibrosis; IgG4 itself likely not pathogenic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Maintenance low-dose steroids (Asia) vs stop and treat relapse; rituximab timing.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless obstructive jaundice, pancreatic swelling, salivary/lacrimal gland enlargement, proptosis, back pain/hydronephrosis (RPF), aortitis, renal masses, lung nodules, allergy/asthma history, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pancreatic/biliary cancer, lymphoma, PSC, sarcoidosis, Sjögren, ANCA vasculitis, Castleman disease, histiocytosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum IgG4 (raised in ~60–70%), IgG, IgE, eosinophils, complement (low in renal disease), LFTs, CA 19-9, creatinine.</li><li>CT/MRI (sausage pancreas, capsule-like rim), MRCP; PET-CT for extent.</li><li>Biopsy (dense IgG4+ plasma cells, storiform fibrosis, obliterative phlebitis).${r(1)}</li></ul>
` },

{ id: "staging", title: "IgG4-RD tool", html: `
<p>Tick features: the tool supports likelihood and next steps.</p>
<div class="calc" data-calc="igg4check"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent treatment for organ-threatening disease (pancreas, biliary, kidney, aorta, orbit).</li><li>Prednisolone ~0.6 mg/kg/day for 2–4 weeks, taper over 3–6 months.${r(2)}</li><li>Relapse/steroid-dependent: rituximab; azathioprine/mycophenolate as alternatives.${r(2)}</li><li>Biliary stent if obstructed; monitor glucose (pancreatic).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("azathioprine")}; rituximab, mycophenolate (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes (pancreatic involvement or steroids) — glucose monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painless jaundice, diffuse pancreatic enlargement", "IgG4, CA 19-9, EUS biopsy; exclude cancer"],["Bilateral lacrimal + submandibular swelling", "IgG4-RD likely — biopsy gland"],["Flare after stopping steroids", "Re-treat; add rituximab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Biliary cirrhosis, pancreatic insufficiency/diabetes, hydronephrosis/CKD, aortic aneurysm, vision loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical, IgG4, LFTs, creatinine, imaging; relapse in up to 50%.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tumour-like organ swelling", [F.s("Exclude malignancy; IgG4; imaging"), F.a, F.d("Biopsy/criteria support IgG4-RD?"), F.b([["Yes", F.e("Prednisolone → taper; rituximab if relapse")], ["No", F.e("Pursue alternative diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing on raised IgG4 alone", "Missed cancer", "Tissue + imaging"],["Whipple for AIP", "Unneeded surgery", "Consider IgG4-RD"],["No relapse plan", "Organ damage", "Monitor, rituximab"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Histology hallmark?", "Storiform fibrosis with IgG4+ plasma cells.")}
${qa("Intern/MO", "First-line treatment?", "Glucocorticoids.")}
${qa("Specialist", "Agent for relapse?", "Rituximab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wallace ZS, et al. 2019 ACR/EULAR classification criteria for IgG4-RD (PubMed 31793250) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31793250/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">IgG4-RD management review (Rheumatol Adv Pract, PMC11003820) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11003820/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">IgG4-RD treatment and inebilizumab trial protocol (PMC10654302) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10654302" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria structure, GC/rituximab, flares", "<span class='warn'>Search summary</span>", "ACR/EULAR + reviews"],["Doses, organ sites, mimics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "igg4check"]], "qc")}
` }
]
});
