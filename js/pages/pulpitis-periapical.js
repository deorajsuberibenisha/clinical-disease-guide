/* Pulpitis, pulp necrosis and periapical (dentoalveolar) abscess — children and adults.
   NEW page (batch N-67, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Pulpitis (Hennessy; Full Review Aug 2026): inflammation of pulp from deep
   caries, multiple invasive procedures, trauma; reversible (simple filling saves tooth) vs irreversible (swelling inside rigid dentine
   compromises circulation → necrosis → infection); complications — apical periodontitis, periapical abscess, cellulitis, rarely jaw
   osteomyelitis; maxillary spread → sinusitis, meningitis, brain abscess, orbital cellulitis, cavernous sinus thrombosis; mandibular →
   Ludwig angina, parapharyngeal abscess, mediastinitis, pericarditis, empyema, jugular thrombophlebitis; reversible — pain with cold or
   sweet stops within 1–2 s of removing stimulus; irreversible — spontaneous or lingering minutes (heat > cold), poorly localised (may
   confuse upper/lower arch, not left/right); pain may stop days with necrosis; necrotic pulp no response to hot/cold but tender to
   percussion; abscess elevates tooth — feels "high"; diagnosis by history, heat/cold/percussion, electric pulp tester (alive, not
   healthy), radiographs; treatment — reversible: caries removal + restoration; irreversible: root canal (debride, shape, gutta percha)
   or extraction; antibiotics (amoxicillin; cephalexin or other 1st/2nd-generation cephalosporin, azithromycin, clarithromycin,
   doxycycline if allergic) only for systemic infection (eg fever) not resolved locally; persisting pain after root canal — missed canal,
   TMD, occult fracture, neurologic cause; rare surgical emphysema from air-driven drills — crepitus, usually no treatment.
   Merck Manual Professional — Toothache and Infection (Hennessy; Full Review Mar 2026): causes caries, pulpitis, periapical abscess,
   trauma, pericoronitis; pain characteristics table (stimulated non-lingering → reversible; lingering → irreversible; no pain with
   stimulus → necrosis; continuous, worse chewing/percussion, easily localised → apical periodontitis/abscess); cold test with ice;
   red flags — headache, fever, floor-of-mouth swelling/tenderness, cranial nerve abnormality; fever unusual unless local extension;
   trismus common only with pericoronitis; radiographs mainstay; CT/MRI for suspected cavernous sinus thrombosis or Ludwig angina;
   analgesics pending dental care; bupivacaine 0.5% + epinephrine 1:200,000 nerve block relieves pain for hours; antibiotics for
   necrotic pulp, abscess, cellulitis — benefit in irreversible pulpitis unclear — can be deferred if same-day dentist can remove
   source; penicillin or amoxicillin preferred; allergic — cephalexin (no prior anaphylaxis/angioedema/urticaria), azithromycin,
   clarithromycin or clindamycin; drain fluctuant abscess with #15 blade at most dependent point ± rubber drain; pericoronitis —
   chlorhexidine 0.12% or hot salt-water soaks 3–4 glasses/day; cavernous sinus thrombosis / Ludwig — admit, extract, culture-guided IV.
   Bhutan STG 2024 17.1 toothache: amoxicillin 250–500 mg 8-hourly 5 days if infected, paracetamol 250–1000 mg PRN, refer; warm salt water;
   cold compress; infection can spread to jaws/neck → cellulitis, suppuration. NEML 2025: amoxicillin, paracetamol, ibuprofen,
   metronidazole, lignocaine 2% + adrenaline 1:80,000 dental cartridge listed; bupivacaine dental not searched in detail. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pulpitis-periapical",
title: "Pulpitis and Periapical Abscess",
subtitle: "Pain that stops within seconds = reversible (fill it); pain that lingers or comes on its own = irreversible (root canal or extract); constant pain with a tender, 'high' tooth = periapical infection — antibiotics only when infection spreads",
age: "All ages", specs: ["dental", "emerg", "medicine"],
keywords: ["pulpitis", "reversible pulpitis", "irreversible pulpitis", "pulp necrosis", "dead tooth", "periapical abscess", "dental abscess", "dentoalveolar abscess", "apical periodontitis", "tooth abscess", "root canal", "endodontic", "gum boil", "sinus tract", "pericoronitis", "facial swelling tooth", "dental cellulitis", "toothache antibiotics", "cold test", "percussion test", "Ludwig angina", "cavernous sinus thrombosis"],
related: ["toothache", "dental-caries", "deep-neck-infection", "dental-trauma", "rhinosinusitis-adult", "gum-disease", "tmj-disorders", "trigeminal-neuralgia"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Reversible</h4><p>Pain with cold or sweet that stops within 1–2 seconds of removing the stimulus → remove decay and fill; pulp survives ${r(1)}.</p></div>
<div><h4>Irreversible</h4><p>Spontaneous pain, or pain (often heat) lingering minutes; poorly localised → root canal or extraction ${r(1)}.</p></div>
<div><h4>Necrosis / abscess</h4><p>No response to hot/cold; constant pain, tender to tapping, tooth feels "high"; swelling over root or cheek → drain + remove source ${r(1)} ${r(2)}.</p></div>
<div><h4>Red flags</h4><p>Fever, headache, floor-of-mouth swelling, trismus, eye signs or cranial nerve palsy → Ludwig angina or cavernous sinus thrombosis: admit, CT/MRI, IV antibiotics ${r(2)} ${P("deep-neck-infection", "Deep neck infection")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG: if the tooth is infected give ${dr("amoxicillin")} 250–500 mg 8-hourly for 5 days and ${dr("paracetamol")} 250–1000 mg as needed; warm salt-water rinses, cold compress; refer to a dentist or dental hygienist ${r(3)}. Merck adds that antibiotics can be deferred if a dentist can remove the source the same day, and that benefit in irreversible pulpitis without spread is unclear ${r(2)}. In districts without a dentist the same day, give the antibiotic when there is swelling or fever, and still arrange extraction or root canal — antibiotics only buy time ${r(2)} ${LB.loc()}. NEML lists lignocaine 2% + adrenaline 1:80,000 dental cartridges ${r(4)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Stage", "What is happening"], [
["Dentinal sensitivity / reversible pulpitis", "Limited inflammation; fluid movement in dentine tubules on stimulation " + r(2)],
["Irreversible pulpitis", "Swelling inside the rigid pulp chamber chokes circulation " + r(1)],
["Pulp necrosis", "Dead pulp — pain may stop for hours to weeks; no response to hot or cold " + r(1) + " " + r(2)],
["Apical periodontitis", "Inflammation beyond the root tip; tooth tender to bite and tap " + r(2)],
["Periapical abscess", "Pus at the apex; may point and drain intraorally or spread as cellulitis " + r(2)],
["Spreading infection", "Space infections, osteomyelitis, sinus, orbit, brain, mediastinum " + r(1)]
])}
<p>Causes: deep caries, repeated or large restorations, defective fillings, trauma (damage may appear years later) ${r(1)} ${r(2)} ${P("dental-caries", "Caries")} ${P("dental-trauma", "Dental trauma")}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The pulp is a soft, vascular, richly innervated tissue sealed inside rigid dentine with a single small opening at the root apex. Bacteria and their toxins from caries or leakage under fillings provoke inflammation. Because the pulp cannot swell outward, oedema raises pressure, compresses venous outflow and leads to ischaemic (pressure) necrosis. The pulp's nerves can only report pain — heat, cold and sweet are all felt as pain. Once necrotic, infection spreads through the apical foramen into bone (apical periodontitis, abscess) and then along fascial planes ${r(1)} ${r(2)}.</p>
<p>Upper teeth drain toward the maxillary sinus, orbit and cavernous sinus; lower molars toward the submandibular, sublingual and parapharyngeal spaces and the mediastinum ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics for irreversible pulpitis without spread", "Benefit unclear — treat by pulpectomy/extraction " + r(2)],
["When to give antibiotics", "Merck: necrotic pulp, abscess, cellulitis, or systemic signs, especially if same-day dental care not available; STG Bhutan: if infected, amoxicillin 5 days " + r(1) + " " + r(2) + " " + r(3)],
["Penicillin allergy", "Pulpitis topic: cephalosporin, azithromycin, clarithromycin, doxycycline; toothache topic also lists clindamycin (clindamycin no longer used for endocarditis prophylaxis) " + r(1) + " " + r(2)],
["Metronidazole", "Not named in the sources read for dental abscess — often added locally for anaerobes " + LB.exp("METRONIDAZOLE DENTAL ABSCESS") + " " + LB.loc()],
["Duration", "STG 5 days; Merck gives no fixed duration " + r(3) + " " + LB.exp("ANTIBIOTIC DURATION DENTAL")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Finding", "Most likely"], [
["Pain only after stimulus, stops within seconds", "Reversible pulpitis / dentine caries " + r(2)],
["Pain lingers after stimulus, or comes spontaneously; hard to say which tooth (can confuse upper and lower, never left and right)", "Irreversible pulpitis " + r(1) + " " + r(2)],
["Severe pain that suddenly stopped; no response to cold", "Pulp necrosis " + r(1) + " " + r(2)],
["Constant pain, worse biting, easily localised, tender to tapping", "Apical periodontitis or abscess " + r(2)],
["Tooth feels 'high' on biting; fluctuant swelling over root; swollen cheek or lip", "Periapical abscess " + r(1) + " " + r(2)],
["Sharp pain on release after biting, very cold-sensitive", "Cracked crown " + r(2)],
["Grey discolouration of a front tooth after old injury", "Traumatic pulp death " + r(2)],
["Dull pain around a partly erupted lower wisdom tooth, trismus, pus", "Pericoronitis " + r(2) + " " + P("toothache", "Toothache")]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Maxillary sinusitis", "Several upper molars/premolars tender; worse bending forward; nasal discharge " + r(2) + " " + P("rhinosinusitis-adult", "Sinusitis")],
["Cracked tooth / vertical root fracture", "Pain on release; mobile, very tender tooth, isolated deep pocket, 'J' radiolucency " + r(2)],
["Periodontal abscess", "Swelling at gum margin with deep pocket on a vital tooth " + LB.exp("PERIODONTAL VS PERIAPICAL ABSCESS") + " " + P("gum-disease", "Gum disease")],
["Temporomandibular disorder", "Jaw/ear pain, clicking; persisting pain after root canal " + r(1) + " " + P("tmj-disorders", "TMD")],
["Trigeminal neuralgia", "Electric shocks, trigger zones, normal teeth " + r(1) + " " + P("trigeminal-neuralgia", "Trigeminal neuralgia")],
["Cardiac pain referred to jaw", "Exertional, left lower jaw, risk factors " + LB.exp("ANGINA JAW PAIN")],
["Teething (child)", "Drooling, fussing, chewing on things " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Vital signs</b> (fever is unusual unless spreading) ${r(2)}.</li>
<li><b>Face:</b> swelling, induration, tenderness. <b>Mouth:</b> caries, gum inflammation, pointing swelling at the tooth base; palpate floor of mouth ${r(2)}.</li>
<li><b>Percussion</b> of teeth in the painful area with a tongue blade ${r(2)}.</li>
<li><b>Cold test:</b> touch each tooth briefly with ice; healthy pain stops at once; lingering more than a few seconds = pulp damage ${r(2)}.</li>
<li><b>Electric pulp tester:</b> tells if pulp is alive, not if healthy ${r(1)}.</li>
<li><b>Dental radiographs</b> — mainstay; can be left to the dentist ${r(1)} ${r(2)}.</li>
<li><b>Cranial nerve exam</b> if fever, headache or facial swelling ${r(2)}.</li>
<li><b>CT or MRI</b> if Ludwig angina or cavernous sinus thrombosis suspected ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Pulp diagnosis and antibiotic decision", html: `<div class="calc" data-calc="pulpdx"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Reversible pulpitis</h4>
<ul><li>Remove caries and restore; pulp vitality maintained ${r(1)}.</li></ul>
<h4>Irreversible pulpitis, necrosis, apical periodontitis</h4>
<ul>
<li><b>Root canal treatment</b> (open, remove pulp, clean and shape canals, fill with gutta percha), then crown — or <b>extraction</b> ${r(1)}.</li>
<li>Healing shows as symptom relief and bone filling the apical lucency over months ${r(1)}.</li>
<li>Pain persisting after root canal: repeat treatment for a missed canal, but consider TMD, occult fracture, neuropathic pain ${r(1)}.</li>
</ul>
<h4>Abscess</h4>
<ul>
<li>Fluctuant (soft) swelling: incise at the most dependent point with a #15 blade; a rubber drain held by a suture may be placed ${r(2)}.</li>
<li>Remove the source (pulpectomy or extraction) — this is the definitive treatment ${r(2)}.</li>
</ul>
<h4>Pain relief pending dental care</h4>
<ul>
<li>${dr("paracetamol")} 250–1000 mg as needed (STG) ${r(3)}; ${dr("ibuprofen")} ${LB.exp("IBUPROFEN DENTAL DOSE")}.</li>
<li>Severe pain: nerve block or local infiltration with bupivacaine 0.5% + epinephrine 1:200,000 gives many hours of relief ${r(2)}.</li>
</ul>
<h4>Antibiotics — when</h4>
<ul>
<li>Give for necrotic pulp with abscess, cellulitis, or systemic signs (fever), particularly when same-day dental care is not available ${r(1)} ${r(2)}.</li>
<li>Not routinely for irreversible pulpitis alone — benefit unclear ${r(2)}.</li>
<li>First choice: ${dr("amoxicillin")} (STG 250–500 mg 8-hourly for 5 days) or penicillin ${r(2)} ${r(3)}.</li>
<li>Penicillin allergy: ${dr("cefalexin")} (only if no previous anaphylaxis, angioedema or urticaria), ${dr("azithromycin")}, clarithromycin, ${dr("doxycycline")} or clindamycin ${r(1)} ${r(2)}.</li>
</ul>
<h4>Life-threatening spread</h4>
<ul><li>Ludwig angina, cavernous sinus thrombosis: admit, secure the airway, remove the infected tooth, culture-guided IV antibiotics ${r(2)} ${P("deep-neck-infection", "Deep neck infection")}.</li></ul>
<h4>Pericoronitis</h4>
<ul><li>Chlorhexidine 0.12% rinses or hot salt-water soaks (1 tablespoon salt in a glass of water no hotter than the patient's tea), held on the affected side until cool, 3–4 glasses a day; antibiotic if spreading; dental review ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("amoxicillin"), "First line when antibiotic needed; STG 250–500 mg 8-hourly × 5 days " + r(2) + " " + r(3)],
[dr("cefalexin"), "Penicillin allergy without anaphylaxis/angioedema/urticaria " + r(2)],
[dr("azithromycin") + ", clarithromycin, " + dr("doxycycline"), "Penicillin allergy " + r(1)],
["Clindamycin", "Penicillin allergy (toothache topic) " + r(2)],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Analgesia " + r(3)],
["Bupivacaine 0.5% + epinephrine 1:200,000", "Long-acting dental nerve block " + r(2)],
["Lignocaine 2% + adrenaline 1:80,000 (NEML dental cartridge)", "Local anaesthesia for drainage/extraction " + r(4)],
["Chlorhexidine 0.12%", "Pericoronitis rinse " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> teething pain — weight-based paracetamol or ibuprofen; cold teething rings; <b>no benzocaine under 2 years</b> (methaemoglobinaemia) ${r(2)}; STG also warns against over-the-counter teething gels with benzocaine or lidocaine ${r(3)}.</li>
<li><b>Child antibiotic doses:</b> use weight-based amoxicillin from a paediatric formulary ${LB.exp("AMOXICILLIN CHILD DENTAL DOSE")}.</li>
<li><b>Older adults:</b> root caries and long-standing periodontitis cause pain and tooth loss ${r(2)}.</li>
<li><b>Pregnancy:</b> amoxicillin and paracetamol preferred; avoid doxycycline ${LB.exp("PREGNANCY DENTAL ANTIBIOTIC")}.</li>
<li><b>Immunosuppressed / diabetic:</b> lower threshold for antibiotics and early review ${LB.exp("IMMUNOSUPPRESSED DENTAL INFECTION")}.</li>
<li><b>Cardiac high-risk:</b> endocarditis prophylaxis before extraction or root canal — see ${P("dental-caries", "Caries")} ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Night-time throbbing toothache, worse with hot drinks, can't say which tooth; no swelling", "Irreversible pulpitis: analgesia, dentist for pulpectomy/extraction; antibiotic not routinely needed " + r(1) + " " + r(2)],
["Swollen cheek, fluctuant gum swelling over a carious molar, afebrile, dentist available tomorrow only", "Amoxicillin + analgesia; incise if fluctuant; extraction or root canal next day " + r(2) + " " + r(3)],
["Lower molar infection, both sides of floor of mouth swollen, tongue pushed up, drooling", "Ludwig angina — airway emergency, admit, CT, IV antibiotics, extract " + r(2)],
["Upper tooth abscess with headache, proptosis, ophthalmoplegia", "Cavernous sinus thrombosis — admit, MRI/CT, IV antibiotics " + r(2)],
["Sudden jaw and neck swelling with crackling skin during a root canal with air drill", "Surgical emphysema — usually settles without treatment " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Local: apical periodontitis, abscess, cellulitis, osteomyelitis of the jaw ${r(1)}.</li>
<li>From upper teeth: sinusitis, orbital cellulitis, meningitis, brain abscess, cavernous sinus thrombosis ${r(1)}.</li>
<li>From lower teeth: Ludwig angina, parapharyngeal abscess, mediastinitis, pericarditis, empyema, jugular thrombophlebitis ${r(1)}.</li>
<li>With root canal treatment most teeth heal; persisting symptoms need re-evaluation ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review in 2–3 days if antibiotics given and source not yet removed ${LB.exp("REVIEW 48-72 H")}.</li>
<li>Return at once for spreading swelling, fever, trouble swallowing or breathing, eye symptoms ${r(2)}.</li>
<li>After root canal: clinical and radiographic healing over months ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Toothache: pulp or periapical?", [F.s("Check red flags: fever, headache, floor-of-mouth swelling, eye signs, cranial nerves"), F.a, F.d("Red flag present?"), F.a, F.b([["Yes", F.s("Admit: airway, CT/MRI, IV antibiotics, remove tooth")], ["No", F.s("Cold test + percussion")]]), F.a, F.d("Pain pattern?"), F.a, F.b([["Stops within seconds", F.s("Reversible: fill")], ["Lingers / spontaneous", F.s("Irreversible: root canal or extract")], ["Constant, tender, swelling", F.s("Abscess: drain + source; antibiotic if spreading")]]), F.a, F.e("Analgesia; dentist review; return if swelling spreads")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics alone, no dental follow-up", "Infection recurs; resistance", "Remove source " + r(2)],
["Treating 'toothache' of several upper teeth as dental", "Missed sinusitis", "Ask about bending forward, nasal discharge " + r(2)],
["Reassured because severe pain suddenly stopped", "Pulp has died; abscess follows", "Dental review " + r(1)],
["Missing bilateral floor-of-mouth swelling", "Ludwig angina — airway loss", "Palpate floor of mouth " + r(2)],
["Benzocaine gel for a teething baby", "Methaemoglobinaemia", "Paracetamol/ibuprofen, cold ring " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Pain with cold that stops in 1–2 seconds — diagnosis?", "Reversible pulpitis / dentinal sensitivity: filling.")}
${qa("Intern/MO", "What does a tooth that feels 'high' when biting suggest?", "Periapical abscess elevating the tooth in its socket.")}
${qa("Registrar", "When can antibiotics be withheld in dental infection?", "When a dentist can remove the source the same day and there is no spread or systemic sign; irreversible pulpitis alone.")}
${qa("Registrar", "Penicillin-allergic patient with dental abscess — options?", "Cefalexin if no anaphylaxis/angioedema/urticaria; azithromycin, clarithromycin, doxycycline or clindamycin.")}
${qa("Specialist", "Why may a patient with irreversible pulpitis confuse upper and lower teeth but not sides?", "Pulpal pain is poorly localised within one trigeminal side; it does not cross the midline.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pulpitis. Hennessy BJ. Aug 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/common-dental-disorders/pulpitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Toothache and Infection. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/toothache-and-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.1 Toothache; 17.2 Teething.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck pulpitis; toothache and infection", "<span class='pass'>Read</span>", "Aug / Mar 2026"],
["Bhutan STG 17.1 / NEML", "<span class='pass'>Read</span>", "Amoxicillin 5 days; dental cartridge listed"],
["Child amoxicillin dose, metronidazole role, review interval", "<span class='warn'>Open</span>", "Not stated in sources read; marked for review"]
])}` }
]
});
})();
