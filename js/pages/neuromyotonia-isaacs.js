/* Neuromyotonia (Isaacs syndrome) and cramp–fasciculation syndrome — NEW (batch N-297, 22 Dec 2026). Related: stiff-person-syndrome, thymoma, myasthenia-adult, paraneoplastic-syndromes, autoimmune-encephalitis, mnd-adult, nocturnal-leg-cramps, nerve-conduction-emg, lambert-eaton, multifocal-motor-neuropathy. Sources: no search run this batch — recalled from Sawlani K, Katirji B (peripheral nerve hyperexcitability syndromes review, 2017), Irani SR et al. (CASPR2/LGI1 antibodies, Morvan syndrome, Brain 2012), Hart IK et al. (Brain 2002 phenotypes of acquired neuromyotonia), marked. Calculator: nmtcalc. */
registerPage({
id: "neuromyotonia-isaacs",
title: "Neuromyotonia (Isaacs syndrome) and cramp–fasciculation syndrome",
subtitle: "Peripheral nerve hyperexcitability (recalled; reviews by Vincent A, Irani SR; Sawlani & Katirji): continuous muscle fibre activity from motor axons, producing muscle stiffness, cramps, myokymia (visible undulating rippling), fasciculations, pseudomyotonia (slow relaxation), hyperhidrosis and weight loss. Morvan syndrome: neuromyotonia plus encephalopathy, insomnia, hallucinations and dysautonomia; Cramp–fasciculation syndrome: a milder benign end of the spectrum; Cause: often autoimmune, with antibodies to the VGKC complex (CASPR2 more than LGI1). It is associated with thymoma (check CT chest), myasthenia gravis, lung cancer and lymphoma. Also hereditary forms, toxins (gold, oxaliplatin) and radiation. Diagnosis: EMG shows myokymic and neuromyotonic discharges (high-frequency doublets and multiplets; spontaneous discharges persisting during sleep and anaesthesia but abolished by curare). Also CASPR2/LGI1 antibodies, CT chest for thymoma, AChR antibodies, CK, and exclusion of MND. Treatment: Symptomatic: carbamazepine, phenytoin, gabapentin, pregabalin, mexiletine; Immunotherapy for antibody-positive or severe disease: IVIG, plasma exchange, steroids, azathioprine, rituximab; Treat thymoma or tumour; Morvan syndrome: aggressive immunotherapy;",
age: "Adults (any age)", specs: ["neuro"],
keywords: ["neuromyotonia Isaacs syndrome","peripheral nerve hyperexcitability","myokymia continuous muscle activity","cramp fasciculation syndrome","CASPR2 VGKC antibodies","Morvan syndrome insomnia encephalopathy","thymoma neuromyotonia","neuromyotonic discharges EMG doublets","pseudomyotonia stiffness hyperhidrosis","carbamazepine phenytoin cramps","benign fasciculations vs MND","oxaliplatin neuromyotonia"],
related: ["stiff-person-syndrome","thymoma","myasthenia-adult","paraneoplastic-syndromes","autoimmune-encephalitis","mnd-adult","nocturnal-leg-cramps","nerve-conduction-emg","lambert-eaton","multifocal-motor-neuropathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent cramps, muscle stiffness, visible rippling (myokymia), fasciculations and sweating suggest peripheral nerve hyperexcitability (Isaacs syndrome) — confirm neuromyotonic discharges on EMG, test CASPR2/LGI1 antibodies and image the chest for thymoma, treat symptoms with carbamazepine or similar, give immunotherapy for antibody-positive disease, and recognise Morvan syndrome (added insomnia, confusion, dysautonomia) as an emergency.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Myokymia.</p></div>
<div><h4>Antibody</h4><p>CASPR2.</p></div>
<div><h4>Tumour</h4><p>Thymoma.</p></div>
<div><h4>EMG</h4><p>Doublets/multiplets.</p></div>
<div><h4>Symptoms</h4><p>Carbamazepine.</p></div>
<div><h4>Severe</h4><p>Immunotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, EMG is available at JDWNRH; antibody testing requires referral abroad — a CT chest for thymoma and a trial of carbamazepine can proceed locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, treatable; often paraneoplastic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antibodies reduce potassium channel function at juxtaparanodes → repetitive firing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibody significance in seronegative cases.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cramps, stiffness, myokymia, fasciculations, hyperhidrosis, paraesthesia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>MND, stiff person syndrome, myotonia, benign fasciculations, tetany.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EMG, CASPR2/LGI1, AChR antibodies, CT chest, CK, electrolytes (Ca, Mg).</li></ul>
` },

{ id: "staging", title: "Nerve hyperexcitability tool", html: `
<p>Tick features: the tool suggests diagnosis and work-up.</p>
<div class="calc" data-calc="nmtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic, immunotherapy, tumour treatment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("carbamazepine")}; ${dr("gabapentin")}; ${dr("ivig")}; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Myasthenia + thymoma: overlapping autoimmunity.</li><li>Chemotherapy: oxaliplatin-induced, usually transient.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fasciculations, cramps, normal strength", "Cramp–fasciculation syndrome; reassure; EMG"],["Myokymia + insomnia + confusion", "Morvan — urgent immunotherapy, thymoma search"],["Worried about MND", "EMG: no denervation, normal strength"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, weight loss, Morvan dysautonomia (arrhythmia).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology; tumour surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cramps + stiffness + myokymia", [F.s("EMG"), F.a, F.d("Neuromyotonic discharges?"), F.b([["Yes", F.e("CASPR2/LGI1, CT chest; treat")], ["No", F.e("Benign fasciculation/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No thymoma search", "Missed tumour", "CT chest"],["Labelled MND", "Distress", "EMG pattern"],["Missing Morvan", "Death", "Ask about sleep/cognition"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Visible muscle rippling?", "Myokymia.")}
${qa("Intern/MO", "Associated tumour?", "Thymoma.")}
${qa("Specialist", "Antibody most associated?", "CASPR2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sawlani K, Katirji B. Peripheral nerve hyperexcitability (2017) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Irani SR et al. Morvan syndrome (Brain 2012) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Hart IK et al. Acquired neuromyotonia (Brain 2002) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "nmtcalc"]], "qc")}
` }
]
});
