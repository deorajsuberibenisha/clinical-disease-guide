/* Spontaneous retroperitoneal and rectus sheath haemorrhage — NEW (batch N-311, 22 Dec 2026). Related: doac-management, warfarin-inr-management, periprocedural-anticoagulation, transfusion-adult, bleeding-adult, aortic-aneurysm-dissection, vte-adult, acquired-haemophilia-a, dialysis-adult, anaemia-adult. Sources (search summaries): Spontaneous retroperitoneal haemorrhage: conservative management and embolisation (CVIR 2023; PMC9888734 — mostly anticoagulated; mortality 15%; resuscitation and coagulation optimisation most vital; embolised higher mortality, confounded); SRH etiology series (PubMed 21911282 — 64% during inpatient anticoagulation); three-centre SRRSH embolisation (PMC10390605 — indications extravasation, pain, large size, fascia rupture); soft-tissue haematoma TAE (PMC9862993 — retroperitoneal location and volume predict early death); CTA role. Clinical signs, reversal agents, restart decision recalled, marked. Calculator: srhcalc. */
registerPage({
id: "spontaneous-retroperitoneal-haemorrhage",
title: "Spontaneous retroperitoneal and rectus sheath haemorrhage",
subtitle: "Bleeding into the retroperitoneum, iliopsoas or rectus sheath without trauma, mostly in older anticoagulated inpatients (64% developed it during inpatient anticoagulation in one series; via search summary). Other causes (recalled): renal angiomyolipoma or tumour, ruptured aneurysm (separate pathway), coagulopathy, dialysis, COVID-era heparin. Presentation (recalled): Flank, back or groin pain; falling haemoglobin; hypotension; Abdominal wall mass (rectus sheath; does not cross the midline, positive Fothergill sign); Femoral neuropathy from iliopsoas haematoma (weak knee extension, thigh numbness); Grey Turner sign; Diagnosis (via search summary): CT angiography locates active bleeding; contrast extravasation predicts intervention. Management (via search summary): Resuscitation and correcting coagulation are the most vital parts of treatment; most patients are managed conservatively; Transarterial embolisation for extravasation, pain or large haematoma; Mortality about 15%, higher with large retroperitoneal volume (embolised patients are sicker); Recalled: reverse anticoagulants (vitamin K + PCC for warfarin, specific reversal for DOACs, protamine for heparin); transfuse; surgery rarely; decide later about restarting anticoagulation;",
age: "Older adults on anticoagulants", specs: ["surg","emerg","medicine"],
keywords: ["spontaneous retroperitoneal haematoma","rectus sheath haematoma","iliopsoas haematoma femoral neuropathy","anticoagulant bleeding flank pain","falling haemoglobin inpatient heparin","CT angiography active extravasation","transarterial embolisation haematoma","warfarin reversal PCC vitamin K","DOAC reversal bleeding","Grey Turner sign","Fothergill sign","restart anticoagulation after bleed"],
related: ["doac-management","warfarin-inr-management","periprocedural-anticoagulation","transfusion-adult","bleeding-adult","aortic-aneurysm-dissection","vte-adult","acquired-haemophilia-a","dialysis-adult","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An anticoagulated inpatient with new flank, groin or abdominal wall pain and a falling haemoglobin has a spontaneous retroperitoneal or rectus sheath haemorrhage until proven otherwise — resuscitate, stop and reverse anticoagulation, transfuse, get CT angiography, and refer for embolisation if there is active extravasation or instability; check for femoral nerve palsy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Anticoagulated elderly.</p></div>
<div><h4>Signs</h4><p>Flank pain, ↓Hb.</p></div>
<div><h4>Test</h4><p>CT angiography.</p></div>
<div><h4>Core Rx</h4><p>Resuscitate + reverse.</p></div>
<div><h4>Active bleed</h4><p>Embolise.</p></div>
<div><h4>Mortality</h4><p>~15%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT is available at JDWNRH and regional referral hospitals; interventional embolisation is limited — resuscitation, vitamin K and transfusion locally; PCC and reversal agents may be scarce ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasing with anticoagulant use ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Small vessel rupture (lumbar, inferior epigastric) in coagulopathic, often frail patients; tamponade limited in retroperitoneum.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Threshold for embolisation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, mass, hypotension, femoral neuropathy, flank bruising.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ruptured AAA, renal colic, hip fracture, intra-abdominal bleed.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, coagulation, anti-Xa/DOAC level, crossmatch, CTA.</li></ul>
` },

{ id: "staging", title: "SRH tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="srhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitation, reversal, embolisation selected.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_k")} (warfarin); ${dr("tranexamic_acid")}; PCC, specific DOAC reversal, protamine (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis/heparin: stop heparin in circuit.</li><li>Mechanical valve: balance reversal with valve thrombosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hb 120→80 on enoxaparin, groin pain", "CTA; stop LMWH; protamine partial"],["Blush on CTA + shock", "Embolisation"],["Weak knee extension", "Iliopsoas haematoma — femoral neuropathy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, abdominal compartment syndrome, femoral neuropathy, AKI.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb monitoring; repeat CT if deterioration; anticoagulation restart MDT (often 1–2 weeks, recalled).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anticoagulated + flank pain + ↓Hb", [F.s("Resuscitate, stop/reverse, CTA"), F.a, F.d("Active extravasation or unstable?"), F.b([["Yes", F.e("Embolisation")], ["No", F.e("Conservative; monitor Hb")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing pain to musculoskeletal", "Missed bleed", "Check Hb"],["Continuing anticoagulant", "Expansion", "Stop/reverse"],["Missing femoral palsy", "Disability", "Neuro exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Anticoagulation.")}
${qa("Intern/MO", "Imaging?", "CT angiography.")}
${qa("Specialist", "Embolisation indication?", "Active extravasation/instability.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SRH conservative management vs embolisation (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9888734/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">SRH etiology and outcome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21911282/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Embolisation in SRRSH (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10390605/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Management, mortality", "<span class='warn'>Search summary</span>", "Series"],["Signs, reversal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "srhcalc"]], "qc")}
` }
]
});
