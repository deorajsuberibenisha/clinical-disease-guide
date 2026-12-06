/* Miliaria (heat rash, prickly heat). NEW disease (batch N-65, 6 Dec 2026).
   Sources read: Merck Manual Professional, Miliaria (Shinjita Das, full review Jun 2026: sweat duct obstruction; warm humid weather or
   overdressed, hospitalised, bedridden; crystallina — clear drop-like vesicles, neonates; rubra — itchy prickling papules; pustulosa —
   pustules, neonates; profunda — deeper, larger, painful papules; clinical diagnosis; cool and dry, air conditioning, avoid occlusive
   clothing and thick ointments; topical glucocorticoids ± menthol for rash). MedlinePlus 001966 Babies and heat rashes (lightweight cotton,
   fan, avoid powders, creams and ointments). NEML 2025 (hydrocortisone 1% cream). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "miliaria",
title: "Miliaria (Heat Rash, Prickly Heat)",
subtitle: "Tiny clear blisters or itchy red prickling spots where sweat is trapped in the skin — common in babies who are overwrapped and in hot, humid weather. Cool and dry the skin; avoid thick creams and powders.",
age: "Newborns, infants; anyone in heat or bedbound", specs: ["derm", "paeds", "neo"],
keywords: ["miliaria", "heat rash", "prickly heat", "sweat rash baby", "miliaria crystallina", "miliaria rubra", "overwrapped baby rash"],
related: ["neolocal-child", "nappy-rash", "seb-napkin-dermatitis", "hyperhidrosis", "neotherm-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In miliaria, sweat flow is obstructed and trapped in the skin; it is diagnosed clinically and treated by keeping the skin cool and dry ${r(1)}.</p>
<div class="glance"><div><h4>Types</h4><p>Crystallina (clear vesicles), rubra (prickly red papules), pustulosa, profunda ${r(1)}.</p></div><div><h4>Who</h4><p>Neonates; hot humid weather; overdressed, hospitalised or bedbound people ${r(1)}.</p></div><div><h4>Do</h4><p>Cool, loose cotton clothing, fan ${r(1, 2)}.</p></div><div><h4>Avoid</h4><p>Thick ointments, creams and powders ${r(1, 2)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Common in newborns who are tightly swaddled in several layers and kept near a bukhari in winter, and in summer in the southern foothills. Teach mothers to dress the baby in one more layer than an adult, not many more.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Types", html: `${tbl(["Type", "Level of block", "Appearance"], [["Crystallina", "Uppermost epidermis", "Clear drop-like vesicles that rupture easily; neonates " + r(1)], ["Rubra (prickly heat)", "Mid-epidermis", "Irritated, itchy, prickling red papules " + r(1)], ["Pustulosa", "Mid-epidermis", "Pustules; neonates " + r(1)], ["Profunda", "Dermo-epidermal junction", "Larger, deeper, often painful papules " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Miliaria", [F.s("Heat + occlusion → sweating"), F.a, F.d("Sweat duct blocked"), F.a, F.e("Sweat leaks into skin → vesicles/papules")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Merck", "MedlinePlus"], [["Creams", "Topical steroid for the rash; avoid thick ointments", "Avoid powders, creams and ointments in babies"]])}<p>This guide: cooling first; a mild steroid only for itchy rubra in older children and adults.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Site", "Neck, back, skin folds, covered areas"], ["Context", "Heat, humidity, overdressing, fever, lying on the back in bed " + r(1)]])}<h3>The typical patient</h3><p>A 10-day-old wrapped in three blankets has tiny clear blisters on the neck and chest. Afebrile and feeding well. Unwrap to a single cotton layer, keep the room comfortable; it clears in a few days ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Erythema toxicum", "Blotchy red macules with central papules, first days of life"], ["Neonatal pustular infections / candida", "Ill baby, satellite lesions"], ["Folliculitis", "Pustules centred on hair follicles"], ["Chickenpox", "Fever, lesions in different stages"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical ${r(1)}.</li><li>Swab pustules only if the baby is unwell ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="miliariaplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Cool and dry the skin; avoid sweating conditions; air conditioning or a fan ${r(1, 2)}.</li><li>Loose, light cotton clothing ${r(2)}.</li><li>Avoid occlusive clothing, thick ointments and powders ${r(1, 2)}.</li><li>Itchy rash (older children/adults): topical glucocorticoid such as ${D("hydrocortisone", "hydrocortisone")} 1% ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("hydrocortisone", "Hydrocortisone")} 1% cream — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Newborns: crystallina and pustulosa ${r(1)}.</li><li>Bedbound or febrile adults: miliaria on the back ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Pustules in a febrile, floppy neonate", "Not miliaria until sepsis excluded"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Secondary infection; heat exhaustion with extensive profunda ${LB.exp()}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Clears in days once cool ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Heat rash", [F.d("Baby unwell or febrile?"), F.a, F.b([["Yes", F.e("Assess for infection")], ["No", F.ok("Cool, unwrap, cotton; no creams")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Applying thick creams or powder", "Cool and dry instead"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which type of miliaria causes clear vesicles in neonates?", "Miliaria crystallina.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Das S. Miliaria. Merck Manual Professional Version, full review June 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/sweating-disorders/miliaria" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Babies and heat rashes (article 001966). <a href="https://medlineplus.gov/ency/article/001966.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"]], "qc")}` }
]
});
})();
