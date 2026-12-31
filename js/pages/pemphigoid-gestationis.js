/* Pemphigoid gestationis — NEW (batch N-384, 22 Dec 2026). Related: pregnancy-dermatoses, bullous-skin, cholestasis-pregnancy, fetal-growth-restriction, pretermlabour-preg, urticaria, sjs-adult, papular-urticaria, ppd-preg, anaemia-preg. Sources (search summaries): Pemphigoid gestationis reviews (PMC8218239, PMC10258691, PMC8593916, PMC4154519 — umbilical onset, DIF, BP180 ELISA, steroids, outcomes, neonatal <5%, recurrence); current management review (PubMed 21925007); JDD case review; MSD Manual. Rash evolution, delivery flare, pill flare, Graves, molar pregnancy, growth scans, antihistamines recalled, marked. Calculator: pgcalc. */
registerPage({
id: "pemphigoid-gestationis",
title: "Pemphigoid gestationis",
subtitle: "Reviews (via search summary): rare autoimmune blistering disease of pregnancy (about 1 in 50,000–60,000); rash typically begins around the umbilicus (vs polymorphic eruption starting in striae); diagnosis by direct immunofluorescence of perilesional skin (linear C3 at basement membrane); BP180 NC16A ELISA sensitive and specific, tracks activity; treatment as for bullous pemphigoid — potent topical steroids for mild, oral prednisolone 0.5–1 mg/kg/day for severe; no standard regimen; IVIG, rituximab, plasmapheresis for refractory/postpartum; first/second trimester onset and blisters linked to preterm birth, low birth weight, SGA; steroids do not substantially affect pregnancy outcomes; neonatal transient lesions < 5%; recurs in subsequent pregnancies, may persist postpartum. Recalled: intensely itchy urticarial plaques then tense blisters spreading to trunk and limbs, sparing face and mucosa; flare at delivery common; can flare with combined pill; associated Graves disease; also with molar pregnancy/choriocarcinoma; fetal growth scans; antihistamines (chlorphenamine) and emollients;",
age: "Pregnant and postpartum women", specs: ["derm","obg"],
keywords: ["pemphigoid gestationis","herpes gestationis","gestational pemphigoid","blisters pregnancy","itchy rash pregnancy umbilicus","BP180 pregnancy","pregnancy blistering rash","PUPPP vs pemphigoid"],
related: ["pregnancy-dermatoses","bullous-skin","cholestasis-pregnancy","fetal-growth-restriction","pretermlabour-preg","urticaria","sjs-adult","papular-urticaria","ppd-preg","anaemia-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A rare autoimmune blistering rash of pregnancy that starts as intensely itchy hives around the navel and spreads to tense blisters on the trunk and limbs (not the face or mouth), usually in the second or third trimester; confirm with skin biopsy for immunofluorescence or a BP180 blood test, treat with potent steroid creams or oral prednisolone, monitor fetal growth (early onset and blisters raise the risk of preterm and small babies), and warn that it often flares at delivery and returns in later pregnancies.${r(1,2)}</p>
<div class="glance">
<div><h4>Starts</h4><p>Around navel.</p></div>
<div><h4>Then</h4><p>Tense blisters.</p></div>
<div><h4>Test</h4><p>DIF, BP180.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Baby</h4><p>Growth scans.</p></div>
<div><h4>Recurs</h4><p>Next pregnancy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, blisters in pregnancy need dermatology and obstetric review at JDWNRH or a regional referral hospital; skin biopsy may need sending abroad for immunofluorescence, so start treatment on clinical grounds with potent topical steroid and prednisolone if severe ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Usually begins in the second or third trimester; occasionally postpartum (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgG antibodies against BP180 (collagen XVII) in placental amnion and skin basement membrane, triggered by placental antigen presentation (HLA-DR3/DR4).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal steroid dose; second-line agents.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe itch; urticarial plaques around umbilicus.</li><li>Tense blisters on trunk and limbs; spares face and mucosa.</li><li>Flare at delivery.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Polymorphic eruption of pregnancy (striae, no blisters usually), atopic eruption, cholestasis (itch no rash), bullous impetigo, erythema multiforme, drug eruption.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (histology + DIF perilesional).</li><li>BP180 ELISA.</li><li>Thyroid function; fetal growth scans.</li></ul>
` },

{ id: "staging", title: "PG tool", html: `
<p>Enter features: the tool suggests treatment and monitoring.</p>
<div class="calc" data-calc="pgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild: potent topical steroid, emollient, antihistamine.${r(1,2)}</li><li>Severe/widespread: prednisolone 0.5 mg/kg/day, taper; increase around delivery.</li><li>Refractory: IVIG, plasmapheresis, rituximab postpartum.</li><li>Fetal growth and well-being monitoring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("ivig")}; chlorphenamine for itch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonate: transient blisters, resolve; check glucose if mother on high steroid.</li><li>Postpartum: avoid combined pill (flares).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blisters at 24 weeks", "Biopsy, prednisolone, growth scans"],["Flare after delivery", "Increase steroid temporarily"],["Persistent months postpartum", "Second-line therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Preterm birth, SGA, neonatal blisters, steroid side effects, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Steroid taper postpartum; counselling for future pregnancies.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy rash in pregnancy", [F.s("Navel start? blisters?"), F.a, F.d("Suspect PG?"), F.b([["Yes", F.e("Biopsy/BP180, steroids, scans")], ["No", F.e("Other pregnancy dermatoses")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it PUPPP", "Missed fetal risk", "Navel involvement → PG"],["No growth scans", "Missed SGA", "Serial scans"],["Combined pill postpartum", "Flare", "Non-oestrogen contraception"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Target antigen?", "BP180 (collagen XVII).")}
${qa("Intern/MO", "Where does rash start?", "Around the umbilicus.")}
${qa("Specialist", "Fetal risks?", "Preterm birth, SGA, transient neonatal blisters.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pemphigoid gestationis: current management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21925007/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Pemphigoid gestationis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8218239/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment, outcomes", "<span class='warn'>Search summary</span>", "Reviews"],["Rash evolution, associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pgcalc"]], "qc")}
` }
]
});
