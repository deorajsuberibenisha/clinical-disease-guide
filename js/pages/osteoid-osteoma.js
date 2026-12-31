/* Osteoid osteoma — NEW (batch N-401, 22 Dec 2026). Related: bone-tumours, bone-cysts, limping-child, back-pain-child, scoliosis, hip-pain-adult-approach, benign-cartilage-tumours, osteochondritis-dissecans, septic-arthritis-adult, jia-child. Sources (search summaries): Springer Eur J Orthop Surg Traumatol 2021 (s00590-021-02946-w — RFA 91.9%, cryo 91.6%, MW 100%); PMC4920061, PMC8836989, PMC7971862, PMC9984875, PMC5644327 series (96.1% primary, 100% secondary; 97.7%); PMC10431733 Belfast audit (83% secondary success; nidus on histology); PubMed 22770580. NSAID response noted in review. Nidus size, demographics, sites, mechanism, imaging pitfalls, natural history and treatment options recalled, marked. Calculator: oocalc. */
registerPage({
id: "osteoid-osteoma",
title: "Osteoid osteoma",
subtitle: "Reviews and series (via search summary): CT-guided radiofrequency ablation success about 91.9% (cryoablation 91.6%, microwave 100% in a review); single-centre primary success 96.1% with 100% after retreatment; Indian series 97.7%; failures usually treated by repeat ablation; CT shows well-defined low-attenuation nidus; pain improves with NSAIDs. Recalled: benign bone-forming tumour, nidus under 1.5–2 cm with surrounding sclerosis; age 5–25, males more; femur/tibia (especially femoral neck), spine (posterior elements — painful scoliosis); night pain relieved dramatically by aspirin/NSAIDs (prostaglandins); intra-articular lesions mimic arthritis, synovitis; X-ray may show cortical thickening; CT best to locate nidus, MRI shows oedema (can mislead), bone scan hot (double density); natural history — may burn out over years; options — long-term NSAIDs, RFA (first line), surgical excision; limp, muscle wasting, growth disturbance in children.",
age: "Children and young adults (5–25 years), males more often", specs: ["ortho","paeds"],
keywords: ["osteoid osteoma","night bone pain relieved by aspirin","nidus bone","night pain nsaid child","painful scoliosis child","radiofrequency ablation bone","femoral neck osteoid osteoma","bone pain worse at night teenager"],
related: ["bone-tumours","bone-cysts","limping-child","back-pain-child","scoliosis","hip-pain-adult-approach","benign-cartilage-tumours","osteochondritis-dissecans","septic-arthritis-adult","jia-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or young adult with a persistent, localised bone pain that is worse at night and dramatically relieved by aspirin or ibuprofen — sometimes with a limp, painful scoliosis or a swollen joint — suggests osteoid osteoma, a small benign bone tumour; thin-slice CT shows the small lucent nidus, and CT-guided radiofrequency ablation cures over 90%, while long-term NSAIDs are an option for some.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>5–25.</p></div>
<div><h4>Pain</h4><p>Night.</p></div>
<div><h4>Relief</h4><p>NSAIDs.</p></div>
<div><h4>CT</h4><p>Nidus.</p></div>
<div><h4>Treat</h4><p>RFA.</p></div>
<div><h4>Success</h4><p>&gt; 90%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with night bone pain should first have infection and malignancy considered (blood count, CRP, X-ray); if osteoid osteoma is suspected, CT at JDWNRH can show the nidus; RFA may need referral abroad, while NSAIDs with gastric protection can be used meanwhile ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 10–12% of benign bone tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A small vascular nidus of osteoid tissue produces prostaglandins (hence NSAID response) and stimulates reactive sclerosis and periosteal thickening.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>RFA vs surgery vs conservative NSAIDs — RFA is first line in most centres.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Localised dull pain, worse at night, relieved by NSAIDs.</li><li>Limp, muscle wasting; painful scoliosis (spinal lesions).</li><li>Intra-articular: effusion, stiffness, mimics arthritis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Osteomyelitis / Brodie abscess", "Fever, CRP, serpiginous tract"],["Stress fracture", "Activity-related, linear fracture line"],["Ewing sarcoma / osteosarcoma", "Systemic symptoms, aggressive lesion"],["Osteoblastoma", "Nidus over 2 cm, spine"],["Juvenile arthritis", "Multiple joints, morning stiffness"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray: cortical thickening/sclerosis.</li><li>Thin-slice CT: lucent nidus ± central calcification.</li><li>MRI (oedema can mimic aggressive lesion), bone scan (focal uptake).</li></ul>
` },

{ id: "staging", title: "Osteoid osteoma tool", html: `
<p>Enter details: the tool rates likelihood and treatment options.</p>
<div class="calc" data-calc="oocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NSAIDs (${dr("ibuprofen")}, ${dr("aspirin")} in adults only) for symptom control.${r(1,2)}</li><li>CT-guided radiofrequency ablation — first line.</li><li>Surgical excision when ablation unsuitable (near nerves/skin) or failed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term NSAIDs: gastric protection (${dr("omeprazole")}), renal monitoring; avoid aspirin in children (Reye syndrome).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal lesions: ablation near nerve roots needs care — surgery may be preferred.</li><li>Young children: growth disturbance if prolonged.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen with night hip pain, normal X-ray", "CT/MRI of hip"],["Painful scoliosis in child", "Look for spinal osteoid osteoma"],["Pain recurs after RFA", "Repeat ablation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Growth disturbance, scoliosis, joint damage; RFA burns or nerve injury (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review pain after treatment; recurrence usually within 1–2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Night bone pain in young person", [F.s("X-ray, CRP; CT"), F.a, F.d("Nidus on CT + NSAID response?"), F.b([["Yes", F.e("RFA (or NSAIDs/surgery)")], ["No", F.e("Infection, tumour work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as growing pains", "Missed lesion", "Localised night pain needs imaging"],["Relying on MRI only", "Oedema mimics tumour", "Thin-slice CT"],["Aspirin in children", "Reye syndrome", "Use ibuprofen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic symptom?", "Night pain relieved by NSAIDs.")}
${qa("Intern/MO", "Best imaging for nidus?", "Thin-slice CT.")}
${qa("Specialist", "First-line treatment?", "CT-guided radiofrequency ablation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Percutaneous treatment of osteoid osteoma: review (via search summary). <a href="https://link.springer.com/article/10.1007/s00590-021-02946-w" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Osteoid osteoma narrative review and RFA audit (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10431733/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["RFA success, CT nidus, NSAID relief", "<span class='warn'>Search summary</span>", "Reviews/series"],["Demographics, sites, imaging pitfalls", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "oocalc"]], "qc")}
` }
]
});
