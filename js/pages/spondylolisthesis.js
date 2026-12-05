/* Spondylolysis and spondylolisthesis — adolescents (isthmic) and older adults (degenerative).
   NEW page (batch N-45, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Spondylolisthesis (Moley, Oct 2026: slippage of a vertebra on the one
   below; anterolisthesis commoner than retrolisthesis; lumbar and cervical commonest; 5 types — I dysplastic (facet agenesis), II isthmic
   (pars defect = spondylolysis; adolescents/young athletes, minimal trauma, overuse/stress fracture, L5 pars commonest, usually L5–S1),
   III degenerative (facet osteoarthritis, > 50 y, 6× commoner in women, L3–L4/L4–L5, no bony defect), IV traumatic, V pathological
   (infection, cancer); types II and III commonest; anterolisthesis in type II needs bilateral defects; grading by % slip — I 0–25%, II
   25–50%, III 50–75%, IV 75–100%; lateral lumbar X-ray grades; flexion/extension views for instability; ≤ 50% slip in the young may cause
   little or no pain; may predispose to foraminal stenosis; usually stable over time; treatment symptomatic — physiotherapy with lumbar
   stabilisation; surgical decompression if conservative care fails).
   Merck — Lumbar Spinal Stenosis (Moley, Oct 2026: spondylolisthesis among commonest causes; neurogenic claudication — buttock/thigh/calf
   pain on walking or standing relieved by sitting or flexing, easier pushing a trolley or walking uphill; radicular pain, paraesthesia,
   weakness, reduced reflexes; rare cauda equina syndrome — saddle anaesthesia, bladder/bowel dysfunction; vascular claudication relieved by
   rest not position, abnormal pulses; MRI/CT, electrodiagnostics; activity as tolerated, analgesics, neuropathic agents, physiotherapy,
   epidural steroid injections with mixed evidence, decompression ± fusion for severe disease).
   AAOS OrthoInfo — Spondylolysis and Spondylolisthesis (reviewed by POSNA; accessed 5 Dec 2026: common cause of low back pain in children
   and adolescents; spondylolysis in up to 5% of children from age 6 with no injury; sports with repeated hyperextension (gymnastics,
   football, weightlifting); L5 most common, sometimes L4; slip often progresses during growth spurt; high grade = > 50% slip — more pain,
   nerve injury, surgery; many asymptomatic; back pain like muscle strain, radiating to buttocks/back of thighs, worse with activity better
   with rest; stiffness, tight hamstrings, stiff-legged gait; numbness/weakness in high-grade slips; X-rays (lateral for slip), CT, SPECT
   (rarely now), MRI for discs/nerve roots/early pars stress injury; treatment — rest from sport, NSAIDs (ibuprofen, naproxen), physiotherapy
   (flexibility, hamstring stretching, back and abdominal strengthening), brace for acute pars fracture (not for long-standing pain),
   periodic X-rays for progression; surgery for high-grade or progressive slip, nerve compression, or pain despite non-operative care —
   fusion, or pars repair for less severe slips; most return to sport).
   Bhutan STG 2024: no spondylolisthesis section; low back pain covered elsewhere (grep 5 Dec 2026). NEML 2025: ibuprofen, paracetamol,
   diclofenac. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "spondylolisthesis",
title: "Spondylolysis and Spondylolisthesis",
subtitle: "A teenage athlete with low back pain that worsens with sport, or an older woman whose legs ache on walking until she sits — think of a pars fracture or a slipped vertebra, grade it on a lateral X-ray, and treat most without surgery",
age: "Adolescent + adult", specs: ["ortho", "rehab", "paeds", "medicine", "nsurg"],
keywords: ["spondylolysis", "spondylolisthesis", "pars defect", "pars interarticularis fracture", "pars stress fracture", "isthmic spondylolisthesis", "degenerative spondylolisthesis", "L5 S1 slip", "slipped vertebra", "anterolisthesis", "retrolisthesis", "Meyerding grade", "adolescent back pain", "back pain athlete", "gymnast back pain", "tight hamstrings", "neurogenic claudication", "lumbar spinal stenosis", "spinal fusion", "pars repair", "back brace"],
related: ["lbp-adult", "scoliosis", "leg-pain-child", "osteoporosis-adult", "neuropathy-adult", "fracture-rehab", "bonejoint-child", "bone-tumours"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Adolescent in gymnastics, football or weightlifting with central low back pain worse on activity, tight hamstrings; or adult &gt; 50 (often a woman) with leg pain on walking eased by sitting or bending forward ${r(1)} ${r(3)} ${r(2)}.</p></div>
<div><h4>Image</h4><p>Lateral lumbar X-ray grades the slip: I 0–25%, II 25–50%, III 50–75%, IV 75–100%. MRI for nerve symptoms or early stress injury ${r(1)} ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Rest from the provoking sport, NSAIDs, physiotherapy (core stabilisation, hamstring stretch); brace for an acute pars fracture ${r(1)} ${r(3)}.</p></div>
<div><h4>Refer</h4><p>Slip &gt; 50%, progressing slip, nerve deficit, or pain despite good non-operative care → spine surgeon. Saddle numbness or bladder/bowel change = emergency ${r(3)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on spondylolisthesis; low back pain is covered in the general back-pain guidance ${r(4)} ${P("lbp-adult", "Low back pain")}. NEML 2025 lists ${dr("ibuprofen")}, ${dr("paracetamol")} and ${dr("diclofenac")} ${r(5)} ${LB.loc()}. Plain lateral X-ray is available at district level; MRI and spinal surgery need referral ${LB.exp("BHUTAN SPINE REFERRAL PATHWAY")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Cause", "Typical patient / level"], [
["I — Dysplastic", "Congenital facet agenesis", "— " + r(1)],
["II — Isthmic", "Pars interarticularis defect (spondylolysis) — overuse stress fracture", "Adolescent/young athlete; L5–S1 " + r(1)],
["III — Degenerative", "Facet osteoarthritis; no bone defect", "> 50 years; 6× commoner in women; L4–L5, L3–L4 " + r(1)],
["IV — Traumatic", "Fracture or dislocation", "— " + r(1)],
["V — Pathological", "Infection, tumour, bone disease", "— " + r(1)]
])}
<p>Types II and III are the commonest. Spondylolysis is found in up to 5% of children from age 6 even without injury; many people never have symptoms ${r(1)} ${r(3)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The pars interarticularis is the thin bridge between the upper and lower facet joints and the weakest part of the vertebra. Repeated hyperextension loads it until a stress fracture forms, most often at L5. If the defect is bilateral, the vertebral body can slide forward on the one below — most often during the adolescent growth spurt ${r(3)} ${r(1)}.</p>
<p>In older adults, facet arthritis lets L4 slip on L5 without any fracture. The slip narrows the canal and foramina, compressing the cauda equina and nerve roots (lumbar spinal stenosis) ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Bracing", "For acute pars fractures in athletes; not for long-standing pain (low healing chance) " + r(3)],
["Epidural steroid injection (stenosis)", "Mixed evidence — one large RCT minimal benefit; meta-analyses favourable " + r(2)],
["Fusion with decompression in degenerative disease", "Indicated for instability; benefit debated " + r(2)],
["Imaging choice in adolescents", "CT shows bone best but adds radiation; SPECT now rarely used; MRI shows early stress injury and nerves " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Adolescent (isthmic)</h4>
<ul>
<li>Often no symptoms — found on an X-ray taken for something else ${r(3)}.</li>
<li>Central low back pain like a muscle strain, spreading to buttocks and backs of thighs; worse with activity, better with rest ${r(3)}.</li>
<li>Back stiffness, tight hamstrings, stiff-legged gait, difficulty standing and walking ${r(3)}.</li>
<li>High-grade slips: leg numbness, tingling or weakness ${r(3)}.</li>
</ul>
<h4>Older adult (degenerative)</h4>
<ul>
<li>Back pain on long walking or standing ${r(1)}.</li>
<li><b>Neurogenic claudication</b>: buttock, thigh or calf pain on walking/standing, relieved by sitting or bending forward (easier pushing a trolley, walking uphill) ${r(2)}.</li>
<li>Radicular pain, paraesthesia, weakness, reduced reflexes ${r(2)}.</li>
<li><b>Red flag:</b> saddle anaesthesia, bladder or bowel dysfunction, leg weakness = cauda equina syndrome ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Muscular low back pain", "No pars defect or slip; settles in days–weeks " + P("lbp-adult", "Low back pain")],
["Disc herniation", "Dermatomal leg pain, positive straight-leg raise; MRI " + LB.exp("DISC VS PARS CLINICAL SIGNS")],
["Vascular claudication", "Relief with standing still, absent pulses, skin changes " + r(2)],
["Infection or tumour (type V)", "Night pain, fever, weight loss — urgent imaging " + r(1) + " " + P("bone-tumours", "Bone tumours")],
["Scoliosis", "Visible curve; slips can coexist " + P("scoliosis", "Scoliosis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Lumbar X-ray</b>: lateral view for the slip and grade; oblique/lateral to see the pars defect ${r(1)} ${r(3)}.</li>
<li>Flexion–extension views if instability is suspected ${r(1)}.</li>
<li>CT for detailed bone anatomy and surgical planning ${r(3)}.</li>
<li>MRI for nerve compression, disc degeneration, or a pars stress reaction before a fracture is visible ${r(3)}.</li>
<li>Stenosis: MRI or CT ± electrodiagnostic studies ${r(2)}.</li>
<li>Repeat X-rays during growth to detect progression ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Slip grade and plan helper", html: `<div class="calc" data-calc="slipgrade"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Non-operative (most patients)</h4>
<ul>
<li>Rest from sports and activities that stress the lower back for a period ${r(3)}.</li>
<li>NSAIDs such as ${dr("ibuprofen")} for pain ${r(3)}; ${dr("paracetamol")} as an alternative ${LB.exp("PARACETAMOL IN SPONDYLOLISTHESIS")}.</li>
<li><b>Physiotherapy</b>: lumbar stabilisation, flexibility, hamstring stretching, back and abdominal strengthening ${r(1)} ${r(3)}.</li>
<li><b>Brace</b> for an athlete with sudden onset (recent pars fracture) to allow healing; not for long-standing pain ${r(3)}.</li>
<li>Periodic X-rays to check the slip is not increasing ${r(3)}.</li>
<li>Degenerative stenosis: activity as tolerated, analgesics, neuropathic pain medicines, physiotherapy; epidural steroid injection in some ${r(2)}.</li>
</ul>
<h4>Surgery</h4>
<ul>
<li>Indications: high-grade (&gt; 50%) slip, progressing slip, symptomatic nerve compression, or pain despite non-operative treatment ${r(3)}.</li>
<li><b>Spinal fusion</b> (± decompression); <b>pars repair</b> for less severe slips keeps motion ${r(3)}.</li>
<li>Degenerative: decompression (laminectomy, foraminotomy), fusion if unstable ${r(2)} ${r(1)}.</li>
<li><b>Cauda equina syndrome</b> → emergency surgical referral ${r(2)} ${LB.exp("CAUDA EQUINA EMERGENCY PATHWAY")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("ibuprofen"), "Pain, first line " + r(3)],
[dr("diclofenac"), "Alternative NSAID " + r(5)],
[dr("paracetamol"), "If NSAID unsuitable " + LB.exp("PARACETAMOL IN SPONDYLOLISTHESIS")],
["Neuropathic pain medicines", "Radicular pain in stenosis " + r(2) + " " + P("neuropathy-adult", "Neuropathy")],
["Epidural glucocorticoid", "Selected stenosis patients " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young athletes</b> (gymnastics, football, weightlifting): commonest group; most return to sport ${r(3)}.</li>
<li><b>Growth spurt:</b> slips progress most then — X-ray follow-up ${r(3)}.</li>
<li><b>Women &gt; 50:</b> degenerative slip six times commoner than in men ${r(1)}.</li>
<li><b>Older adults with osteoporosis:</b> consider fracture and bone health ${LB.exp("OSTEOPOROSIS WITH SLIP")} ${P("osteoporosis-adult", "Osteoporosis")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["14-year-old gymnast, 3 weeks of back pain, X-ray normal", "MRI for early pars stress injury; stop gymnastics; physiotherapy; brace if acute fracture " + r(3)],
["Incidental grade I slip on an abdominal CT, no pain", "Reassure; no treatment needed " + r(1) + " " + r(3)],
["Grade III slip in a 12-year-old with hamstring tightness", "Spine surgeon — high-grade slip " + r(3)],
["65-year-old woman, calf pain walking, pulses normal, eased by sitting", "Neurogenic claudication — MRI; physiotherapy; surgical opinion if disabling " + r(2)],
["New urinary retention and saddle numbness", "Emergency — cauda equina " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Chronic back pain; foraminal stenosis; nerve root compression; rarely cauda equina syndrome ${r(1)} ${r(2)}.</li>
<li>Slips are usually stable over time; adolescents may progress in growth ${r(1)} ${r(3)}.</li>
<li>After surgery most are pain-free within weeks to months and resume activities ${r(3)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Adolescents: clinical and X-ray review during growth ${r(3)} ${LB.exp("SLIP X-RAY INTERVAL")}.</li>
<li>Graded return to sport once pain-free ${LB.exp("RETURN TO SPORT CRITERIA")}.</li>
<li>Continue stretching and core exercises long term ${r(3)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Low back pain with suspected pars defect or slip", [F.s("Red flags? (saddle numbness, bladder/bowel, progressive weakness, fever, weight loss)"), F.a, F.d("Lateral X-ray: slip grade"), F.a, F.b([["No slip / grade I–II", F.s("Rest from sport, NSAID, physio; brace if acute pars fracture; repeat X-ray in growth")], ["Grade III–IV or nerve deficit", F.s("Spine surgeon: fusion / pars repair / decompression")]]), F.a, F.e("Graded return to activity")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Dismissing an adolescent athlete's back pain as strain", "Missed pars fracture", "Image if persistent or sport-related " + r(3)],
["Bracing long-standing pain", "Pars will not heal; no benefit", "Brace only acute fractures " + r(3)],
["Calling calf pain 'vascular' without checking position effect", "Missed stenosis", "Ask about sitting/bending relief " + r(2)],
["Missing cauda equina symptoms", "Permanent incontinence", "Ask about bladder, bowel, saddle sensation " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "What is spondylolysis?", "A defect or stress fracture of the pars interarticularis, most often L5.")}
${qa("Intern/MO", "Grade III spondylolisthesis means what slip?", "50–75% of vertebral body length.")}
${qa("Registrar", "Which type affects women > 50 at L4–L5?", "Type III degenerative.")}
${qa("Registrar", "When is a brace useful?", "Acute pars fracture in an athlete — not long-standing pain.")}
${qa("Specialist", "Surgical indications?", "High-grade or progressive slip, nerve compression, pain despite non-operative care.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Spondylolisthesis. Oct 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/spondylolisthesis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Lumbar Spinal Stenosis. Oct 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbar-spinal-stenosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">American Academy of Orthopaedic Surgeons (OrthoInfo, reviewed by POSNA). Spondylolysis and Spondylolisthesis. Accessed 5 Dec 2026. <a href="https://orthoinfo.aaos.org/en/diseases--conditions/spondylolysis-and-spondylolisthesis/" target="_blank" rel="noopener">orthoinfo.aaos.org</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no spondylolisthesis section.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck spondylolisthesis", "<span class='pass'>Read</span>", "Oct 2026 (brief chapter)"],
["Merck lumbar spinal stenosis", "<span class='pass'>Read</span>", "Oct 2026"],
["AAOS OrthoInfo", "<span class='pass'>Read</span>", "Patient-level, POSNA-reviewed"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; NSAIDs listed"],
["Return-to-sport and X-ray intervals", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
