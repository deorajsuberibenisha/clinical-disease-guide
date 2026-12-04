/* Splenectomy and asplenia: vaccination and prophylaxis. NEW page (batch N-20, 4 Dec 2026, session local_93502731).
   Sources read directly 4 Dec 2026: Merck Manual Professional, Overview of the Spleen (Dec 2024: causes of asplenia — congenital, functional (sickle cell,
   coeliac, alcohol-related liver disease, infarcts), surgical; encapsulated organisms pneumococcus, Hib, meningococcus; babesiosis; pneumococcal, meningococcal,
   Hib, influenza vaccines; daily penicillin/amoxicillin prophylaxis, duration unclear; empiric antibiotics for fever; Howell-Jolly bodies).
   CDC Adult Immunization Schedule notes (page updated 2 Jul 2025): Hib 1 dose (elective splenectomy ≥14 days before); MenACWY 2 doses ≥8 weeks apart,
   booster every 5 years; MenB 3-dose series, booster at 1 year then every 2–3 years; PCV20 or PCV21, or PCV15 then PPSV23 (≥8 weeks for immunocompromised).
   AAP 2026 child schedule notes (asplenia: Hib 12–59 months and ≥5 y; MenACWY/MenB special situations; PCV for 2–5 y).
   Bhutan: STG 2024 has no asplenia section; NEML 2025 lists PCV13 only (no MenACWY, MenB, PPSV23, monovalent Hib). Unverified items marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "splenectomy-asplenia",
title: "Splenectomy and Asplenia — Vaccines and Prophylaxis",
subtitle: "No working spleen means overwhelming infection from encapsulated bacteria can kill within hours: vaccinate (ideally 2 weeks before elective surgery), consider daily antibiotic, and treat every fever as an emergency",
age: "All ages", specs: ["surg", "medicine", "id", "paeds"],
keywords: ["splenectomy", "asplenia", "hyposplenism", "functional asplenia", "sickle cell", "OPSI", "overwhelming post-splenectomy infection", "pneumococcal vaccine", "meningococcal vaccine", "Hib", "penicillin prophylaxis", "Howell-Jolly bodies", "splenic trauma"],
related: ["immunisation-schedule", "sepsis-adult", "trauma-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The spleen filters antibody-coated bacteria from the blood. Without it, pneumococcus, Hib and meningococcus can cause overwhelming sepsis. Prevention is simple: vaccines, an antibiotic plan and a patient who knows what fever means.</p>
<div class="glance">
<div><h4>Who</h4><p>After splenectomy (trauma, ITP, spherocytosis, hypersplenism); functional asplenia (sickle cell, coeliac, alcohol-related liver disease); congenital ${r(1)}.</p></div>
<div><h4>Vaccines</h4><p>Pneumococcal, meningococcal (ACWY and B), Hib, yearly influenza ${r(1, 2)}.</p></div>
<div><h4>Timing</h4><p>Elective splenectomy: at least 14 days before. Emergency: after surgery ${r(2)} ${LB.exp("timing after emergency surgery")}.</p></div>
<div><h4>Fever</h4><p>Treat as an emergency: blood culture, then antibiotics at once ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no asplenia section. NEML 2025 lists only <b>PCV13</b>: meningococcal vaccines, PPSV23 and single Hib vaccine must be requested through the hospital or the Vaccine Preventable Disease Programme. Give what is available, document the rest, and tell the patient. ${LB.bt()}</p>`)}
` },
{ id: "overview", title: "Why the spleen matters", html: `${tbl(["Function", "What is lost"], [
["White pulp — B and T cells", "Antibody responses, especially to polysaccharide capsules " + r(1)],
["Red pulp — macrophages", "Removal of antibody-coated bacteria and damaged red cells " + r(1)],
["Pitting and culling", "Howell–Jolly bodies, Heinz bodies and acanthocytes appear on the blood film " + r(1)]
])}<p>The risk of infection is lifelong, highest in young children and the first years after splenectomy ${LB.exp()}.</p>` },
{ id: "patho", title: "How overwhelming infection develops", html: `${F.chart("Asplenia", [F.s("Encapsulated bacteria enter the blood"), F.a, F.d("No splenic filtering, weak anti-capsule antibody"), F.a, F.e("Rapid bacteraemia → septic shock, DIC, purpura fulminans")])}<p>Pneumococcus is the main organism; Hib and meningococcus less often; also babesiosis ${r(1)}. Dog bites (Capnocytophaga) are a known risk ${LB.exp()}.</p>` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Topic", "Merck", "CDC (adults, 2025)", "Bhutan", "This guide"], [
["Pneumococcal", "Vaccinate", "PCV20 or PCV21 once; or PCV15 then PPSV23 (8 weeks)", "PCV13 only on NEML", "PCV13 now; add PPSV23 ≥8 weeks later if it can be obtained " + LB.loc()],
["Meningococcal", "Vaccinate", "MenACWY ×2 (≥8 weeks), booster every 5 years; MenB series + boosters", "Not on NEML", "Source through VPDP; document if not given " + LB.loc()],
["Antibiotic prophylaxis", "Daily penicillin or amoxicillin, duration unclear", "—", "Amoxicillin on NEML", "Offer, especially children and the first years " + LB.exp()]
])}` },
{ id: "presentation", title: "Clinical picture", html: `<ul><li>Most patients are well; the danger is a sudden fever.</li><li>Overwhelming infection: fever, rigors, vomiting, then shock within hours; purpura; meningitis.</li><li>Clues to unknown asplenia: Howell–Jolly bodies on the film, sickle cell disease, an old laparotomy scar ${r(1)}.</li></ul>
<h3>The typical patient</h3><p>A 24-year-old man had his spleen removed after a motorbike crash in Thimphu. Before discharge on day 14 he receives PCV13, and the team requests meningococcal vaccines through VPDP. He gets an amoxicillin "standby" supply and a card that says: <b>no spleen — fever is an emergency</b>.</p>` },
{ id: "ddx", title: "Is the spleen working?", html: `${tbl(["Situation", "Treat as asplenic?"], [["Splenectomy", "Yes"], ["Sickle cell disease", "Yes (functional) " + r(1)], ["Coeliac disease, alcohol-related liver disease", "Often hyposplenic " + r(1)], ["Splenic infarct or vein thrombosis", "Possibly " + r(1)], ["Splenic remnant (splenosis)", "Do not rely on it " + LB.exp()]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Blood film: Howell–Jolly bodies suggest no working spleen ${r(1)}.</li><li>In fever: blood cultures, full blood count, lactate, then antibiotics without delay.</li></ul>` },
{ id: "staging", title: "Vaccine plan calculator", html: `<div class="calc" data-calc="aspleniavax"></div>` },
{ id: "manage", title: "Management", html: `
<h3>1. Vaccines</h3>
${tbl(["Vaccine", "Adults (CDC 2025)", "Children (AAP 2026)"], [
["Pneumococcal", "PCV20 or PCV21 once; or PCV15 then PPSV23 at least 8 weeks later " + r(2), "Complete age-appropriate PCV; extra doses at 2–5 years if incomplete, then PPSV23 per schedule " + r(3)],
["Hib", "1 dose if not previously vaccinated; elective splenectomy ≥14 days before " + r(2), "12–59 months: 1–2 doses by history; ≥5 years unvaccinated: 1 dose; elective splenectomy from 15 months: 1 dose ≥14 days before " + r(3)],
["MenACWY", "2 doses ≥8 weeks apart; booster every 5 years while at risk " + r(2), "Age-based series from 2 months; boosters while at risk " + r(3)],
["MenB", "3 doses (0, 1–2, 6 months), same brand; booster at 1 year then every 2–3 years " + r(2), "From 10 years, same series " + r(3)],
["Influenza", "Every year " + r(1, 2), "Every year from 6 months " + r(3)]
])}
<h3>2. Antibiotic prophylaxis</h3><p>Daily penicillin or amoxicillin is often given, especially to children and adults in close contact with children; the best duration is not known ${r(1)}. Give a standby course to take at the first fever on the way to care ${LB.exp()}.</p>
<h3>3. Fever plan</h3><p>Fever = emergency. Empiric antibiotics while the source is sought ${r(1)}; use local sepsis guidance (${P("sepsis-adult", "sepsis")}).</p>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("pcv13-vaccine", "PCV13")} (NEML).</li><li>${D("amoxicillin", "Amoxicillin")}, ${D("phenoxymethylpenicillin", "phenoxymethylpenicillin")} for prophylaxis.</li><li>${D("influenza-vaccine", "Influenza vaccine")}.</li><li>Meningococcal, PPSV23, monovalent Hib: not on NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li><b>Children with sickle cell disease</b>: functional asplenia from early childhood — full vaccine plan and penicillin ${r(1, 3)}.</li><li><b>Travellers</b>: malaria and babesiosis are more severe ${r(1)} ${LB.exp()}.</li><li><b>Pregnancy</b>: inactivated vaccines can be given ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Elective splenectomy for ITP next month", "Vaccinate now (≥14 days before)"], ["Emergency splenectomy after trauma", "Vaccinate after surgery, before discharge " + LB.exp()], ["Splenectomy 10 years ago, never vaccinated", "Vaccinate now — never too late"], ["No spleen, fever 39 °C", "Blood culture, antibiotics within the hour, admit"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Overwhelming post-splenectomy infection — high mortality.</li><li>Thrombocytosis and venous thrombosis after splenectomy ${LB.exp()}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Card or bracelet stating asplenia.</li><li>Record every vaccine; boosters (MenACWY 5-yearly, MenB 2–3-yearly, influenza yearly) ${r(2)}.</li><li>Review prophylaxis yearly.</li></ul>` },
{ id: "images", title: "Images", html: `` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Splenectomy planned or done", [F.d("Elective?"), F.a, F.b([["Yes", F.ok("Vaccinate ≥14 days before")], ["No", F.s("Vaccinate after surgery, before discharge")]]), F.a, F.s("Antibiotic plan + fever card"), F.a, F.s("Boosters and yearly influenza")])}` },
{ id: "pearls", title: "Pearls", html: `${tbl(["Mistake", "Better"], [["Forgetting functional asplenia (sickle cell)", "Same plan as splenectomy"], ["Waiting to 'see if fever settles'", "Antibiotics now"], ["Only pneumococcal vaccine", "Also Hib, meningococcal, influenza"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "When should vaccines be given before elective splenectomy?", "At least 14 days before.")}${qa("Intern/MO", "Which organisms matter most?", "Pneumococcus, then Hib and meningococcus.")}${qa("Specialist", "MenACWY schedule for an asplenic adult (CDC)?", "2 doses at least 8 weeks apart, booster every 5 years.")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Jacob HS. Overview of the Spleen (incl. Asplenia). Merck Manual Professional Version, Dec 2024. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/spleen-disorders/overview-of-the-spleen" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Centers for Disease Control and Prevention. Adult Immunization Schedule notes, 2025 (updated 2 Jul 2025). <a href="https://www.cdc.gov/vaccines/hcp/imz-schedules/adult-notes.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-3">American Academy of Pediatrics. Recommended Child and Adolescent Immunization Schedule, United States, 2026 (notes: asplenia).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025 (vaccines §18.2).</li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result", "Note"], [["Vaccine schedules", "<span class='pass'>Checked</span>", "CDC adult notes 2025; AAP 2026 child notes"], ["NEML availability", "<span class='pass'>Checked</span>", "PCV13 only"], ["Prophylaxis duration", "Not established", "Merck: unclear"], ["Timing after emergency splenectomy", "Expert guidance", "Not in sources read"]], "qc")}` }
]
});
})();
