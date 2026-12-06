/* Piriformis syndrome. NEW disease (batch N-65, 6 Dec 2026).
   Source read: Merck Manual Professional, Piriformis Syndrome (Paul L. Liebert, full review Nov 2025: sciatic nerve compressed by piriformis in
   posterior pelvis; uncommon; buttock ache, tingling, numbness along sciatic course into calf/foot; worse running or sitting (toilet, car,
   narrow bicycle seat); diagnosis by exam — Freiberg (forceful internal rotation of flexed thigh), Pace (abduction sitting), Beatty (knee
   raised in side-lying), Mirkin test; imaging only to exclude other causes; differentiation from lumbar disc can be difficult; stop provoking
   activity, change sitting position, posterior hip/piriformis stretches; glucocorticoid injection temporary; NSAIDs; surgery rarely).
   Single guideline source (Merck; it cites Probst PM&R 2019). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "piriformis-syndrome",
title: "Piriformis Syndrome",
subtitle: "Deep buttock pain with tingling down the back of the leg, worse sitting, from the piriformis muscle pressing on the sciatic nerve. Exclude a slipped disc; stretches, avoiding prolonged sitting on hard seats and an NSAID usually help.",
age: "Adults (runners, people who sit long)", specs: ["ortho", "neuro", "medicine"],
keywords: ["piriformis syndrome", "buttock pain sitting", "sciatica not from back", "deep gluteal syndrome", "sciatic nerve entrapment buttock", "Freiberg test"],
related: ["lbp-adult", "coccydynia", "hamstring-strain", "bursitis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Compression of the sciatic nerve by the piriformis muscle causes buttock pain and sometimes sciatica; it is uncommon and diagnosed by examination ${r(1)}.</p>
<div class="glance"><div><h4>Symptoms</h4><p>Buttock ache, tingling or numbness down the back of the thigh, calf, foot ${r(1)}.</p></div><div><h4>Worse</h4><p>Sitting (toilet, car, narrow bicycle seat), running ${r(1)}.</p></div><div><h4>Tests</h4><p>Freiberg, Pace, Beatty manoeuvres reproduce pain ${r(1)}.</p></div><div><h4>Treat</h4><p>Stop provoking activity, stretches, NSAID; injection if needed ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Long sitting on hard benches, low stools or long bus journeys can provoke it. A folded cushion and the clamshell and piriformis stretches can be taught at any physiotherapy unit.</p>${LB.loc()}`)}` },
{ id: "overview", title: "The condition", html: `${tbl(["Feature", "Detail"], [["Anatomy", "Piriformis runs from sacrum to greater trochanter; the sciatic nerve emerges beneath it " + r(1)], ["Frequency", "Uncommon " + r(1)], ["Main mimic", "Lumbar disc sciatica — may be difficult to tell apart " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Piriformis syndrome", [F.s("Running / sitting tightens piriformis"), F.a, F.e("Sciatic nerve compressed → buttock pain, sciatica")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Single source read; it notes that imaging helps only to exclude other causes ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Test", "Positive if pain on…"], [["Freiberg", "Forceful internal rotation of the flexed thigh " + r(1)], ["Pace", "Abduction of the affected leg while sitting " + r(1)], ["Beatty", "Raising the knee a few cm while lying on the unaffected side " + r(1)], ["Mirkin", "Pressure over the piriformis while bending to the floor " + r(1)]])}<h3>The typical patient</h3><p>A 38-year-old taxi driver has right buttock ache with tingling down the back of his leg after long drives; no back pain; straight-leg raise normal; Freiberg test reproduces pain. Advise breaks from sitting, a cushion, piriformis stretches and ibuprofen ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Lumbar disc sciatica", "Back pain, positive straight-leg raise, dermatomal signs " + r(1)], ["Sacroiliac joint pain", "Pain over SI joint, provocation tests"], ["Ischial bursitis / hamstring origin", "Tender ischial tuberosity"], ["Cauda equina", "Saddle numbness, bladder/bowel symptoms — emergency"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical diagnosis ${r(1)}.</li><li>MRI lumbar spine only to exclude disc or other causes ${r(1)}.</li></ul>` },
{ id: "staging", title: "Sciatica sorter", html: `<div class="calc" data-calc="piricheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Temporarily stop running, cycling or any activity causing pain ${r(1)}.</li><li>If sitting hurts: stand or change position to remove buttock pressure ${r(1)}.</li><li>Posterior hip and piriformis stretches (e.g. clamshell) ${r(1)}.</li><li>${D("ibuprofen", "NSAIDs")} for temporary relief ${r(1)}.</li><li>Glucocorticoid injection near the piriformis–sciatic crossing often helps temporarily ${r(1)}.</li><li>Surgery rarely ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("ibuprofen", "Ibuprofen")}, ${D("paracetamol", "paracetamol")} — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Cyclists and runners: adjust training and seat ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Buttock pain plus foot drop", "Not simple piriformis syndrome — urgent imaging"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Chronic pain if untreated; missed disc disease.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review in 4–6 weeks; refer if no improvement or neurological signs ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Buttock pain ± sciatica", [F.d("Back pain, SLR +, neuro deficit?"), F.a, F.b([["Yes", F.e("Disc pathway / imaging")], ["No + piriformis tests +", F.ok("Stretches, NSAID, sitting changes")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Labelling all sciatica as piriformis", "Exclude the spine first"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Describe the Freiberg manoeuvre.", "Pain on forceful internal rotation of the flexed thigh.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Liebert PL. Piriformis Syndrome. Merck Manual Professional Version, full review November 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sports-injury/piriformis-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck</span>"], ["Second source", "<span class='unv'>Single source</span>"]], "qc")}` }
]
});
})();
