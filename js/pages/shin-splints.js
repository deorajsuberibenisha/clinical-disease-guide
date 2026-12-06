/* Shin splints (medial tibial stress syndrome). NEW disease (batch N-63, 6 Dec 2026).
   Sources read: Merck Manual Professional, Shin Splints (Paul L. Liebert, full review Nov 2025: nonspecific lower-leg pain in running sports;
   repetitive impact; specific causes stress fracture, exertional compartment syndrome, periostitis, pronation; pain starts with activity then
   lessens; pain at rest suggests stress fracture; posteromedial distal tibial tenderness; X-ray usually normal; MRI/bone scan if stress
   fracture suspected; compartment pressure testing; stop running until pain-free, ice, NSAIDs, calf stretching, cross-training (swimming),
   gradual return, supportive shoes, avoid hard surfaces, dorsiflexion strengthening; severe pain, swelling or discolouration → specialist).
   MedlinePlus patient instructions 000654 Shin splints – self-care (causes: sudden training change, hills, hard surfaces, flat feet, worn
   shoes — lose over half shock absorption after 400 km; rest 2–4 weeks). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "shin-splints",
title: "Shin Splints (Medial Tibial Stress Syndrome)",
subtitle: "Aching along the inner shin in runners, dancers, recruits and students who suddenly train harder. Rest from impact, ice and stretching fix most; pain at rest or a single tender spot means a stress fracture until proved otherwise.",
age: "Adolescents and adults who run or march", specs: ["ortho", "emerg", "medicine"],
keywords: ["shin splints", "medial tibial stress syndrome", "MTSS", "shin pain running", "leg pain exercise", "exertional leg pain", "tibial periostitis"],
related: ["stress-fractures", "compartment-adult", "flat-feet", "hamstring-strain", "leg-pain-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Shin splints is nonspecific lower-leg pain from repetitive impact during running sports ${r(1)}.</p>
<div class="glance"><div><h4>Pattern</h4><p>Pain at the start of exercise that eases as it continues ${r(1)}.</p></div><div><h4>Warning</h4><p>Pain at rest → think stress fracture ${r(1)}.</p></div><div><h4>Treat</h4><p>Stop running until pain-free (often 2–4 weeks), ice, NSAID, stretching, swimming ${r(1, 2)}.</p></div><div><h4>Prevent</h4><p>Gradual training increases, good shoes, softer surfaces ${r(1, 2)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Common in school sports, archery training runs and police and military recruits training on hard roads and hills. Running on grass or earth tracks and replacing worn shoes helps.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Causes and risks", html: `${tbl(["Factor", "Detail"], [["Overload", "Repetitive impact from running, vigorous walking, hiking " + r(1)], ["Training errors", "Sudden increase in intensity or distance, hills, stop-start sports " + r(2)], ["Surface and shoes", "Hard surfaces; worn shoes lose over half their shock absorption after about 400 km " + r(2)], ["Feet", "Flat or very rigid arches; excessive pronation " + r(1, 2)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Shin splints", [F.s("Repetitive loading"), F.a, F.e("Overloaded muscle–tendon unit and bone surface → medial shin pain")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Merck", "MedlinePlus", "This guide"], [["Rest", "Stop running until pain-free", "At least 2–4 weeks off the sport", "Both"]])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Pain", "Front or inner shin; starts with activity then eases " + r(1)], ["Tenderness", "Diffuse along the posteromedial distal tibia " + r(1)], ["Rest pain", "Suggests stress fracture " + r(1)]])}<h3>The typical patient</h3><p>A 17-year-old girl doubled her running for a school race and now has aching along both inner shins. Tenderness is diffuse; no single point. Advise 2–4 weeks off running, swimming instead, ice, ibuprofen and calf stretches, then a gradual return ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Tibial stress fracture", "Focal bony tenderness, pain at rest " + r(1)], ["Exertional compartment syndrome", "Tight, aching leg that builds with exercise; numbness; needs pressure testing " + r(1)], ["Acute compartment syndrome", "Severe pain, swelling, discolouration — emergency " + r(1)]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>History and examination alone usually ${r(1)}.</li><li>X-ray usually normal; MRI or bone scan if a stress fracture is suspected ${r(1)}.</li></ul>` },
{ id: "staging", title: "Shin pain sorter", html: `<div class="calc" data-calc="shincheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Stop running until it causes no pain ${r(1)}.</li><li>Ice, ${D("ibuprofen", "NSAID")} (e.g. ibuprofen 400 mg three times daily with food), calf stretches ${r(1)}.</li><li>Cross-train without impact (swimming, cycling) ${r(1)}.</li><li>Gradual return; supportive shoes; avoid hard surfaces; strengthen ankle dorsiflexors ${r(1)}.</li><li>Severe pain not settling with rest, swelling or discolouration → specialist ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("ibuprofen", "Ibuprofen")} 400 mg; ${D("paracetamol", "paracetamol")} — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Female athletes with recurrent bony pain: check menstrual history and diet (female athlete triad) — see Stress fractures.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["One finger-point tender spot on the tibia", "Treat as stress fracture: imaging, rest"], ["Leg tightness after 10 min every run, settles quickly", "Exertional compartment syndrome — refer"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Progression to stress fracture if training continues.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Return to running gradually once pain-free ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Exertional shin pain", [F.d("Pain at rest or focal bone tenderness?"), F.a, F.b([["Yes", F.e("Stress fracture work-up")], ["No", F.ok("Shin splints: rest, ice, NSAID, stretch, gradual return")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Running through pain", "Rest until pain-free"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "What feature suggests a stress fracture rather than shin splints?", "Pain at rest or focal bony tenderness.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Liebert PL. Shin Splints. Merck Manual Professional Version, full review November 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sports-injury/shin-splints" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus. Shin splints – self-care (patient instructions 000654). <a href="https://medlineplus.gov/ency/patientinstructions/000654.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Ibuprofen dose", "<span class='pass'>NEML strength; standard adult dose</span>"]], "qc")}` }
]
});
})();
