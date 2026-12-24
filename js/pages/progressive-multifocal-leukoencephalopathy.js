/* Progressive multifocal leukoencephalopathy (PML) — NEW (batch N-296, 22 Dec 2026). Related: hiv-adult, ms-adult, cryptococcosis, toxoplasmosis, kidney-transplant-adult, liver-transplant-recipient, autoimmune-encephalitis, dementia-adult, leukaemia-lymphoma, viral-encephalitis. Sources (search summaries): PMC7678594 / PMC8739669 / Nature Rev Neurol 2021 reviews (HIV 50–80%; natalizumab PML-IRIS; death within ~9 months; survival depends on immune reversal; pembrolizumab 2 mg/kg every 4–6 weeks up to 3 doses (Cortese NEJM); virus-specific T cells); MSD Manual PML (CSF JCV PCR + imaging nearly pathognomonic; serology unhelpful; biopsy rarely; stop natalizumab + plasma exchange; ART increased 1-year survival 10% → 50%; IRIS considerations). MRI features and IRIS steroid use recalled, marked. Calculator: pmlcalc. */
registerPage({
id: "progressive-multifocal-leukoencephalopathy",
title: "Progressive multifocal leukoencephalopathy (PML)",
subtitle: "An opportunistic demyelinating brain infection caused by reactivation of JC polyomavirus in severely immunosuppressed people. Causes: HIV: 50–80% of cases (via search summary); Natalizumab (risk rises with JCV antibody index, treatment over 2 years and prior immunosuppressants); Rituximab, other biologics, haematological malignancy, transplant, chemotherapy (recalled); Clinical: subacute progressive multifocal deficits (hemiparesis, visual field loss, aphasia, ataxia, cognitive and behavioural change) without fever or headache, usually progressing to death within about 9 months untreated (via search summary). MRI: asymmetric subcortical white matter lesions (T2/FLAIR hyperintense, T1 hypointense) involving U-fibres, with no mass effect and usually no enhancement (enhancement in PML-IRIS) (recalled). Diagnosis: compatible MRI plus JC virus DNA on CSF PCR is nearly pathognomonic (via search summary). Serology does not help with diagnosis (the JCV index is used for natalizumab risk stratification). Brain biopsy is rarely needed. Management (via search summary): No established antiviral; survival depends on restoring immunity; HIV: start or optimise ART (1-year survival improved from 10% to 50%); watch for IRIS (corticosteroids for severe IRIS, recalled); Drug-associated: stop natalizumab or other immunomodulators; plasma exchange to remove natalizumab. PML-IRIS is common; Experimental: pembrolizumab or nivolumab (2 mg/kg every 4–6 weeks, up to 3 doses), virus-specific T cells; Rehabilitation and palliative care;",
age: "Adults (immunosuppressed)", specs: ["neuro","id"],
keywords: ["progressive multifocal leukoencephalopathy PML","JC virus polyomavirus","HIV PML ART","natalizumab PML JCV index","rituximab PML","subcortical white matter lesions no mass effect","CSF JC virus PCR","PML-IRIS corticosteroids","plasma exchange natalizumab","pembrolizumab PML","multifocal neurological deficits immunosuppressed","opportunistic brain infection"],
related: ["hiv-adult","ms-adult","cryptococcosis","toxoplasmosis","kidney-transplant-adult","liver-transplant-recipient","autoimmune-encephalitis","dementia-adult","leukaemia-lymphoma","viral-encephalitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Subacute progressive focal deficits (weakness, visual loss, aphasia, cognitive change) without fever in someone with advanced HIV or on natalizumab/rituximab suggests PML — MRI shows asymmetric subcortical white matter lesions without mass effect; confirm with CSF JC virus PCR, then restore immunity (ART, stop the biologic ± plasma exchange) and manage IRIS; there is no proven antiviral.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Virus</h4><p>JC polyoma.</p></div>
<div><h4>Who</h4><p>HIV, natalizumab.</p></div>
<div><h4>MRI</h4><p>White matter, no mass.</p></div>
<div><h4>Confirm</h4><p>CSF JCV PCR.</p></div>
<div><h4>Treat</h4><p>Restore immunity.</p></div>
<div><h4>Watch</h4><p>IRIS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PML will mostly be seen in people with late-diagnosed HIV — start ART promptly through the national HIV programme and send CSF for JC virus PCR via referral laboratories if MRI is suggestive ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>High mortality; prognosis tied to immune recovery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lytic infection of oligodendrocytes → demyelination.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of checkpoint inhibitors; IRIS steroids.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hemiparesis, hemianopia, aphasia, ataxia, cognitive decline; seizures sometimes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HIV encephalopathy, toxoplasmosis, CNS lymphoma, MS relapse, stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with gadolinium, CSF JCV PCR (repeat if negative), CD4, HIV viral load.</li></ul>
` },

{ id: "staging", title: "PML risk and action tool", html: `
<p>Tick features: the tool estimates likelihood and actions.</p>
<div class="calc" data-calc="pmlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immune reconstitution, IRIS management, supportive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dolutegravir")} (ART); ${dr("methylprednisolone")} (severe IRIS); pembrolizumab (experimental).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MS on natalizumab: JCV index monitoring, extended dosing.</li><li>Transplant: reduce immunosuppression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CD4 30, progressive hemiparesis, non-enhancing lesion", "CSF JCV PCR; start ART"],["MS on natalizumab, new cognitive change", "Stop drug, MRI, CSF, plasma exchange"],["Worsening after ART with enhancement", "PML-IRIS — consider steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, severe disability, IRIS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial MRI, CD4, viral load.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Immunosuppressed + progressive focal deficit", [F.s("MRI"), F.a, F.d("White matter, no mass effect?"), F.b([["Yes", F.e("CSF JCV PCR; restore immunity")], ["No", F.e("Toxo/lymphoma/stroke work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as stroke", "Delay", "MRI pattern"],["Single negative PCR excludes", "Missed", "Repeat/biopsy"],["Continuing natalizumab", "Progression", "Stop + PLEX"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Causative virus?", "JC polyomavirus.")}
${qa("Intern/MO", "Diagnostic test?", "CSF JCV PCR + MRI.")}
${qa("Specialist", "Main treatment?", "Restore immune function.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PML review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7678594/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual. PML (via search summary). <a href="https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/progressive-multifocal-leukoencephalopathy-pml" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Cortese I et al. Pembrolizumab for PML (NEJM 2019) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8739669/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, diagnosis, management", "<span class='warn'>Search summary</span>", "Reviews, MSD"],["MRI detail, IRIS steroids", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pmlcalc"]], "qc")}
` }
]
});
