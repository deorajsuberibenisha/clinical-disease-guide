/* Knee pain and knee injuries in adults — ligament sprains, meniscal tears, patellofemoral pain, overuse. NEW page (batch N-28, 5 Dec 2026, scheduled run).
   Sources read directly 5 Dec 2026: Merck Manual Professional 'Knee pain' (sports injury, last updated Nov 2025: patellar subluxation, chondromalacia
   (anterior pain on hills, after sitting — 'movie sign'; patellar compression), meniscal tears, plicae, infrapatellar fat pad (Hoffa), tibial stress
   fracture, malalignment, patellar tendinitis (jumper's knee); referred pain from hip/lumbar spine/foot; locking/catching = internal derangement;
   giving way = ligament or patellar subluxation; treatment: quadriceps + hamstring strengthening, arch supports for over-pronation, NSAIDs, patella-
   stabilising brace). 'Knee sprains and meniscal injuries' (last updated Sept 2026: MCL and ACL most often injured; swelling over hours; 3rd-degree
   tears may hurt less and allow walking; 'pop' unreliable; joint-line tenderness for meniscus; effusion with any ligament/meniscal injury; large
   haemarthrosis/gross instability → suspect spontaneously reduced dislocation — ABI and CT angiography immediately (popliteal artery); check active
   extension (extensor mechanism); patellar tap; delayed examination at 2–3 days more sensitive than MRI (86% vs 76%); Apley, McMurray, valgus/varus at
   20°, Lachman (most sensitive for ACL), anterior/posterior drawer; Ottawa knee rules — X-ray only if age >55, isolated patellar tenderness, fibular head
   tenderness, cannot flex to 90°, or cannot bear weight for 4 steps both immediately and in ED; MRI if not resolving after a few weeks or severe injury;
   PRICE with early range of motion for 1st/moderate 2nd-degree; immobiliser rarely; severe 2nd/3rd-degree immobilise or refer for repair; aspirate
   large effusion (not if anticoagulated/cellulitis); meniscal tears — surgery for large/complex/vertical tears, persistent effusion, disabling locking).
   Ottawa knee rule validation (J Med Radiat Sci 2020;67:193–8; PMC7476189) read: sensitivity 71%, specificity 46% in an Australian ED audit; rule
   would cut radiography by 43%; compliance variable (original derivation reports higher sensitivity — not read).
   Bhutan STG 2024: no knee chapter found; see existing sprain/OA pages. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "knee-pain-adult",
title: "Knee Pain and Knee Injuries — Adults",
subtitle: "After a twist or blow: check pulses and active straightening, use the Ottawa rules before X-ray, re-examine in 2–3 days when swelling settles; locking means meniscus, giving way means ligament or kneecap; most need PRICE, early movement and quadriceps exercises",
age: "Adults (adolescent athletes)", specs: ["ortho", "emerg", "rehab"],
keywords: ["knee pain", "knee injury", "twisted knee", "meniscal tear", "meniscus", "ACL tear", "anterior cruciate", "MCL sprain", "collateral ligament", "Lachman test", "McMurray test", "Ottawa knee rules", "locked knee", "giving way knee", "patellofemoral pain", "runner's knee", "chondromalacia patellae", "jumper's knee", "patellar tendinitis", "knee effusion", "haemarthrosis", "Baker cyst", "Baker's cyst", "popliteal cyst", "knee swelling"],
related: ["sprain-adult", "oa-adult", "fracture-adult", "gout-adult", "bonejoint-adult", "ra-adult", "trauma-adult", "compartment-adult", "lbp-adult", "fracture-rehab", "obesity-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Danger first</h4><p>Big haemarthrosis or gross instability → possible reduced dislocation: pulses, ABI, CT angiography now ${r(1)}.</p></div>
<div><h4>X-ray?</h4><p>Ottawa: age &gt;55, isolated patellar or fibular-head tenderness, cannot flex 90°, cannot take 4 steps ${r(1)} — sensitivity was only 71% in one audit ${r(3)}.</p></div>
<div><h4>Symptoms</h4><p>Locking/catching → meniscus; giving way → ACL or patella ${r(2)}.</p></div>
<div><h4>Treat</h4><p>PRICE + early movement; quadriceps rehab; refer severe/unstable/locked knees ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG knee chapter ${LB.exp("NOT IN STG")}. Knee twists are common in archery grounds, football, farm work on slopes and falls on icy paths; MRI is only at JDWNRH — use careful repeat examination at 2–3 days, which is more sensitive than MRI ${r(1)} ${LB.loc()}. See also ${P("sprain-adult", "Sprains")} and ${P("oa-adult", "Osteoarthritis")}.</p>`)}
` },

{ id: "overview", title: "Causes by pattern", html: `
${tbl(["Pattern", "Likely cause"], [
["Twist + rapid swelling (hours), pop, giving way", "ACL tear (haemarthrosis) " + r(1)],
["Twist + joint-line pain, locking/catching", "Meniscal tear " + r(1) + " " + r(2)],
["Valgus blow, medial tenderness", "MCL sprain " + r(1)],
["Anterior pain on stairs/hills, after sitting", "Patellofemoral pain (chondromalacia) " + r(2)],
["Pain below kneecap with jumping", "Patellar tendinopathy (jumper's knee) " + r(2)],
["Cannot straighten actively after fall", "Extensor mechanism rupture / patella fracture " + r(1)],
["Older adult, gradual, stiffness", "Osteoarthritis " + P("oa-adult", "OA")],
["Hot, swollen, no injury", "Septic arthritis, gout " + P("bonejoint-adult", "Septic arthritis") + " " + P("gout-adult", "Gout")],
["Pain with normal knee exam", "Referred from hip or lumbar spine " + r(2)]
])}
` },

{ id: "patho", title: "Anatomy", html: `<p>Collateral ligaments (MCL, LCL) and cruciates (ACL, PCL) stabilise the joint; menisci absorb shock. MCL and ACL are injured most often. The vascular ACL bleeds into the joint (haemarthrosis) within hours ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Ottawa knee rule accuracy", "Merck recommends it " + r(1) + "; Australian audit: sensitivity 71%, specificity 46% " + r(3) + " — use with clinical judgement"],
["MRI timing", "Not needed initially; if not resolving after a few weeks or severe injury suspected " + r(1)],
["Knee immobilisers", "Rarely for sprains; early movement preferred " + r(1)]
])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Pulses, foot sensation and dorsiflexion (peroneal nerve) in any major injury ${r(1)}.</li>
<li><b>Active straight-leg raise/extension</b> — inability = extensor mechanism disruption ${r(1)}.</li>
<li>Effusion: patellar tap (ballottement) ${r(1)}.</li>
<li>Joint-line tenderness; McMurray (painful click on rotation with flexion–extension), Apley compression ${r(1)}.</li>
<li>Lachman at 20° flexion (most sensitive for ACL); anterior/posterior drawer at 90°; valgus/varus stress at 20° ${r(1)}.</li>
<li>If too painful/swollen: X-ray if indicated, then <b>re-examine at 2–3 days</b> ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 28-year-old footballer twisted his planted leg, heard a pop and the knee swelled within 2 hours; he can walk 4 steps; no bony tenderness. → No X-ray by Ottawa rules; PRICE, crutches, re-examine at 3 days — Lachman positive: ACL tear, refer orthopaedics, start quadriceps rehab ${r(1)}.</p>
` },

{ id: "ddx", title: "Must-not-miss", html: `
${tbl(["Condition", "Clue"], [
["Knee dislocation (spontaneously reduced)", "Gross instability, big haemarthrosis — popliteal artery injury " + r(1)],
["Tibial plateau fracture", "Cannot bear weight, normal X-ray → CT " + r(1)],
["Compartment syndrome", "Pain out of proportion, tense calf " + P("compartment-adult", "Compartment syndrome")],
["Septic arthritis", "Fever, hot joint, no trauma " + P("bonejoint-adult", "Bone and joint infection")],
["DVT", "Calf swelling after injury/immobility " + P("vte-adult", "VTE")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>X-ray (AP, lateral, oblique) only if an Ottawa criterion is present ${r(1)}.</li>
<li>ABI and CT angiography if dislocation or severe hyperextension suspected ${r(1)}.</li>
<li>CT if X-ray normal but cannot bear weight (plateau fracture) ${r(1)}.</li>
<li>MRI for persistent symptoms after weeks of conservative care or suspected severe internal injury ${r(1)}.</li>
<li>Aspiration of large tense effusion relieves pain; send fluid if infection/crystals possible ${r(1)} ${LB.exp("FLUID TESTS")}.</li>
</ul>
` },

{ id: "staging", title: "Ottawa knee rules and red flags", html: `<div class="calc" data-calc="kneecheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Acute sprains and meniscal injuries ${r(1)}</h3>
<ul>
<li>First-degree and moderate second-degree: <b>PRICE</b> (protection, rest, ice, compression, elevation), analgesia, crutches as needed, <b>early range-of-motion exercises</b>.</li>
<li>Knee immobiliser rarely; severe second/third-degree may need immobilisation for weeks or surgical repair — refer.</li>
<li>Meniscal tears: physiotherapy for most; surgery for large, complex or vertical tears, persistent effusion or disabling locking ${r(1)}.</li>
<li>Locked knee (cannot fully extend) or suspected ACL tear in an active person → orthopaedic referral ${r(1)} ${LB.exp("REFERRAL TIMING")}.</li>
</ul>
<h3>Overuse knee pain ${r(2)}</h3>
<ul><li>Patellofemoral pain: quadriceps with balanced hamstring strengthening, arch supports if over-pronation, NSAID; patella-stabilising brace for subluxation.</li><li>Review training load, footwear, alignment; consider stress fracture with focal bony pain.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Analgesia", "First choice " + LB.exp("NOT IN SOURCE")],
[dr("ibuprofen"), "NSAID for pain/overuse " + r(2), "Short course; GI/renal cautions"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults (&gt;55):</b> X-ray after injury (Ottawa); degenerative meniscal tears usually managed without surgery ${r(1)} ${LB.exp("DEGENERATIVE")}.</li>
<li><b>Anticoagulated patients:</b> avoid aspiration; haemarthrosis risk ${r(1)}.</li>
<li><b>Adolescent athletes:</b> jumper's knee, patellar subluxation ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Motorbike crash, knee 'went back into place', foot cool", "Vascular emergency: ABI/CT angiography, vascular + orthopaedic surgery " + r(1)],
["Swollen painful knee, exam impossible", "X-ray by Ottawa, PRICE, crutches, re-examine at 2–3 days " + r(1)],
["Knee keeps giving way months after a twist", "ACL deficiency — orthopaedic review, MRI " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Chronic instability, recurrent meniscal damage, early osteoarthritis, stiffness, popliteal artery and peroneal nerve injury (dislocation), DVT ${r(1)} ${LB.exp("SOME ITEMS")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Re-examine at 2–3 days after acute injury; MRI/referral if not improving after a few weeks ${r(1)}.</li><li>Physiotherapy programme with quadriceps strengthening ${r(2)} ${P("fracture-rehab", "Rehab")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Acute knee injury", [F.d("Gross instability / big haemarthrosis / cool foot?"), F.a, F.b([["Yes", F.e("ABI, CT angiography, surgery")], ["No", F.d("Ottawa criterion?")]]), F.a, F.b([["Yes", F.s("X-ray")], ["No", F.s("No X-ray")]]), F.a, F.e("PRICE + early movement → re-examine 2–3 d → refer if locked/unstable/not improving")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing a reduced dislocation", "Limb loss", "Pulses/ABI in every major knee injury " + r(1)],
["Not testing active extension", "Missed tendon rupture", "Straight-leg raise " + r(1)],
["X-ray for every knee", "Radiation, cost", "Ottawa rules + judgement " + r(1) + " " + r(3)],
["Long immobilisation", "Stiffness, wasting", "Early range of motion " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "List the Ottawa knee rules.", "Age >55; isolated patellar tenderness; fibular head tenderness; cannot flex to 90°; cannot bear weight 4 steps immediately and in ED.")}
${qa("Intern/MO", "Most sensitive bedside test for an acute ACL tear?", "Lachman test.")}
${qa("Registrar", "Why re-examine at 2–3 days?", "Delayed examination is more sensitive than MRI (86% vs 76%) once swelling and spasm settle.")}
${qa("Specialist", "Large haemarthrosis with gross instability — what next?", "Suspect reduced knee dislocation: ABI and CT angiography immediately for popliteal artery injury.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Knee sprains and meniscal injuries. Last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/knee-sprains-and-meniscal-injuries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Knee pain (sports injury). Last updated Nov 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sports-injury/knee-pain" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Validation of the Ottawa knee rule in adults: a single centre study. J Med Radiat Sci. 2020;67(3):193–8. doi:<a href="https://doi.org/10.1002/jmrs.411" target="_blank" rel="noopener">10.1002/jmrs.411</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck knee sprains/meniscus + knee pain", "<span class='pass'>Read</span>", "2025–2026"], ["Ottawa validation study", "<span class='pass'>Read</span>", "PMC7476189"], ["Orthopaedic guideline (e.g. NICE)", "<span class='unv'>Not read</span>", "—"], ["Drug doses", "<span class='unv'>Not given</span>", "Standard analgesia"], ["Bhutan STG", "<span class='unv'>No chapter</span>", "Marked"]], "qc")}` }
]
});
})();
