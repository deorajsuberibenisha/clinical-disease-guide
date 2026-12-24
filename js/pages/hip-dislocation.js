/* Traumatic hip dislocation — NEW (batch N-148, 22 Dec 2026, session fac334e4). Sources (search summaries): Merck Professional Hip dislocations (closed reduction as soon as possible, preferably within 6 h; delay increases osteonecrosis; Allis etc.; procedural sedation; ~70% posterior dislocations have acetabular fracture) and How to reduce a posterior hip dislocation (Aug 2025: traction–countertraction; contraindication associated fractures; complications sciatic nerve injury, AVN risk rises > 6 h); StatPearls (95% after MVC have associated injuries needing admission; knee injuries; aortic injury 8% with posterior dislocation); Ochsner J (posterior: limb adducted, flexed, internally rotated, shortened; neurovascular exam before reduction); J Orthop Traumatol 2022 PMC9718901 (consensus reduction within 6 h); Int Orthop series (sciatic injury worse if reduction > 12 h); Medscape (posterior 80–90%). Bhutan STG §13 fracture-dislocation figure only. Marked: weight-bearing timing (expert). */
registerPage({
id: "hip-dislocation",
title: "Traumatic Hip Dislocation",
subtitle: "A native hip dislocates only with great force — a dashboard knee in a crash or a fall from height. The leg is short, flexed, adducted and internally rotated. Reduce within 6 hours to cut the risk of femoral head necrosis, and look hard for other injuries.",
age: "Adults and adolescents", specs: ["ortho","emerg"],
keywords: ["hip dislocation","posterior hip dislocation","anterior hip dislocation","dashboard injury","hip reduction","Allis manoeuvre","avascular necrosis femoral head","sciatic nerve injury","acetabular fracture"],
related: ["trauma-adult","fracture-adult","hipfx-adult","procedural-sedation","osteonecrosis","fat-embolism-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most traumatic dislocations are <b>posterior</b> (80–90%): leg shortened, flexed, adducted, internally rotated.${r(1,2)} <b>Reduce within 6 hours</b> under sedation/anaesthesia — delay increases femoral head osteonecrosis.${r(3)} Check the sciatic nerve before and after, and look for acetabular, femoral, knee and other injuries.${r(3,4)}</p>
<div class="glance">
<div><h4>Posterior</h4><p>Short, flexed, adducted, IR.</p></div>
<div><h4>Anterior</h4><p>Abducted, externally rotated.</p></div>
<div><h4>Clock</h4><p>Reduce < 6 h.</p></div>
<div><h4>Nerve</h4><p>Sciatic: foot drop.</p></div>
<div><h4>After</h4><p>CT for fractures.</p></div>
<div><h4>Fracture?</h4><p>Orthopaedic surgeon.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hip reduction under procedural sedation or spinal anaesthesia is possible at district hospitals with trained staff; when transfer to an orthopaedic surgeon would push the time beyond 6 hours, an experienced doctor should attempt one closed reduction first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Mechanism", "Position"], [["Posterior (most)", "Knee hits dashboard with hip flexed", "Short, flexed, adducted, internally rotated"],["Anterior", "Forced abduction/external rotation", "Abducted, externally rotated, flexed or extended"],["Central (fracture)", "Force through greater trochanter", "Acetabular fracture"]])}
` },

{ id: "patho", title: "Why time matters", html: `
<p>Dislocation stretches and kinks the vessels to the femoral head; the longer the head is out, the higher the risk of avascular necrosis and later arthritis.${r(3,5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Time limit", "Merck/consensus: within 6 h; older series 12 h", "Aim < 6 h"],["Closed reduction with acetabular fracture", "Relative contraindication — orthopaedic consult", "Discuss first; one attempt if surgeon far away " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe pain, cannot bear weight; characteristic leg position.${r(2)}</li><li>Associated: knee (patella, ligaments), femoral shaft/neck, acetabulum, head and chest injuries.${r(4)}</li><li>Sciatic nerve: weak ankle dorsiflexion, numb foot.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Position"], [["Neck of femur fracture", "Short, externally rotated (older patients)"],["Femoral shaft fracture", "Thigh deformity"],["Prosthetic hip dislocation", "Known replacement, low energy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["AP pelvis X-ray", "Diagnosis; femoral neck before reduction"],["Lateral hip", "Direction"],["CT after reduction", "Acetabular/femoral head fragments, congruity"],["Trauma survey", "Other injuries"]])}
` },

{ id: "staging", title: "Hip dislocation tool", html: `
<p>Enter the hours since injury and tick the findings: the tool advises urgency, where to reduce and what to check.</p>
<div class="calc" data-calc="hipdisl"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Trauma primary survey; analgesia (${dr("morphine")}, femoral/fascia iliaca block).</li><li>Neurovascular examination and documentation.${r(2)}</li><li>Closed reduction under procedural sedation or anaesthesia (Allis or similar traction–countertraction) as soon as possible.${r(3)}</li><li>Do not attempt if femoral neck fracture — orthopaedics.${r(3)}</li><li>After reduction: check stability, repeat neurovascular exam, X-ray and CT.${r(3)}</li><li>Irreducible, unstable, fragments in joint → open reduction.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("morphine"), "Analgesia"],[dr("ketamine") + " / " + dr("midazolam"), "Procedural sedation (see procedural-sedation)"],[dr("bupivacaine"), "Fascia iliaca block"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: lower energy can dislocate a child's hip; reduce gently, MRI for cartilage fragments ${LB.exp()}. Prosthetic hips: lower energy, refer to orthopaedics.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Truck driver, posterior dislocation, 3 h, 5 h drive to orthopaedics", "Sedate and reduce locally if trained; then transfer for CT"],["Dislocation + femoral neck fracture", "No closed reduction — urgent orthopaedics"],["Foot drop after reduction", "Document; if new, consider trapped nerve — orthopaedics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Avascular necrosis, post-traumatic arthritis, sciatic nerve injury, recurrent dislocation, heterotopic ossification.${r(3,5)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Protected weight-bearing per orthopaedics; review for AVN (pain, X-ray/MRI) for up to 2 years ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hip dislocation", [F.s("Primary survey, analgesia, NV exam"), F.a, F.d("Femoral neck fracture?"), F.a, F.b([["No", F.e("Sedate, reduce < 6 h, CT")], ["Yes", F.e("Orthopaedic surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying reduction for transfer", "AVN", "Reduce within 6 h"],["Missing knee injury", "Long-term disability", "Examine knee"],["No neuro exam before", "Unclear cause of nerve deficit", "Document first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Leg position in posterior dislocation?", "Short, flexed, adducted, internally rotated.")}
${qa("Intern/MO", "Time target for reduction?", "Within 6 hours.")}
${qa("Specialist", "Imaging after reduction?", "CT for acetabular and femoral head fragments.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Medscape: Hip dislocation in emergency medicine — summary.</li>
<li id="ref-2">Ochsner J (doi 10.31486/toj.17.0079) — summary.</li>
<li id="ref-3">Merck Manual Professional. Hip dislocations; How to reduce a posterior hip dislocation (Aug 2025) — via search summaries.</li>
<li id="ref-4">StatPearls: Hip dislocation — summary.</li>
<li id="ref-5">J Orthop Traumatol 2022 (PMC9718901); Int Orthop case series (PMC2532126) — summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Merck, reviews"],["Bhutan STG", "<span class='warn'>Figure only</span>", "—"],["Local reduction advice", "<span class='warn'>Local adaptation</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hipdisl"]], "qc")}
` }
]
});
