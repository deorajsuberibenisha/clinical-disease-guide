/* ADEM and MOG antibody-associated disease (MOGAD) — NEW (batch N-214, 22 Dec 2026). Related: ms-adult, nmosd, optic-neuritis, transverse-myelitis, autoimmune-encephalitis, viral-encephalitis, meningitis-child, japanese-encephalitis, statusep-child, long-term-steroid-therapy. Sources (search summaries): MOGAD/ADEM paediatric reviews (PMC10165591 and tables; AAO EyeWiki paediatric MOGAD; PMC7692206; SRNA 2024 Schreiner slides; PMC11244737; touchNEURO 19.1; PMID 38804311 criteria validation; J Neurol s00415-023-11737-8 Al-Ani 2023): ADEM commonest paediatric MOGAD presentation; MOG antibodies 18–39% of children with first demyelinating episode vs 1.2–6.5% adults; 2023 international MOGAD criteria validation sensitivity 96.5% (children 100%), specificity 98.9%, need ≥ 1 clinical or MRI supporting feature; acute IVMP ± oral taper, IVIG, plasma exchange; no paediatric-only RCTs; relapse risk higher in adults; relapses linked to steroid tapering. ADEM definition, MRI, CSF, doses, maintenance options recalled, marked. Calculator: ademcalc. */
registerPage({
id: "adem-mogad",
title: "ADEM and MOG antibody-associated disease (MOGAD)",
subtitle: "Acute disseminated encephalomyelitis (ADEM) is an immune-mediated, usually monophasic demyelinating illness. It mainly affects children aged 3–10, often 1–4 weeks after a viral infection or (rarely) vaccination. It presents with polyfocal neurological deficits plus encephalopathy (altered consciousness or behaviour not explained by fever), and sometimes optic neuritis, myelitis, seizures, ataxia and cranial nerve palsies. MRI shows large, poorly marginated, bilateral asymmetric T2/FLAIR lesions in white and deep grey matter (thalami, basal ganglia), brainstem and spinal cord. CSF may show a lymphocytic pleocytosis; oligoclonal bands are usually absent. Test MOG-IgG (live cell-based assay, serum) and AQP4-IgG. MOG antibodies are found in 18–39% of children with a first demyelinating episode, versus 1.2–6.5% of adults, and ADEM is the commonest paediatric MOGAD phenotype. MOGAD (2023 international criteria) is a distinct disease from MS and NMOSD. Phenotypes are ADEM, optic neuritis (often bilateral, with disc swelling), transverse myelitis (long, conus involvement), cortical encephalitis and brainstem syndromes. Treatment: exclude infection (meningoencephalitis) and start antivirals and antibiotics until excluded. Give IV methylprednisolone 30 mg/kg/day (max 1 g) for 3–5 days, then an oral prednisolone taper of 4–6 weeks (early tapering is linked to relapse). Use IVIG or plasma exchange for steroid-refractory disease. Relapsing MOGAD (more common in adults, persistent antibodies) may need maintenance (IVIG, azathioprine, mycophenolate, rituximab less effective). Prognosis in children is generally good; some have cognitive, behavioural or epilepsy sequelae. Multiphasic disease or new MS-like lesions mean reassessing for MS.",
age: "Children and adults", specs: ["neuro","paeds"],
keywords: ["ADEM","acute disseminated encephalomyelitis","MOGAD","MOG antibody","myelin oligodendrocyte glycoprotein","demyelination child","post-infectious encephalomyelitis","encephalopathy demyelinating","bilateral optic neuritis child","IV methylprednisolone ADEM","MOGAD 2023 criteria","transverse myelitis child"],
related: ["ms-adult","nmosd","optic-neuritis","transverse-myelitis","autoimmune-encephalitis","viral-encephalitis","meningitis-child","japanese-encephalitis","statusep-child","long-term-steroid-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MOG-IgG in 18–39% of children with first demyelination; ADEM is the commonest paediatric MOGAD phenotype; IVMP ± taper, IVIG or PLEX; relapses linked to steroid tapering, more common in adults.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Child post-viral.</p></div>
<div><h4>Key</h4><p>Encephalopathy + deficits.</p></div>
<div><h4>MRI</h4><p>Large fluffy lesions.</p></div>
<div><h4>Test</h4><p>MOG, AQP4 IgG.</p></div>
<div><h4>Treat</h4><p>IV methylpred.</p></div>
<div><h4>Taper</h4><p>4–6 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Treat as encephalitis first (aciclovir, ceftriaxone; consider Japanese encephalitis) until MRI and CSF are available at JDWNRH; MOG/AQP4 antibody testing is sent abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most children recover well ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Post-infectious autoimmune attack on CNS myelin; MOG on oligodendrocyte surface is a target in MOGAD.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Maintenance therapy after first attack; paediatric evidence extrapolated from adults.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, headache, vomiting, drowsiness, behavioural change, weakness, ataxia, visual loss, seizures, bladder dysfunction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral/bacterial encephalitis, MS, NMOSD, autoimmune encephalitis, CNS vasculitis, mitochondrial disease, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain and spine with contrast.</li><li>LP: cells, protein, OCB, PCR; MOG-IgG, AQP4-IgG serum.</li></ul>
` },

{ id: "staging", title: "ADEM tool", html: `
<p>Tick features: the tool checks ADEM features and gives dosing.</p>
<div class="calc" data-calc="ademcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Empirical antimicrobials until infection excluded.</li><li>IVMP 30 mg/kg/day (max 1 g) 3–5 days → oral taper.${r(1)}</li><li>IVIG 2 g/kg or PLEX if refractory.</li><li>Relapsing MOGAD: maintenance immunotherapy.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("ivig")}; ${dr("aciclovir")}; ${dr("ceftriaxone")}; ${dr("omeprazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: MOGAD more relapsing.</li><li>Infants: broader differential (metabolic).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Comatose child, MRI pending", "Treat as encephalitis, ICU"],["Relapse on steroid taper", "Re-treat, slower taper, consider IVIG"],["New lesions at 6 months", "Reassess for MS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, raised ICP, respiratory failure, cognitive/behavioural sequelae, visual loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI at 3–6 months; repeat MOG-IgG; neuropsychology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Encephalopathy + focal signs", [F.s("Treat infection, MRI, LP"), F.a, F.d("ADEM pattern?"), F.b([["Yes", F.e("IVMP, MOG/AQP4 tests")], ["No", F.e("Encephalitis pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping antivirals before HSV excluded", "Missed HSV", "PCR first"],["Short taper", "Relapse", "4–6 weeks"],["Labelling MS too early", "Wrong therapy", "Test MOG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Required feature of ADEM?", "Encephalopathy.")}
${qa("Intern/MO", "Antibody to test?", "MOG-IgG (and AQP4-IgG).")}
${qa("Specialist", "Refractory treatment?", "IVIG or plasma exchange.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric MOGAD and ADEM review (PMC10165591) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10165591" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Al-Ani A, et al. MOGAD review (J Neurol 2023) (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s00415-023-11737-8.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MOG prevalence, ADEM phenotype, criteria validation, treatment options, relapse", "<span class='warn'>Search summary</span>", "Reviews"],["ADEM definition, MRI, doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ademcalc"]], "qc")}
` }
]
});
