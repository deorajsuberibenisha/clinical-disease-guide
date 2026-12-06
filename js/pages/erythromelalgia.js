/* Erythromelalgia. NEW disease (batch N-66, 6 Dec 2026).
   Source read: Merck Manual Professional, Erythromelalgia (William Schuyler Jones, full review Jul 2025, updated Oct 2025: paroxysmal
   vasodilation of small arteries in feet and hands (less often face, ears, knees) with burning pain, heat, redness; primary or secondary to
   diabetes, gout, hypertension, lichen sclerosus, MS, myeloproliferative disorders (PV, thrombocythaemia), RA, spinal cord disorders, SLE,
   venous insufficiency; drugs (nifedipine, bromocriptine); hereditary form from childhood; triggered by warmth (29–32 °C) or exercise,
   relieved by ice water; no trophic changes; Raynaud may coexist; clinical; SCN9A testing in primary; repeat blood counts (may precede MPN by
   years); ddx reflex dystrophy, neuropathy, causalgia, Fabry, cellulitis; avoid warmth, rest, elevate, cool; topical lidocaine, amitriptyline
   + ketamine, capsaicin, menthol; oral mexiletine, carbamazepine; aspirin for MPN-related; gabapentin, venlafaxine, sertraline). Single
   source (Merck cites Caldito JAAD 2024 parts I–II). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "erythromelalgia",
title: "Erythromelalgia",
subtitle: "Attacks of burning, red, hot feet or hands brought on by warmth or exercise and relieved by cold. Check the blood count repeatedly — it can herald polycythaemia or thrombocythaemia, where aspirin works remarkably well.",
age: "Adults; hereditary form in children", specs: ["derm", "medicine", "onc", "neuro"],
keywords: ["erythromelalgia", "burning red feet", "hot painful feet", "red hands heat", "SCN9A", "erythromelalgia polycythaemia aspirin"],
related: ["mpn-polycythaemia", "raynaud-phenomenon", "complex-regional-pain-syndrome", "chilblains", "gout-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Distressing paroxysmal vasodilation of small arteries, mainly of the feet and hands, causing burning pain, heat and redness ${r(1)}.</p>
<div class="glance"><div><h4>Triggers</h4><p>Warmth (29–32 °C) or exercise ${r(1)}.</p></div><div><h4>Relief</h4><p>Cooling, elevation — patients often soak feet in ice water ${r(1)}.</p></div><div><h4>Check</h4><p>FBC repeatedly: polycythaemia vera, thrombocythaemia ${r(1)}.</p></div><div><h4>Treat</h4><p>Avoid warmth; aspirin if MPN; gabapentin and others ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Advise against prolonged ice-water soaking, which damages skin. ${D("aspirin", "Aspirin")} 75 mg, ${D("gabapentin", "gabapentin")} 300 mg, ${D("amitriptyline", "amitriptyline")} and ${D("carbamazepine", "carbamazepine")} are on the NEML.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Causes", html: `${tbl(["Type", "Examples"], [["Primary", "Unknown cause; hereditary SCN9A form from childhood " + r(1)], ["Secondary", "Myeloproliferative disorders (PV, thrombocythaemia), diabetes, gout, hypertension, RA, SLE, MS, spinal cord disorders, venous insufficiency, lichen sclerosus " + r(1)], ["Drugs", "Nifedipine, bromocriptine " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Erythromelalgia", [F.s("Warmth / exercise"), F.a, F.e("Small-artery vasodilation → burning, heat, redness")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Single source; many treatments are listed but none is clearly superior ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Attack", "Burning pain, heat, redness (or darker colour on dark skin) for minutes to hours " + r(1)], ["Sites", "Feet, hands; less often face, ears, knees " + r(1)], ["No trophic changes", "Skin, hair and nails normal " + r(1)], ["Other", "Raynaud phenomenon may coexist " + r(1)]])}<h3>The typical patient</h3><p>A 60-year-old man's feet burn and turn red every evening by the bukhari and after walking; cold water helps. Haemoglobin is 18.5 g/dL. Refer for polycythaemia vera; low-dose aspirin often relieves MPN-related erythromelalgia ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue (Merck)"], [["Complex regional pain syndrome", "After injury, trophic changes"], ["Peripheral neuropathy", "Constant numbness, burning not heat-triggered"], ["Fabry disease", "Young, angiokeratomas, kidney disease"], ["Cellulitis", "Fever, unilateral, constant"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical diagnosis ${r(1)}.</li><li>FBC (repeat over years — may precede MPN), glucose, uric acid, autoimmune tests as indicated ${r(1)}.</li><li>SCN9A genetic test in primary/familial cases ${r(1)}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="emcheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Avoid warmth; rest, elevate, cool the limb ${r(1)}.</li><li>Secondary: treat the cause; ${D("aspirin", "aspirin")} when due to a myeloproliferative disorder ${r(1)}.</li><li>Primary: topical lidocaine, amitriptyline–ketamine, capsaicin or menthol; oral mexiletine or ${D("carbamazepine", "carbamazepine")} ${r(1)}.</li><li>Both forms: ${D("gabapentin", "gabapentin")}, venlafaxine or sertraline may help ${r(1)}.</li><li>Stop causative drugs (nifedipine, bromocriptine) ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("aspirin", "Aspirin"), "75 mg EC tablet"], [D("gabapentin", "Gabapentin"), "300 mg capsule"], [D("carbamazepine", "Carbamazepine"), "200 mg tablet"], [D("lidocaine", "Lidocaine"), "2% gel"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children with lifelong symptoms: hereditary SCN9A form ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Burning feet + platelets 900 × 10⁹/L", "Thrombocythaemia: haematology; aspirin"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Disability; skin damage from prolonged cold immersion ${LB.exp()}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat blood counts periodically ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Hot burning red feet", [F.s("FBC, glucose, urate, drug review"), F.a, F.b([["MPN", F.e("Haematology + aspirin")], ["Other cause", F.ok("Treat cause")], ["Primary", F.ok("Cooling, topical/oral neuropathic agents")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["One normal FBC = no MPN", "Repeat over time"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which blood disorders cause erythromelalgia?", "Myeloproliferative disorders such as polycythaemia vera and essential thrombocythaemia.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Jones WS. Erythromelalgia. Merck Manual Professional Version, full review July 2025 (updated October 2025). <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/erythromelalgia" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck</span>"], ["Second source", "<span class='unv'>Single source</span>"]], "qc")}` }
]
});
})();
