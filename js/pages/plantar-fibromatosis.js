/* Plantar fibromatosis (Ledderhose disease). NEW disease (batch N-63, 6 Dec 2026).
   Source read: Merck Manual Professional, Plantar Fibromatosis (James C. Connors, full review Oct 2025, updated Sept 2026: benign proliferative
   neoplasia of plantar fascia; nodules seen best with the foot dorsiflexed; most also have palmar nodules at the 4th MCP joint; reported
   links with diabetes, epilepsy, alcohol use disorder may be anecdotal; pain, swelling, sometimes cannot straighten toes; treat only if
   pressure pain — orthoses, glucocorticoid injection into the nodule; surgery usually recurs, painful scar, loss of arch). Single source. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "plantar-fibromatosis",
title: "Plantar Fibromatosis (Ledderhose Disease)",
subtitle: "Firm, painless or tender lumps in the arch of the foot — the foot's version of Dupuytren contracture. Usually leave them alone; cushioned insoles help pressure pain, and surgery tends to make things worse.",
age: "Adults", specs: ["ortho", "medicine"],
keywords: ["plantar fibromatosis", "Ledderhose disease", "lump in arch of foot", "plantar fascia nodule", "plantar fibroma", "foot nodule"],
related: ["dupuytren-contracture", "metatarsalgia", "flat-feet"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A benign proliferation of the plantar fascia that forms fibrous nodules in the arch; treatment is needed only if the nodules hurt with weight bearing ${r(1)}.</p>
<div class="glance"><div><h4>Look</h4><p>Firm nodules along the plantar fascia, easiest to see with the foot dorsiflexed ${r(1)}.</p></div><div><h4>Hands too</h4><p>Most also have palmar nodules (4th MCP joint) ${r(1)}.</p></div><div><h4>Treat</h4><p>Orthoses to offload; steroid injection into the nodule if needed ${r(1)}.</p></div><div><h4>Avoid</h4><p>Surgery — recurrence and painful scars ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Soft cushioned insoles with a cut-out under the nodule can be made locally by physiotherapy departments. Reassure that it is not cancer.</p>${LB.loc()}`)}` },
{ id: "overview", title: "The condition", html: `${tbl(["Feature", "Detail"], [["Nature", "Benign proliferative neoplasia of the plantar fascia " + r(1)], ["Associations", "Palmar (Dupuytren) nodules; diabetes, epilepsy, alcohol use reported but may be anecdotal " + r(1)], ["Symptoms", "Pain, swelling, sometimes inability to straighten the toes " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Plantar fibromatosis", [F.s("Fibroblast proliferation in the plantar fascia"), F.a, F.e("Nodules → pressure pain on standing")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Only one source was read; it advises against early surgery because of recurrence ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Nodules", "Firm, in the medial arch; one or several " + r(1)], ["Pain", "With weight bearing when large " + r(1)], ["Toes", "Sometimes cannot be straightened " + r(1)]])}<h3>The typical patient</h3><p>A 50-year-old man with Dupuytren nodules in his palm notices a lump in the arch of his foot that aches after long walks. Examine with the foot dorsiflexed, reassure, and give a cushioned insole that offloads the nodule ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Plantar fasciitis", "Heel pain on first steps, no lump"], ["Ganglion or lipoma", "Soft, fluctuant or mobile"], ["Soft-tissue sarcoma", "Rapid growth, large, deep — image"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical diagnosis ${r(1)}.</li><li>Ultrasound or MRI if the lump is atypical (growing, large, deep) ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="pfibplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>No treatment if painless ${r(1)}.</li><li>Pressure pain: orthoses redistributing pressure away from the nodules ${r(1)}.</li><li>Glucocorticoid injection into the nodule may be tried ${r(1)}.</li><li>Surgery only for severe disability — recurrence, painful scars and loss of arch are common ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>Simple analgesia: ${D("paracetamol", "paracetamol")}, ${D("ibuprofen", "ibuprofen")} (NEML).</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>People with Dupuytren contracture: look for foot nodules ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Painless arch nodule", "Reassure; observe"], ["Rapidly enlarging foot mass", "Imaging and referral"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Recurrence and scarring after surgery ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review if the nodule grows or pain increases.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Arch nodule", [F.d("Painful?"), F.a, F.b([["No", F.ok("Observe")], ["Yes", F.s("Orthosis → steroid injection → surgery rarely")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Early excision", "Conservative care first"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which hand condition often coexists?", "Dupuytren (palmar) nodules, usually at the 4th MCP joint.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Connors JC. Plantar Fibromatosis. Merck Manual Professional Version, full review October 2025 (updated September 2026). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/plantar-fibromatosis" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck</span>"], ["Second source", "<span class='unv'>Single source</span>"]], "qc")}` }
]
});
})();
