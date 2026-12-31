/* Transient osteoporosis of the hip — NEW (batch N-384, 22 Dec 2026). Related: hip-pain-adult-approach, osteonecrosis, pelvic-girdle-pain-pregnancy, osteoporosis-adult, vitamin-d-deficiency, septic-arthritis-adult, snapping-hip-syndrome, pretermlabour-preg, anaemia-preg, hip-dislocation. Sources (search summaries): Correlation between TOH and pregnancy — review (Medicine 2023, PMC10578699 — MRI gold standard, protected weight-bearing, bisphosphonate uncertainty, LMWH); PMC3027861, PMC6860137, PMC10577757, PMC3939227 (bone scan vs AVN, spontaneous resolution, fracture in labour, caesarean); Endocrinol Diabetes Nutr case (calcifediol). Epidemiology groups, clinical features, X-ray timing, differentials, recovery time, migration, bisphosphonates outside pregnancy recalled, marked. Calculator: tohcalc. */
registerPage({
id: "transient-osteoporosis-hip",
title: "Transient osteoporosis of the hip",
subtitle: "Reviews (via search summary, Medicine 2023 review and case series): MRI is the gold standard showing bone marrow oedema of femoral head/neck; bone scan shows diffuse uptake, helps distinguish from avascular necrosis; treatment predominantly conservative — protected weight-bearing with crutches, physiotherapy and analgesia to prevent microfractures; usually resolves spontaneously within months; fractures can occur without trauma, including during labour, so some recommend caesarean section; bisphosphonate evidence only case reports (IV pamidronate in lactation), not established in pregnancy; long-term LMWH needs consideration. Recalled: two groups — women in third trimester and middle-aged men; sudden hip/groin pain, antalgic limp, preserved range; X-ray osteopenia after weeks; differentials — AVN (crescent/band sign), stress fracture, septic arthritis, malignancy; check vitamin D, calcium; recovery 6–12 months; can migrate to other joints (regional migratory osteoporosis); outside pregnancy, bisphosphonates may speed recovery;",
age: "Third-trimester pregnant women and middle-aged men", specs: ["ortho","obg","rheum"],
keywords: ["transient osteoporosis hip","bone marrow oedema syndrome","hip pain pregnancy","pregnancy hip osteoporosis","transient osteoporosis","regional migratory osteoporosis","femoral head oedema MRI","hip pain third trimester"],
related: ["hip-pain-adult-approach","osteonecrosis","pelvic-girdle-pain-pregnancy","osteoporosis-adult","vitamin-d-deficiency","septic-arthritis-adult","snapping-hip-syndrome","pretermlabour-preg","anaemia-preg","hip-dislocation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden hip or groin pain with a limp, typically in late pregnancy or in middle-aged men, caused by temporary bone marrow swelling and thinning of the femoral head; MRI confirms it (and excludes avascular necrosis or stress fracture), and it heals on its own over months with crutches, protected weight-bearing, physiotherapy and pain relief — the main danger is a hip fracture, so plan delivery with the obstetric team.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Late pregnancy; men 40–60.</p></div>
<div><h4>Symptom</h4><p>Hip pain, limp.</p></div>
<div><h4>Test</h4><p>MRI.</p></div>
<div><h4>Treat</h4><p>Crutches, analgesia.</p></div>
<div><h4>Course</h4><p>Months.</p></div>
<div><h4>Danger</h4><p>Fracture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, severe hip pain in late pregnancy should not be dismissed as pelvic girdle pain if walking is impossible; arrange MRI (no radiation) at JDWNRH, crutches and paracetamol, and involve the obstetrician in delivery planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; left hip more common in pregnancy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unclear: microvascular injury, venous congestion, pregnancy-related bone turnover and calcium shifts cause marrow oedema and demineralisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mode of delivery; bisphosphonates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Spontaneous hip/groin/thigh pain, worse on weight-bearing.</li><li>Antalgic gait; range of motion relatively preserved.</li><li>No fever.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Avascular necrosis, stress or insufficiency fracture, septic arthritis, pelvic girdle pain, tumour, inflammatory arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI hip: diffuse marrow oedema.</li><li>X-ray (osteopenia, after weeks; avoid in pregnancy unless needed).</li><li>Calcium, vitamin D, CRP; DEXA after delivery.</li></ul>
` },

{ id: "staging", title: "TOH tool", html: `
<p>Enter features: the tool suggests next steps.</p>
<div class="calc" data-calc="tohcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protected weight-bearing with crutches until pain settles.${r(1,2)}</li><li>Analgesia (paracetamol), physiotherapy.</li><li>Vitamin D and calcium if low.</li><li>Fracture: orthopaedic surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("calcium_vitd")}; NSAIDs (${dr("ibuprofen")}) outside pregnancy only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid NSAIDs and bisphosphonates; plan delivery mode.</li><li>Men: exclude AVN risk factors (alcohol, steroids).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["34 weeks, cannot bear weight", "MRI, crutches, obstetric plan"],["Sudden worse pain", "Exclude fracture"],["Pain in other hip months later", "Migratory form — same care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Femoral neck fracture, persistent pain, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical and MRI improvement over 6–12 months; bone density check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hip pain, no trauma", [F.s("Pregnancy/age, fever?"), F.a, F.d("MRI marrow oedema?"), F.b([["Yes", F.e("Protected weight-bearing")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as pelvic girdle pain", "Fracture risk", "MRI if severe"],["NSAIDs in pregnancy", "Fetal harm", "Paracetamol"],["Full weight-bearing", "Fracture", "Crutches"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Who gets it?", "Late pregnancy women, middle-aged men.")}
${qa("Intern/MO", "Diagnostic test?", "MRI.")}
${qa("Specialist", "Main complication?", "Femoral neck fracture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">TOH and pregnancy review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10578699/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">TOH review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3027861/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRI, conservative care, fracture", "<span class='warn'>Search summary</span>", "Reviews"],["Epidemiology, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tohcalc"]], "qc")}
` }
]
});
