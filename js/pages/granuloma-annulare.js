/* Granuloma annulare. NEW disease (batch N-66, 6 Dec 2026).
   Sources read: Merck Manual Professional, Granuloma Annulare (Julia Benedetti, full review Sept 2026: benign self-limited granulomatous
   dermatosis; annular plaques, papules, nodules; extremities (dorsal feet, legs, hands, fingers); women; asymptomatic or slightly tender;
   central clearing or depression; generalised forms; hypopigmented on dark skin; clinical ± biopsy; no scale and not itchy unlike tinea;
   treatment often unnecessary — resolution may take years; localised: potent topical/intralesional steroids, tacrolimus, cryotherapy,
   phototherapy; widespread: hydroxychloroquine, isotretinoin, dapsone, ciclosporin). MedlinePlus 000833 Granuloma annulare (children and
   young adults; sometimes diabetes or thyroid disease; may be slightly itchy; subcutaneous nodules). NEML 2025. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "granuloma-annulare",
title: "Granuloma Annulare",
subtitle: "Smooth rings of skin-coloured or pinkish bumps on the backs of the hands and feet that are often mistaken for ringworm. There is no scale and little itch; it is harmless and usually fades, though it can take years.",
age: "Children, young adults; women more", specs: ["derm", "paeds"],
keywords: ["granuloma annulare", "ring rash not ringworm", "annular plaque hands feet", "skin ring bumps", "non-scaly ring rash"],
related: ["fungal-skin", "lichen-planus", "dm-adult", "thyroid-adult", "sarcoidosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A benign, chronic, idiopathic condition of papules, plaques or nodules that expand into a ring around normal or slightly depressed skin ${r(1)}.</p>
<div class="glance"><div><h4>Where</h4><p>Backs of hands, fingers, feet, legs ${r(1)}.</p></div><div><h4>Key point</h4><p>No scale, usually no itch — unlike tinea ${r(1)}.</p></div><div><h4>Associations</h4><p>Sometimes diabetes or thyroid disease ${r(2)}.</p></div><div><h4>Treat</h4><p>Often none; potent topical steroid if bothersome ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Commonly treated as ringworm for months. No scale on scraping and no response to antifungals suggests granuloma annulare. ${D("clobetasol", "Clobetasol")} 0.05% cream and tacrolimus ointment are on the NEML.</p>${LB.loc()}`)}` },
{ id: "overview", title: "The condition", html: `${tbl(["Feature", "Detail"], [["Course", "Self-limited; may take years " + r(1)], ["Who", "Children and young adults; women " + r(1, 2)], ["Forms", "Localised, generalised, subcutaneous nodules " + r(1, 2)], ["Dark skin", "May look hypopigmented " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Granuloma annulare", [F.s("Unknown trigger"), F.a, F.e("Dermal granulomas arranged in rings")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck: usually asymptomatic; MedlinePlus: may be slightly itchy ${r(1, 2)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Lesions", "Smooth papules/plaques; pink, yellow-tan, bluish or skin-coloured " + r(1)], ["Shape", "Rings with clear or depressed centre " + r(1)], ["Symptoms", "Usually none; occasionally tender or slightly itchy " + r(1, 2)]])}<h3>The typical patient</h3><p>A 10-year-old girl has a ring of smooth bumps on the back of her hand, treated for 2 months with clotrimazole without change. No scale, no itch. Reassure; it usually fades without treatment ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Tinea corporis", "Scaly, itchy edge; fungal scraping positive " + r(1)], ["Leprosy (tuberculoid)", "Anaesthetic patch, thickened nerves — important in Bhutan"], ["Sarcoidosis", "Systemic features"], ["Erythema migrans", "Tick bite, expanding red ring"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical; skin biopsy if unsure ${r(1)}.</li><li>Test sensation over the lesion (exclude leprosy) ${LB.loc()}.</li><li>Consider glucose and thyroid tests ${r(2)}.</li></ul>` },
{ id: "staging", title: "Ring rash sorter", html: `<div class="calc" data-calc="gacheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Often no treatment — spontaneous resolution is common ${r(1)}.</li><li>Localised, bothersome: high-potency topical steroid (${D("clobetasol", "clobetasol")}), intralesional steroid, topical ${D("tacrolimus", "tacrolimus")}, cryotherapy or phototherapy ${r(1)}.</li><li>Widespread: ${D("hydroxychloroquine", "hydroxychloroquine")}, isotretinoin, ${D("dapsone", "dapsone")} or ciclosporin (specialist) ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("clobetasol", "Clobetasol 0.05% cream"), "Listed"], [D("tacrolimus", "Tacrolimus 0.1% ointment"), "Listed"], [D("hydroxychloroquine", "Hydroxychloroquine"), "200 mg tablet"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children: reassure; avoid potent steroids on thin skin for long periods ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Ring lesion with numbness", "Leprosy work-up, not GA"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Cosmetic concern; steroid skin atrophy.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review if spreading or symptomatic.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Ring-shaped rash", [F.d("Scale or itch? Numbness?"), F.a, F.b([["Scale/itch", F.e("Tinea — scrape")], ["Numb", F.e("Leprosy work-up")], ["Neither", F.ok("Granuloma annulare — reassure")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Months of antifungals", "Check for scale; reconsider diagnosis"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "How do you tell GA from tinea?", "GA has no scale and is usually not itchy.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Benedetti J. Granuloma Annulare. Merck Manual Professional Version, full review September 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/granuloma-annulare" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Granuloma annulare (article 000833). <a href="https://medlineplus.gov/ency/article/000833.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Leprosy check", "<span class='unv'>Local adaptation</span>"]], "qc")}` }
]
});
})();
