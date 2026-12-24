/* Discoid meniscus — NEW (batch N-346, 22 Dec 2026). Related: meniscal-tear, knee-pain-adult, osteochondritis-dissecans, bipartite-patella, patellar-dislocation, limping-child, leg-pain-child, oa-adult, sinding-larsen-johansson, patellofemoral-pain. Sources (search summaries): Discoid lateral meniscus reviews (PMC10963204, PMC10929324; SciELO Acta Ortop Mex 2024 — Watanabe 1969 complete/incomplete/Wrisberg; PRiSM classification includes instability/tears; observe asymptomatic; symptomatic → saucerisation, repair, stabilisation; progression of OA after surgery; prolonged follow-up); case-control under 12 (20 patients, excellent/good, level III); PubMed 19880680, 2199078. Symptoms, imaging criteria, avoid total meniscectomy, Asian prevalence recalled, marked. Calculator: discoidcalc. */
registerPage({
id: "discoid-meniscus",
title: "Discoid meniscus",
subtitle: "A congenitally thick, disc-shaped meniscus, almost always lateral, that tears or becomes unstable in children (\"snapping knee\") (via search summary). Via search summary: Classification: Watanabe (complete, incomplete, Wrisberg); PRiSM adds instability and tears; Asymptomatic: observe; Symptomatic: arthroscopic saucerisation with repair or stabilisation, with good outcomes; Higher risk of later OA; long-term follow-up needed; Recalled: Clunk or snap, locking, effusion, lack of full extension; X-ray: widened lateral joint space; MRI: meniscus continuity on 3 or more consecutive sagittal slices; Avoid total meniscectomy; Prevalence higher in Asian populations;",
age: "Children and adolescents (higher prevalence in East Asia)", specs: ["ortho","paeds"],
keywords: ["discoid meniscus","discoid lateral meniscus","snapping knee syndrome child","knee clunk child","Watanabe classification","saucerization","meniscal repair child","Wrisberg variant","locked knee child","MRI bow tie sign","lateral meniscus tear child","Asian prevalence discoid"],
related: ["meniscal-tear","knee-pain-adult","osteochondritis-dissecans","bipartite-patella","patellar-dislocation","limping-child","leg-pain-child","oa-adult","sinding-larsen-johansson","patellofemoral-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child whose knee clunks or snaps, locks, or will not straighten fully — especially with lateral joint line pain — may have a discoid lateral meniscus: get an X-ray and MRI, observe if it is an incidental painless finding, and refer symptomatic cases for arthroscopic saucerisation with repair or stabilisation (avoid total meniscectomy) with long-term follow-up for arthritis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Side</h4><p>Lateral.</p></div>
<div><h4>Sign</h4><p>Snapping knee.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Painless</h4><p>Observe.</p></div>
<div><h4>Symptomatic</h4><p>Saucerise + repair.</p></div>
<div><h4>Later</h4><p>OA risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, discoid meniscus is more common in Asian populations — consider it in any child with a clunking or locking knee ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~3–5% in Asian populations; ~20% bilateral (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal collagen and thickness; poor peripheral attachment (Wrisberg) causes instability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification systems.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Clunk, locking, effusion, extension loss, lateral pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>OCD, patellar instability, plica, juvenile arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray; MRI.</li></ul>
` },

{ id: "staging", title: "Discoid meniscus tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="discoidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe or arthroscopic saucerisation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children (Wrisberg): instability without tear.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Locked knee", "Urgent orthopaedic referral"],["Incidental MRI finding", "Observe"],["Previous total meniscectomy", "Monitor OA, OCD"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tear, OCD of lateral femoral condyle, early OA.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term after surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clunking/locking knee child", [F.s("X-ray, MRI"), F.a, F.d("Symptomatic discoid?"), F.b([["No", F.e("Observe")], ["Yes", F.e("Saucerisation ± repair")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Total meniscectomy", "Early OA", "Saucerise"],["Ignoring clunk", "Delay", "MRI"],["Operating on painless", "Unneeded", "Observe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which meniscus?", "Lateral.")}
${qa("Intern/MO", "Classic symptom?", "Snapping knee.")}
${qa("Specialist", "Surgery?", "Saucerisation + repair.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Discoid lateral meniscus review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10963204/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">DLM children review (via search summary). <a href="https://scielo.org.mx/j/aom/a/mzXmKhsGzyPLnxfd4HgmfFN/?lang=en" target="_blank" rel="noopener">SciELO</a></li>
<li id="ref-3">Meniscal tears and discoid meniscus in children (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19880680/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Imaging, prevalence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "discoidcalc"]], "qc")}
` }
]
});
