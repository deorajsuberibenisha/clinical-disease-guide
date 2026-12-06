/* Postextraction problems — swelling, bleeding, dry socket (alveolar osteitis), osteomyelitis and osteonecrosis after tooth extraction.
   NEW page (batch N-69, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Postextraction Problems (Safar; Full Review/updated Aug 2026): swelling —
   ice 25 min every 1–2 h during first day; swelling increasing after 3 days may be infection → dentist; bleeding — remove excess clots,
   place folded gauze or moistened tea bag over socket, patient bites firmly for 1 h without checking; repeat 2–3 times if needed; if it
   persists — local anaesthetic lidocaine 2% with epinephrine 1:100,000, curette clot, irrigate saline, suture; haemostatic agents
   (oxidised cellulose, thrombin-soaked gelatin sponge, microfibrillar collagen) packed in socket; anticoagulants and antiplatelets
   usually not stopped for minor procedures — individualise for invasive surgery with prescriber; dry socket — loss of clot, commonest after
   lower molar / wisdom tooth extraction; risks: smoking, oral contraceptives, older age, immunocompromise; pain begins day 2–3, often
   radiates to ear, bad taste/odour, exposed bone; treatment: gentle saline irrigation (chlorhexidine only for debridement), topical or
   injected anaesthetic, iodoform gauze with eugenol or with local anaesthetic placed in socket and changed every 1–3 days until pain
   settles, or butamben-eugenol-iodoform paste; NSAIDs/oral analgesics; dentist review in 24 h; osteomyelitis — fever, tenderness,
   swelling; radiograph/CT shows sequestrum if symptoms > about 1 month; long-term antibiotics, oral surgeon; osteonecrosis of jaw —
   bisphosphonates, denosumab, other antiresorptive/antiangiogenic drugs; mandible more than maxilla; managed by palliation, limited
   debridement, antibiotics, antimicrobial rinses.
   Bhutan STG 2024 17.3 bleeding after extraction — bite on gauze 30–45 min, ice pack on cheek, do not spit or rinse, keep head raised,
   avoid smoking and alcohol for 24 h, soft cool diet; refer if bleeding does not stop. 17.1 toothache — amoxicillin 250–500 mg 8-hourly
   5 days for infection; paracetamol. 17.9 ibuprofen 400 mg 8-hourly. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "postextraction-problems",
title: "Problems After Tooth Extraction — Bleeding, Swelling, Dry Socket",
subtitle: "Bite firmly on gauze for an hour without checking; dry socket is severe pain from day 2–3 with an empty socket — irrigate, pack and give analgesia, not just antibiotics",
age: "All ages", specs: ["dental", "emerg"],
keywords: ["post extraction bleeding", "bleeding after tooth extraction", "dry socket", "alveolar osteitis", "socket pain", "postextraction swelling", "tooth extraction complications", "wisdom tooth extraction pain", "osteomyelitis jaw", "osteonecrosis jaw extraction", "MRONJ", "anticoagulant dental extraction", "tea bag bleeding socket"],
related: ["toothache", "pulpitis-periapical", "dental-trauma", "osteonecrosis", "oral-health", "dental-caries"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Bleeding</h4><p>Clear clots, folded gauze or moist tea bag, bite firmly 1 hour without checking; repeat 2–3 times; then suture + haemostatic ${r(1)}.</p></div>
<div><h4>Swelling</h4><p>Ice 25 min every 1–2 h on day 1; swelling still increasing after day 3 → infection, see dentist ${r(1)}.</p></div>
<div><h4>Dry socket</h4><p>Pain from day 2–3, radiates to ear, bad taste, empty socket; lower molars; smokers, OCP ${r(1)}.</p></div>
<div><h4>Treat dry socket</h4><p>Saline irrigation, medicated dressing (eugenol/anaesthetic) changed every 1–3 days, NSAID, review 24 h ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.3: bite on gauze 30–45 minutes, ice pack on the cheek, no spitting or rinsing, head raised, no smoking or alcohol for 24 h; refer if bleeding continues ${r(2)}. Merck advises a full hour of firm biting without checking ${r(1)}. NEML includes lignocaine 2% with adrenaline 1:80,000 dental cartridges (Merck quotes 1:100,000) ${LB.loc()}. Analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")} 400 mg 8-hourly ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Problem", "Timing", "Key feature"], [
["Bleeding", "Hours", "Oozing from socket " + r(1)],
["Swelling", "Peaks day 1–2", "Expected; increasing after day 3 = infection " + r(1)],
["Dry socket (alveolar osteitis)", "Day 2–3", "Severe pain, lost clot, bare bone " + r(1)],
["Osteomyelitis", "Weeks", "Fever, tenderness, swelling, sequestrum " + r(1)],
["Osteonecrosis of jaw", "Weeks–months", "Exposed bone in antiresorptive users " + r(1) + " " + P("osteonecrosis", "Osteonecrosis of jaw")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>After extraction, a blood clot fills the socket and organises into granulation tissue and bone. If the clot dissolves or is dislodged (suction from smoking, rinsing, spitting; fibrinolysis), bone walls are exposed — <b>dry socket</b>. Infection of the bone gives osteomyelitis; impaired bone turnover from antiresorptive or antiangiogenic drugs gives osteonecrosis ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Gauze pressure time", "STG 30–45 min; Merck 1 hour without checking " + r(2) + " " + r(1)],
["Adrenaline strength in cartridge", "Merck 1:100,000; Bhutan NEML 1:80,000 " + r(1) + " " + LB.loc()],
["Antibiotics for dry socket", "Not routine in Merck — local care and analgesia " + r(1) + " " + LB.exp("ANTIBIOTIC DRY SOCKET")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Bleeding:</b> persistent oozing; a large loose 'liver clot' may sit over the socket ${r(1)}.</li>
<li><b>Dry socket:</b> throbbing pain starting day 2–3, radiating to the ear; foul taste and smell; socket empty, grey or bare bone ${r(1)}.</li>
<li><b>Infection/osteomyelitis:</b> fever, increasing swelling, tenderness, pus, trismus ${r(1)}.</li>
<li><b>Osteonecrosis:</b> non-healing socket with exposed bone in bisphosphonate/denosumab users ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Pain day 2–3, no fever, empty socket", "Dry socket " + r(1)],
["Fever, rising swelling", "Infection, abscess, cellulitis " + r(1) + " " + P("pulpitis-periapical", "Periapical infection")],
["Bleeding that will not stop", "Local cause vs anticoagulant, bleeding disorder, liver disease " + r(1) + " " + LB.exp("BLEEDING DISORDER WORKUP")],
["Floor-of-mouth swelling, drooling", "Ludwig angina — emergency " + LB.exp("LUDWIG")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Usually none — clinical diagnosis ${r(1)}.</li>
<li>Persistent bleeding: review medicines (anticoagulants, antiplatelets); INR if on warfarin; consider CBC and coagulation tests ${LB.exp("COAG TESTS POSTEXTRACTION")}.</li>
<li>Symptoms over about a month: radiograph/CT for sequestrum (osteomyelitis) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Post-extraction problem helper", html: `<div class="calc" data-calc="postexplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Bleeding ${r(1)} ${r(2)}</h4>
<ol>
<li>Remove excess loose clot; place folded gauze (or moistened tea bag) over the socket.</li>
<li>Bite firmly for 1 hour without checking; repeat 2–3 times if needed.</li>
<li>Still bleeding: local anaesthetic with adrenaline, curette the clot, irrigate with saline, suture; pack haemostatic agent (oxidised cellulose, gelatin sponge, collagen).</li>
<li>Continue anticoagulants/antiplatelets for minor procedures; decide with prescriber for major surgery.</li>
<li>Advise: no spitting, rinsing, smoking or alcohol for 24 h; head raised; ice pack ${r(2)}.</li>
</ol>
<h4>Dry socket ${r(1)}</h4>
<ol>
<li>Gentle saline irrigation (chlorhexidine only to help debridement).</li>
<li>Local anaesthetic (topical or injected) for comfort.</li>
<li>Place medicated dressing (iodoform gauze with eugenol or local anaesthetic, or butamben-eugenol-iodoform paste); change every 1–3 days until pain settles.</li>
<li>NSAID or other analgesic; dentist review within 24 h.</li>
</ol>
<h4>Infection, osteomyelitis, osteonecrosis ${r(1)}</h4>
<ul>
<li>Swelling increasing after day 3 → dentist; antibiotics if infected (${dr("amoxicillin")} per STG) ${r(2)}.</li>
<li>Osteomyelitis: long-term antibiotics; oral surgeon.</li>
<li>Osteonecrosis: palliation, limited debridement, antibiotics, antimicrobial rinses.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("ibuprofen"), "400 mg 8-hourly (STG) — dry socket, pain " + r(2)],
[dr("paracetamol"), "Pain " + r(2)],
[dr("amoxicillin"), "250–500 mg 8-hourly × 5 days if infection " + r(2)],
[dr("metronidazole"), "Added for anaerobic infection " + LB.exp("METRONIDAZOLE DENTAL")],
["Lignocaine 2% + adrenaline cartridge", "Haemostasis, dressing placement " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Anticoagulated/antiplatelets:</b> do not stop for simple extraction; local haemostasis ${r(1)}.</li>
<li><b>Smokers, OCP users, older, immunocompromised:</b> higher dry socket risk ${r(1)}.</li>
<li><b>Bisphosphonate/denosumab users:</b> risk of osteonecrosis — inform dentist before extraction ${r(1)}.</li>
<li><b>Children:</b> bite on gauze; supervise; paracetamol or ibuprofen by weight ${LB.exp("PAED POSTEXTRACTION")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Night ED visit: oozing 4 h after extraction", "Clear clot, gauze, bite 1 h; then suture/haemostatic if persists " + r(1)],
["Day 3 severe pain to ear after wisdom tooth removal, smoker", "Dry socket — irrigate, dressing, NSAID, review 24 h " + r(1)],
["Swelling bigger on day 4 with fever", "Infection — antibiotics, dentist " + r(1)],
["Exposed bone 6 weeks after extraction on denosumab", "Osteonecrosis — oral surgeon " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Most bleeding stops with pressure; dry socket settles over days with dressings ${r(1)}.</li>
<li>Osteomyelitis may produce sequestrum ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Dry socket: review at 24 h and with each dressing change ${r(1)}.</li>
<li>Persistent non-healing beyond weeks → radiograph, specialist ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("After extraction", [F.s("Problem after extraction"), F.a, F.d("Bleeding?"), F.a, F.b([["Yes", F.s("Gauze, bite 1 h ×2–3 → suture/haemostatic")], ["No", F.s("Pain/swelling — timing?")]]), F.a, F.d("Pain day 2–3, empty socket, no fever?"), F.a, F.b([["Yes", F.s("Dry socket: irrigate, dressing, NSAID")], ["No", F.s("Fever/rising swelling: infection → antibiotics, dentist")]]), F.a, F.e("Exposed bone for weeks → osteonecrosis/osteomyelitis: oral surgeon")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Checking gauze every few minutes", "Clot disturbed", "Bite 1 h without checking " + r(1)],
["Antibiotics alone for dry socket", "Pain persists", "Irrigate and dress " + r(1)],
["Stopping warfarin for simple extraction", "Thrombosis risk", "Local haemostasis " + r(1)],
["Rinsing vigorously on day 1", "Clot dislodged", "No rinsing/spitting 24 h " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First step for post-extraction bleeding?", "Clear clot, gauze or tea bag, bite firmly for 1 hour.")}
${qa("Intern/MO", "When does dry socket pain start?", "Day 2–3.")}
${qa("Registrar", "Dry socket management?", "Saline irrigation, medicated dressing changed every 1–3 days, NSAID, review in 24 h.")}
${qa("Specialist", "Drugs causing osteonecrosis of the jaw?", "Bisphosphonates, denosumab, some antiangiogenic drugs.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Postextraction Problems. Aug 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/dental-emergencies/postextraction-problems" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.1 Toothache; 17.3 Bleeding after extraction; 17.9 Trauma.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck postextraction", "<span class='pass'>Read</span>", "Aug 2026"],
["Bhutan STG 17.3", "<span class='pass'>Read</span>", "Bleeding"],
["Antibiotic use, paediatric dosing, coag tests", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
