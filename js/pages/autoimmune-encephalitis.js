/* Autoimmune encephalitis (AE) — anti-NMDAR (young women, ovarian teratoma; post-HSV), LGI1 (faciobrachial dystonic seizures,
   hyponatraemia), GAD65, paraneoplastic (Hu etc.); 2016 Graus "possible AE" entry criteria; exclude HSV first; MRI, CSF, EEG,
   serum + CSF antibodies; early immunotherapy (steroids, IVIG/PLEX) while waiting; tumour search; paediatric criteria.
   NEW page (batch N-79, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Encephalitis (Klein RS; Full Review Jul 2026): antibodies to neuronal membrane proteins (e.g. NMDAR)
     mimic viral encephalitis, incidence ~half of viral; anti-NMDAR first described in young women with ovarian teratoma, any age/sex;
     post-HSV anti-NMDAR causes decline weeks after HSV; MRI, CSF incl. HSV PCR; immunologic encephalitis treated immediately with
     glucocorticoids (prednisone/methylprednisolone) and plasma exchange or IVIG.
   - Orozco E, Valencia-Sanchez C, Britton J, Dubey D, Flanagan EP, Lopez-Chiriboga AS, et al. Autoimmune encephalitis criteria in
     clinical practice. Neurol Clin Pract 2023;13(3):e200151 (PMC10132262): 2016 possible AE = subacute onset (< 3 months) of working
     memory deficit, altered mental status or psychiatric symptoms + ≥ 1 of new focal CNS findings, new seizures, CSF pleocytosis,
     supportive MRI + reasonable exclusion; of 538 Mayo cases 67% met ≥ possible; supportive features — focal CNS 79%, seizures 78%,
     MRI 70%, CSF pleocytosis 44%; definite 61%, of whom 87% antibody-positive (LGI1 34%, NMDAR 16%, high-titre GAD65 12%); NMDAR,
     GFAP, NIF need CSF positivity; serum-only NMDAR or low GAD65 less specific; 34% of LGI1/GAD65/NMDAR seropositive did not meet
     possible criteria (LGI1/GAD65 often seizures only); psychiatric-only presentation uncommon (2.4%) and usually had focal signs;
     thyroid antibodies common and non-specific.
   - Cellucci T, Van Mater H, Graus F, Muscal E, Gallentine W, Klein-Gitelman MS, et al. Clinical approach to the diagnosis of autoimmune encephalitis in the pediatric
     patient. Neurol Neuroimmunol Neuroinflamm 2020;7(2):e663 (PMC7051207): children — acute/subacute (< 3 months) new neurological
     deficits, cognitive decline, regression, movement disorder, psychiatric symptoms, seizures; EEG rarely normal; delta brush low
     sensitivity; HSV and Japanese encephalitis can trigger anti-NMDAR; start therapy while awaiting antibodies if possible AE and
     impaired; caution with serum-only antibodies without neuroinflammation; features favouring AE over psychiatric illness —
     autonomic instability, dyskinesia, rapid psychosis despite treatment, seizures, EEG slowing, CSF pleocytosis/OCB, MRI changes. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "autoimmune-encephalitis",
title: "Autoimmune encephalitis (anti-NMDAR, LGI1 and others)",
subtitle: "Weeks of memory loss, confusion, new psychosis or seizures in a previously well person — exclude herpes simplex, then send serum AND CSF antibodies and start immunotherapy without waiting",
age: "Children and adults; anti-NMDAR often young women", specs: ["neuro", "psych", "medicine", "paeds"],
keywords: ["autoimmune encephalitis", "anti-NMDA receptor encephalitis", "NMDAR", "limbic encephalitis", "LGI1", "faciobrachial dystonic seizures", "CASPR2", "GAD65", "paraneoplastic encephalitis", "ovarian teratoma", "new onset psychosis seizures", "catatonia encephalitis", "orofacial dyskinesia", "seronegative autoimmune encephalitis", "post-HSV encephalitis", "Graus criteria"],
related: ["japanese-encephalitis", "meningitis-adult", "psychosis-adult", "delirium-adult", "epilepsy-adult", "ovarian-adult", "lambert-eaton"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>&lt; 3 months of memory loss, altered mind or psychiatric change + focal signs, seizures, CSF cells or MRI change ${r(2)}.</p></div>
<div><h4>First</h4><p>Exclude HSV (CSF PCR, aciclovir meanwhile) ${r(1)} ${LB.exp("ACV")}.</p></div>
<div><h4>Test</h4><p>Serum + CSF antibodies, MRI, EEG ${r(2)} ${r(3)}.</p></div>
<div><h4>Treat early</h4><p>Steroids + IVIG or plasma exchange; tumour search ${r(1)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Antibody panels go to India — send CSF and serum together and do not delay steroids/IVIG for results ${r(3)} ${LB.loc()}. Japanese encephalitis can trigger anti-NMDAR — consider it when recovery reverses ${r(3)} ${P("japanese-encephalitis", "JE")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Clues"], [
["Anti-NMDAR", "Psychosis, seizures, dyskinesia, autonomic instability, coma; teratoma; post-HSV " + r(1) + " " + r(3)],
["LGI1 limbic", "Older adults, memory loss, seizures (often isolated) " + r(2)],
["GAD65 (high titre)", "Seizures, limbic; often seizures only " + r(2)],
["Seronegative probable", "MRI + CSF supportive, no antibody " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Antibodies against neuronal surface receptors/channels alter synaptic function — often reversible with immunotherapy; intracellular-antigen (paraneoplastic) types are T-cell mediated and respond less ${r(1)} ${LB.exp("PATHO")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Serum-only antibody", "NMDAR/GFAP need CSF; low GAD65 non-specific " + r(2) + " " + r(3)],
["Seizure-only LGI1/GAD65", "May not meet possible AE criteria but still immune " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Memory loss, confusion, personality change, psychosis, catatonia ${r(2)}.</li>
<li>Seizures, focal deficits, abnormal movements, autonomic instability ${r(2)} ${r(3)}.</li>
<li>Children: neurological symptoms and movement disorder earlier ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["HSV/viral encephalitis", "CSF PCR " + r(1)],
["Bacterial meningitis", P("meningitis-adult", "Meningitis")],
["Primary psychosis", "No autonomic instability, dyskinesia, seizures, CSF/MRI change " + r(3) + " " + P("psychosis-adult", "Psychosis")],
["Delirium (metabolic, drugs)", P("delirium-adult", "Delirium")],
["Non-convulsive status", "EEG " + P("epilepsy-adult", "Epilepsy")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI brain (mesial temporal T2/FLAIR) ${r(2)}.</li>
<li>CSF: cells, protein, OCB, HSV PCR ${r(1)} ${r(2)}.</li>
<li>Antibodies in serum AND CSF ${r(2)} ${r(3)}.</li>
<li>EEG (delta brush in NMDAR) ${r(3)}.</li>
<li>Tumour search: pelvic imaging for teratoma (NMDAR), chest CT ${r(1)} ${LB.exp("TUMOUR")}.</li>
<li>Sodium (low in LGI1) ${LB.exp("NA")}.</li>
</ul>
` },

{ id: "staging", title: "Possible autoimmune encephalitis checker", html: `<div class="calc" data-calc="aecrit"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Start immunotherapy once possible AE and HSV excluded: IV ${dr("methylprednisolone")} plus ${dr("ivig")} or plasma exchange ${r(1)} ${r(3)}.</li>
<li>Remove tumour (teratoma) ${r(1)} ${LB.exp("TUMOUR")}.</li>
<li>Second-line (rituximab, ${dr("cyclophosphamide")}) if no response ${LB.exp("2L")}.</li>
<li>Seizure control, ICU for autonomic instability/coma ${LB.exp("ICU")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("methylprednisolone"), "First-line " + r(1)],
[dr("ivig"), "First-line " + r(1)],
[dr("cyclophosphamide"), "Second-line " + LB.exp("2L")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> paediatric criteria; treat while awaiting results if impaired ${r(3)}.</li>
<li><b>After HSV encephalitis:</b> new decline weeks later — anti-NMDAR ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 24, new psychosis, then seizures and lip-smacking dyskinesia", "Anti-NMDAR — CSF antibody, pelvic imaging " + r(1)],
["Man, 65, brief arm-face jerks many times a day, memory slipping", "LGI1 — antibody, immunotherapy " + r(2) + " " + LB.exp("FBDS")],
["Child relapses 4 weeks after HSV", "Post-HSV NMDAR " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Status epilepticus, autonomic crises, prolonged ICU, cognitive sequelae, relapse ${LB.exp("COMP")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Neurocognitive testing; repeat tumour screening if paraneoplastic risk ${r(3)} ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Subacute encephalopathy", [F.s("MRI, CSF (HSV PCR), EEG"), F.a, F.d("Possible AE?"), F.a, F.b([["Yes", F.s("Serum + CSF Ab; steroids + IVIG")], ["No", F.s("Other cause")]]), F.a, F.e("Tumour search; 2nd line if no response")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Admitting as primary psychosis", "Delayed immunotherapy", "Look for autonomic/dyskinesia/seizures " + r(3)],
["Serum-only NMDAR testing", "False negatives/positives", "Test CSF " + r(2)],
["Waiting for antibody report", "Worse outcome", "Treat early " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Tumour with anti-NMDAR?", "Ovarian teratoma.")}
${qa("Intern/MO", "Time window in criteria?", "Subacute onset < 3 months.")}
${qa("Registrar", "Commonest antibody in Mayo definite AE?", "LGI1.")}
${qa("Specialist", "Which antibodies need CSF positivity?", "NMDAR, GFAP, NIF.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Encephalitis. Klein RS. Jul 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Orozco E, Valencia-Sanchez C, Britton J, Dubey D, Flanagan EP, Lopez-Chiriboga AS, et al. Autoimmune encephalitis criteria in clinical practice. Neurol Clin Pract 2023;13(3):e200151. <a href="https://europepmc.org/article/PMC/PMC10132262" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Cellucci T, Van Mater H, Graus F, Muscal E, Gallentine W, Klein-Gitelman MS, et al. Clinical approach to the diagnosis of autoimmune encephalitis in the pediatric patient. Neurol Neuroimmunol Neuroinflamm 2020;7(2):e663. <a href="https://europepmc.org/article/PMC/PMC7051207" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck encephalitis", "<span class='pass'>Read</span>", "Jul 2026"],
["Orozco 2023; Cellucci 2020", "<span class='pass'>Read</span>", "Criteria, antibodies"],
["Second-line drugs, tumour imaging, ICU, aciclovir", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
