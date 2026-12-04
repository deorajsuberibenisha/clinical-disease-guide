/* Deep neck infections — Ludwig angina, retropharyngeal and parapharyngeal abscess — all ages. NEW page (batch N-18, 4 Dec 2026).
   Sources read directly 4 Dec 2026 (Merck Manual Professional, all last updated Jun 2026): 'Submandibular space infection' (Ludwig: rapidly spreading
   bilateral indurated cellulitis of floor of mouth/sublingual/submaxillary spaces without abscess; from 2nd/3rd mandibular molars, extraction, trauma;
   tooth pain, board-like floor of mouth, brawny suprahyoid swelling, drooling, trismus, dysphagia, stridor, tongue pushed up; fever; airway obstruction
   within hours; mortality ~0.3%; clinical diagnosis, CT if unclear, POCUS adjunct; airway first — awake fibreoptic nasotracheal intubation in OT/ICU,
   sometimes tracheotomy; nasal trumpet; incision and drainage with drains; clindamycin, ampicillin/sulbactam and/or high-dose penicillin);
   'Retropharyngeal abscess' (75% <5 y, median 3–4; adults after foreign body or instrumentation; strep, staph, anaerobes; TB/HIV occasionally;
   odynophagia, dysphagia, fever, neck stiffness, torticollis, stridor, noisy breathing; adults severe neck pain; lateral neck x-ray in extension:
   widened prevertebral soft tissue, air, lost lordosis; CT; ceftriaxone 50–75 mg/kg IV daily or clindamycin ~3 weeks may suffice for small abscess in
   children; adjunct steroids in children; drainage if airway compromise, no response, >3 cm, immunocompromise, complications; intubate 24–48 h;
   complications airway obstruction, septic shock, rupture/aspiration, mediastinitis, carotid rupture, Lemierre); 'Parapharyngeal abscess' (lateral
   space connecting to all others; from tonsils/pharynx, teeth, nodes; often with peritonsillar abscess; older age, diabetes, male risk; fever, sore
   throat, odynophagia, neck swelling to hyoid, torticollis; anterior: trismus, angle-of-jaw induration, tonsil bulging; posterior: little trismus,
   rigors, carotid sheath — bleeding, Lemierre, neuro deficits; contrast CT (rim-enhancing collection); ultrasound less accurate; IV ceftriaxone,
   ampicillin/sulbactam, clindamycin; penicillin G + metronidazole in adults; drainage usually; several days IV then 10–14 days oral).
   Bhutan STG 2024: tonsillitis chapter — suspect peritonsillar abscess or deep neck infection needing surgery: REFER; §17.1 toothache: infection can
   spread to jaw and neck soft tissues. NEML 2025: ceftriaxone, metronidazole, amoxicillin, benzylpenicillin, dexamethasone listed; clindamycin not found.
   Adult drug doses beyond those in Merck text are marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "deep-neck-infection",
title: "Deep Neck Infection — Ludwig Angina, Retropharyngeal and Parapharyngeal Abscess",
subtitle: "Neck swelling + trismus, drooling, muffled voice or stridor after a tooth or throat infection: airway first, IV antibiotics, urgent ENT/surgical drainage — can obstruct within hours",
age: "All ages", specs: ["ent", "emerg", "id", "surg", "paeds"],
keywords: ["deep neck infection", "deep neck space infection", "Ludwig angina", "Ludwig's angina", "submandibular space infection", "floor of mouth swelling", "retropharyngeal abscess", "parapharyngeal abscess", "neck abscess", "trismus", "drooling", "stridor", "torticollis", "Lemierre syndrome", "mediastinitis", "odontogenic infection"],
related: ["peritonsillar-abscess", "toothache", "gum-disease", "urti-child", "urti-adult", "sepsis-adult", "sepsis-child", "lymphnode-adult", "dm-adult", "croup-child", "ent-foreignbody"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Deep neck infections spread along the fascial spaces of the neck from teeth, tonsils, pharynx or a swallowed foreign body. Ludwig angina (floor of mouth) and retropharyngeal and parapharyngeal abscesses can block the airway within hours ${r(1)} ${r(2)} ${r(3)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Fever + neck/jaw swelling, trismus, drooling, painful swallowing, muffled voice, torticollis, neck stiffness, stridor ${r(1)} ${r(2)} ${r(3)}.</p></div>
<div><h4>Airway first</h4><p>Sit up, oxygen, call anaesthesia/ENT; awake fibreoptic intubation or tracheostomy — avoid sedation and blind attempts ${r(1)}.</p></div>
<div><h4>Treat</h4><p>IV antibiotics covering oral aerobes + anaerobes; surgical drainage usually; fix the dental source ${r(1)} ${r(3)}.</p></div>
<div><h4>Image</h4><p>Contrast CT neck when airway is safe; lateral neck x-ray for retropharyngeal ${r(2)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG says a suspected peritonsillar abscess or deep neck infection needs surgery: REFER ${r(4)}; dental infections can spread to the jaw and neck ${r(5)}. Clindamycin was not found on the NEML 2025; ceftriaxone, benzylpenicillin and metronidazole are listed ${r(6)}. Start IV antibiotics and keep the patient sitting before a long road transfer; send with a person able to manage the airway ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "The spaces", html: `
${tbl(["Infection", "Source", "Features"], [
["Ludwig angina (submandibular space)", "Lower 2nd/3rd molars, extraction, jaw fracture " + r(1), "Bilateral board-hard floor of mouth, tongue pushed up, drooling, trismus; cellulitis, usually no abscess"],
["Retropharyngeal abscess", "Children &lt;5 y after URTI; adults after fish bone/instrumentation " + r(2), "Neck stiffness, torticollis, noisy breathing, stridor; posterior pharyngeal bulge"],
["Parapharyngeal abscess", "Tonsils, pharynx, teeth, nodes; with peritonsillar abscess " + r(3), "Anterior: trismus, jaw-angle swelling, tonsil pushed medially. Posterior: little trismus, rigors, carotid sheath risks"],
["Peritonsillar abscess", "Tonsillitis", "See " + P("peritonsillar-abscess", "Peritonsillar abscess")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Spread", [F.s("Dental, tonsillar or pharyngeal infection (strep, staph, anaerobes)"), F.a, F.s("Cellulitis → abscess in a fascial space"), F.a, F.s("Spaces connect: parapharyngeal links to all"), F.a, F.e("Airway obstruction, mediastinitis, carotid erosion, jugular thrombophlebitis (Lemierre)")])} <p>${r(1)} ${r(2)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics alone", "Small uncomplicated abscess (esp. children) may settle with IV antibiotics; otherwise drain " + r(2) + " " + r(3)],
["Steroids", "Adjunct glucocorticoids increasingly used in children with retropharyngeal abscess " + r(2) + "; adults " + LB.exp("NOT IN SOURCE")],
["Antibiotic choice", "Merck: clindamycin, ampicillin/sulbactam, high-dose penicillin, ceftriaxone; adults penicillin G + metronidazole " + r(1) + " " + r(3) + ". Bhutan: clindamycin not on NEML " + r(6)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fever, chills, tachycardia; sore throat, painful swallowing, dysphagia ${r(1)} ${r(3)}.</li>
<li>Ludwig: tooth pain then tender, board-like submental/sublingual swelling, drooling, trismus, raised tongue, stridor ${r(1)}.</li>
<li>Retropharyngeal (child): recent URTI, refuses to move neck, torticollis, drooling, snoring/noisy breathing, stridor ${r(2)}.</li>
<li>Parapharyngeal: neck swelling down to hyoid, torticollis; trismus in anterior type ${r(3)}.</li>
<li>Danger: stridor, cannot swallow saliva, chest pain (mediastinitis), bleeding from mouth/ear (carotid), neuro signs ${r(2)} ${r(3)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 35-year-old man with a decayed lower molar has 3 days of tooth pain, now a hard swelling under the chin on both sides, fever 39 °C, drooling and a muffled voice; he sits forward. → Ludwig angina: keep upright, oxygen, call anaesthesia and ENT/maxillofacial, IV antibiotics, no CT until the airway is secured ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Peritonsillar abscess", "Unilateral tonsil bulge, uvula deviation " + P("peritonsillar-abscess", "PTA")],
["Epiglottitis", "Toxic, drooling, tripod, normal mouth exam " + LB.exp("NOT IN SOURCE")],
["Dental abscess / facial cellulitis", "Localised to one side of jaw " + P("toothache", "Toothache")],
["Lymphadenitis, TB node", "Discrete node, slower " + P("lymphnode-adult", "Lymph nodes")],
["Meningitis", "Neck stiffness in a child with fever — retropharyngeal mimics it " + r(2)],
["Croup", "Barking cough, no neck stiffness " + P("croup-child", "Croup")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Do not lie the patient flat or force examination of the throat if stridor/drooling — secure the airway first ${r(1)} ${LB.exp("STANDARD")}.</li>
<li>Ludwig is a clinical diagnosis; CT neck if unclear; point-of-care ultrasound helps ${r(1)}.</li>
<li>Retropharyngeal: lateral soft-tissue neck x-ray (extension, inspiration) — widened prevertebral space, air, lost lordosis; CT for extent ${r(2)}.</li>
<li>Parapharyngeal: contrast CT — rim-enhancing collection, fluid level, gas; ultrasound less accurate ${r(3)}.</li>
<li>FBC, CRP, glucose (diabetes), blood cultures, pus culture; HIV/TB if atypical; chest x-ray if chest pain (mediastinitis) ${r(2)} ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Deep neck infection triage", html: `<div class="calc" data-calc="neckinfcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Airway ${r(1)} ${r(2)}</h3>
<ul>
<li>Sit up; oxygen; senior anaesthesia + ENT. Preferred: awake fibreoptic nasotracheal intubation in OT/ICU; tracheostomy if needed; nasal airway may bridge.</li>
<li>After retropharyngeal drainage keep intubated 24–48 h.</li>
</ul>
<h3>Antibiotics ${r(1)} ${r(2)} ${r(3)}</h3>
<ul>
<li>Cover oral streptococci, staphylococci and anaerobes: ${dr("ceftriaxone")} + ${dr("metronidazole")}, or high-dose ${dr("benzylpenicillin")} + metronidazole; clindamycin or ampicillin–sulbactam alternatives.</li>
<li>Child: ceftriaxone 50–75 mg/kg IV once daily (retropharyngeal) ${r(2)}.</li>
<li>Several days IV after drainage, then oral to complete 10–14 days (guided by culture) ${r(3)}; ${dr("coamoxiclav")} is a common oral step-down ${LB.exp("STEP-DOWN CHOICE NOT IN SOURCE")}.</li>
</ul>
<h3>Drainage ${r(1)} ${r(2)} ${r(3)}</h3>
<ul>
<li>Ludwig: incision and drainage with deep drains; extract the causative tooth ${LB.exp("EXTRACTION TIMING")}.</li>
<li>Retropharyngeal: transoral drainage if airway compromise, no response, &gt;3 cm, immunocompromise or complications.</li>
<li>Parapharyngeal: usually drained — intraoral (anterior) or external approach.</li>
</ul>
<h3>Supportive</h3><ul><li>IV fluids, analgesia (${dr("paracetamol")}), glucose control; ${dr("dexamethasone")} adjunct in children with retropharyngeal abscess per specialist ${r(2)} ${LB.exp("DOSE NOT IN SOURCE")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("ceftriaxone"), "Broad cover; child 50–75 mg/kg IV daily " + r(2), "Listed " + r(6)],
[dr("metronidazole"), "Anaerobes, with penicillin or ceftriaxone " + r(3), "Listed " + r(6)],
[dr("benzylpenicillin"), "High-dose, with metronidazole (adults) " + r(1) + " " + r(3), "Listed " + r(6)],
["Clindamycin", "Alternative / penicillin allergy " + r(1), "Not found " + r(6)],
["Ampicillin–sulbactam", "Alternative " + r(1), "Not found"],
[dr("dexamethasone"), "Adjunct in children (retropharyngeal) " + r(2), "Listed " + r(6)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children under 5:</b> retropharyngeal abscess after a cold — neck stiffness/torticollis, noisy breathing ${r(2)} ${P("urti-child", "URTI")}.</li>
<li><b>Older adults and people with diabetes:</b> parapharyngeal abscess more common; control glucose ${r(3)} ${P("dm-adult", "Diabetes")}.</li>
<li><b>HIV, TB:</b> atypical or slow abscesses — test ${r(2)}.</li>
<li><b>Pregnancy:</b> airway is harder; early senior help ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Stridor in a remote BHU, 4 hours from hospital", "Sit up, oxygen, IV/IM ceftriaxone, call ahead, escort able to bag-mask; do not delay transfer " + LB.loc()],
["Chest pain and fever after neck abscess", "Mediastinitis — chest x-ray/CT, urgent surgery " + r(2)],
["Bleeding from the mouth with parapharyngeal abscess", "Possible carotid erosion — emergency surgery " + r(3)],
["Neck vein tenderness, septic emboli to lungs", "Lemierre syndrome — prolonged IV antibiotics " + r(2) + " " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Airway obstruction, aspiration after abscess rupture, septic shock, mediastinitis, carotid artery rupture, internal jugular thrombophlebitis (Lemierre), neurological deficits ${r(1)} ${r(2)} ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Complete antibiotics; dental treatment of the source tooth; review swallowing and voice ${r(1)} ${r(3)}.</li><li>Recurrent tonsil-related abscess: consider tonsillectomy (STG referral criteria) ${r(4)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Fever + neck swelling / trismus / drooling", [F.d("Stridor, drooling, can't swallow, muffled voice?"), F.a, F.b([["Yes", F.s("Airway team now; sit up; IV antibiotics; OT")], ["No", F.s("IV antibiotics; CT neck; ENT")]]), F.a, F.d("Abscess on imaging?"), F.a, F.b([["Yes", F.s("Drain (unless small, child, responding)")], ["No (cellulitis)", F.s("IV antibiotics, observe closely")]]), F.a, F.e("Treat dental source; 10–14 days total")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Sending a drooling patient to CT lying flat", "Sudden airway loss", "Secure airway first " + r(1)],
["Oral antibiotics and review tomorrow", "Obstruction within hours", "Admit, IV antibiotics " + r(1)],
["Child with stiff neck treated as meningitis only", "Missed retropharyngeal abscess", "Lateral neck x-ray " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest source of Ludwig angina?", "Infected lower 2nd or 3rd molars.")}
${qa("Intern/MO", "First priority in deep neck infection?", "The airway.")}
${qa("Registrar", "X-ray sign of retropharyngeal abscess?", "Widened prevertebral soft tissue (± air, loss of lordosis) on lateral neck film.")}
${qa("Specialist", "Indications to drain a retropharyngeal abscess?", "Airway compromise, no response to antibiotics, size &gt;3 cm, immunocompromise, complications.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Submandibular space infection (Ludwig angina). Last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/oral-and-pharyngeal-disorders/submandibular-space-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Retropharyngeal abscess. Last updated Jun 2026.</li>
<li id="ref-3">Merck Manual Professional. Parapharyngeal abscess. Last updated Jun 2026.</li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, Tonsillitis (follow-up: refer deep neck infection).</li>
<li id="ref-5">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §17.1 Toothache.</li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck Ludwig, retro- and parapharyngeal", "<span class='pass'>Read</span>", "Jun 2026"], ["Bhutan STG", "<span class='pass'>Read</span>", "Refer"], ["Adult doses", "<span class='unv'>Not in source</span>", "Use drug card"]], "qc")}` }
]
});
})();
