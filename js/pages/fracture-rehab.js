/* Rehabilitation after fractures and hip surgery (fixation or replacement) — adults. NEW page (batch N-24, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Hip surgery rehabilitation' (last updated Dec 2025: start as soon as possible after hip fracture
   repair or replacement; first strengthen unaffected side and prevent atrophy; initially only isometric exercise of the fully extended affected limb; no
   pillow under the knee (hip/knee flexion contracture); replacement rehabilitates faster than nail-and-plate/pin fixation; weight-bearing set by surgeon;
   typical after replacement — days 1–2 bed rest or mobility with partial weight-bearing as tolerated, days 3–5 partial weight-bearing, days 6–8 full weight-
   bearing with aids, ambulation exercises after 4–8 days, stairs after ~day 11; daily trunk and quadriceps exercises; avoid prolonged heavy lifting/pushing,
   stooping, reaching, jumping; one or two canes similar stress; avoid long sitting on low chairs, use chair arms, keep legs uncrossed; OT — keep hip aligned,
   high stool for chores, cushion on car seat, reachers and long shoe horns; posterior vs direct anterior approach precautions differ).
   Merck 'Overview of fractures' (last updated Nov 2026: RICE/PRICE; immobilisation; complications — stiffness especially knee, elbow, shoulder in older
   people and with prolonged immobilisation; osteoarthritis after articular fractures; PE risk high with hip/pelvic fracture; nonunion factors incl.
   corticosteroids). Merck 'Physical therapy' and 'Overview of rehabilitation' (Dec 2025/May 2026: referral states weight-bearing restrictions).
   Bhutan STG 2024: fracture first aid in trauma chapters; no rehab protocol found. Upper-limb fracture rehab specifics not read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "fracture-rehab",
title: "Rehabilitation After Fractures and Hip Surgery",
subtitle: "Get moving early within the surgeon's weight-bearing limits, keep joints moving that are not immobilised, never put a pillow under the knee after hip surgery — and prevent falls, clots and stiffness",
age: "Adult", specs: ["rehab", "ortho"],
keywords: ["fracture rehabilitation", "hip fracture rehabilitation", "hip replacement rehabilitation", "total hip arthroplasty exercises", "weight bearing as tolerated", "partial weight bearing", "physiotherapy after fracture", "joint stiffness after cast", "hip precautions", "walking aids", "falls prevention", "isometric exercises", "quadriceps exercises"],
related: ["hipfx-adult", "fracture-adult", "osteoporosis-adult", "vte-adult", "oa-adult", "sprain-adult", "stroke-rehab", "amputation-prosthetics", "compartment-adult", "trauma-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Early, structured rehabilitation after fracture treatment restores walking and function and prevents stiffness, contractures, clots and deconditioning. After hip replacement most people walk with aids within about a week ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Day 1</h4><p>Isometric exercises of the straight operated leg; strengthen the other side; no pillow under the knee ${r(1)}.</p></div>
<div><h4>Weight-bearing</h4><p>As set by the surgeon — write it on the referral ${r(1)} ${r(3)}.</p></div>
<div><h4>Hip replacement</h4><p>Partial → full weight-bearing by days 6–8; stairs ~day 11 ${r(1)}.</p></div>
<div><h4>Watch</h4><p>Stiffness (knee, elbow, shoulder in older people), PE after hip/pelvic fracture ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No national fracture-rehabilitation protocol was found. Many patients go home early to houses with steep stairs and floor seating — teach stair technique, raised seating and toilet aids before discharge ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Typical course after hip replacement", html: `
${tbl(["Time", "Activity " + r(1)], [
["Days 1–2", "Bed rest or mobilising with partial weight-bearing as tolerated; isometric exercises"],
["Days 3–5", "Partial weight-bearing"],
["Days 6–8", "Full weight-bearing with walking aids"],
["Days 4–8 onward", "Walking exercises once full weight-bearing and balanced"],
["~Day 11", "Stair-climbing exercises"]
])}
<p>Fixation (nail/plate/pins) usually progresses more slowly than replacement ${r(1)}.</p>
` },

{ id: "patho", title: "Why early rehab matters", html: `${F.chart("Immobility harms", [F.s("Pain + immobilisation"), F.a, F.s("Muscle atrophy, joint stiffness, contracture"), F.a, F.s("Clots, pneumonia, pressure injury, delirium"), F.a, F.e("Early safe movement prevents most of these")])} <p>${r(1)} ${r(2)} ${LB.exp("PNEUMONIA/DELIRIUM NOT IN SOURCE")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Weight-bearing", "Set by the surgeon, procedure, pain, age, health " + r(1)],
["Hip precautions", "Differ between posterior and direct anterior approaches " + r(1)],
["One or two canes", "Similar hip stress; two may hinder daily tasks " + r(1)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Fracture type and fixation, weight-bearing order, pain, other injuries ${r(1)} ${r(2)}.</li>
<li>Pre-injury mobility, home layout (stairs, toilet, seating), carers ${r(3)}.</li>
<li>Range of motion of joints next to the fracture; swelling; calf tenderness ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 74-year-old woman is day 2 after hemiarthroplasty for a hip fracture; she lies with a pillow under her knee. → Remove pillow; quadriceps and gluteal isometrics, ankle pumps; stand with frame, partial weight-bearing as tolerated; OT for high chair, raised toilet, reacher; VTE prophylaxis; osteoporosis treatment ${r(1)} ${P("hipfx-adult", "Hip fracture")}.</p>
` },

{ id: "ddx", title: "Problems during rehab", html: `
${tbl(["Problem", "Think of"], [
["Sudden breathlessness, chest pain", "Pulmonary embolism " + r(2) + " " + P("vte-adult", "VTE")],
["Hip pain with shortening/rotation after replacement", "Dislocation " + LB.exp("NOT IN SOURCE")],
["Severe pain under a cast, pain on stretch", P("compartment-adult", "Compartment syndrome")],
["Persistent pain months later", "Nonunion, osteoarthritis " + r(2)]
])}
` },

{ id: "invest", title: "Monitoring", html: `<ul><li>Pain, wound, swelling, range of motion, walking distance; x-ray if concerns ${r(2)} ${LB.exp("FOLLOW-UP IMAGING")}.</li></ul>` },

{ id: "staging", title: "Hip surgery rehab stage", html: `<div class="calc" data-calc="hiprehab"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Any fracture ${r(2)}</h3>
<ul>
<li>PRICE early (protection, rest, ice, compression, elevation); move all joints that are not immobilised.</li>
<li>After cast/splint removal: progressive range of motion and strengthening — knees, elbows and shoulders stiffen easily in older people.</li>
</ul>
<h3>Hip fracture surgery / replacement ${r(1)}</h3>
<ul>
<li>Start as soon as possible; isometrics of the extended limb; strengthen the unaffected side; no pillow under the knee.</li>
<li>Progress weight-bearing as ordered; walking aids; stairs when ready.</li>
<li>Daily trunk and quadriceps exercises.</li>
<li>Avoid heavy lifting/pushing, stooping, reaching, jumping, long sitting on low chairs; use chair arms; keep legs uncrossed.</li>
<li>OT: high stool for chores, cushion on car seat, reachers, long shoe horn.</li>
</ul>
<h3>Prevent the next fracture</h3><ul><li>Falls assessment and osteoporosis treatment ${P("osteoporosis-adult", "Osteoporosis")} ${LB.exp("NOT IN REHAB SOURCE")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Analgesia to allow exercise (${dr("paracetamol")}); thromboprophylaxis per ${P("vte-adult", "VTE")}; bone protection per ${P("osteoporosis-adult", "Osteoporosis")} ${LB.exp("NOT IN SOURCE")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> higher stiffness risk; many need inpatient rehab ${r(1)} ${r(2)}.</li>
<li><b>Patients on steroids:</b> slower healing ${r(2)}.</li>
<li><b>Hemiplegia + hip fracture:</b> poor functional prognosis — prevent falls ${LB.exp("FROM STROKE REHAB PAGE")} ${P("stroke-rehab", "Stroke rehab")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient refuses to get up because of pain", "Optimise analgesia before sessions; explain risks of bed rest " + r(1)],
["Lives with floor seating", "Raised seat, avoid deep hip flexion early " + LB.loc()],
["Stiff elbow 6 weeks after cast", "Active range-of-motion programme, physio " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Joint stiffness, flexion contracture, DVT/PE, osteoarthritis, nonunion, falls and re-fracture ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Orthopaedic review per surgeon; home exercise programme; falls and bone-health review ${r(1)} ${LB.exp("SCHEDULE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("After hip surgery", [F.s("Day 1–2: isometrics, transfers, PWB as tolerated"), F.a, F.s("Days 3–5: PWB walking with frame"), F.a, F.s("Days 6–8: FWB with aids"), F.a, F.s("~Day 11: stairs"), F.a, F.e("Home: exercises, precautions, falls/bone health")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Pillow under the knee", "Hip/knee flexion contracture", "Keep leg straight " + r(1)],
["Weight-bearing order not written", "Over- or under-loading", "State it on the referral " + r(3)],
["Low soft chairs at home", "Hard to stand, hip strain", "High firm chair with arms " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First exercises after hip surgery?", "Isometric exercises of the straight operated leg; strengthen the other side.")}
${qa("Intern/MO", "When does stair practice usually start after hip replacement?", "About day 11.")}
${qa("Registrar", "Which joints stiffen most after fractures in older people?", "Knee, elbow, shoulder.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hip surgery rehabilitation. Last updated Dec 2025. <a href="https://www.merckmanuals.com/professional/special-subjects/rehabilitation/hip-surgery-rehabilitation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Overview of fractures. Last updated Nov 2026.</li>
<li id="ref-3">Merck Manual Professional. Overview of rehabilitation. Last updated May 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck hip rehab + fracture overview", "<span class='pass'>Read</span>", "2025–2026"], ["Upper-limb fracture rehab detail", "<span class='unv'>Not read</span>", "Marked"], ["Second guideline", "<span class='unv'>Not read</span>", "Merck only"]], "qc")}` }
]
});
})();
