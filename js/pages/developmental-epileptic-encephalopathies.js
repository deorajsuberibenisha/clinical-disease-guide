/* Developmental and epileptic encephalopathies (Dravet, Lennox-Gastaut) — NEW (batch N-201, 22 Dec 2026). Related: infspasm-child, epilepsy-child, statusep-child, febsz-child, devdelay-child, neurocutaneous-syndromes, childhood-absence-epilepsy, palliative-child, neuromuscular-child, epilepsy-adult. Sources (search summaries): DEE reviews (Glasgow eprints 303223 Sills; PMC pmid 38962968; PMC8927048; PMC10582139; CNS Drugs 2022 s40263-022-00898-1; PMC10094968; PMC9471196; PubMed 32165031 Dravet current management; PubMed 32079034 changing landscape): DEEs = rare neurodevelopmental disorders with early-onset often intractable seizures and delay/regression; Dravet SCN1A ~80–90%; stiripentol (EU 2007, US 2018), cannabidiol (2018/2019), fenfluramine (2020) approved for Dravet; fenfluramine also for LGS (EU, UK, Japan, US ≥ 2 y); valproate and clobazam initial, escalation stiripentol/CBD/fenfluramine; NMA fenfluramine &gt; stiripentol &gt; CBD for ≥ 50% reduction, CBD fewest adverse events; sodium channel blockers (carbamazepine, oxcarbazepine, lamotrigine, phenytoin) aggravate Dravet; avoid vigabatrin; no valvulopathy at low-dose fenfluramine. ILAE 2022 syndrome classification, LGS features, rufinamide, ketogenic diet, VNS, callosotomy, SUDEP, rescue buccal midazolam recalled, marked. Calculator: deecheck. */
registerPage({
id: "developmental-epileptic-encephalopathies",
title: "Developmental and epileptic encephalopathies (Dravet, Lennox-Gastaut)",
subtitle: "Developmental and epileptic encephalopathies (DEEs) are rare early-onset epilepsies in which frequent, often drug-resistant seizures and epileptiform activity add to underlying developmental impairment, causing delay or regression. Key syndromes are infantile epileptic spasms syndrome (covered elsewhere), Dravet syndrome and Lennox-Gastaut syndrome (LGS). Dravet (SCN1A variants in 80–90%) starts in the first year with prolonged febrile and hemiclonic seizures, then myoclonic and other seizures, and developmental slowing. LGS (from age 1–8) has multiple seizure types, including tonic seizures in sleep and drop attacks, slow spike-wave (< 2.5 Hz) on EEG and intellectual disability. Treatment: valproate and clobazam first. Add stiripentol, cannabidiol or fenfluramine in Dravet (fenfluramine and cannabidiol also in LGS, with rufinamide). Avoid sodium-channel blockers in Dravet. Ketogenic diet, vagus nerve stimulation and corpus callosotomy (drop attacks) are options. Give rescue plans for prolonged seizures, a SUDEP discussion and multidisciplinary support.",
age: "Infants and children (persisting into adulthood)", specs: ["neuro","paeds"],
keywords: ["developmental and epileptic encephalopathy","Dravet syndrome","Lennox-Gastaut syndrome","SCN1A","drug-resistant epilepsy child","fenfluramine","cannabidiol epilepsy","stiripentol","clobazam","drop attacks","slow spike-wave","ketogenic diet","SUDEP"],
related: ["infspasm-child","epilepsy-child","statusep-child","febsz-child","devdelay-child","neurocutaneous-syndromes","childhood-absence-epilepsy","palliative-child","neuromuscular-child","epilepsy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dravet: SCN1A in ~80–90%;${r(1)} valproate + clobazam first, then stiripentol, cannabidiol or fenfluramine;${r(2,3)} sodium-channel blockers aggravate Dravet.${r(3)}</p>
<div class="glance">
<div><h4>Dravet</h4><p>Febrile status, infancy.</p></div>
<div><h4>LGS</h4><p>Drops, tonic in sleep.</p></div>
<div><h4>EEG (LGS)</h4><p>&lt; 2.5 Hz SSW.</p></div>
<div><h4>Start</h4><p>Valproate, clobazam.</p></div>
<div><h4>Add</h4><p>Fenfluramine, CBD.</p></div>
<div><h4>Avoid</h4><p>Na-channel blockers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Genetic testing and newer drugs (stiripentol, fenfluramine, cannabidiol) require referral abroad; valproate, clobazam/clonazepam, levetiracetam and topiramate are the practical options ${LB.loc()}. Give families buccal/rectal benzodiazepine rescue plans ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Dravet ~1 in 15,000–20,000; LGS ~1–2% of childhood epilepsy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dravet: loss-of-function SCN1A impairs inhibitory interneurons (hence Na-blockers worsen). LGS: diverse structural, genetic, metabolic causes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of add-on drugs; cannabidiol formulations.${r(2,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dravet: prolonged febrile hemiclonic seizures from 6 months, later myoclonic, absence, focal; heat-sensitive; plateau of development, ataxia. LGS: tonic, atonic, atypical absence, injuries from drops, intellectual disability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Febrile seizures (simple), GEFS+, Doose (myoclonic-atonic) syndrome, CDKL5, PCDH19, metabolic disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EEG (sleep); MRI brain; epilepsy gene panel; metabolic screen where indicated.</li></ul>
` },

{ id: "staging", title: "DEE tool", html: `
<p>Tick features: the tool suggests syndrome and treatment cautions.</p>
<div class="calc" data-calc="deecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dravet: valproate + clobazam; then stiripentol/fenfluramine/cannabidiol.${r(2,3)}</li><li>LGS: valproate; add clobazam, lamotrigine, rufinamide, cannabidiol, fenfluramine.</li><li>Avoid sodium-channel blockers and vigabatrin in Dravet.${r(3)}</li><li>Ketogenic diet, VNS, callosotomy for drops.</li><li>Rescue plan; fever control; SUDEP counselling; therapies, school support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("valproate")}; ${dr("levetiracetam")}; ${dr("midazolam")}; ${dr("lamotrigine")} (LGS only); clobazam, stiripentol, fenfluramine, cannabidiol, rufinamide, topiramate (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults with DEE: transition care, comorbidities.</li><li>Valproate with stiripentol: monitor LFT/appetite.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant with 3rd prolonged febrile seizure", "Consider Dravet; SCN1A test"],["Dravet on carbamazepine, worse", "Withdraw"],["Daily drop attacks with injuries", "Helmet; callosotomy referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Status epilepticus, SUDEP, injuries, intellectual disability, behaviour problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist epilepsy team, echo on fenfluramine.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Early drug-resistant epilepsy with delay", [F.s("EEG, MRI, genetics"), F.a, F.d("Syndrome?"), F.b([["Dravet", F.e("VPA + clobazam → stiripentol/FFA/CBD")], ["LGS", F.e("VPA → clobazam/rufinamide/CBD/FFA")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lamotrigine/carbamazepine in Dravet", "Worse seizures", "Genetic diagnosis"],["No rescue plan", "Prolonged status", "Written plan"],["Ignoring SUDEP", "Uninformed families", "Discuss"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene in Dravet?", "SCN1A.")}
${qa("Intern/MO", "Drugs to avoid in Dravet?", "Sodium-channel blockers.")}
${qa("Specialist", "LGS EEG?", "Slow spike-wave &lt; 2.5 Hz; paroxysmal fast activity in sleep.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sills GJ. DEE review (Glasgow) (via search summary). <a href="https://eprints.gla.ac.uk/303223/1/303223.pdf" target="_blank" rel="noopener">Glasgow</a></li>
<li id="ref-2">Dravet syndrome management (CNS Drugs 2022) (via search summary). <a href="https://link.springer.com/doi/10.1007/s40263-022-00898-1" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Dravet syndrome: review of current management (PubMed 32165031) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32165031/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-4">Network meta-analysis DEE drugs (PMC10582139) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10582139" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SCN1A, drug pathway, Na-blocker avoidance, approvals", "<span class='warn'>Search summary</span>", "Reviews"],["LGS features, surgery, diet", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "deecheck"]], "qc")}
` }
]
});
