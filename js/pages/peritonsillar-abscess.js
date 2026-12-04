/* Peritonsillar abscess (quinsy) and peritonsillar cellulitis — adults and children. NEW page (batch N-10, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Peritonsillar Abscess and Cellulitis (Cheng, Jun 2026); Galioto NJ, Peritonsillar
   abscess, Am Fam Physician 2017;95(8):501–506 (aafp.org: aspiration technique Table 3, antibiotic regimens Table 5); Bhutan STG 2024
   §14.8 (acute bacterial pharyngitis: refer suspected peritonsillar abscess; tonsillectomy referral criteria); Bhutan NEML 2025.
   Child doses from existing drug cards (benzylpenicillin, metronidazole, amoxiclav, ceftriaxone). */
registerPage({
id: "peritonsillar-abscess",
title: "Peritonsillar Abscess (Quinsy)",
subtitle: "A one-sided, very painful sore throat with trismus, a 'hot potato' voice and a pushed-over uvula is quinsy until proved otherwise. Protect the airway, drain the pus, and give antibiotics that cover streptococci and anaerobes",
age: "All ages", specs: ["ent", "emerg", "id"],
keywords: ["peritonsillar abscess", "quinsy", "peritonsillar cellulitis", "trismus", "hot potato voice", "uvula deviation", "sore throat one side", "tonsillitis complication", "needle aspiration tonsil", "incision and drainage quinsy", "deep neck infection", "parapharyngeal abscess", "retropharyngeal abscess", "Lemierre"],
related: ["urti-adult", "urti-child", "sepsis-adult", "diphtheria", "lymphnode-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Quinsy is pus between the tonsil and the muscle wall of the throat. It is the commonest deep neck infection, mostly in young adults (20–40 years), and it nearly always follows a sore throat that seemed to be getting better and then got much worse on one side.</p>
<div class="glance">
<div><h4>Recognise</h4><p>Severe <b>one-sided</b> sore throat, can't swallow saliva (drooling), <b>trismus</b>, muffled "hot potato" voice, ear pain, uvula pushed to the other side.</p></div>
<div><h4>Airway first</h4><p>Stridor, can't lie flat, can't swallow saliva, neck swelling — call senior/anaesthetist; do not lie the patient down for examination.</p></div>
<div><h4>Drain</h4><p><b>Needle aspiration</b> (or incision and drainage) of the bulge — this is the treatment, not just antibiotics (Merck, AFP).</p></div>
<div><h4>Antibiotics</h4><p>${dr("benzylpenicillin")} IV + ${dr("metronidazole")}, or ${dr("coamoxiclav")}; total <b>10–14 days</b>.</p></div>
<div><h4>Supportive</h4><p>IV fluids if not drinking, strong analgesia; many go home after drainage.</p></div>
<div><h4>Never</h4><p>Macrolides alone (anaerobes resist); aspirating deep or low (carotid artery lies 2 cm behind and outside the tonsil).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 §14.8 (acute bacterial pharyngitis) says: if there is no improvement in 2–3 days, <b>suspect peritonsillar abscess or deep neck infection and REFER</b> for surgical drainage. ENT surgeons are at JDWNRH and the regional referral hospitals. NEML 2025 has <b>benzylpenicillin 5 MU</b>, <b>metronidazole</b> tablets and IV, <b>amoxicillin–clavulanate 500/125 mg</b>, ceftriaxone and dexamethasone; <b>clindamycin is not listed</b>. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "The spectrum", html: `
${tbl(["Condition", "Features", "Plan"], [
["Tonsillitis", "Both tonsils red/exudate; no trismus; uvula central", "Amoxicillin or penicillin V (see sore throat page)"],
["<b>Peritonsillar cellulitis</b>", "One side swollen above the tonsil, no pus on aspiration", "Antibiotics; settles in about 48 hours (Merck)"],
["<b>Peritonsillar abscess (quinsy)</b>", "Discrete bulge above and lateral to the tonsil, uvula deviated, marked trismus", "Drain + antibiotics"],
["Parapharyngeal / retropharyngeal abscess", "Neck swelling, torticollis, stiff neck, swelling behind the angle of jaw; child with neck stiffness and drooling", "CT, IV antibiotics, surgical drainage — refer"],
["Lemierre syndrome", "Sore throat then rigors, lung abscesses, internal jugular vein thrombosis (Fusobacterium)", "IV antibiotics, urgent specialist care"]])}
<p>Incidence about 30 per 100,000 a year (Merck, AFP).${r(1, 2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("From tonsillitis to quinsy", [F.s("Streptococcal or mixed tonsillitis (or blocked Weber's minor salivary glands above the tonsil)"), F.a, F.s("Infection spreads through the tonsil capsule into the loose peritonsillar space"), F.a, F.b([["Phlegmon", F.s("Peritonsillar cellulitis")], ["Pus collects", F.e("Abscess: mixed aerobes (Strep. pyogenes, S. milleri, Staph.) + anaerobes (Fusobacterium, Bacteroides, Prevotella)")]]), F.a, F.e("Spread → parapharyngeal space, airway narrowing, mediastinitis, jugular vein thrombosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "Merck 2026 / AFP 2017", "This guide"], [
["Who drains", "Refer to a surgeon", "Emergency or primary care doctors with training can aspirate; ENT for I&D", "Trained doctors at DH may aspirate; otherwise refer — with first antibiotic dose and fluids given"],
["Drainage type", "—", "Needle aspiration or I&D; I&D may have lower recurrence (low-quality evidence)", "Aspirate first; I&D by ENT if pus re-collects"],
["Antibiotic", "—", "Penicillin alone after drainage works for many (Merck); broad cover for anaerobes is common (AFP)", "Penicillin + metronidazole (NEML) or amoxicillin–clavulanate"],
["Course", "—", "10 days (Merck); 10–14 days (AFP)", "10–14 days total"],
["Steroid", "—", "May reduce symptoms and speed recovery (AFP)", "Single dose dexamethasone may be considered " + LB.exp() + ""]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe sore throat on one side, worse over 3–5 days; pain to the ear on the same side.</li><li>Can't swallow, even saliva; drooling; dehydration.</li><li>Trismus — can't open the mouth fully.</li><li>Muffled "hot potato" voice; bad breath; fever; tender swollen neck nodes on that side.</li><li>On looking (with a good light and tongue depressor): bulging soft palate above the tonsil, tonsil pushed down and in, <b>uvula deviated to the opposite side</b>.</li></ul>
${box("red", "Airway danger signs", `<p>Stridor, noisy breathing, can't lie flat, can't swallow saliva, rapidly increasing neck swelling, neck stiffness, chest pain (mediastinitis). Keep upright, oxygen, call anaesthetist/ENT — do not do a full throat examination in a child with stridor.</p>`)}
<h3>The typical patient</h3>
<p>Karma, 26, a student from Mongar, had a sore throat for 4 days and took amoxicillin from a friend. Today the pain is much worse on the left, he cannot swallow his saliva and can open his mouth only two fingers wide. His voice is muffled; temperature 38.6 °C. The left soft palate bulges and the uvula points to the right. He gets IV fluids, paracetamol and IV benzylpenicillin + metronidazole; the ENT surgeon aspirates 6 mL of pus. He goes home next day on amoxicillin–clavulanate to complete 14 days.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Diphtheria", "Grey adherent membrane, bull neck, unvaccinated — isolate, antitoxin (see diphtheria page)"],
["Epiglottitis", "Drooling, stridor, tripod position, throat looks almost normal"],
["Infectious mononucleosis", "Both tonsils, big nodes, splenomegaly; may coexist with quinsy"],
["Parapharyngeal/retropharyngeal abscess", "Neck swelling, torticollis, stiff neck"],
["Dental abscess / Ludwig's angina", "Floor of mouth swelling, bad tooth"],
["Tonsil cancer or lymphoma", "Adult, one large tonsil without fever, weight loss"],
["Internal carotid aneurysm", "Pulsatile swelling — never aspirate"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diagnosis is clinical; <b>needle aspiration is both test and treatment</b> — pus confirms abscess; no pus suggests cellulitis (Merck).</li><li>Pus for Gram stain and culture.</li><li>Point-of-care ultrasound (intraoral or neck): high sensitivity, helps find the pocket (Merck).</li><li>CT neck with contrast if trismus prevents examination, child, suspected deep neck spread, or no improvement.</li><li>FBC, glucose (diabetes), creatinine if dehydrated; blood culture if septic; monospot if suspected.</li></ul>
` },

{ id: "staging", title: "Assessment and antibiotic planner", html: `
<p>Enter the findings and weight. The tool gives urgency, drainage advice and NEML antibiotic doses.</p>
<div class="calc" data-calc="quinsyplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. First hour (any facility)</h3>
<ul><li>Sit upright; check airway; oxygen if SpO₂ under 94%.</li><li>IV access; fluids if dehydrated; paracetamol ± ibuprofen (or opioid).</li><li>First antibiotic dose, then refer to the nearest hospital with an ENT surgeon or trained doctor.</li></ul>
<h3>2. Drainage</h3>
<ul><li><b>Needle aspiration</b> (AFP Table 3): patient sitting, good light and suction; local anaesthetic spray then 1–2% lidocaine with adrenaline into the mucosa; 18-gauge needle on a 10 mL syringe into the point of maximum bulge at the <b>upper pole</b>; insert <b>no more than 8 mm</b>; aspirate until no more pus. If dry, redirect slightly lower — the carotid lies about 2 cm behind and outside the tonsillar pillar.</li><li>If dry and still suspected: imaging, or ENT incision and drainage.</li><li>Children and uncooperative patients: drainage under general anaesthesia by ENT.</li></ul>
<h3>3. Antibiotics (total 10–14 days)</h3>
<ul><li><b>IV</b>: benzylpenicillin + metronidazole, or ceftriaxone + metronidazole (AFP Table 5).</li><li><b>Oral</b> (once swallowing): amoxicillin–clavulanate, or penicillin V + metronidazole.</li><li>Penicillin anaphylaxis: clindamycin (not on NEML — specialist supply) or ceftriaxone if the allergy was not severe.</li></ul>
<h3>4. Admission</h3>
<p>Admit if airway concern, unable to drink, sepsis, diabetes or immunosuppression, child, or complications; otherwise many go home after drainage with oral antibiotics and review in 24–48 hours (Merck).</p>
<h3>5. Tonsillectomy</h3>
<p>Interval tonsillectomy 4–6 weeks later if recurrent tonsillitis (STG: 7 episodes in 1 year, 5 a year for 2 years, or 3 a year for 3 years) or a second quinsy; "hot" tonsillectomy only in selected cases (Merck).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Adult", "Child", "Notes"], [
[dr("benzylpenicillin"), "2.4 g (4 MU) IV 4–6-hourly (AFP: 10 MU 6-hourly; Merck: 2 MU 4-hourly)", "50,000 units/kg (30 mg/kg) IV 6-hourly", "With metronidazole"],
[dr("metronidazole"), "500 mg IV or 400 mg orally 8-hourly", "7.5 mg/kg 8-hourly (max 500 mg)", "Anaerobe cover"],
[dr("ceftriaxone"), "1–2 g IV daily (AFP: 1 g 12-hourly)", "50–80 mg/kg once daily (max 2 g)", "Plus metronidazole"],
[dr("coamoxiclav"), "625 mg (500/125) three times daily, or 875/125 twice daily", "30 mg/kg/dose of amoxicillin three times daily", "Oral step-down"],
[dr("paracetamol"), "1 g 6-hourly", "15 mg/kg 6-hourly", "Regular"],
[dr("dexamethasone"), "Single 8–10 mg IV dose (consider)", "0.15–0.3 mg/kg once", "May speed relief (AFP) " + LB.exp() + ""]])}
<p>Adult regimens: AFP 2017 Table 5 and Merck 2026;${r(1, 2)} child doses: existing drug cards. Avoid macrolides alone — <i>Fusobacterium</i> resists them (AFP).</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Children</b>", "Less common; usually need GA for drainage; consider retropharyngeal abscess in under-5s with neck stiffness"],
["<b>Diabetes</b>", "Faster spread, worse sepsis — admit, control glucose"],
["<b>Pregnancy</b>", "Penicillin, cefalexin/ceftriaxone, metronidazole are all usable; lidocaine with adrenaline fine"],
["<b>Penicillin allergy</b>", "Ceftriaxone if non-severe allergy; clindamycin via specialist if anaphylaxis"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Aspiration yields blood, not pus", "Stop; apply pressure; reassess — consider vascular anomaly; ENT"],
["Remote BHU, 6 hours from hospital, stridor developing", "Sit up, oxygen, IV dexamethasone, antibiotics, urgent ambulance with escort; call DH for advice"],
["Pus re-collects after aspiration", "Repeat aspiration or I&D by ENT"],
["Second quinsy", "Plan tonsillectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Airway obstruction; aspiration of pus if it bursts.</li><li>Spread to parapharyngeal and retropharyngeal spaces, mediastinitis.</li><li>Lemierre syndrome (septic internal jugular thrombosis), carotid erosion and bleeding.</li><li>Dehydration, sepsis; recurrence (more likely with recurrent tonsillitis).</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review in 24–48 hours after drainage (sooner if worse).</li><li>Complete 10–14 days of antibiotics.</li><li>ENT review at 4–6 weeks to discuss tonsillectomy; adults over 40 with no clear infection: make sure the tonsil returns to normal (exclude tumour).</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Peritonsillar abscess", src: "images/peritonsillar-abscess.jpg", mod: "Clinical photograph", ctx: "Adult with severe one-sided sore throat and trismus", loc: "Right peritonsillar region (arrow)", find: "Swelling above and lateral to the right tonsil with the uvula pushed towards the opposite side", interp: "Quinsy — aspirate or incise and drain, plus antibiotics", by: "James Heilman, MD", page: "https://commons.wikimedia.org/wiki/File:PeritonsilarAbsess.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe sore throat", [F.d("Stridor, can't swallow saliva, neck swelling?"), F.a, F.b([["Yes", F.e("Airway emergency: upright, oxygen, senior/anaesthetist, ENT")], ["No", F.d("One-sided bulge, trismus, uvula deviated?")]]), F.a, F.b([["No", F.ok("Tonsillitis — sore throat pathway")], ["Yes", F.e("Quinsy: fluids, analgesia, IV penicillin + metronidazole")]]), F.a, F.s("Needle aspiration (upper pole, ≤ 8 mm) or ENT I&D"), F.a, F.d("Pus?"), F.a, F.b([["Yes", F.ok("Abscess drained; oral amox–clav to 10–14 days")], ["No", F.s("Cellulitis or deeper — antibiotics; CT if no better in 24–48 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics only, no drainage", "Abscess persists or spreads", "Aspirate or refer for drainage"],
["Needle too deep or too low", "Carotid puncture", "Upper pole, ≤ 8 mm"],
["Erythromycin alone", "Anaerobes resistant", "Penicillin + metronidazole or amox–clav"],
["Missing bilateral tonsils + big spleen (glandular fever)", "Amoxicillin rash; splenic rupture", "Look for nodes and spleen"],
["Laying a child with stridor flat to examine", "Airway loss", "Keep upright; examine in theatre"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the three classic signs of quinsy.", "Trismus, 'hot potato' voice and deviation of the uvula to the opposite side (Merck).")}
${qa("Student", "Which organisms cause it?", "Mixed: Streptococcus pyogenes and S. milleri group, Staph. aureus, and anaerobes such as Fusobacterium and Bacteroides.")}
${qa("Intern/MO", "Where and how deep do you aspirate?", "Point of maximum bulge at the upper pole, no deeper than 8 mm; the carotid is about 2 cm posterolateral (AFP).")}
${qa("Intern/MO", "Antibiotic plan using NEML drugs?", "IV benzylpenicillin + metronidazole, then oral amoxicillin–clavulanate to complete 10–14 days.")}
${qa("Specialist", "When do you plan tonsillectomy?", "4–6 weeks later after a second quinsy or with recurrent tonsillitis meeting STG criteria; acute tonsillectomy only in selected patients.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cheng AG. Peritonsillar abscess and cellulitis. Merck Manual Professional Version. Full review June 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/peritonsillar-abscess-and-cellulitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Galioto NJ. Peritonsillar abscess. Am Fam Physician. 2017;95(8):501–506. <a href="https://www.aafp.org/pubs/afp/issues/2017/0415/p501.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §14.8 Acute bacterial pharyngitis.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Features, diagnosis, drainage, antibiotic options"],
["AFP 2017 (Galioto)", "<span class='pass'>Read directly</span>", "Aspiration technique, antibiotic regimens, 10–14 days"],
["Bhutan STG §14.8", "<span class='pass'>Read directly</span>", "Refer suspected quinsy; tonsillectomy criteria"],
["Two-source adult doses", "<span class='pass'>Checked</span>", "Penicillin dose differs between Merck and AFP — both shown; NEML-based dose in table"],
["Dexamethasone dose", "<span class='unv'>Not read</span>", "AFP says steroids may help; dose is expert opinion — marked"],
["Image", "<span class='pass'>Checked</span>", "CC BY-SA 3.0"],
["Calculator", "<span class='pass'>Tested</span>", "quinsyplan"]], "qc")}` }
]
});
