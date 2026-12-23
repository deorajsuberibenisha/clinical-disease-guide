/* Adverse events following immunisation (AEFI) — NEW (batch N-283, 22 Dec 2026). Related: immunisation-schedule, vaccine-hesitancy, anaphylaxis-child, anaphylaxis-adult, adult-immunisation, febsz-child, intuss-child, primary-immunodeficiency, gbs-adult, outbreak-notifiable. Sources (search summaries): WHO Causality assessment of an adverse event following immunization: user manual for the revised WHO classification, 2nd ed (2018; updated 2019; first 2013): systematic standardised process for individual serious AEFIs with eligibility step, checklist and decision algorithm; broader consideration of stress responses (immunisation anxiety-related); clearer guidance on unclassifiable cases; critique (Puliyel 2018, F1000Research) noted. Category names, reaction list, frequencies, observation time and contraindications recalled, marked. Calculator: aeficalc. */
registerPage({
id: "aefi",
title: "Adverse events following immunisation (AEFI)",
subtitle: "Any untoward medical occurrence after immunisation that does not necessarily have a causal relationship with the vaccine. Recognising, managing, reporting and investigating AEFIs maintains vaccine safety and public trust. Common minor reactions (expected, self-limiting): local pain, swelling and redness; fever; irritability; malaise; myalgia. Usually within 1–2 days. BCG causes a papule or ulcer then scar over weeks; BCG lymphadenitis or abscess can occur. Serious or rare reactions (recalled): Anaphylaxis (about 1 per million doses): onset usually within 15–30 minutes, so observe for 15 minutes after vaccination (30 minutes if there is a history of allergy). Treat with IM adrenaline; Febrile seizures (e.g. MMR at 7–10 days; combined MMRV higher); Hypotonic–hyporesponsive episode (whole-cell pertussis); Intussusception (rotavirus, small risk, mainly after the first dose); Thrombocytopenia (MMR, about 1 in 30,000), vaccine-associated paralytic polio (OPV, very rare), disseminated BCG in immunodeficiency; Guillain–Barré syndrome (some influenza vaccines, very rare); myocarditis (mRNA COVID-19 vaccines, young males); thrombosis with thrombocytopenia (adenoviral-vector COVID-19 vaccines); Syncope and immunisation stress-related responses (adolescents): seat or lie down for vaccination; WHO causality assessment (2018 manual, second edition, search summary): a systematic checklist and decision algorithm for serious AEFIs. Categories: consistent causal association (vaccine product-related, vaccine quality defect-related, immunisation error-related, or immunisation anxiety-related); indeterminate; inconsistent (coincidental); unclassifiable (insufficient information). Actions: Treat the patient (anaphylaxis kit at every vaccination site); Report serious AEFIs, clusters, and events causing community concern to the national immunisation programme or pharmacovigilance centre promptly. Investigate serious events and clusters (vaccine, cold chain, handling and injection technique errors); Communicate honestly with families and the community; most events are coincidental or minor; True contraindications are few: anaphylaxis to a previous dose or component; live vaccines in severe immunodeficiency or pregnancy. Most minor reactions are not reasons to stop vaccinating;",
age: "All ages", specs: ["ph","paeds","id"],
keywords: ["adverse events following immunisation AEFI","vaccine side effects","vaccine anaphylaxis observe 15 minutes","WHO AEFI causality assessment 2018","immunisation error related reaction","immunisation stress related response syncope","febrile seizure MMR","intussusception rotavirus","BCG lymphadenitis abscess","vaccine pharmacovigilance reporting","contraindications to vaccination","myocarditis mRNA vaccine"],
related: ["immunisation-schedule","vaccine-hesitancy","anaphylaxis-child","anaphylaxis-adult","adult-immunisation","febsz-child","intuss-child","primary-immunodeficiency","gbs-adult","outbreak-notifiable"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most reactions after vaccines are minor (pain, swelling, fever) — reassure and treat symptomatically; observe 15 minutes after vaccination (anaphylaxis kit and IM adrenaline ready), seat adolescents to prevent syncope, recognise rare serious events (anaphylaxis, febrile seizures, intussusception, ITP, BCG complications), report serious events and clusters to the national programme for WHO causality assessment, and keep communicating honestly to protect trust in vaccination.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mostly</h4><p>Minor.</p></div>
<div><h4>Observe</h4><p>15 min.</p></div>
<div><h4>Anaphylaxis</h4><p>IM adrenaline.</p></div>
<div><h4>Report</h4><p>Serious/clusters.</p></div>
<div><h4>Assess</h4><p>WHO algorithm.</p></div>
<div><h4>Trust</h4><p>Communicate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's Expanded Programme on Immunization (VPDP, Ministry of Health) has an AEFI surveillance system — report serious AEFIs through the district health office promptly, keep anaphylaxis kits at every outreach clinic, and maintain the cold chain ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Vaccine safety monitoring ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune response, component hypersensitivity, errors, anxiety, coincidence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Causality categories (critiques of 2018 revision).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Local, systemic, allergic, neurological events.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Coincidental illness (infection, SIDS, seizure disorders).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Per event: FBC/platelets, ultrasound (intussusception), cultures, mast cell tryptase (anaphylaxis).</li></ul>
` },

{ id: "staging", title: "AEFI assessment tool", html: `
<p>Enter timing and features: the tool suggests action and reporting.</p>
<div class="calc" data-calc="aeficalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat, report, investigate, communicate.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("paracetamol")}; ${dr("cetirizine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunodeficiency: avoid live vaccines (disseminated BCG).</li><li>Previous anaphylaxis: allergist assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant swollen thigh and fever after pentavalent", "Reassure, paracetamol"],["Collapse with wheeze 5 min after vaccine", "IM adrenaline, anaphylaxis protocol, report"],["3 abscesses after same session", "Cluster — report, investigate technique/cold chain"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Loss of confidence, outbreaks if vaccination declines.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Advise on next doses; most can continue.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Event after vaccination", [F.s("Treat, assess severity"), F.a, F.d("Serious or cluster?"), F.b([["Yes", F.e("Report urgently, investigate, causality assessment")], ["No", F.e("Reassure, record, continue schedule")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping vaccines after minor reactions", "Unprotected child", "Know true contraindications"],["No anaphylaxis kit", "Death", "Kit at every site"],["Not reporting clusters", "Missed errors", "Report"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Observation after vaccination?", "15 minutes.")}
${qa("Intern/MO", "Rotavirus rare AEFI?", "Intussusception.")}
${qa("Specialist", "WHO causality 'consistent' subtypes?", "Product, quality defect, immunisation error, anxiety-related.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Causality assessment of AEFI: user manual, 2nd ed (2018) (via search summary). <a href="https://www.who.int/publications/i/item/9789241516990" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO GACVS. Serious AEFI (via search summary). <a href="https://www.who.int/groups/global-advisory-committee-on-vaccine-safety/topics/aefi/serious-aefi" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Puliyel J, Naik P. Revised WHO AEFI classification critique (F1000Research 2018) (via search summary). <a href="https://f1000research.com/articles/7-243/v2" target="_blank" rel="noopener">F1000</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO causality process", "<span class='warn'>Search summary</span>", "WHO 2018"],["Reaction list, frequencies, contraindications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aeficalc"]], "qc")}
` }
]
});
