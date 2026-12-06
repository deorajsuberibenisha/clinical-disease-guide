/* Coccydynia (tailbone pain) and coccygeal area pain. NEW disease (batch N-65, 6 Dec 2026).
   Sources read: Merck Manual Professional, Coccygeal Area Pain (Patrick M. Foye, full review Nov 2026: causes from coccyx — hypermobility,
   spurs, dislocation, fracture, OA, rare cancers (chordoma, invasion, metastases) — or nearby structures (fissure, Crohn, haemorrhoids,
   ischial bursitis, levator syndrome, abscess, Tarlov cysts, pilonidal, piriformis, pudendal, retrorectal tumours, SI joint); point with one
   finger; red flags — neurological signs, constitutional symptoms, constant chronic atraumatic pain, pus, rectal mass, bleeding/pain on
   defecation; external palpation reproduces pain, midline 2 finger-breadths above anus; imaging not needed < 2 weeks after minor trauma;
   sitting and standing lateral X-rays if > 2 weeks or major trauma; MRI if persistent unexplained; analgesics, cushions, local anaesthetic
   + steroid injections, rarely coccygectomy; pelvic floor physio; avoid chronic pain syndrome). MedlinePlus 000008 Tailbone trauma
   (backward falls; ring cushion, paracetamol or ibuprofen, stool softener). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "coccydynia",
title: "Coccydynia (Tailbone Pain)",
subtitle: "Pain at the tailbone on sitting, usually after a backward fall or childbirth. Press on the coccyx to confirm; cushions, simple analgesia and time help most — but constant pain without injury, bleeding or a rectal mass needs investigation.",
age: "Adults (more often women)", specs: ["ortho", "medicine", "surg"],
keywords: ["coccydynia", "coccyx pain", "tailbone pain", "pain when sitting", "coccyx fracture", "tailbone injury", "coccygectomy"],
related: ["levator-syndrome", "pilonidal-sinus", "piriformis-syndrome", "anal-fissure", "haemorrhoids-adult", "perianal-abscess"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Coccygeal area pain may come from the coccyx itself or from nearby structures; pressing directly on the coccyx usually reproduces coccyx pain ${r(1)}.</p>
<div class="glance"><div><h4>Typical</h4><p>Midline pain on sitting after a backward fall ${r(1, 2)}.</p></div><div><h4>Examine</h4><p>Point with one finger; press 2 finger-breadths above the anus ${r(1)}.</p></div><div><h4>X-ray</h4><p>Not needed if &lt; 2 weeks after minor trauma; sitting + standing laterals later ${r(1)}.</p></div><div><h4>Treat</h4><p>Cushion, analgesia, stool softener; injection if persistent ${r(1, 2)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Falls on wet floors, ice and steep paths are common causes. A ring or wedge cushion can be improvised from a folded blanket.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Causes", html: `${tbl(["Group", "Examples"], [["Coccyx", "Bruising, hypermobility, dislocation, fracture, spurs, osteoarthritis; rare cancers (chordoma, invasion, metastases) " + r(1)], ["Nearby", "Anal fissure, haemorrhoids, perianal abscess, pilonidal sinus, levator syndrome, piriformis, pudendal nerve, sacroiliac joint, Tarlov cysts, retrorectal tumours " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Coccydynia", [F.s("Fall / childbirth / hypermobility"), F.a, F.e("Coccyx inflamed or unstable → pain on sitting")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree on cushions and simple analgesia; Merck adds injections, pelvic floor physiotherapy and rare coccygectomy ${r(1, 2)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Pain", "Midline, on sitting; bruising after trauma " + r(1, 2)], ["Tenderness", "External palpation of the coccyx reproduces pain " + r(1)], ["Lateral pain", "Suggests a non-coccyx cause " + r(1)]])}<h3>The typical patient</h3><p>A 30-year-old woman slipped on ice and fell on her bottom a week ago; sitting is painful and the coccyx is tender. No X-ray is needed yet: ring cushion, paracetamol or ibuprofen, stool softener; review if not better in 2 weeks ${r(1, 2)}.</p>` },
{ id: "ddx", title: "Red flags", html: `${box("red", "Investigate if", `<ul><li>Neurological symptoms or signs</li><li>Weight loss, fever, fatigue, nodes</li><li>Constant, chronic pain without injury</li><li>Pus or discharge (pilonidal, abscess)</li><li>Rectal mass, bleeding or pain on defecation</li></ul><p>${r(1)}</p>`)}` },
{ id: "invest", title: "Investigations", html: `<ul><li>None needed for acute pain &lt; 2 weeks after minor trauma ${r(1)}.</li><li>Persisting &gt; 2 weeks or major trauma: lateral X-rays sitting and standing (dynamic instability) ${r(1)}.</li><li>Persistent unexplained pain: pelvic MRI ${r(1)}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="coccyxplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Cushions (ring or wedge) to relieve pressure ${r(1, 2)}.</li><li>${D("paracetamol", "Paracetamol")} or ${D("ibuprofen", "ibuprofen")}; stool softener to avoid straining ${r(2)}.</li><li>Persistent: local anaesthetic and glucocorticoid injection; pelvic floor physiotherapy ${r(1)}.</li><li>Rarely coccygectomy ${r(1)}.</li><li>Treat any nearby cause; refer early to avoid chronic pain ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("paracetamol", "Paracetamol")}, ${D("ibuprofen", "ibuprofen")}, ${D("lactulose", "lactulose")} — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>After childbirth: common — same treatment.</li><li>Older adults with constant pain: exclude cancer ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Tailbone pain with discharging pit", "Pilonidal sinus"], ["Constant tailbone pain, no injury, weight loss", "MRI — exclude chordoma or rectal cancer"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Chronic pain syndrome ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 2 weeks; X-ray if not settling ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Tailbone pain", [F.d("Red flags?"), F.a, F.b([["Yes", F.e("Investigate (MRI, rectal exam)")], ["No", F.ok("Cushion, analgesia; X-ray if > 2 weeks")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["X-ray for every fall", "Not before 2 weeks after minor trauma"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Where is coccyx tenderness located?", "Midline, about 2 finger-breadths above/behind the anus.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Foye PM. Coccygeal Area Pain. Merck Manual Professional Version, full review November 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/coccyx-disorders/coccygeal-area-pain" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Tailbone trauma (article 000008). <a href="https://medlineplus.gov/ency/article/000008.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"]], "qc")}` }
]
});
})();
