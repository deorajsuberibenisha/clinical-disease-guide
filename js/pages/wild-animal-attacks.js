/* Wild animal attacks: bear maulings, big cats, wild boar and yak/bull goring — NEW (batch N-109, 14 Dec 2026).
   Related: animal-bite-wounds, wounds, rabies-adult, tetanus-adult, trauma-adult, maxillofacial-fractures, eye-injury, ptsd-adult.
   Sources read: Merck Manual Professional, Human and mammal bites (irrigation, debridement with care on face and hand, close only minimally
   damaged cleanable wounds, hand splinting, antibiotics do not replace cleaning, admission criteria). Indian J Plast Surg 2015;48:60-5
   (bear maul injuries, Central India, 48 patients: face/scalp most often injured; early broad-spectrum antibiotics, rabies prophylaxis,
   irrigation and debridement, early tertiary referral) and Himalayan black bear case series (Kashmir, Nepal: face most affected; primary
   repair after debridement; tetanus, fluids/blood) — seen via search summaries, marked. Bhutan STG — no wild-animal section; rabies and
   wound care covered elsewhere. Marked: antibiotic regimen, rabies schedule details, gore management, reporting (expert/local). No image used. */
registerPage({
id: "wild-animal-attacks",
title: "Wild animal attacks (bear, leopard, wild boar, yak)",
subtitle: "In Bhutan's forests and pastures, Himalayan black bears, wild boar, leopards and occasionally yaks or bulls injure farmers, herders and cordyceps collectors. Bears go for the face and scalp; horns and tusks cause deep penetrating wounds. Treat as major trauma first, then clean and repair the wounds and give rabies and tetanus protection.",
age: "All ages (mostly adult farmers, herders)", specs: ["emerg", "surg", "id"],
keywords: ["bear attack", "bear maul", "Himalayan black bear", "leopard attack", "wild boar injury", "gore injury", "yak gore", "bull gore", "wild animal bite", "mauling", "human-wildlife conflict", "scalp avulsion"],
related: ["animal-bite-wounds", "wounds", "rabies-adult", "tetanus-adult", "trauma-adult", "maxillofacial-fractures", "eye-injury", "ptsd-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Primary survey first — bleeding and airway (facial injuries) kill ${LB.exp()}. Then <b>irrigate and debride</b> carefully, especially on the face and hand (Merck).${r(1)} Bear maulings: face and scalp; early primary repair after debridement, broad-spectrum antibiotics, <b>rabies</b> prophylaxis, tetanus, early referral (bear-maul series).${r(2)} Gore wounds hide deep injury ${LB.exp()}.</p>
<div class="glance">
<div><h4>ABC</h4><p>Bleeding, airway.</p></div>
<div><h4>Wash</h4><p>Irrigate, debride.</p></div>
<div><h4>Face</h4><p>Primary repair.</p></div>
<div><h4>Antibiotic</h4><p>Broad spectrum.</p></div>
<div><h4>Rabies</h4><p>Vaccine + RIG.</p></div>
<div><h4>Gore</h4><p>Explore deep.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Human–wildlife conflict is common in rural Bhutan: bear attacks occur while collecting firewood, cordyceps or guarding crops, and wild boar raid fields at night ${LB.loc()}. Patients often travel hours — give first doses of antibiotic, tetanus and rabies vaccine at the first health facility and refer early ${LB.loc()}. ${dr("rabies_vaccine")}, ${dr("erig")}, ${dr("coamoxiclav")}, ${dr("metronidazole")}, ${dr("ceftriaxone")} are on the NEML ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Injury patterns", html: `
${tbl(["Animal", "Pattern", "Source"], [
["Himalayan black bear", "Face, scalp, eyes, arms; claw lacerations, crush, avulsion", "Bear-maul series"],
["Leopard / big cat", "Neck and head bites, deep punctures", LB.exp()],
["Wild boar", "Tusk lacerations to thigh, perineum, abdomen", LB.exp()],
["Yak / bull / mithun", "Gore: chest, abdomen, perineum; blunt trampling", LB.exp()]])}
` },

{ id: "patho", title: "Why these wounds go wrong", html: `
${F.chart("Mauling (expert)", [F.e("Crush + laceration + contamination (soil, claws, saliva)"), F.a, F.e("Devitalised tissue, deep pockets"), F.a, F.e("Infection, rabies, disfigurement, vision loss")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Domestic bites (Merck)", "Wild maulings", "This guide"], [
["Antibiotics", "Selected (hand, cat, monkey)", "Routine broad-spectrum (series)", "Give to all maulings " + LB.exp()],
["Closure", "Only clean minimal wounds", "Face: early primary repair after debridement", "Face repaired early; others delayed"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Primary survey (ATLS); haemorrhage control; airway in facial trauma.</li>
<li>Full exposure — wounds are often multiple and hidden under clothing.</li>
<li>Eyes, facial nerve, skull fractures, hand tendons, abdominal/chest penetration ${LB.exp()}.</li>
<li>Tetanus and rabies vaccination history.</li>
</ul>
` },

{ id: "ddx", title: "Associated injuries not to miss", html: `
${tbl(["Injury", "Clue"], [
["Facial/skull fractures", "See maxillofacial-fractures"],
["Globe rupture", "See eye-injury"],
["Bowel/bladder injury", "Gore to abdomen/perineum"],
["Pneumothorax", "Chest gore, claws"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Hb, group and crossmatch", "Blood loss"],
["eFAST, X-ray/CT", "Deep injury, fractures " + LB.exp()],
["Wound culture", "Infected wounds"]])}
` },

{ id: "staging", title: "Wild animal attack tool", html: `
<p>Choose the animal and tick features: the tool lists the first-hours plan (Merck; bear-maul series).</p>
<div class="calc" data-calc="animalattack"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Resuscitate; stop bleeding; secure airway.</li>
<li>Irrigate with copious saline; debride dead tissue, conserving the face (Merck) ${r(1)}.</li>
<li>Face/scalp: early primary repair after debridement (series) ${r(2)}; hand and crushed wounds — delayed closure (Merck).</li>
<li>Antibiotics: ${dr("coamoxiclav")} oral, or IV ${dr("ceftriaxone")} + ${dr("metronidazole")} for severe wounds ${LB.exp()}.</li>
<li>Rabies: category III — ${dr("rabies_vaccine")} + ${dr("erig")} infiltrated into wounds (see rabies-adult).</li>
<li>Tetanus: ${dr("td_vaccine")} ± ${dr("tetanus_ig")} (see tetanus-adult).</li>
<li>Psychological support; report to forestry ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("coamoxiclav"), "625 mg three times daily 5–7 days", "Oral " + LB.exp()],
[dr("ceftriaxone"), "1–2 g IV daily", "Severe " + LB.exp()],
[dr("metronidazole"), "500 mg IV/oral 8-hourly", "Anaerobes"],
[dr("doxycycline"), "100 mg twice daily", "Penicillin allergy (+ metronidazole)"],
[dr("rabies_vaccine"), "Per national schedule", "All maulings"],
[dr("erig"), "40 IU/kg into wounds", "Category III " + LB.exp()],
[dr("td_vaccine"), "0.5 mL IM", "Booster"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Head and neck injuries more common " + LB.exp()],
["Remote herders", "Late presentation — infected wounds"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Cordyceps collector, bear scalp avulsion, arrives day 2", "Resuscitate, debride, antibiotics, rabies + RIG, refer plastics"],
["Farmer gored by boar in the groin", "Pressure, IV access, explore — femoral vessels, bladder"],
["Eye torn by claw", "Shield, no pressure, urgent ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Wound infection", "Bear-maul series"],
["Disfigurement, facial nerve palsy, vision loss", "Bear-maul series"],
["Rabies, tetanus", "Expert"],
["PTSD", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Complete rabies schedule; wound checks every 1–2 days; plastic surgery follow-up ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wild animal attack", [F.s("ABC, bleeding control"), F.a, F.e("Full exposure, deep injury search"), F.a, F.e("Irrigate, debride"), F.a, F.e("Antibiotic + rabies vaccine/RIG + tetanus"), F.a, F.e("Repair face early; refer")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Skipping RIG for wild animals", "Rabies death", "Category III"],
["Closing dirty wounds", "Abscess", "Debride; delayed closure"],
["Missing deep gore injury", "Peritonitis", "Explore"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Region most injured in bear attacks?", "Face and scalp (bear-maul series).")}
${qa("Intern/MO", "Rabies category for wild-animal mauling?", "Category III — vaccine + RIG.")}
${qa("Specialist", "Approach to facial bear wounds?", "Debride then early primary repair (series).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Human and mammal bites. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/bites-and-stings/human-and-mammal-bites" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Bear maul injuries — case series. Indian J Plast Surg 2015;48(1):60–65 (seen via search summary). <a href="https://www.thieme-connect.de/products/ejournals/html/10.4103/0970-0358.155267" target="_blank" rel="noopener">thieme-connect.de</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No wild-animal section"],
["Merck human and mammal bites", "<span class='pass'>Read directly</span>", "Wound care"],
["Bear-maul series", "<span class='warn'>Summary only</span>", "Full text not read"],
["Antibiotic regimen, gore, reporting", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "animalattack"]], "qc")}` }
]
});
