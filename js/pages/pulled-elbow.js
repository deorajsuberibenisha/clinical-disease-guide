/* Pulled elbow (radial head subluxation, nursemaid's elbow) — children. NEW disease (batch N-65, 6 Dec 2026).
   Sources read: Merck Manual Professional, Radial Head Subluxations (James Y. McCue, full review Oct 2025: age 2–3; traction on forearm;
   refusal to move elbow (pseudoparalysis); mild radial head tenderness; X-rays normal and unnecessary with a clear traction history;
   reduction by supination-flexion or hyperpronation, no sedation; hyperpronation higher first-attempt success) and How To Reduce a Radial
   Head Subluxation (Matthew J. Streitz, Aug 2025: contraindications — neurovascular compromise, signs of injury beyond the radial head,
   infection; X-ray only if other injury signs; technique; child cries briefly, then uses the arm). MedlinePlus 000983 Nursemaid's elbow
   (under 5; lifting by the hand/wrist, swinging; likely to recur, especially in the 3–4 weeks after; uncommon after 5). */
(function () {
registerPage({
id: "pulled-elbow",
title: "Pulled Elbow (Nursemaid's Elbow)",
subtitle: "A toddler who suddenly will not use one arm after being lifted or swung by the hand. If there is no swelling or deformity, a quick hyperpronation manoeuvre fixes it in seconds — no X-ray needed.",
age: "Children 1–5 years (peak 2–3)", specs: ["paeds", "ortho", "emerg"],
keywords: ["pulled elbow", "nursemaid's elbow", "radial head subluxation", "toddler not using arm", "pseudoparalysis arm child", "hyperpronation reduction"],
related: ["supracondylar-child", "fracture-adult", "leg-pain-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Radial head subluxation, common at 2–3 years, follows traction on the forearm and shows as refusal to move the elbow ${r(1)}.</p>
<div class="glance"><div><h4>History</h4><p>Lifted, pulled or swung by the hand or wrist ${r(1, 3)}.</p></div><div><h4>Sign</h4><p>Arm held still, slightly flexed and pronated; little swelling ${r(1)}.</p></div><div><h4>X-ray</h4><p>Not needed with a clear history and no other injury signs ${r(1, 2)}.</p></div><div><h4>Fix</h4><p>Hyperpronation (first choice) or supination-flexion ${r(1, 2)}.</p></div></div>
${box("bt", "Bhutan note", `<p>A common reason for toddlers to be brought to BHUs and hospitals. Any trained health worker can reduce it; teach caregivers to lift children under the arms, not by the hands.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Why toddlers", html: `<p>In children about 2–3 years old the radial head is no wider than the neck, so it can slip through the annular ligament when the forearm is pulled ${r(1)}. After age 5 it is uncommon ${r(3)}.</p>` },
{ id: "patho", title: "What happens", html: `${F.chart("Pulled elbow", [F.s("Traction on the extended, pronated forearm"), F.a, F.e("Annular ligament slips over the radial head → pain, child won't use arm")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Technique", "Merck"], [["Hyperpronation", "Higher first-attempt success, may hurt less " + r(1, 2)], ["Supination-flexion", "Effective alternative " + r(1)]])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Behaviour", "Refuses to use the arm (pseudoparalysis) " + r(1)], ["Tenderness", "Mild over the radial head " + r(1)], ["No", "Deformity, major swelling or bruising (these suggest fracture) " + r(2)]])}<h3>The typical patient</h3><p>A 2-year-old cried and stopped using her left arm after her father lifted her up a step by the hand. No swelling or deformity; pulses normal. Hyperpronate the forearm with a thumb over the radial head; she cries briefly and is reaching for a toy within minutes ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Supracondylar fracture", "Fall on outstretched hand, swelling, deformity — X-ray"], ["Clavicle fracture", "Tender clavicle"], ["Septic arthritis / osteomyelitis", "Fever, swelling, no traction history"], ["Non-accidental injury", "Inconsistent story, other injuries"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>None for a typical case ${r(1, 2)}.</li><li>X-ray if deformity, swelling, bruising, marked tenderness beyond the radial head, a fall, or failed reduction ${r(2)}.</li></ul>` },
{ id: "staging", title: "Can I reduce it?", html: `<div class="calc" data-calc="pulledelbow"></div>` },
{ id: "manage", title: "Reduction", html: `<ol><li>Check pulses, capillary refill and other injuries ${r(2)}.</li><li>Child on caregiver's lap; hold the elbow at 90° with your thumb on the radial head ${r(2)}.</li><li><b>Hyperpronation</b>: rapidly hyperpronate the forearm (some then flex the elbow) ${r(2)}; or <b>supination-flexion</b>: in one motion supinate fully then flex the elbow ${r(1, 2)}.</li><li>A click may be felt. The child cries briefly and starts using the arm, often within minutes; no analgesia or sling needed ${r(2)}.</li><li>Not using the arm after 2 attempts: X-ray and review ${LB.exp()}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>None needed ${r(1, 2)}.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Recurrence common, especially in the 3–4 weeks after ${r(3)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Fell off a bed, swollen elbow", "X-ray — not a pulled elbow"], ["Third episode in 2 months", "Reduce; teach lifting under the arms"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Missed fracture if signs are ignored ${r(2)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Return if the child does not use the arm normally within hours ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Toddler not using arm", [F.d("Traction history, no deformity/swelling, pulses OK?"), F.a, F.b([["Yes", F.ok("Hyperpronation reduction")], ["No", F.e("X-ray first")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["X-ray before every reduction", "Only if other injury signs"], ["Manipulating a swollen elbow", "X-ray first"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which reduction has the higher first-attempt success?", "Hyperpronation.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">McCue JY. Radial Head Subluxations. Merck Manual Professional Version, full review October 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/dislocations/radial-head-subluxations" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">Streitz MJ. How To Reduce a Radial Head Subluxation (Nursemaid Elbow). Merck Manual Professional Version, August 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/how-to-reduce-dislocations-and-subluxations/how-to-reduce-a-radial-head-subluxation-nursemaid-elbow" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-3">MedlinePlus Medical Encyclopedia. Nursemaid's elbow (article 000983). <a href="https://medlineplus.gov/ency/article/000983.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck ×2 + MedlinePlus</span>"], ["Two-attempt rule", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
