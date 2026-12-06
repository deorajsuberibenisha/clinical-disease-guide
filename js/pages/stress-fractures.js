/* Stress fractures. NEW disease (batch N-63, 6 Dec 2026).
   Sources read: Merck Manual Professional, Stress Fractures (Paul L. Liebert, full review Nov 2025: small incomplete fractures from repetitive
   stress; metatarsal shafts (march fracture, 2nd metatarsal), tibia, femur, pelvis; runners changing training, poorly conditioned people
   walking long distances with loads (recruits); cavus foot, poor shoes, osteoporosis; female athlete triad; pain after exercise then earlier
   and at rest; groin/thigh pain with weight bearing → proximal femur stress fracture → specialist; X-ray may be normal; bone scan or MRI;
   DXA for femoral/pelvic in women; stop weight bearing, crutches, supportive shoe/boot preferred to cast, about 6 weeks). MedlinePlus patient
   instructions 000553 Metatarsal stress fractures – aftercare (commoner in women; osteoporosis, neuropathy; X-ray may be normal up to 6 weeks;
   special shoe or below-knee cast; heals in 4–12 weeks; rest, elevate, crutches). */
(function () {
registerPage({
id: "stress-fractures",
title: "Stress Fractures",
subtitle: "Small cracks in bone from repeated loading — the metatarsals of recruits and runners, the tibia, and the hip. X-rays are often normal at first; rest from the loading activity heals most in 4–12 weeks, but groin pain on weight bearing needs urgent imaging.",
age: "Adolescents and adults; athletes, recruits, older women", specs: ["ortho", "emerg"],
keywords: ["stress fracture", "march fracture", "metatarsal stress fracture", "tibial stress fracture", "femoral neck stress fracture", "female athlete triad", "fatigue fracture", "insufficiency fracture"],
related: ["shin-splints", "osteoporosis-adult", "fracture-adult", "metatarsalgia", "hip-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Stress fractures are small incomplete fractures caused by repetitive weight-bearing stress, most often in the metatarsal shafts ${r(1)}.</p>
<div class="glance"><div><h4>Who</h4><p>Runners who increase training quickly; recruits marching with loads ${r(1)}.</p></div><div><h4>Pain</h4><p>After exercise at first, then earlier, then at rest ${r(1)}.</p></div><div><h4>X-ray</h4><p>May be normal for up to 6 weeks — MRI or bone scan ${r(1, 2)}.</p></div><div><h4>Red flag</h4><p>Groin or thigh pain on weight bearing → femoral neck stress fracture → specialist ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Seen in police and army recruits and in schoolchildren after long walks on hard roads. Where MRI is not available, treat clinically suspected metatarsal stress fractures with rest and a supportive shoe and repeat the X-ray after 2–3 weeks ${LB.exp()}.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Sites and risk factors", html: `${tbl(["Item", "Detail"], [["Sites", "Metatarsal shafts (2nd most common), tibia, proximal femur, pelvis " + r(1)], ["Training", "Sudden change in intensity or duration; long loaded walks " + r(1)], ["Body", "Cavus (high-arched) foot, poor shoes, osteoporosis, neuropathy " + r(1, 2)], ["Female athlete triad", "Amenorrhoea, low energy availability, low bone density " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Stress fracture", [F.s("Repeated loading beyond muscle shock absorption"), F.a, F.d("Microdamage outpaces repair"), F.a, F.e("Incomplete fracture")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Merck", "MedlinePlus", "This guide"], [["Immobilisation", "Supportive shoe or boot preferred to cast; about 6 weeks", "Special shoe; cast if severe pain; heals 4–12 weeks", "Supportive shoe/boot, crutches; cast only if needed"]])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Early", "Forefoot pain after a long workout that settles soon after " + r(1)], ["Later", "Pain earlier in exercise, then at rest " + r(1)], ["Signs", "Focal tenderness, swelling, pain on foot squeeze " + r(1, 2)], ["Hip", "Deep groin or thigh pain on weight bearing " + r(1)]])}<h3>The typical patient</h3><p>A 19-year-old recruit has forefoot pain after a 20 km march; the 2nd metatarsal shaft is tender and the X-ray is normal. Treat as a march fracture: stop marching, supportive shoe, crutches if painful, review and repeat X-ray in 2–3 weeks ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Shin splints", "Diffuse tibial tenderness, pain eases during exercise"], ["Morton neuroma", "Burning pain between toes"], ["Bone tumour or infection", "Night pain, fever, swelling"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>X-ray first — may be normal early ${r(1, 2)}.</li><li>MRI or bone scan for early diagnosis ${r(1)}.</li><li>Women with femoral or pelvic stress fractures: DXA for osteoporosis ${r(1)}.</li></ul>` },
{ id: "staging", title: "Risk sorter", html: `<div class="calc" data-calc="stressfx"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Stop the loading activity; crutches if walking hurts ${r(1, 2)}.</li><li>Supportive shoe or boot rather than a cast (avoids muscle wasting) ${r(1)}.</li><li>Typically about 6 weeks; healing 4–12 weeks ${r(1, 2)}.</li><li>Rest and elevate for swelling ${r(2)}.</li><li>Proximal femur: specialist referral ${r(1)}.</li><li>Gradual return; correct training errors, shoes and nutrition.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>Paracetamol for pain; treat osteoporosis or vitamin D deficiency if found.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Female athletes: ask about periods and eating ${r(1)}.</li><li>Older women: insufficiency fractures with osteoporosis ${r(1)}.</li><li>Diabetic neuropathy: may be painless — consider Charcot foot ${r(2)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Runner with groin pain on weight bearing", "Urgent MRI; non-weight-bearing; orthopaedics"], ["Amenorrhoeic runner with second stress fracture", "Female athlete triad assessment; DXA"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Complete fracture; femoral neck displacement and avascular necrosis.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 2–6 weeks; return to sport only when pain-free ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Exercise bone pain", [F.d("Hip / groin?"), F.a, F.b([["Yes", F.e("MRI, non-weight-bearing, specialist")], ["No", F.ok("Rest, supportive shoe, X-ray ± MRI")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Normal X-ray = no fracture", "Repeat later or MRI"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Most common metatarsal for a march fracture?", "The second metatarsal.")}${qa("Specialist", "What triad should be considered in a female athlete?", "Amenorrhoea, low energy availability (± eating disorder), low bone mineral density.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Liebert PL. Stress Fractures. Merck Manual Professional Version, full review November 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sports-injury/stress-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus. Metatarsal stress fractures – aftercare (patient instructions 000553). <a href="https://medlineplus.gov/ency/patientinstructions/000553.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Repeat X-ray timing", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
