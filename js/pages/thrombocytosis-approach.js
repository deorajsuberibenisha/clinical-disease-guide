/* High platelets (thrombocytosis): approach — NEW (batch N-231, 22 Dec 2026). Related: essential-thrombocythaemia, mpn-polycythaemia, fbc-interpretation, peripheral-blood-film, anaemia-adult, iron-studies-interpretation, raised-crp-esr-approach, splenectomy-asplenia, kawasaki-child, myelodysplastic-syndromes. Sources (search summaries): Clinical and laboratory assessment of a patient with thrombocytosis (Hosp Med 2017; PubMed 29019736; IMR PDF); PMC10876298 review (thrombocytosis ≥ 450; reactive vs primary; JAK2 50–60%, CALR 15–30%, MPL 1–4% of ET); AAFP Thrombocytosis Rapid Evidence Review (2026; most episodes reactive); NHS Highland thrombocytosis guideline (reactive causes list; defer molecular testing when unwell); NNUH thrombocytosis advice leaflet (ferritin, CRP/ESR, JAK2 then CALR/MPL; refer if mutation positive or persistent ≥ 600 over 6–8 weeks); BSH 2025 thrombocytosis without JAK2/CALR/MPL (Br J Haematol Dec 2025; secondary learning site: &gt; 80% reactive, 10–15% triple-negative); RACGP MPN article; BMJ Best Practice ET. Cancer association, extreme thrombocytosis/aVWS, children recalled, marked. Calculator: thrombocalc. */
registerPage({
id: "thrombocytosis-approach",
title: "High platelets (thrombocytosis): approach",
subtitle: "Thrombocytosis means a platelet count ≥ 450 × 10⁹/L. Over 80% is reactive (secondary). Reactive causes: infection, inflammation (IBD, RA), iron deficiency, blood loss, tissue damage (surgery, trauma, burns), haemolysis, malignancy (lung, GI, ovarian; thrombocytosis is a cancer warning sign in primary care), hyposplenism or splenectomy, vigorous exercise, rebound after chemotherapy or alcohol, and drugs. Primary (clonal): myeloproliferative neoplasms (essential thrombocythaemia, polycythaemia vera, primary myelofibrosis, CML) and myelodysplasia (5q-, MDS/MPN-RS-T). Approach: Repeat FBC and blood film; check CRP/ESR, ferritin and iron studies, renal and liver function; Look for symptoms of cancer, infection or inflammation; ask about splenectomy; Clinical examination (spleen); If no reactive cause, or the count persists ≥ 450 (local thresholds such as ≥ 600 over 6–8 weeks), test JAK2 V617F, then CALR and MPL if negative. JAK2 is found in 50–60% of ET, CALR 15–30%, MPL 1–4%; about 10–15% are triple-negative (BSH 2025 guidance for these). Check BCR-ABL to exclude CML; Refer to haematology if mutation-positive, platelets ≥ 1000, thrombosis or bleeding, splenomegaly, or other abnormal counts; Defer molecular tests while the patient is acutely unwell. Reactive thrombocytosis carries little thrombotic risk and needs treatment of the cause only (no aspirin routinely). Extreme thrombocytosis (over 1000–1500) can cause acquired von Willebrand syndrome with bleeding; check VWF before aspirin. Children: reactive thrombocytosis is very common (infection, Kawasaki in the second week).",
age: "Adults and children", specs: ["medicine","onc"],
keywords: ["thrombocytosis","high platelets","reactive thrombocytosis","essential thrombocythaemia","JAK2 CALR MPL","platelet count 450","iron deficiency thrombocytosis","myeloproliferative neoplasm","BSH thrombocytosis 2025","cancer warning thrombocytosis","acquired von Willebrand","post-splenectomy platelets"],
related: ["essential-thrombocythaemia","mpn-polycythaemia","fbc-interpretation","peripheral-blood-film","anaemia-adult","iron-studies-interpretation","raised-crp-esr-approach","splenectomy-asplenia","kawasaki-child","myelodysplastic-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Platelets ≥ 450 — over 80% reactive (infection, inflammation, iron deficiency, cancer, splenectomy); check film, CRP, ferritin; if unexplained and persistent, JAK2 → CALR/MPL and refer; treat the cause in reactive cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cut-off</h4><p>≥ 450.</p></div>
<div><h4>Reactive</h4><p>&gt; 80%.</p></div>
<div><h4>Check</h4><p>CRP, ferritin, film.</p></div>
<div><h4>Clonal</h4><p>JAK2/CALR/MPL.</p></div>
<div><h4>Refer</h4><p>≥ 1000 / mutation.</p></div>
<div><h4>Cancer</h4><p>Think of it.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Iron deficiency and infection are the commonest causes of high platelets in Bhutan; JAK2 testing requires referral (samples sent abroad or to JDWNRH) — treat reactive causes first and repeat the count ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Usually reactive; occasionally a clue to cancer or MPN ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IL-6/thrombopoietin drive (reactive) vs clonal driver mutations (primary).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Referral threshold (450 vs 600 persistent).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; MPN: thrombosis, erythromelalgia, splenomegaly.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudothrombocytosis (red cell fragments, cryoglobulins).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC, film, CRP/ESR, ferritin.</li><li>JAK2, CALR, MPL, BCR-ABL if unexplained.</li></ul>
` },

{ id: "staging", title: "Platelet tool", html: `
<p>Enter count and tick features: the tool suggests cause and next steps.</p>
<div class="calc" data-calc="thrombocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause.${r(1)}</li><li>Molecular tests if persistent.${r(2)}</li><li>Refer MPN.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Iron for deficiency; ${dr("aspirin")} only in MPN per haematology.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: almost always reactive.</li><li>Post-splenectomy: lifelong mild thrombocytosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 620, ferritin 8", "Treat iron deficiency, recheck"],["Platelets 900, no cause, JAK2+", "Haematology — ET"],["Platelets 1500, bleeding", "Check VWF; haematology urgently"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosis/bleeding in MPN; missed cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat 6–8 weeks after treating cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Platelets ≥ 450", [F.s("Film, CRP, ferritin, history"), F.a, F.d("Reactive cause found?"), F.b([["Yes", F.e("Treat, repeat")], ["No/persistent", F.e("JAK2/CALR/MPL, refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["JAK2 during acute illness", "Wasted test", "Repeat when well"],["Aspirin for reactive", "Bleeding, no benefit", "Treat cause"],["Ignoring unexplained thrombocytosis", "Missed cancer", "Look for cancer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "Reactive (&gt; 80%).")}
${qa("Intern/MO", "First mutation test?", "JAK2 V617F.")}
${qa("Specialist", "Extreme thrombocytosis bleeding?", "Acquired von Willebrand syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP. Thrombocytosis: rapid evidence review (2026) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2026/0400/thrombocytosis.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">NHS Highland. Thrombocytosis guidelines (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/adult-therapeutic-guidelines/haematology/thrombocytosis-guidelines/" target="_blank" rel="noopener">NHS Highland</a></li>
<li id="ref-3">Review: thrombocytosis assessment (PMC10876298) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10876298" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, causes, mutations, referral", "<span class='warn'>Search summary</span>", "AAFP/NHS/BSH"],["Cancer link, aVWS, children", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "thrombocalc"]], "qc")}
` }
]
});
