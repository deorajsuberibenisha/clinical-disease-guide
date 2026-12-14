/* Common fractures in children: buckle (torus), greenstick, physeal (Salter–Harris), toddler's fracture, safeguarding — NEW (batch N-109, 14 Dec 2026).
   Related: trauma-child, supracondylar-child, pulled-elbow, child-abuse, wrist-fractures, bonejoint-child, osteogenesis-imperfecta, clavicle-fractures.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (figures: supracondylar, forearm fractures; splint/cast; refer). Merck Manual
   Professional, Pediatric physeal (growth plate) fractures (growth plate the most fragile part before closure; Salter–Harris; X-ray may be
   normal in types I and V; tenderness over growth plate → splint, re-examine in days; growth disturbance) and Overview of fractures (buckle
   wrist fractures not casted, early mobilisation; greenstick and torus images; children heal faster and remodel; limb length discrepancy).
   Marked: buckle splint duration, toddler's fracture, angulation limits, skeletal survey ages, safeguarding triggers, analgesic doses
   (expert). No image used. */
registerPage({
id: "fractures-child",
title: "Common fractures in children",
subtitle: "Children's bones bend and buckle before they break, and their growth plates are weaker than their ligaments. Most childhood fractures — buckle, greenstick, clavicle, toddler's — heal fast with simple splints. The skills are recognising growth-plate injuries that need follow-up, and spotting fractures that do not fit the story.",
age: "Children 0–16 years", specs: ["paeds", "emerg", "ortho"],
keywords: ["fracture child", "paediatric fracture", "buckle fracture", "torus fracture", "greenstick fracture", "Salter-Harris", "growth plate fracture", "physeal fracture", "toddler's fracture", "forearm fracture child", "non-accidental injury fracture", "plastic deformation"],
related: ["trauma-child", "supracondylar-child", "pulled-elbow", "child-abuse", "wrist-fractures", "bonejoint-child", "osteogenesis-imperfecta", "clavicle-fractures"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Buckle (torus) fractures are stable — <b>not casted</b>, early movement (Merck).${r(2)} The <b>growth plate</b> is the weakest part before closure: tenderness over it with a normal X-ray = Salter–Harris I until proven otherwise — splint and re-examine (Merck).${r(1)} Fractures in non-walking infants or with an inconsistent story need a safeguarding assessment ${LB.exp()}.</p>
<div class="glance">
<div><h4>Buckle</h4><p>Splint, no cast.</p></div>
<div><h4>Greenstick</h4><p>Cast.</p></div>
<div><h4>Physeal</h4><p>Follow up.</p></div>
<div><h4>Toddler</h4><p>Spiral tibia.</p></div>
<div><h4>Remodel</h4><p>Children heal fast.</p></div>
<div><h4>Safeguard</h4><p>Story fits?</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (13.2) illustrates supracondylar and forearm fractures and advises splinting and referral ${r(3)}. Falls from trees, walls and terraces and while playing are the commonest causes ${LB.loc()}. Removable wrist splints are cheaper and avoid return trips for cast removal from remote villages ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Fracture patterns", html: `
${tbl(["Pattern", "Description", "Treatment"], [
["Buckle (torus)", "Cortex bulges, no break (distal radius)", "Removable splint ~3 weeks (Merck; duration expert)"],
["Greenstick", "One cortex broken, bone bent", "Cast; reduce if angulated " + LB.exp()],
["Plastic deformation", "Bone bowed, no fracture line", "Orthopaedics " + LB.exp()],
["Physeal (Salter–Harris I–V)", "Through growth plate", "Splint/cast; III–V orthopaedics (Merck)"],
["Toddler's fracture", "Undisplaced spiral distal tibia, age 9 months–3 years", "Cast/boot 3–4 weeks " + LB.exp()],
["Clavicle", "Common in children (Merck)", "Sling (see clavicle-fractures)"],
["Supracondylar", "Elbow, fall on outstretched hand", "See supracondylar-child"]])}
` },

{ id: "patho", title: "Why children are different", html: `
${tbl(["Feature", "Consequence"], [
["Thick periosteum, porous bone", "Buckle, greenstick fractures " + LB.exp()],
["Open growth plates (weakest point)", "Physeal fractures; growth disturbance (Merck)"],
["Remodelling potential", "Some deformity corrects (Merck)"],
["Fast healing", "Shorter immobilisation (Merck)"]])}
<p>Salter–Harris (SALTR): I Straight across, II Above (metaphysis), III Lower (epiphysis), IV Through both, V Rammed (crush) ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Current", "This guide"], [
["Buckle fracture", "Cast 3–4 weeks + X-ray", "Removable splint, no follow-up X-ray", "Splint (Merck)"],
["Toddler's fracture", "Long-leg cast", "Boot/short cast", "Either " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pain, swelling, deformity, refusal to use limb; toddler refuses to walk.</li>
<li>Palpate along the bone and over growth plates (Merck) ${r(1)}.</li>
<li>Neurovascular check; compartment syndrome (pain on passive stretch).</li>
<li>Safeguarding: age/development vs mechanism, delay, other injuries ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Septic arthritis/osteomyelitis", "Fever, raised CRP (see bonejoint-child)"],
["Pulled elbow", "Toddler, no swelling (see pulled-elbow)"],
["Pathological fracture", "Bone cyst, osteogenesis imperfecta, rickets"],
["Non-accidental injury", "See child-abuse"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["X-ray 2 views", "Fracture pattern (Merck)"],
["Comparison views", "Physeal injuries; may still be normal in SH I and V (Merck)"],
["Repeat X-ray 7–10 days", "Toddler's/occult fractures " + LB.exp()],
["Skeletal survey", "Suspected abuse in < 2 years " + LB.exp()]])}
` },

{ id: "staging", title: "Child fracture tool", html: `
<p>Enter age and X-ray finding and tick flags: the tool gives treatment and safeguarding advice (Merck; expert).</p>
<div class="calc" data-calc="childfx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Analgesia early: ${dr("ibuprofen")} 10 mg/kg + ${dr("paracetamol")} 15 mg/kg; intranasal or IV ${dr("morphine")}/${dr("ketamine")} for reduction ${LB.exp()}.</li>
<li>Splint before X-ray; elevate.</li>
<li>Buckle: removable splint; no follow-up needed (Merck) ${r(2)}.</li>
<li>Greenstick/complete: cast; reduction if angulation beyond limits ${LB.exp()}.</li>
<li>Physeal: splint, re-examine in days; displaced or III–V → orthopaedics (Merck) ${r(1)}.</li>
<li>Safeguarding pathway where indicated (see child-abuse).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("ibuprofen"), "10 mg/kg 8-hourly", "First line"],
[dr("paracetamol"), "15 mg/kg 6-hourly", ""],
[dr("morphine"), "0.1 mg/kg IV", "Severe pain"],
[dr("ketamine"), "1–1.5 mg/kg IV", "Sedation for reduction (trained) " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants (non-mobile)", "Any fracture → safeguarding " + LB.exp()],
["Recurrent fractures", "Osteogenesis imperfecta, rickets"],
["Adolescents", "Growth plates closing — adult patterns"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-year-old fell off bike, distal radius bulge", "Buckle — splint 3 weeks"],
["2-year-old refuses to walk after a twist, X-ray normal", "Toddler's fracture — cast, repeat X-ray"],
["4-month-old with femur fracture 'rolled off bed'", "Safeguarding, skeletal survey"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Growth arrest, limb length discrepancy", "Merck"],
["Malunion", LB.exp()],
["Compartment syndrome", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Physeal fractures: review growth at 6–12 months ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Injured child limb", [F.s("Analgesia, splint, NV check"), F.a, F.d("Story fits?"), F.a, F.b([["No", F.e("Safeguarding")], ["Yes", F.e("X-ray")]]), F.a, F.b([["Buckle", F.e("Splint")], ["Greenstick/complete", F.e("Cast ± reduce")], ["Physeal", F.e("Splint, follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Normal X-ray = no fracture", "Missed SH I", "Treat tenderness"],
["Casting buckle fractures", "Visits, cost", "Removable splint"],
["Not asking how it happened", "Missed abuse", "Check story"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Weakest point of a child's long bone?", "The growth plate (Merck).")}
${qa("Intern/MO", "Which Salter–Harris types can have a normal X-ray?", "I and V (Merck).")}
${qa("Specialist", "How are buckle fractures managed?", "Not casted; early mobilisation (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Pediatric physeal (growth plate) fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/pediatric-physeal-growth-plate-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Overview of fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/overview-of-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "Splint, refer"],
["Merck physeal, overview of fractures", "<span class='pass'>Read directly</span>", "SH, buckle"],
["Durations, toddler, safeguarding", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "childfx"]], "qc")}` }
]
});
