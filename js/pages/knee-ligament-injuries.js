/* Knee ligament injuries (ACL, MCL, PCL, LCL) — NEW (batch N-205, 22 Dec 2026). Related: knee-pain-adult, sprain-adult, fracture-adult, oa-adult, fracture-rehab, trauma-adult, compartment-adult, fractures-child, sports-concussion, patellofemoral-pain. Sources (search summaries): Panther Symposium ACL management consensus 2019 (PMC6723618; PMC7315684): rehabilitation to resolve impairments and improve neuromuscular function; with persistent functional instability or giving way, anatomic ACL reconstruction indicated; rehab-first, reconstruction-first, or prehab-then-reconstruction pathways. AAOS ACL guideline (AFP 2015;92:232): MRI high sensitivity/specificity, also meniscal injury with lower accuracy; limited evidence reconstruction reduces laxity; limited evidence for non-surgical care in less active, less lax patients. Lachman most accurate test, negative does not exclude; MRI pooled sensitivity 85% specificity 94% (Unimelb repository/review). BOA/BASK/BOSTAA standard: symptomatic instability prime indication for reconstruction. Filbay review (PubMed 30284693): conservative care with surgery as needed; 53% MRI ACL healing with rehab alone in a cohort. 5-Minute Clinical Consult ACL. KANON trial, Ottawa knee rule criteria, MCL brace, PCL, multiligament vascular risk, prevention programmes recalled, marked. Calculator: kneelig. */
registerPage({
id: "knee-ligament-injuries",
title: "Knee ligament injuries (ACL, MCL, PCL, LCL)",
subtitle: "Knee ligament injuries are common in sport, falls and road traffic accidents. ACL rupture typically follows non-contact pivoting or deceleration: a \"pop\", immediate swelling (haemarthrosis within hours) and later giving way. The Lachman test is the most accurate clinical test, but a negative test early does not exclude injury, so re-examine or arrange subacute MRI (sensitivity about 85%, specificity about 94%). Use the Ottawa knee rule to decide on X-ray (Segond fracture, tibial spine avulsion). MCL injuries (valgus stress) are usually treated non-operatively with a hinged brace and early motion. PCL injuries (dashboard injury, posterior sag) are mostly treated non-operatively unless combined. LCL and posterolateral corner injuries, and multi-ligament injuries, may threaten the popliteal artery and peroneal nerve, so check pulses and ABPI, and refer urgently. ACL management (Panther consensus, AAOS, BOA/BASK): structured progressive rehabilitation first for many patients, with reconstruction for persistent functional instability or giving way, high-demand pivoting sport, or associated repairable meniscal tears. Prevention programmes reduce ACL injury in athletes.",
age: "Adolescents and adults", specs: ["ortho","rehab","emerg"],
keywords: ["anterior cruciate ligament","ACL tear","Lachman test","medial collateral ligament","MCL injury","posterior cruciate ligament","PCL injury","knee dislocation","haemarthrosis knee","ACL reconstruction","rehabilitation ACL","Ottawa knee rule"],
related: ["knee-pain-adult","sprain-adult","fracture-adult","oa-adult","fracture-rehab","trauma-adult","compartment-adult","fractures-child","sports-concussion","patellofemoral-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lachman is the most accurate test, but a negative test does not exclude ACL rupture; MRI sensitivity ~85%, specificity ~94%;${r(1,2)} rehabilitation first, reconstruction for persistent instability/giving way.${r(3,4)}</p>
<div class="glance">
<div><h4>ACL clue</h4><p>Pop + swelling.</p></div>
<div><h4>Test</h4><p>Lachman.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>ACL</h4><p>Rehab ± ACLR.</p></div>
<div><h4>MCL</h4><p>Brace.</p></div>
<div><h4>Danger</h4><p>Dislocation → pulses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Archery, football and road traffic injuries cause knee ligament damage; MRI is available at JDWNRH and arthroscopic reconstruction is limited, so structured physiotherapy is the mainstay ${LB.loc()}. Always check foot pulses after high-energy knee injuries ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>ACL injury risk is 2–8× higher in female athletes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ACL resists anterior tibial translation and rotation; MCL valgus; PCL posterior translation; LCL/PLC varus and external rotation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Early reconstruction vs rehabilitation-first.${r(3,5)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pop, rapid effusion, instability; MCL medial tenderness, valgus laxity; PCL posterior sag; locking (meniscal tear).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Meniscal tear, patellar dislocation, tibial plateau fracture, osteochondral fracture, knee dislocation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray per Ottawa knee rule (age ≥ 55, isolated patellar tenderness, fibular head tenderness, cannot flex to 90°, cannot weight-bear 4 steps).</li><li>MRI for ligament/meniscal injury.${r(2)}</li><li>ABPI/CT angiography in suspected dislocation.</li></ul>
` },

{ id: "staging", title: "Knee tool", html: `
<p>Tick findings: the tool suggests imaging and pathway.</p>
<div class="calc" data-calc="kneelig"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute: PRICE/analgesia, crutches, early quadriceps activation.</li><li>ACL: progressive rehab ≥ 3 months; reconstruction if instability, pivoting sport, repairable meniscus.${r(3,4)}</li><li>MCL: hinged brace 4–6 weeks; surgery rarely.</li><li>PCL: rehab; surgery for combined injuries.</li><li>Multi-ligament/dislocation: urgent vascular assessment, specialist surgery.</li><li>Return to sport after criteria-based testing (≥ 9 months post-ACLR).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("diclofenac")}; ${dr("enoxaparin")} (selected, immobilised).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: tibial spine avulsion; physeal-sparing reconstruction.</li><li>Older/low-demand: rehabilitation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Knee dislocation reduced spontaneously, weak pulse", "Vascular emergency — CT angiography"],["ACL tear, locked knee", "Bucket-handle meniscus — early arthroscopy"],["Recreational ACL tear, no instability after rehab", "Continue rehab, no surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Instability, meniscal and cartilage damage, early osteoarthritis, arthrofibrosis, popliteal artery injury, peroneal palsy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physiotherapy milestones; review instability at 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute knee injury", [F.s("Ottawa rule, pulses, Lachman"), F.a, F.d("Dislocation / vascular?"), F.b([["Yes", F.e("Emergency vascular/ortho")], ["No", F.e("Rehab; MRI; ACLR if instability")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal X-ray = sprain", "Missed ACL", "Re-examine 1–2 weeks"],["Missing popliteal injury", "Limb loss", "ABPI"],["Early return to sport", "Re-rupture", "Criteria-based"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Best clinical test for ACL?", "Lachman test.")}
${qa("Intern/MO", "X-ray sign of ACL tear?", "Segond fracture.")}
${qa("Specialist", "Main indication for ACLR?", "Symptomatic functional instability.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACL diagnosis review (Unimelb) (via search summary). <a href="https://minerva-access.unimelb.edu.au/rest/bitstreams/cb9bd238-040f-41ef-84b4-7d0c48a1e4bc/retrieve" target="_blank" rel="noopener">Unimelb</a></li>
<li id="ref-2">AAOS ACL guideline summary (AFP 2015) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2015/0801/p232.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Panther Symposium ACL consensus (PMC6723618) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/6723618" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">BOA/BASK/BOSTAA ACL standard (via search summary). <a href="https://boa.ac.uk/asset/88A4C3E3%2DDF3E%2D4E51%2DA92E7D2F86D7D82A" target="_blank" rel="noopener">BOA</a></li>
<li id="ref-5">Filbay. Different approach to ACL injuries (PubMed 30284693) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30284693/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Lachman, MRI accuracy, rehab-first, ACLR indication", "<span class='warn'>Search summary</span>", "Panther/AAOS/BOA"],["Ottawa rule, MCL/PCL, dislocation", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "kneelig"]], "qc")}
` }
]
});
