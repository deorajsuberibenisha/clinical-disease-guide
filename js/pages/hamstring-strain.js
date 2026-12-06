/* Hamstring strain. NEW disease (batch N-63, 6 Dec 2026).
   Sources read: Merck Manual Professional, Hamstring Strain (Paul L. Liebert, full review Nov 2025: partial tear at musculotendinous junction;
   runners; poor flexibility, inadequate warm-up, previous injury, older athletes; acute posterior thigh pain when sprinting or slower onset;
   pain on resisted knee flexion and palpation; ecchymosis, swelling, weakness in severe; rest, ice, compression sleeve, NSAIDs, crutches;
   gentle stretching then strengthening of quadriceps and hamstrings; return to running only with satisfactory strength; recovery can take
   months). MedlinePlus patient instructions 000551 Hamstring strain – aftercare (grade 1 mild, 2 partial, 3 complete tear; grade 1 heals in
   days, symptoms 2–5 days, grade 2–3 weeks to a month; injury near buttock/knee or much bruising → avulsion, orthopaedics, surgery; ice
   20 minutes 2–3 times a day). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "hamstring-strain",
title: "Hamstring Strain",
subtitle: "A sudden pain in the back of the thigh while sprinting — a torn hamstring muscle. Rest, ice, compression and a graded stretch-then-strengthen plan heal most; heavy bruising near the buttock suggests a tendon avulsion that may need surgery.",
age: "Adolescents and adults who sprint", specs: ["ortho", "emerg"],
keywords: ["hamstring strain", "pulled hamstring", "hamstring tear", "back of thigh pain sprinting", "proximal hamstring avulsion", "muscle strain thigh"],
related: ["shin-splints", "sprain-adult", "stress-fractures", "lbp-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A partial tear of the hamstring muscles, most often at the musculotendinous junction, common in runners ${r(1)}.</p>
<div class="glance"><div><h4>Diagnose</h4><p>Pain on resisted knee flexion and on palpating the back of the thigh ${r(1)}.</p></div><div><h4>Grade</h4><p>1 mild, 2 partial tear, 3 complete tear ${r(2)}.</p></div><div><h4>Treat</h4><p>Rest, ice, compression, NSAID; stretch then strengthen ${r(1)}.</p></div><div><h4>Refer</h4><p>Injury near buttock or knee with lots of bruising — possible avulsion ${r(2)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Common in football and athletics at schools and in the national games. A thigh compression bandage, crutches and a home exercise sheet are enough for most.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Risk factors", html: `${tbl(["Factor", "Detail"], [["Poor flexibility", r(1)], ["Inadequate warm-up", r(1)], ["Previous hamstring injury", r(1)], ["Older athletes", r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Hamstring strain", [F.s("Eccentric overload while sprinting"), F.a, F.e("Tear at the musculotendinous junction; bleeding, swelling")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree; MedlinePlus adds grades and recovery times ${r(2)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Onset", "Acute pain when sprinting, or gradual from poor flexibility " + r(1)], ["Mild", "Tenderness, mild swelling " + r(1)], ["Severe", "Bruising, moderate–severe swelling, weakness " + r(1)]])}<h3>The typical patient</h3><p>A 20-year-old footballer felt a 'pop' in the back of his thigh while sprinting. There is tenderness mid-thigh and pain on resisted knee flexion, little bruising. Grade 1–2 strain: ice, compression sleeve, ibuprofen, crutches for a few days, then stretching and strengthening ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Proximal hamstring avulsion", "Pain at the buttock crease, large bruise, palpable gap " + r(2)], ["Sciatica", "Back pain, pain radiating below the knee, numbness"], ["DVT", "Calf swelling, no injury"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>History and examination ${r(1)}.</li><li>Ultrasound or MRI for suspected avulsion or severe tears ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Grade and plan", html: `<div class="calc" data-calc="hamstringplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Ice and compression with a thigh sleeve as soon as possible; ice about 20 minutes 2–3 times a day ${r(1, 2)}.</li><li>${D("ibuprofen", "NSAIDs")} and analgesics as needed; crutches if walking hurts ${r(1)}.</li><li>When pain eases: gentle hamstring stretching ${r(1)}.</li><li>When pain has gone: gradual quadriceps and hamstring strengthening ${r(1)}.</li><li>Return to running only with satisfactory strength; recovery may take months ${r(1)}.</li><li>Suspected avulsion: orthopaedic referral — may need reattachment ${r(2)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("ibuprofen", "Ibuprofen")}, ${D("paracetamol", "paracetamol")} — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Older athletes: higher risk ${r(1)}.</li><li>Recurrent strains: focus on flexibility and warm-up ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Water-skier with a huge buttock bruise and weak knee flexion", "Possible avulsion: MRI, orthopaedics"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Recurrence if return is too early; chronic weakness.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Grade 1: days; grade 2–3: weeks to a month or more ${r(2)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Posterior thigh pain", [F.d("Near buttock/knee + big bruise?"), F.a, F.b([["Yes", F.e("Avulsion: imaging, orthopaedics")], ["No", F.ok("Ice, compression, NSAID → stretch → strengthen")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Back to sprinting when pain-free", "Wait for full strength"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Bedside test for hamstring strain?", "Pain with knee flexion against resistance and on palpation of the posterior thigh.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Liebert PL. Hamstring Strain. Merck Manual Professional Version, full review November 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sports-injury/hamstring-strain" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus. Hamstring strain – aftercare (patient instructions 000551). <a href="https://medlineplus.gov/ency/patientinstructions/000551.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Imaging advice", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
