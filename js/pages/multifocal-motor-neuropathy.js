/* Multifocal motor neuropathy (MMN) — NEW (batch N-297, 22 Dec 2026). Related: cidp, mnd-adult, nerve-conduction-emg, gbs-adult, neuropathy-adult, radial-peroneal-nerve-palsy, brachial-plexopathy, ulnar-neuropathy-cubital, charcot-marie-tooth, nocturnal-leg-cramps. Sources (search summaries): EFNS/PNS 2010 MMN guideline (clinical core + exclusion criteria; definite/probable CB in ≥ 1 nerve; supportive anti-GM1, MRI, CSF, treatment response; IVIg 2 g/kg first line level A; corticosteroids not recommended); Rajabally 2025 UK MMN survey (J Peripher Nerv Syst; anti-GM1 30–50%; EAN/PNS update planned 2025–2026); PMC11235749 Italian study (anti-GM1 and ultrasound highest sensitivity); PMC3983019 review. Demographics, maintenance intervals, refractory options recalled, marked. Calculator: mmncalc. */
registerPage({
id: "multifocal-motor-neuropathy",
title: "Multifocal motor neuropathy (MMN)",
subtitle: "A rare immune-mediated, purely motor neuropathy that causes slowly progressive asymmetric weakness, mostly of the distal arm in the distribution of individual nerves (wrist drop, finger weakness). It has cramps and fasciculations but no sensory loss, and is more common in men aged 20–50 (recalled). It is a key treatable mimic of motor neurone disease. Diagnosis follows the EFNS/PNS 2010 criteria (via search summary); an EAN/PNS update is pending: Clinical core: slowly progressive or stepwise asymmetric limb weakness in at least 2 nerves; no objective sensory abnormality. Exclusions: upper motor neurone signs, bulbar involvement, marked sensory loss; Electrodiagnostic: definite or probable motor conduction block outside common entrapment sites in at least one nerve, with normal sensory conduction across the same segment; Supportive: IgM anti-GM1 antibodies (30–50%); nerve ultrasound or brachial plexus MRI showing nerve enlargement; raised CSF protein (usually under 1 g/L); objective response to IVIG; Treatment (via search summary): IVIG 2 g/kg over 2–5 days is first line (EFNS/PNS level A), followed by maintenance infusions every 2–6 weeks titrated to response (IVIG or SCIG); Corticosteroids are NOT recommended (they may worsen MMN), and neither is plasma exchange (recalled); Refractory disease: specialist options (cyclophosphamide, rituximab and complement inhibitors under trial, recalled); Physiotherapy and splints (wrist drop); Untreated, axonal loss causes permanent weakness, so diagnose early.",
age: "Adults (20–50 years, male predominance)", specs: ["neuro"],
keywords: ["multifocal motor neuropathy MMN","conduction block motor nerve","anti-GM1 IgM antibodies","asymmetric distal arm weakness no sensory loss","motor neurone disease mimic treatable","IVIG 2 g/kg maintenance","steroids worsen MMN","EFNS PNS criteria 2010","wrist drop finger drop fasciculations cramps","nerve ultrasound enlargement brachial plexus MRI","subcutaneous immunoglobulin","lower motor neurone weakness young man"],
related: ["cidp","mnd-adult","nerve-conduction-emg","gbs-adult","neuropathy-adult","radial-peroneal-nerve-palsy","brachial-plexopathy","ulnar-neuropathy-cubital","charcot-marie-tooth","nocturnal-leg-cramps"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A man in his 30s–40s with slowly progressive, asymmetric, purely motor weakness of the hand or wrist in individual nerve distributions, with fasciculations but no sensory loss or upper motor neurone signs, may have multifocal motor neuropathy — not MND; look for motor conduction block, anti-GM1 IgM and nerve enlargement on ultrasound, and treat with IVIG (never steroids) before axonal loss becomes permanent.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Weakness</h4><p>Asymmetric, distal arm.</p></div>
<div><h4>Sensory</h4><p>Spared.</p></div>
<div><h4>NCS</h4><p>Conduction block.</p></div>
<div><h4>Antibody</h4><p>Anti-GM1 IgM.</p></div>
<div><h4>Treat</h4><p>IVIG.</p></div>
<div><h4>Avoid</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any young adult labelled as motor neurone disease with lower motor neurone signs only should have nerve conduction studies at JDWNRH looking for conduction block — IVIG is costly and must be arranged through the referral system, but MMN is treatable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 per 100,000), treatable motor neuropathy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgM anti-GM1 antibodies activate complement at nodes of Ranvier → conduction block → axonal loss.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of CSF/MRI; maintenance dosing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wrist/finger drop, grip weakness, cramps, fasciculations, cold worsening; reflexes reduced or normal.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>MND (progressive muscular atrophy), CIDP (Lewis–Sumner), entrapment neuropathy, HNPP, cervical radiculopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NCS/EMG with conduction block search, anti-GM1 IgM, nerve ultrasound, MRI brachial plexus, CSF protein.</li></ul>
` },

{ id: "staging", title: "MMN criteria tool", html: `
<p>Tick features: the tool checks EFNS/PNS elements.</p>
<div class="calc" data-calc="mmncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IVIG induction and maintenance; physiotherapy.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")}; avoid ${dr("prednisolone")} (may worsen).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: IVIG safe.</li><li>IgA deficiency: IgA-depleted IVIG.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'MND' with LMN signs only, 10 years slow", "NCS for conduction block; anti-GM1"],["Worsened on prednisolone", "Typical — stop; IVIG"],["IVIG dependence", "Titrate interval; consider SCIG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent axonal weakness; IVIG reactions, thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Grip dynamometry and MRC scores to titrate IVIG.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Asymmetric motor weakness, no sensory loss", [F.s("UMN/bulbar signs?"), F.a, F.d("Conduction block on NCS?"), F.b([["Yes", F.e("MMN — IVIG trial")], ["No", F.e("Consider MND, radiculopathy; repeat studies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as MND", "Missed treatable disease", "Look for conduction block"],["Steroids", "Worsening", "Use IVIG"],["Delay", "Axonal loss", "Treat early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which modality spared in MMN?", "Sensation.")}
${qa("Intern/MO", "Key NCS finding?", "Motor conduction block.")}
${qa("Specialist", "First-line treatment?", "IVIG 2 g/kg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EFNS/PNS. MMN guideline 2010 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3983019/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Rajabally YA et al. MMN in the UK (J Peripher Nerv Syst 2025) (via search summary). <a href="https://eprints.whiterose.ac.uk/id/eprint/225495/" target="_blank" rel="noopener">White Rose</a></li>
<li id="ref-3">MMN diagnostic yield study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11235749/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, antibodies, IVIG", "<span class='warn'>Search summary</span>", "EFNS/PNS, UK survey"],["Demographics, refractory options", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mmncalc"]], "qc")}
` }
]
});
