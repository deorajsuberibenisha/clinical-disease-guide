/* Emergency dental procedures for doctors — dental local anaesthesia (inferior alveolar, mental, infraorbital blocks, supraperiosteal
   infiltration), maximum local anaesthetic doses, intraoral drainage of a tooth abscess, emergency tooth extraction.
   NEW page (batch N-71, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026 (Merck Manual Professional, "How To" procedure chapters, Powers DB / Solow S, Full Review May 2025):
   How To Drain a Tooth Abscess — indications periodontal/periapical abscess or early cellulitis; absolute contraindications: rapidly
   spreading infection (high fever, tachycardia, tachypnoea) or airway obstruction (stridor, muffled voice) → ED; infection reaching skin
   → OMFS extraoral drainage; relative: infection in needle path, coagulopathy (discuss anticoagulation reversal with prescriber),
   pregnancy (elective care deferred in first trimester); complications LA, spread, inadequate drainage; equipment incl. chlorhexidine
   0.12% rinse, #11/#15 blade, haemostat, 3-0 silk, Penrose drain or glove strip; topical lidocaine 5% / benzocaine 20% (methaemoglobinaemia);
   lidocaine 2% ± adrenaline 1:100,000, bupivacaine 0.5% ± 1:200,000; maximum doses — lidocaine plain 5 mg/kg max 300 mg, with adrenaline
   7 mg/kg max 500 mg, bupivacaine plain 2 mg/kg max 175 mg; 1% = 10 mg/mL; cardiac patients max 3.5 mL of 1:100,000 adrenaline solution or
   plain; LA ineffective in acidic pus — prefer nerve block, infiltrate uninfected tissue; radiograph to find source; endocarditis
   prophylaxis for high-risk; culture if immunocompromised, recurrent or failed therapy; positioning; topical 2–3 min; block or field
   block 1–2 mL around abscess not through it; wait 5–10 min; chlorhexidine swish 30 s or povidone-iodine; needle aspiration (16–18 G);
   1–2 cm incision at fluctuant point, perpendicular to bone, down to bone; haemostat opened in several directions, withdrawn open;
   gentle saline irrigation; drain sutured for larger infections; aftercare warm moist compresses, NSAID, warm salt-water rinses every
   2–3 h for 3–5 days, diabetics monitor glucose, oral amoxicillin or clindamycin unless very localised, fluids/nutrition, dental review
   1–2 days; errors — too small or shallow incision; avoid infraorbital/mental nerves.
   How To Do an Emergency Tooth Extraction — indications significant infection in non-salvageable tooth; marked mobility with aspiration
   risk; absolute contraindications heavily irradiated site, near infection/malignancy, adjacent fracture stabilised by tooth; relative
   — IV bisphosphonate or RANKL inhibitor (ONJ), oral bisphosphonate lower risk, coagulopathy, pregnancy; radiograph first; IANB for lower
   teeth, supraperiosteal infiltration for upper; gauze behind tooth to protect airway; release gingival cuff (#9 periosteal elevator),
   straight elevator with bone (not adjacent tooth or palatal/lingual bone) as fulcrum, forceps (#150 upper, #151 lower) with apical
   pressure and rocking — controlled socket expansion; pull only when loose; irrigate saline (chlorhexidine if infected), curette only for
   debris, compress socket, gauze pressure; warnings — upper molars near sinus → surgeon; excessive force fractures; tips — tight damp
   gauze roll on socket, continuous pressure 1–2 days when not eating, no vigorous rinsing/spitting several days, no smoking ≥ 1 week.
   How To Do an Inferior Alveolar Nerve Block — lingual nerve usually also blocked; buccal block added; indications mandibular fracture,
   caries, dry socket, abscess distant from site, lip/chin laceration (no tissue distortion); contraindications allergy, absent landmarks,
   infection in path, coagulopathy, pregnancy (elective); complications allergy, toxicity (seizure, arrhythmia), intravascular injection,
   haematoma, neuropathy, infection spread, facial nerve block if too posterior, failure, needle breakage; technique — thumb in coronoid
   notch, syringe over contralateral premolars, needle 1 cm above and parallel to occlusal plane, lateral to pterygomandibular raphe,
   advance to bone ~2–2.5 cm, withdraw 1 mm, aspirate, inject 2–4 mL leaving 0.5 mL; buccal nerve ~0.25 mL anterior to ramus; no bone
   contact → too posterior (parotid); onset 5–10 min; do not bend needle.
   How To Do a Mental Nerve Block — mental foramen 1 cm anterior and inferior to apex of lower second premolar; insert in mucobuccal fold
   between first and second premolars, 0.5–1 cm, do not touch bone, aspirate, 1–2 mL beside (not into) foramen, massage.
   How To Do an Infraorbital Nerve Block (intraoral) and Supraperiosteal Infiltration — read; same safety steps (topical, aspirate,
   slow injection).
   Merck — Systemic Disorders and the Mouth (Jun 2026): up to 0.04 mg adrenaline in cardiac patients; healthy max 0.2 mg/visit.
   Bhutan STG 2024 17.1 toothache: amoxicillin 250–500 mg 8-hourly 5 days if infected, paracetamol, refer; NEML: lignocaine 2% +
   adrenaline 1:80,000 dental cartridge, lignocaine 2% gel. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "dental-emergency-procedures",
title: "Emergency Dental Procedures — Dental Blocks, Abscess Drainage, Extraction",
subtitle: "When no dentist is available: calculate the maximum local anaesthetic dose first, block rather than inject into pus, drain a fluctuant abscess with a generous incision down to bone, and send airway-threatening infection to the emergency department",
age: "Adults and older children", specs: ["dental", "emerg", "surg"],
keywords: ["dental nerve block", "inferior alveolar nerve block", "IANB", "mental nerve block", "infraorbital nerve block", "supraperiosteal infiltration", "dental local anaesthesia", "lidocaine maximum dose", "lignocaine dose mg/kg", "adrenaline cardiac dental", "drain tooth abscess", "incision and drainage dental abscess", "emergency tooth extraction", "dental elevator forceps", "Penrose drain mouth", "district hospital dental emergency"],
related: ["toothache", "pulpitis-periapical", "postextraction-problems", "dental-trauma", "deep-neck-infection", "systemic-disease-mouth", "mandibular-dislocation", "lip-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Max dose</h4><p>Lidocaine plain 3 mg/kg (max 200 mg, Bhutan formulary ${r(7)}; Merck allows 5 mg/kg, max 300 mg); with adrenaline 7 mg/kg (max 500 mg); 2% = 20 mg/mL ${r(1)}.</p></div>
<div><h4>Heart patients</h4><p>Adrenaline-containing solution ≤ 3.5 mL of 1:100,000 (Merck) or plain ${r(1)} ${r(5)}.</p></div>
<div><h4>Abscess</h4><p>Block away from pus; aspirate, 1–2 cm incision to bone, open haemostat, irrigate, drain; review 1–2 days ${r(1)}.</p></div>
<div><h4>Send to ED/OMFS</h4><p>High fever, tachycardia, stridor, muffled voice, skin involvement, irradiated jaw, near tumour or fracture ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many BHUs and district hospitals have a dental unit, but doctors on call may face a night-time abscess or loose tooth alone ${LB.loc()}. NEML dental cartridges are lignocaine 2% with adrenaline <b>1:80,000</b> — 0.0125 mg adrenaline per mL, more than the 1:100,000 used in Merck's figures; the calculator converts this ${LB.loc()}. STG 17.1: amoxicillin 250–500 mg 8-hourly for 5 days for infection, paracetamol, refer to dentist ${r(6)} ${P("toothache", "Toothache")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Need", "Procedure", "Teeth/area anaesthetised"], [
["Lower molar/premolar pain, lower jaw fracture, dry socket", "Inferior alveolar nerve block (+ buccal) " + r(3), "Lower teeth on that side, lip, chin; lingual nerve usually too"],
["Lower lip/chin laceration, lower anterior teeth", "Mental nerve block " + r(4), "Lower lip, chin, anterior gingiva"],
["Upper lip, cheek, upper anterior teeth", "Infraorbital block (intraoral) " + r(4), "Upper lip, side of nose, lower eyelid, upper anteriors " + LB.exp("INFRAORBITAL DISTRIBUTION")],
["Single upper tooth", "Supraperiosteal infiltration " + r(4) + " " + r(2), "That tooth"],
["Fluctuant vestibular abscess", "Intraoral incision and drainage " + r(1), "—"],
["Infected non-salvageable or dangerously loose tooth", "Emergency extraction " + r(2), "—"]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Local anaesthetics work poorly in pus because the acidic environment keeps the drug ionised, so a regional block placed away from infection works better and avoids spreading bacteria along the needle track. Adrenaline prolongs anaesthesia in vascular oral tissue but can cause arrhythmia, ischaemia or hypertension in cardiac patients ${r(1)} ${r(5)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Adrenaline limit in heart disease", "Procedure chapters: max 3.5 mL of 1:100,000 (0.035 mg); systemic chapter: up to 0.04 mg (2 cartridges) " + r(1) + " " + r(5)],
["Antibiotic after drainage", "Merck: amoxicillin or clindamycin unless very localised; STG: amoxicillin for infected tooth " + r(1) + " " + r(6)],
["Pregnancy", "Treat throughout pregnancy; defer truly elective work in first trimester " + r(1)]
])}
` },

{ id: "presentation", title: "When to act", html: `
<ul>
<li>Fluctuant gum/vestibular swelling next to a painful tooth ${r(1)}.</li>
<li>Tooth so loose it could be aspirated ${r(2)}.</li>
<li>Pain control for caries, dry socket, jaw fracture while awaiting a dentist ${r(3)}.</li>
<li>Lip or chin laceration needing precise repair — nerve block does not distort tissue ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Do not do it here if…", html: `
${tbl(["Finding", "Action"], [
["High fever, tachycardia, tachypnoea", "Spreading infection — ED, IV antibiotics " + r(1) + " " + P("deep-neck-infection", "Deep neck infection")],
["Stridor, muffled voice, floor-of-mouth swelling", "Airway emergency " + r(1)],
["Swelling pointing to skin", "OMFS — extraoral drainage " + r(1)],
["Irradiated jaw; near tumour; adjacent fracture", "No extraction " + r(2)],
["IV bisphosphonate/denosumab", "Avoid extraction if possible (ONJ) " + r(2) + " " + P("osteonecrosis", "Osteonecrosis")],
["Upper molar near sinus", "Surgeon " + r(2)]
])}
` },

{ id: "invest", title: "Before you start", html: `
<ul>
<li>Weight and maximum anaesthetic dose (calculator) ${r(1)}.</li>
<li>Periapical or panoramic radiograph to confirm the source and the tooth ${r(1)} ${r(2)}.</li>
<li>Anticoagulants, bleeding disorder, cardiac disease, endocarditis risk, bisphosphonates, radiotherapy ${r(1)} ${r(2)} ${P("systemic-disease-mouth", "Medical patients")}.</li>
<li>Culture pus only if immunocompromised, recurrent or failed treatment ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Local anaesthetic maximum dose calculator", html: `<div class="calc" data-calc="lamaxdose"></div>` },

{ id: "manage", title: "Procedures", html: `
<h4>Inferior alveolar nerve block ${r(3)}</h4>
<ol>
<li>Semi-recumbent, mouth wide; dry the pterygomandibular triangle; topical 2–3 min.</li>
<li>Thumb in the coronoid notch; syringe barrel over the opposite lower premolars; needle ~1 cm above and parallel to the lower occlusal plane, just lateral to the pterygomandibular raphe, bevel to bone.</li>
<li>Advance slowly (small injections as you go) to bone at ~2–2.5 cm; withdraw 1 mm; aspirate.</li>
<li>Inject 2–4 mL slowly, keeping ~0.5 mL; then buccal nerve: ~0.25 mL just in front of the ramus at the level of the last molar.</li>
<li>No bone contact = too posterior (parotid, facial nerve) — withdraw and redirect anteriorly. Wait 5–10 min. Never bend the needle.</li>
</ol>
<h4>Mental nerve block ${r(4)}</h4>
<p>Retract lip; insert in the mucobuccal fold between lower first and second premolars; advance 0.5–1 cm without touching bone; aspirate; 1–2 mL beside (not into) the foramen; massage.</p>
<h4>Draining a tooth abscess ${r(1)}</h4>
<ol>
<li>Gloves, face protection; topical; nerve block or field block in uninfected tissue (1–2 mL around, never through, the abscess); wait 5–10 min; chlorhexidine rinse 30 s.</li>
<li>Needle aspiration (16–18 G) at the most fluctuant point.</li>
<li>Incise 1–2 cm, perpendicular to bone, to the depth of the swelling/down to bone; avoid mental and infraorbital nerves.</li>
<li>Open a haemostat in several directions; withdraw it open; gently irrigate with saline.</li>
<li>Larger abscess: Penrose drain or sterile glove strip sutured with 3-0 silk.</li>
<li>Aftercare: warm compresses, ${dr("ibuprofen")}, warm salt-water rinses every 2–3 h for 3–5 days, ${dr("amoxicillin")} (or clindamycin) unless very localised, fluids; check glucose in diabetes; review in 1–2 days.</li>
</ol>
<h4>Emergency extraction ${r(2)}</h4>
<ol>
<li>Radiograph; IANB for lower teeth, infiltration for upper; unfolded gauze behind the tooth to protect the airway.</li>
<li>Release the gingival cuff with a periosteal elevator; mobilise with a straight elevator using interdental bone — never the adjacent tooth — as fulcrum.</li>
<li>Forceps along the root with apical pressure; rock side to side; pull only when clearly loose; support the socket with the other hand.</li>
<li>Irrigate, curette only debris, compress socket, tight damp gauze roll with firm pressure; no rinsing/spitting for days, no smoking for 1 week ${P("postextraction-problems", "After extraction")}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / note"], [
["Lidocaine (lignocaine) 2% plain", "3 mg/kg, max 200 mg (Bhutan formulary " + r(7) + "). Merck allows 5 mg/kg, max 300 mg " + r(1)],
["Lidocaine 2% + adrenaline", "7 mg/kg, max 500 mg; NEML 1:80,000 cartridge " + r(1) + " " + LB.loc()],
["Bupivacaine 0.5% plain", "2 mg/kg, max 150 mg (Bhutan formulary " + r(7) + "; Merck 175 mg); longer action " + r(1)],
["Topical lidocaine 5% / benzocaine 20%", "Absorbed — count it; benzocaine → methaemoglobinaemia " + r(1)],
[dr("amoxicillin"), "STG 250–500 mg 8-hourly × 5 days " + r(6)],
[dr("ibuprofen") + ", " + dr("paracetamol"), "Analgesia " + r(1) + " " + r(6)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> weight-based maximum doses are critical — small children reach toxic doses with few cartridges ${r(1)} ${LB.exp("PAED CARTRIDGE")}.</li>
<li><b>Cardiac patients:</b> limit adrenaline or use plain ${r(1)} ${r(5)}.</li>
<li><b>Pregnancy:</b> urgent care is safe; defer elective work in first trimester ${r(1)}.</li>
<li><b>Endocarditis high risk:</b> prophylaxis before drainage ${r(1)}.</li>
<li><b>Diabetes:</b> monitor glucose after drainage ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Night: fluctuant buccal abscess, afebrile, airway fine", "IANB, aspirate, incise, drain, amoxicillin, dentist next day " + r(1) + " " + r(3)],
["Swelling under jaw, fever 39 °C, voice muffled", "Do not drain in the chair — ED, airway, IV antibiotics " + r(1)],
["Elderly man with mobile lower incisor at risk of aspiration", "Extraction if not irradiated or on IV antiresorptives " + r(2)],
["15 kg child needs lip repair", "Calculate max dose first (lidocaine + adrenaline 7 mg/kg = 105 mg = 5.25 mL of 2%) " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul>
<li>LA toxicity (seizures, arrhythmias), intravascular injection, allergy, haematoma, neuropathy, facial nerve palsy, failed block, needle breakage ${r(3)}.</li>
<li>Spread of infection; inadequate drainage from a small/shallow incision ${r(1)}.</li>
<li>Fracture of bone, sinus or adjacent teeth with excessive force; dry socket ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Dental review in 1–2 days; remove drain ${r(1)}.</li>
<li>Definitive dental treatment of the cause (root canal or extraction) ${P("pulpitis-periapical", "Pulpitis/periapical")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Dental swelling at night", [F.s("Vitals, airway, swelling site"), F.a, F.d("Fever/tachycardia, stridor, muffled voice, skin involvement?"), F.a, F.b([["Yes", F.s("ED / OMFS — IV antibiotics, airway")], ["No", F.s("Localised abscess")]]), F.a, F.s("Max dose → block away from pus"), F.a, F.d("Fluctuant?"), F.a, F.b([["Yes", F.s("Aspirate, incise to bone, drain")], ["No", F.s("Antibiotic, analgesia")]]), F.a, F.e("Dentist in 1–2 days")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Injecting into the abscess", "Ineffective, spreads infection", "Block or field block in healthy tissue " + r(1)],
["Not adding up cartridges + topical", "LA toxicity", "Calculate maximum first " + r(1)],
["Small, shallow incision", "Mucosal tear, poor drainage", "≥ 1–2 cm, to bone " + r(1)],
["Using adjacent tooth as fulcrum", "Damage to healthy tooth", "Interdental bone only " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Maximum lidocaine with adrenaline?", "7 mg/kg, up to 500 mg.")}
${qa("Intern/MO", "mg in 1 mL of 2% lidocaine?", "20 mg.")}
${qa("Registrar", "IANB needle hits no bone — why?", "Too posterior (towards parotid); redirect anteriorly.")}
${qa("Specialist", "Absolute contraindications to emergency extraction?", "Heavily irradiated site, near infection/malignancy, adjacent fracture stabilised by the tooth.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. How To Drain a Tooth Abscess. Powers DB. May 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/how-to-do-dental-procedures/how-to-drain-a-tooth-abscess" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. How To Do an Emergency Tooth Extraction. Powers DB. May 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/how-to-do-dental-procedures/how-to-do-an-emergency-tooth-extraction" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. How To Do an Inferior Alveolar Nerve Block. May 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/how-to-do-dental-procedures/how-to-do-an-inferior-alveolar-nerve-block" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Merck Manual Professional. How To Do a Mental Nerve Block; Infraorbital Nerve Block (Intraoral); Supraperiosteal Infiltration. May 2025. <a href="https://www.merckmanuals.com/professional/dental-disorders/how-to-do-dental-procedures/how-to-do-a-mental-nerve-block" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">Merck Manual Professional. Systemic Disorders and the Mouth. Sulyanto R. Jun 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/approach-to-the-dental-patient/systemic-disorders-and-the-mouth" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.1 Toothache; National Essential Medicines List (dental cartridge).</li>
<li id="ref-7">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (lignocaine max 200 mg, 500 mg with adrenaline; bupivacaine max 150 mg) and 2016 edition (lignocaine 3 mg/kg plain).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck how-to chapters (6)", "<span class='pass'>Read</span>", "May 2025"],
["Max doses", "<span class='pass'>From Merck</span>", "Calculator"],
["Infraorbital distribution, paediatric cartridges", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
