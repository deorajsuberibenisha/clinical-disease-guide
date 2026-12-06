/* Hammer toe (lesser toe deformity). NEW disease (batch N-63, 6 Dec 2026).
   Sources read: Merck Manual Professional, Hammer Toe Deformity (James C. Connors, full review Oct 2025, updated Sept 2026: extensor/flexor
   imbalance → PIP contracture → rigid Z deformity, MTP subluxation/dislocation; causes injury, genetic biomechanics, RA, Charcot-Marie-Tooth;
   2nd toe commonest, long 2nd metatarsal, bunion; corns, adventitial bursae, plantar calluses; pain in shoes with low narrow toe box,
   metatarsalgia; clinical diagnosis, weight-bearing X-rays for severity; wide toe box, taping/splinting, toe pads, orthotics; surgery if
   refractory). MedlinePlus 001235 Hammer toe (tight short shoes, high heels, outgrown shoes in children; congenital; corn; flexible then
   fixed). */
(function () {
registerPage({
id: "hammer-toe",
title: "Hammer Toe & Lesser Toe Deformities",
subtitle: "A toe bent at its middle joint into a Z shape, usually the second toe, rubbing in shoes and forming corns. Roomy shoes, padding and taping help; surgery if it stays painful.",
age: "Adults (especially women); children with tight shoes", specs: ["ortho", "medicine"],
keywords: ["hammer toe", "hammertoe", "claw toe", "mallet toe", "bent toe", "corn on top of toe", "second toe deformity", "lesser toe deformity"],
related: ["corns-calluses", "metatarsalgia", "ra-adult", "diabeticfoot-adult", "flat-feet"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hammer toe results from tendon imbalance that contracts the proximal interphalangeal joint, progressing to a rigid Z-shaped toe ${r(1)}.</p>
<div class="glance"><div><h4>Who</h4><p>Second toe most often; tight, narrow or high-heeled shoes ${r(1, 2)}.</p></div><div><h4>Problem</h4><p>Pain in shoes, corns, metatarsalgia ${r(1)}.</p></div><div><h4>Treat</h4><p>Wide toe box, toe pads, taping, orthotics ${r(1)}.</p></div><div><h4>Surgery</h4><p>If conservative care fails ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Check the feet of people with diabetes or leprosy carefully — corns over hammer toes can ulcerate without pain. Advise wide, soft shoes rather than tight school or work shoes.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Causes", html: `${tbl(["Cause", "Detail"], [["Footwear", "Short, narrow, tight or high-heeled shoes; children's outgrown shoes " + r(2)], ["Biomechanics", "Long second metatarsal, bunion pushing the toe, long toes " + r(1)], ["Disease", "Rheumatoid arthritis, Charcot-Marie-Tooth and other nerve disorders " + r(1)], ["Congenital", r(2)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Hammer toe", [F.s("Flexor–extensor imbalance"), F.a, F.d("PIP joint flexed; flexible at first"), F.a, F.e("Rigid Z deformity; MTP subluxation; corns, calluses")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Merck", "MedlinePlus", "This guide"], [["Main cause", "Tendon imbalance; biomechanics; disease", "Tight short shoes", "Both — check shoes and look for RA or neuropathy"]])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Deformity", "Bent middle joint, toe tip points down; flexible then fixed " + r(2)], ["Corns", "Over the PIP joint or the outer fifth toe; inflamed bursa beneath " + r(1)], ["Calluses", "Under the metatarsal head " + r(1)], ["Pain", "In shoes with low, narrow toe boxes " + r(1)]])}<h3>The typical patient</h3><p>A 55-year-old woman with a bunion has a painful corn on top of her bent second toe. Advise a wide, deep toe box, a toe pad and taping; refer for surgery if pain persists ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Claw toe", "MTP hyperextended plus PIP and DIP flexed; often neuropathic"], ["Mallet toe", "Only the DIP joint flexed"], ["Rheumatoid arthritis", "Several joints, morning stiffness " + r(1)]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical diagnosis ${r(1)}.</li><li>Weight-bearing X-rays to judge severity ${r(1)}.</li><li>Check for arthritis and neuropathy ${r(1)}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="hammerplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Shoes with a wide, deep toe box ${r(1)}.</li><li>Tape or splint the toe in plantarflexion (temporary benefit) ${r(1)}.</li><li>Toe pads to protect from the shoe ${r(1)}.</li><li>Orthotics with metatarsal pads for metatarsalgia ${r(1)}.</li><li>Surgery when conservative care fails ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>None specific; simple analgesia for pain.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Diabetes and neuropathy: daily foot checks; refer ulcers urgently.</li><li>Children: replace outgrown shoes ${r(2)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Corn over hammer toe in a diabetic", "Offload, podiatry, check sensation"], ["All toes clawed in a young man", "Neurological cause (e.g. Charcot-Marie-Tooth)"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Corns, bursitis, ulceration, MTP dislocation ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review if pain continues despite shoe changes.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Hammer toe", [F.s("Shoes, pads, taping, orthotics"), F.a, F.d("Still painful?"), F.a, F.e("Surgical referral")])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Paring corns without changing shoes", "Fix the shoe"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which toe is most often affected?", "The second toe.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Connors JC. Hammer Toe Deformity. Merck Manual Professional Version, full review October 2025 (updated September 2026). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/hammer-toe-deformity" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Hammer toe (article 001235). <a href="https://medlineplus.gov/ency/article/001235.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Claw/mallet definitions", "<span class='unv'>Standard definitions</span>"]], "qc")}` }
]
});
})();
