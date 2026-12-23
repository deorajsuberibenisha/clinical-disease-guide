/* Viral encephalitis (HSV, VZV and other causes) — NEW (batch N-201, 22 Dec 2026). Related: meningitis-adult, meningitis-child, japanese-encephalitis, autoimmune-encephalitis, rabies-adult, delirium-adult, epilepsy-adult, statusep-child, hiv-adult, coma-adult. Sources (search summaries): Tunkel AR, et al. The management of encephalitis: IDSA clinical practice guidelines (Clin Infect Dis 2008;47:303): aciclovir in all suspected encephalitis pending studies; HSV PCR on all CSF (A-III); MRI most sensitive imaging (A-I); EEG rarely etiological but detects non-convulsive seizures. NHS Fife viral encephalitis guidance (Right Decisions): IV aciclovir 10 mg/kg 8-hourly, 21 days if HSV/VZV confirmed or MRI/EEG evidence. Reviews (PMC6303463; PMC3271160; PubMed 15761675; Drugs 2013; Antivir Ther IMP2129; RCH Melbourne; AMBOSS): empiric aciclovir 30 mg/kg/day; HSV PCR sensitivity/specificity &gt; 95%, early false negatives; repeat PCR 3–7 days / second LP compulsory if negative. ABN/BIA 2012 adult guideline (LP within 6 h, aciclovir within 6 h of admission), International Encephalitis Consortium criteria, mortality, JE vector/vaccine, renal dosing, sequelae recalled, marked. Calculator: enccheck. */
registerPage({
id: "viral-encephalitis",
title: "Viral encephalitis (HSV, VZV and other causes)",
subtitle: "Encephalitis is brain inflammation causing altered mental state (≥ 24 h) with fever, seizures, focal signs, CSF pleocytosis or MRI/EEG changes. Herpes simplex virus is the commonest treatable sporadic cause and is fatal in about 70% if untreated. Other causes include VZV, enteroviruses, Japanese encephalitis (endemic in South Asia, including southern Bhutan), dengue, rabies, HIV and CMV in immunosuppression, and autoimmune encephalitis (anti-NMDAR). IDSA advises starting IV aciclovir (10 mg/kg 8-hourly, adjusted for renal function) in every suspected case pending results. Send CSF HSV PCR in all patients and repeat it at 3–7 days if negative and suspicion persists. MRI is the most sensitive imaging, and EEG detects non-convulsive seizures. Treat confirmed HSV or VZV encephalitis for 14–21 days. Supportive care covers seizure control, ICP management, sodium balance and airway protection. Plan rehabilitation, because many survivors have memory, behaviour and epilepsy sequelae.",
age: "All ages", specs: ["neuro","id","medicine","paeds"],
keywords: ["viral encephalitis","herpes simplex encephalitis","HSV encephalitis","aciclovir encephalitis","CSF HSV PCR","temporal lobe MRI","VZV encephalitis","Japanese encephalitis","enterovirus encephalitis","altered mental status fever","encephalitis lumbar puncture","post-encephalitic epilepsy"],
related: ["meningitis-adult","meningitis-child","japanese-encephalitis","autoimmune-encephalitis","rabies-adult","delirium-adult","epilepsy-adult","statusep-child","hiv-adult","coma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start aciclovir in all suspected encephalitis pending results;${r(1)} HSV PCR on all CSF, repeat at 3–7 days if negative;${r(1,3)} MRI most sensitive; EEG for non-convulsive seizures.${r(1)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Fever, confusion, seizure.</p></div>
<div><h4>Commonest</h4><p>HSV.</p></div>
<div><h4>Drug</h4><p>Aciclovir now.</p></div>
<div><h4>LP</h4><p>HSV PCR.</p></div>
<div><h4>MRI</h4><p>Temporal lobes.</p></div>
<div><h4>Endemic</h4><p>JE.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Japanese encephalitis occurs in southern districts (Samtse, Sarpang, Samdrup Jongkhar) during monsoon; HSV PCR and JE IgM are sent to the Royal Centre for Disease Control ${LB.loc()}. Start IV aciclovir before transfer — do not wait for MRI ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~5–10/100,000; HSV causes ~20–50% of identified viral cases in high-income settings ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HSV reactivation spreads along olfactory/trigeminal pathways to temporal and frontal lobes causing haemorrhagic necrosis; post-HSV anti-NMDAR encephalitis can follow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment duration (14 vs 21 days); repeat LP timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, headache, confusion, personality/behaviour change, aphasia, seizures, focal deficits, reduced consciousness; acute flaccid paralysis in JE/enterovirus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacterial meningitis, cerebral malaria, autoimmune encephalitis, septic encephalopathy, toxic/metabolic, stroke, abscess, TB meningitis, NCSE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LP (after CT if indicated): opening pressure, cells, protein, glucose, HSV/VZV/enterovirus PCR, JE IgM.${r(1)}</li><li>MRI brain; EEG.</li><li>Bloods: HIV, cultures, malaria test, dengue, sodium.</li><li>Autoimmune antibodies if negative work-up.</li></ul>
` },

{ id: "staging", title: "Encephalitis check", html: `
<p>Tick features: the tool supports diagnosis and actions.</p>
<div class="calc" data-calc="enccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV aciclovir 10 mg/kg 8-hourly within hours (renal adjustment, hydration).${r(1,2)}</li><li>Continue 14–21 days if HSV/VZV; stop only if PCR negative ×2 and alternative diagnosis or normal MRI.${r(2,3)}</li><li>Seizures: levetiracetam/benzodiazepines; ICP measures; ICU if GCS ≤ 8.</li><li>Add ceftriaxone ± ampicillin if bacterial meningitis possible.</li><li>Rehabilitation, neuropsychology.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")}; ${dr("ceftriaxone")}; ${dr("levetiracetam")}; ${dr("lorazepam")}; ${dr("mannitol")}; ${dr("dexamethasone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: aciclovir 20 mg/kg 8-hourly 21 days.</li><li>Immunocompromised: CMV (ganciclovir), HHV-6.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Confused febrile man, CT normal, LP delayed", "Start aciclovir now"],["HSV PCR negative day 1, temporal MRI change", "Continue; repeat LP"],["Relapse weeks after HSV encephalitis", "Check NMDAR antibodies"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, epilepsy, memory loss, behaviour change, SIADH, aciclovir nephrotoxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology, cognitive assessment, seizure review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + altered mental state", [F.s("Aciclovir + antibiotics now"), F.a, F.d("CSF/MRI"), F.b([["HSV/VZV +", F.e("Aciclovir 14–21 days")], ["Negative", F.e("Repeat PCR; consider autoimmune/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for LP/MRI", "Mortality rises", "Empiric aciclovir"],["Stopping after one negative PCR", "False negative early", "Repeat PCR"],["Ignoring sodium", "SIADH seizures", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest sporadic cause?", "HSV-1.")}
${qa("Intern/MO", "Empiric drug?", "IV aciclovir 10 mg/kg 8-hourly.")}
${qa("Specialist", "Most sensitive imaging?", "MRI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tunkel AR, et al. IDSA encephalitis guideline (CID 2008) (via search summary). <a href="https://academic.oup.com/cid/article/47/3/303/344079" target="_blank" rel="noopener">CID</a></li>
<li id="ref-2">NHS Fife. Viral encephalitis (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/antimicrobial-prescribing-nhs-fife/hospital-guidance/central-nervous-system/viral-encephalitis/" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-3">Encephalitis review (PMC6303463) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6303463" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Empiric aciclovir, PCR, MRI/EEG, dose, repeat PCR", "<span class='warn'>Search summary</span>", "IDSA/NHS/reviews"],["ABN timing, neonatal dose", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "enccheck"]], "qc")}
` }
]
});
