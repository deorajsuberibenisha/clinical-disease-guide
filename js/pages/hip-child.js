/* Childhood hip disorders: DDH, Perthes disease, SCFE (and the limping child) — children. NEW page (batch N-31, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Bhutan IMNCI chart booklet 3rd ed (Oct 2024) 6.12.5 DDH (1–2/1000 births; family history and breech; Barlow
   and Ortolani in postnatal period; USG hip if abnormal exam, and before 6 months in all with risk factors; older infant: limited abduction,
   asymmetric folds, short limb; Pavlik < 6 months, spica older; carrying on back with hips flexed-abducted serves same purpose; surgery for late
   presenters/non-responders; serial X-rays). Merck Manual Professional: DDH (Pellegrino, Nov 2026: risks breech, female, torticollis/foot
   deformity, family history, oligohydramnios; Barlow/Ortolani first 3–4 months; benign clicks vs clunk; Galeazzi and limited abduction from 2
   months miss bilateral — retest through first year; ultrasound at 6 weeks for high risk; X-ray after ~4 months; Pavlik/von Rosen; persistent
   after 6 months often surgery; double/triple nappies ineffective); Legg-Calvé-Perthes disease (Renthal, Sept 2025: 5–10 y, boys, ~10% bilateral;
   limp, hip/knee pain; X-ray may be normal early, MRI; skeletal survey if bilateral/familial; exclude hypothyroidism, sickle cell, steroids,
   trauma; containment; osteotomy > 6 y with moderate–severe destruction; 2–3 year course; best < 8 y and lateral pillar > 50%); SCFE (Renthal,
   Sept 2025: early adolescence, boys, obesity; bilateral 1/5, becomes bilateral in up to 2/3; stiffness → limp → pain to thigh/knee (knee 26%,
   thigh 35%); external rotation, limited internal rotation; AP + frog-leg both hips, Klein line; non-weight-bearing; urgent screw fixation; AVN).
   Septic arthritis / Kocher criteria: see this app's bonejoint-child page. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hip-child",
title: "Hip Problems in Children: DDH, Perthes, SCFE",
subtitle: "Screen every newborn hip (Barlow/Ortolani) and re-check abduction through infancy; a limping 5–10-year-old may have Perthes; an overweight teenager with knee pain may have a slipped epiphysis — X-ray both hips, no weight-bearing",
age: "Child · Adolescent", specs: ["paeds", "ortho", "neo"],
keywords: ["developmental dysplasia of the hip", "DDH", "congenital dislocation of hip", "CDH hip", "Barlow", "Ortolani", "Galeazzi", "Pavlik harness", "Perthes", "Legg-Calve-Perthes", "avascular necrosis femoral head child", "SCFE", "SUFE", "slipped capital femoral epiphysis", "Klein line", "limping child", "knee pain hip referred"],
related: ["bonejoint-child", "clubfoot-child", "neolocal-child", "obesity-adult", "growth-monitoring", "fracture-adult", "jia-child", "child-abuse", "thyroid-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>DDH (birth–infancy)</h4><p>Barlow + Ortolani at birth; later limited abduction, uneven folds, short leg. Ultrasound if abnormal or at risk; Pavlik harness under 6 months ${r(1)} ${r(2)}.</p></div>
<div><h4>Perthes (5–10 years)</h4><p>Boy with gradual limp and hip or knee pain; avascular necrosis of the femoral head; X-ray may be normal early ${r(3)}.</p></div>
<div><h4>SCFE (early teens)</h4><p>Overweight adolescent; limp, thigh or <b>knee</b> pain, leg externally rotated. X-ray both hips (AP + frog-leg). No weight-bearing, urgent screw fixation ${r(4)}.</p></div>
<div><h4>Fever + limp</h4><p>Septic arthritis until proven otherwise — Kocher criteria ${P("bonejoint-child", "Bone & joint infection")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan IMNCI (2024) asks for Barlow and Ortolani testing in every newborn, hip ultrasound for abnormal findings and for all babies with risk factors before 6 months, and orthopaedic referral ${r(1)}. Carrying a baby on the back with hips flexed and apart (as in traditional back-carrying) helps the same position the harness gives ${r(1)}; tight swaddling with legs straight should be avoided ${LB.exp("SWADDLING ADVICE STANDARD")}.</p>`)}
` },

{ id: "overview", title: "Who gets what", html: `
${tbl(["Condition", "Age", "Risk factors"], [
["DDH", "Birth – 1 year (late presenters walk with a limp)", "Breech, female, family history, oligohydramnios, torticollis, foot deformity " + r(2) + "; 1–2 per 1000 births " + r(1)],
["Transient synovitis", "3–10 years", "Recent viral illness " + LB.exp("STANDARD")],
["Perthes", "5–10 years, boys; ~10% bilateral", "~10% familial; exclude hypothyroidism, sickle cell, steroids, trauma " + r(3)],
["SCFE", "Early adolescence, boys", "Obesity; 1/5 bilateral at presentation, up to 2/3 eventually " + r(4)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${tbl(["Condition", "Mechanism"], [["DDH", "Lax ligaments / in-utero position → shallow acetabulum, subluxation or dislocation " + r(2)], ["Perthes", "Idiopathic avascular necrosis of the capital epiphysis → fragmentation → remodelling over 2–3 years " + r(3)], ["SCFE", "Weak growth plate (obesity, hormones, trauma) → neck slips up and forward on the epiphysis; risk of AVN " + r(4)]])}` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Who gets hip ultrasound", "IMNCI: abnormal exam, and all with risk factors before 6 months " + r(1) + "; Merck: high-risk at 6 weeks " + r(2)],
["Splint type", "Pavlik commonest; moderate evidence that von Rosen splint may be better for unstable hips " + r(2)],
["Double nappies", "Not effective " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>DDH ${r(1)} ${r(2)}</h3>
<ul><li>Newborn: Barlow (hip dislocates on adduction + push back) and Ortolani (clunk as it reduces on abduction + lift). Soft clicks are usually benign — recheck.</li><li>From 2 months: Galeazzi sign (knee lower on affected side), limited abduction, asymmetric folds; bilateral DDH can look symmetrical — keep re-checking in year 1.</li><li>Walking child: limp, leg-length difference, waddling if bilateral.</li></ul>
<h3>Perthes ${r(3)}</h3>
<p>Gradual limp, hip or knee pain, reduced movement, thigh wasting.</p>
<h3>SCFE ${r(4)}</h3>
<p>Stiffness, then limp, then pain in groin, thigh or knee (knee pain in 26%, thigh 35%); leg externally rotated; limited flexion, abduction and internal rotation; Trendelenburg gait.</p>
<h3>The typical patient</h3>
<p>A 12-year-old overweight boy has had right knee pain and a limp for 5 weeks; knee exam normal, right hip internal rotation painful and limited, leg turns out on hip flexion. → SCFE until proven otherwise: stop weight-bearing (crutches/wheelchair), AP and frog-leg X-ray of both hips, urgent orthopaedic fixation ${r(4)}.</p>
` },

{ id: "ddx", title: "Limping child — differential", html: `
${tbl(["Condition", "Clue"], [
["Septic arthritis / osteomyelitis", "Fever, refuses to bear weight, high CRP/ESR/WBC " + P("bonejoint-child", "Kocher criteria")],
["Transient synovitis", "Well, afebrile or low fever, recent viral illness, normal CRP " + P("bonejoint-child", "Bone & joint")],
["Fracture / NAI", "Toddler's fracture; injuries inconsistent with story " + P("child-abuse", "Child abuse")],
["JIA", "Morning stiffness > 6 weeks " + P("jia-child", "JIA")],
["Leukaemia, bone tumour", "Night pain, pallor, bruising " + P("bone-tumours", "Bone tumours")],
["TB hip", "Chronic, night cries, weight loss " + P("potts-adult", "Spinal/bone TB") + " " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>DDH:</b> hip ultrasound (Graf types) under ~4 months; X-ray once the head ossifies (after ~4 months) ${r(2)}; serial X-rays on treatment ${r(1)}.</li>
<li><b>Perthes:</b> AP and frog-leg X-ray (flattening, fragmentation, sclerosis); MRI if X-ray normal; skeletal survey if bilateral/familial; consider TSH, sickle test ${r(3)}.</li>
<li><b>SCFE:</b> AP and frog-leg lateral of <b>both</b> hips — widened physis, head below Klein's line; ultrasound/MRI if X-ray normal but suspicion high ${r(4)}.</li>
<li>Fever: FBC, CRP/ESR, blood culture, ultrasound ± aspiration ${P("bonejoint-child", "Bone & joint")}.</li>
</ul>
` },

{ id: "staging", title: "Hip in a child — helper", html: `<div class="calc" data-calc="hipkid"></div>` },

{ id: "manage", title: "Management", html: `
<h3>DDH ${r(1)} ${r(2)}</h3>
<ul><li>Unstable or dislocated hip → orthopaedics. Under 6 months: Pavlik harness (or other abduction splint) keeping hips flexed and abducted.</li><li>Older or failed harness: closed reduction and spica cast; open surgery for late presenters (IMNCI: those not responding by 3–4 years).</li><li>Monitor with ultrasound/X-ray; avascular necrosis is the main treatment complication.</li></ul>
<h3>Perthes ${r(3)}</h3>
<ul><li>Aim: keep the femoral head round and contained — activity modification, rest, traction, abduction casts/braces.</li><li>Over 6 years with moderate–severe collapse: surgery (e.g. femoral osteotomy).</li><li>Analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")} ${LB.exp("STANDARD ANALGESIA")}.</li></ul>
<h3>SCFE ${r(4)}</h3>
<ul><li>Non-weight-bearing immediately; urgent referral; in-situ screw fixation across the physis.</li><li>Do not attempt manipulation ${LB.exp("STANDARD")}. Watch the other hip (bilateral in up to 2/3).</li><li>Weight management after recovery ${P("obesity-adult", "Obesity")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No disease-modifying drugs. Analgesia: ${dr("paracetamol")} or ${dr("ibuprofen")} at weight-based doses ${LB.exp("STANDARD")}. Bisphosphonates in Perthes are experimental ${r(3)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Breech babies and family history:</b> hip ultrasound before 6 months even if exam normal ${r(1)}.</li>
<li><b>Atypical SCFE (under 10, thin, or older):</b> check thyroid, kidney function and growth/endocrine causes ${LB.exp("ENDOCRINE SCFE STANDARD")} ${P("thyroid-child", "Thyroid")}.</li>
<li><b>Children with cerebral palsy:</b> hip surveillance for spastic dislocation ${LB.exp("STANDARD")} ${P("devdelay-child", "CP")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Teen with knee pain, normal knee X-ray", "Examine the hip; X-ray both hips " + r(4)],
["Hip 'click' at 6-week check", "Recheck; refer for ultrasound if clunk, asymmetry or risk factors " + r(2) + " " + r(1)],
["Toddler presents walking with a limp and short leg", "Late DDH — X-ray pelvis, orthopaedics " + r(1)],
["Family cannot travel for harness review", "Teach correct harness use; back-carrying with hips apart " + r(1) + " " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Untreated DDH: leg shortening, pain, gait problems, early osteoarthritis ${r(1)} ${r(2)}. Perthes: residual head deformity and later OA ${r(3)}. SCFE: avascular necrosis, chondrolysis, slip progression, contralateral slip ${r(4)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Hip examination at every infant visit in year 1 ${r(2)}.</li><li>Perthes: follow to skeletal maturity ${LB.exp("STANDARD")}. SCFE: watch the other hip until growth plates close ${r(4)} ${LB.exp("DURATION STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. SCFE: on the AP film, Klein's line along the top of the femoral neck no longer cuts the epiphysis on the slipped side ${r(4)}.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with hip problem", [F.d("Fever / unwell / cannot bear weight?"), F.a, F.b([["Yes", F.s("Septic arthritis pathway")], ["No", F.s("By age")]]), F.a, F.b([["< 1 y", F.s("DDH: ultrasound → harness")], ["5–10 y", F.s("Perthes: X-ray/MRI → containment")], ["10–16 y", F.s("SCFE: NWB, X-ray both hips → fixation")]]), F.a, F.e("Orthopaedic follow-up")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Examining only the knee", "SCFE missed until severe slip", "Always examine the hip " + r(4)],
["Relying on asymmetry", "Bilateral DDH missed", "Check abduction range each visit " + r(2)],
["Letting suspected SCFE walk", "Slip progresses, AVN", "Non-weight-bearing " + r(4)],
["Normal early X-ray = no Perthes", "Delay", "MRI if symptoms persist " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which manoeuvre dislocates an unstable hip?", "Barlow (adduct and push posteriorly).")}
${qa("Intern/MO", "Teen with knee pain and externally rotated leg?", "SCFE — X-ray both hips, no weight-bearing.")}
${qa("Registrar", "Perthes prognosis is best when?", "Under 8 years and lateral pillar height > 50%.")}
${qa("Specialist", "Why repeat hip abduction checks through infancy?", "Galeazzi and abduction asymmetry miss bilateral DDH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness (IMNCI) chart booklet, 3rd ed, Oct 2024 — 6.12.5 DDH and newborn examination.</li>
<li id="ref-2">Merck Manual Professional. Developmental dysplasia of the hip. Nov 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-musculoskeletal-anomalies/developmental-dysplasia-of-the-hip-ddh" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Legg-Calvé-Perthes disease. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/bone-disorders-in-children/legg-calv%C3%A9-perthes-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Merck Manual Professional. Slipped capital femoral epiphysis. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/bone-disorders-in-children/slipped-capital-femoral-epiphysis-scfe" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Bhutan IMNCI 2024", "<span class='pass'>Read</span>", "DDH section"], ["Merck DDH, Perthes, SCFE", "<span class='pass'>Read</span>", "2025–2026"], ["AAOS 2022 DDH guideline", "<span class='unv'>Not read</span>", "Cited via Merck"]], "qc")}` }
]
});
})();
