/* Scoliosis (idiopathic and secondary) — children and adolescents. NEW page (batch N-32, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Idiopathic scoliosis (2026: 1–3% of 10–16-year-olds; equal sex but girls 10× more
   likely to progress to Cobb ≥ 30° needing treatment; genes CHD7, MATN1; often asymptomatic; uneven shoulders, clothes hang unevenly, apparent leg
   length difference, chest asymmetry; lumbar fatigue, backache; curve most visible on forward bend; usually right thoracic, left lumbar; standing AP and
   lateral spine X-rays; Cobb angle: mild < 20°, moderate 20–40°, severe > 40°; > 10° clinically significant; progression greatest around puberty;
   moderate — physiotherapy and bracing; severe — spinal fusion with rods; prompt orthopaedic referral if progressing; thoracic progress more than
   lumbar; younger and less skeletally mature progress more; self-image — counselling; USPSTF 2018 cited). Bhutan STG: chest exam lists scoliosis. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "scoliosis",
title: "Scoliosis",
subtitle: "Uneven shoulders or a rib hump on forward bending in a 10–16-year-old: standing spine X-ray and Cobb angle — watch < 20°, brace 20–40° while growing, surgery > 40°; painful or rapidly progressive curves need MRI",
age: "Child · Adolescent", specs: ["paeds", "ortho"],
keywords: ["scoliosis", "adolescent idiopathic scoliosis", "AIS", "Cobb angle", "forward bend test", "Adams test", "rib hump", "spinal curvature", "brace", "spinal fusion", "kyphosis", "neuromuscular scoliosis", "congenital scoliosis", "uneven shoulders"],
related: ["lbp-adult", "potts-adult", "devdelay-child", "neural-tube-defects", "adolescent-health", "puberty-disorders", "hip-child", "bone-tumours"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Idiopathic scoliosis — a sideways curve of the spine — affects 1–3% of children aged 10–16. Most curves are small; girls are about 10 times more likely to progress to a curve needing treatment ${r(1)}.</p>
<div class="glance">
<div><h4>Spot</h4><p>One shoulder higher, clothes hang unevenly, waist or chest asymmetry, rib hump on forward bend ${r(1)}.</p></div>
<div><h4>Measure</h4><p>Standing AP + lateral spine X-ray; Cobb angle: &lt; 20° mild, 20–40° moderate, &gt; 40° severe ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Moderate and still growing: physiotherapy and brace. Severe: spinal fusion ${r(1)}.</p></div>
<div><h4>Not idiopathic?</h4><p>Pain, neurological signs, left thoracic curve, rapid progression, young age → MRI; think TB spine, tumour, neuromuscular cause ${LB.exp("RED FLAGS STANDARD")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The forward-bend check is quick for school and adolescent health visits ${LB.exp("SCHOOL SCREENING POLICY — NOT FOUND")} ${P("adolescent-health", "Adolescent health")}. Spinal TB (Pott's) is common in Bhutan and can cause a kyphotic or scoliotic deformity with pain — X-ray and ESR ${P("potts-adult", "Spinal TB")} ${LB.loc()}. Bracing and fusion surgery need referral ${LB.exp("LOCAL SPINE SURGERY AVAILABILITY")}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Notes"], [
["Idiopathic (most common)", "Adolescents 10–16; genetic factors " + r(1)],
["Congenital", "Vertebral malformation; may go with spinal cord, heart, kidney anomalies " + LB.exp("STANDARD") + " " + P("neural-tube-defects", "Neural tube defects")],
["Neuromuscular", "Cerebral palsy, muscular dystrophy, polio, spina bifida " + LB.exp("STANDARD") + " " + P("devdelay-child", "CP")],
["Secondary / postural", "Leg-length difference, pain/spasm, spinal TB, tumour (osteoid osteoma) " + LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Idiopathic scoliosis", [F.s("Genetic susceptibility"), F.a, F.s("Lateral curve + vertebral rotation"), F.a, F.s("Rib hump on forward bend"), F.a, F.e("Progression fastest during pubertal growth spurt; large curves may progress after maturity")])}<p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Routine school screening", "USPSTF 2018 reviewed screening (cited by Merck) " + r(1) + "; local policy " + LB.exp("NOT FOUND")],
["Threshold for significance", "Curves > 10° clinically significant " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Often found on routine examination; usually painless ${r(1)}.</li>
<li>Uneven shoulders, scapula prominence, waist asymmetry, apparent leg-length difference, chest wall asymmetry ${r(1)}.</li>
<li>Lumbar fatigue after long sitting/standing; muscular backache later ${r(1)}.</li>
<li>Typical curve: right thoracic / left lumbar ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 12-year-old girl, periods not yet started, has a right rib hump on forward bending. Standing X-ray: right thoracic curve, Cobb 26°. → Moderate curve with growth remaining: orthopaedic referral for brace and physiotherapy, X-ray follow-up ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Postural / leg-length", "Curve disappears on sitting or with block under short leg " + LB.exp("STANDARD")],
["Spinal TB", "Pain, gibbus, fever, weight loss " + P("potts-adult", "Pott's")],
["Bone tumour (osteoid osteoma)", "Night pain relieved by NSAIDs, painful stiff curve " + P("bone-tumours", "Bone tumours") + " " + LB.exp("STANDARD")],
["Neuromuscular / syrinx", "Weakness, abnormal reflexes, left thoracic curve " + LB.exp("STANDARD")],
["Kyphosis (Scheuermann)", "Forward rounding, not sideways " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Forward-bend test: curve and rib hump most visible ${r(1)}.</li>
<li>Standing AP and lateral full-spine X-rays; Cobb angle; repeat to judge progression ${r(1)}.</li>
<li>Skeletal maturity: age, menarche, Risser sign on X-ray ${LB.exp("RISSER STANDARD")}.</li>
<li>MRI spine if pain, neuro signs, atypical curve, onset &lt; 10 years ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Cobb angle helper", html: `<div class="calc" data-calc="cobb"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Mild (&lt; 20°):</b> observe with repeat examination/X-ray during growth ${r(1)} ${LB.exp("INTERVAL STANDARD")}.</li>
<li><b>Moderate (20–40°):</b> physiotherapy and bracing to prevent progression while growing ${r(1)}.</li>
<li><b>Severe (&gt; 40°):</b> surgery — spinal fusion with rods ${r(1)}.</li>
<li>Prompt orthopaedic referral when the curve is significant or progressing ${r(1)}.</li>
<li>Address self-image; counselling if needed ${r(1)}.</li>
<li>Secondary causes: treat the cause (TB treatment, tumour surgery) ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No disease-modifying drug. Back pain: ${dr("paracetamol")} or ${dr("ibuprofen")} short term ${LB.exp("STANDARD")} — persistent pain needs investigation.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Girls before or at the growth spurt:</b> highest progression risk ${r(1)}.</li>
<li><b>Cerebral palsy / neuromuscular disease:</b> curves progress, affect sitting and breathing — specialist seating/surgery ${LB.exp("STANDARD")}.</li>
<li><b>Large thoracic curves:</b> may reduce lung function ${LB.exp("STANDARD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Painful curve with night pain", "Not idiopathic until proven — X-ray, ESR, MRI " + LB.exp("STANDARD")],
["Back deformity, fever, weight loss", "Spinal TB work-up " + P("potts-adult", "Pott's")],
["Family cannot afford a brace", "Physiotherapy and monitoring; social support " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Progression depends on curve size, location and remaining growth: larger, thoracic curves and younger, less mature children progress more; curves may keep progressing after maturity ${r(1)}. Severe curves: cosmetic deformity, back pain, reduced lung function ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat exam and X-ray during growth at intervals set by the orthopaedic team ${r(1)} ${LB.exp("INTERVAL STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Cobb angle: lines from the top of the most tilted upper vertebra and bottom of the most tilted lower vertebra ${r(1)}.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected scoliosis", [F.s("Forward bend test"), F.a, F.d("Red flags (pain, neuro signs, young, atypical)?"), F.a, F.b([["Yes", F.s("MRI, ESR — secondary cause")], ["No", F.s("Standing X-ray, Cobb angle")]]), F.a, F.b([["< 20°", F.s("Observe")], ["20–40°", F.s("Brace + physio if growing")], ["> 40°", F.s("Surgical referral")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Assuming painful scoliosis is idiopathic", "Missed TB/tumour", "Investigate pain " + LB.exp("STANDARD")],
["One X-ray only in a growing girl", "Missed progression", "Follow during growth " + r(1)],
["Ignoring emotional impact", "Poor adherence to brace", "Counselling " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Best bedside screening test?", "Forward-bend test (rib hump).")}
${qa("Intern/MO", "Cobb angle for moderate scoliosis?", "20–40°.")}
${qa("Registrar", "When is progression most likely?", "Around puberty (growth spurt), in girls, thoracic curves, younger/less mature.")}
${qa("Specialist", "Treatment of curves > 40°?", "Surgical correction (spinal fusion with rods).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Idiopathic scoliosis. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/bone-disorders-in-children/idiopathic-scoliosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck idiopathic scoliosis", "<span class='pass'>Read</span>", "2026"], ["SOSORT / USPSTF guidelines", "<span class='unv'>Not read</span>", "—"], ["Secondary causes, red flags", "<span class='unv'>Standard practice</span>", "Marked"]], "qc")}` }
]
});
})();
