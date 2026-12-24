/* Septic cavernous sinus thrombosis. NEW disease (batch N-91, 9 Dec 2026). Related: orbital-cellulitis, rhinosinusitis-adult,
   cerebral-venous-thrombosis, brain-abscess, meningitis-adult.
   Sources read: Merck Manual Professional, Cavernous sinus thrombosis (Apr 2026: very rare septic thrombosis from sphenoid/ethmoid
   sinusitis (> 50%), nasal furuncles, dental infection; S. aureus 70%, then streptococci, anaerobes with dental source; CN III, IV, VI,
   V1, V2 adjacent; headache/facial retro-orbital pain, high fever, then ophthalmoplegia (6th nerve first, ± Horner), proptosis, lid
   oedema, often bilateral; reduced facial sensation; confusion, seizures, focal signs = CNS spread; mydriasis, papilloedema, vision
   loss; distinguish from orbital cellulitis by cranial nerve dysfunction, bilateral involvement, altered mental state; MRI better than
   CT, MR/CT venogram more sensitive; blood cultures, LP; nafcillin/oxacillin + third-generation cephalosporin, vancomycin if MRSA,
   metronidazole if dental; sphenoid drainage if no response in 24 h; dexamethasone for cranial nerve dysfunction; UFH or LMWH if no
   contraindication; mortality 10–15%, one-third of survivors have sequelae). Saposnik et al., AHA scientific statement on CVT 2024
   (as cited by Merck). Bhutan STG 2024: no cavernous sinus section; bacterial meningitis dose ceftriaxone 2 g 12-hourly (as on
   meningitis-adult and orbital-cellulitis pages); cloxacillin table (adult 500 mg 6-hourly for skin; child 50–100 mg/kg/day);
   WHO Pocket Book child ceftriaxone 100 mg/kg/day (meningitis-child page). NEML 2025: ceftriaxone 1 g, cloxacillin 250 mg inj,
   vancomycin 500 mg (V), metronidazole IV, heparin 5000 IU/mL, enoxaparin (DH with OT). Case reports 2026 read for context
   (Cureus PMC13695858 child after sinusitis; BMJ Case Rep PMC13583520 odontogenic). High-dose cloxacillin 2 g 4–6-hourly and
   3–4 week duration are standard CNS-infection practice — marked expert opinion. */
registerPage({
id: "cavernous-sinus-thrombosis",
title: "Cavernous Sinus Thrombosis",
subtitle: "A rare, life-threatening clot with infection in the venous sinus behind the eyes, usually spreading from sphenoid or ethmoid sinusitis, a boil on the nose or a dental abscess. It looks like orbital cellulitis at first but adds eye-movement palsies, numb face, involvement of both eyes and confusion. Needs urgent MRI or CT venogram, high-dose IV antibiotics, anticoagulation and drainage of the source.",
age: "Children and adults", specs: ["neuro", "id", "eye", "ent", "emerg"],
keywords: ["cavernous sinus thrombosis", "septic cavernous sinus thrombosis", "CST", "cavernous sinus", "dural venous sinus thrombosis", "ophthalmoplegia", "proptosis", "chemosis", "nasal furuncle", "danger triangle of the face", "sphenoid sinusitis", "abducens palsy", "orbital cellulitis complication"],
related: ["orbital-cellulitis","rhinosinusitis-adult","cerebral-venous-thrombosis","brain-abscess","meningitis-adult","pulpitis-periapical"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever + swollen, bulging eye + <b>eye-movement palsy, the other eye starting, or confusion</b> = cavernous sinus thrombosis until proved otherwise (Merck).${r(1)} Urgent MRI/MR venogram (or CT venogram), blood cultures, then ${dr("ceftriaxone")} plus an anti-staphylococcal drug, ${dr("metronidazole")} if dental, and ${dr("heparin_ufh", "heparin")} if no contraindication.</p>
<div class="glance">
<div><h4>Source</h4><p>Sphenoid/ethmoid sinusitis, nasal boil, teeth.</p></div>
<div><h4>Bug</h4><p>S. aureus 70% (Merck).</p></div>
<div><h4>Key sign</h4><p>6th nerve palsy, both eyes.</p></div>
<div><h4>Image</h4><p>MRI/MRV or CT venogram.</p></div>
<div><h4>Treat</h4><p>IV antibiotics + anticoagulation + drain source.</p></div>
<div><h4>Outcome</h4><p>Death 10–15%; ⅓ sequelae.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Use the STG meningitis dose of ceftriaxone (2 g 12-hourly) with cloxacillin; vancomycin is a V-category NEML drug held at referral hospitals ${r(2, 3)}. CT is available at JDWNRH and regional referral hospitals; MRI at JDWNRH ${LB.loc()}. Refer early with IV antibiotics already started; ENT for sinus drainage and dental surgery for an abscess source.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["What", "Septic thrombosis of the trabeculated venous sinuses on each side of the sella (Merck)"],
["Sources", "Sphenoid or ethmoid sinusitis (> 50%), nasal furuncle, dental infection (Merck)"],
["Organisms", "S. aureus 70% (MRSA in some areas), streptococci; anaerobes with dental source (Merck)"],
["Frequency", "Extremely rare since antibiotics (Merck)"],
["Prognosis", "Mortality 10–15%; one-third of survivors have ophthalmoplegia, blindness, stroke or pituitary failure (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Septic cavernous sinus thrombosis", [F.s("Facial, sinus or dental infection"), F.a, F.e("Valveless facial/ophthalmic veins carry infected clot backwards"), F.a, F.e("Cavernous sinus thrombosis — CN III, IV, V1, V2, VI and ICA in the wall"), F.a, F.e("Spread across the intercavernous sinus to the other eye"), F.a, F.e("Meningitis, abscess, stroke, pituitary failure")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Anti-staphylococcal drug", "Nafcillin/oxacillin (Merck — not in Bhutan)", "Cloxacillin (NEML) " + LB.exp() + ""],
["Anticoagulation", "Recommended if no contraindication (Merck; AHA 2024)", "Heparin after imaging excludes major bleeding"],
["Steroids", "Sometimes, for cranial nerve dysfunction (Merck)", "Specialist decision"],
["Duration", "Not stated (Merck)", "3–4 weeks IV/oral, longer if abscess " + LB.exp() + ""]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features (Merck)"], [
["Early", "Worsening unilateral headache, retro-orbital and frontal pain; high fever"],
["Orbital", "Eyelid oedema, chemosis, proptosis"],
["Cranial nerves", "Lateral gaze palsy (6th nerve first), then complete ophthalmoplegia; ptosis, dilated pupil (3rd); Horner syndrome; numb forehead/cheek (V1/V2)"],
["Spread", "Signs become bilateral"],
["Vision", "Papilloedema, reduced vision, blindness"],
["CNS", "Confusion, drowsiness, seizures, focal weakness, meningism"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Orbital cellulitis", "One eye, no cranial nerve palsy beyond mechanical restriction, normal mental state (Merck) — see orbital-cellulitis"],
["Carotid–cavernous fistula", "Pulsatile proptosis, bruit, after trauma"],
["Tolosa–Hunt / cavernous sinus tumour", "No fever, subacute"],
["Mucormycosis", "Diabetes/ketoacidosis, black eschar of nose/palate"],
["Thyroid eye disease", "No fever, bilateral, slow"],
["Other venous sinus thrombosis", "See cerebral-venous-thrombosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Note"], [
["MRI with contrast + MR venogram", "Best test; filling defects, sinus expansion", "Merck"],
["CT with contrast / CT venogram", "If MRI not quickly available", "Merck"],
["Blood cultures ×2 before antibiotics", "S. aureus", "Merck"],
["CBC, CRP, glucose, kidney function", "Sepsis; diabetes (mucor)", "—"],
["Lumbar puncture", "If meningitis suspected and no mass effect", "Merck"],
["Pus from sinus/dental drainage", "Culture", "—"],
["Cortisol, sodium later", "Pituitary insufficiency", "Merck (complication)"]])}
` },

{ id: "staging", title: "Orbital cellulitis vs cavernous sinus thrombosis", html: `
<p>Tick the features; the tool flags cavernous sinus thrombosis and gives starting antibiotic doses by weight (Merck; Bhutan STG meningitis doses).</p>
<div class="calc" data-calc="cstcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Resuscitate; blood cultures; urgent imaging (Merck).${r(1)}</li>
<li><b>Antibiotics (adult):</b> ${dr("ceftriaxone")} 2 g IV 12-hourly (Bhutan STG meningitis dose)${r(2)} + ${dr("cloxacillin")} 2 g IV 4–6-hourly ${LB.exp()}, or ${dr("vancomycin")} where MRSA is common (Merck); + ${dr("metronidazole")} 500 mg IV 8-hourly if dental source.</li>
<li><b>Child:</b> ceftriaxone 100 mg/kg/day in 2 doses (max 4 g/day) (WHO Pocket Book) + cloxacillin 50 mg/kg 6-hourly ${LB.exp()}.</li>
<li><b>Anticoagulation:</b> ${dr("heparin_ufh", "unfractionated heparin")} or ${dr("enoxaparin")} if no contraindication — reduces morbidity and mortality (Merck; AHA 2024).${r(4)}</li>
<li><b>Source control:</b> sphenoid sinus drainage if no response in 24 h; drain dental abscess (Merck).</li>
<li>${dr("dexamethasone")} may be used for cranial nerve dysfunction (Merck) — specialist.</li>
<li>Seizures: treat; ICU for reduced consciousness.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("ceftriaxone"), "Adult 2 g IV 12-hourly; child 100 mg/kg/day", "Bhutan STG / WHO meningitis doses"],
[dr("cloxacillin"), "Adult 2 g IV 4–6-hourly; child 50 mg/kg 6-hourly", "Expert opinion (CNS dose)"],
[dr("vancomycin"), "Weight-based, level-guided", "MRSA (Merck); NEML V"],
[dr("metronidazole"), "500 mg IV 8-hourly; child 7.5 mg/kg 8-hourly " + LB.exp() + "", "Dental source (Merck)"],
[dr("heparin_ufh", "Heparin (UFH)"), "Infusion, APTT-guided", "Merck; AHA 2024"],
[dr("enoxaparin"), "1 mg/kg 12-hourly", "Alternative"],
[dr("dexamethasone"), "Specialist", "Cranial nerve dysfunction"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Often after sinusitis, orbital cellulitis or otitis; image early"],
["Diabetes / immunosuppressed", "Think mucormycosis — urgent ENT and amphotericin"],
["Pregnancy", "Heparin/LMWH safe; same antibiotics"],
["Nasal boil squeezers", "Advise not to squeeze boils in the central face " + LB.exp() + ""]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Orbital cellulitis now with the other eye swelling", "CST — MRV/CT venogram, anticoagulate, ENT"],
["Dental abscess, fever, lateral gaze palsy", "Add metronidazole; dental drainage; imaging"],
["District hospital, no CT", "Start antibiotics now, transfer with heparin decision by receiving team"],
["Recovering patient with low sodium and fatigue", "Check pituitary function (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Meningitis, brain abscess, subdural empyema", "Merck"],
["Stroke (carotid involvement)", "Merck"],
["Permanent ophthalmoplegia, blindness", "Merck"],
["Pituitary insufficiency", "Merck"],
["Death 10–15%", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat imaging if not improving; anticoagulation usually continued for weeks to months under specialist advice ${LB.exp()}; eye and pituitary review after recovery.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + swollen proptotic eye", [F.d("CN palsy, both eyes or confusion?"), F.a, F.b([["Yes", F.e("CST: blood cultures, MRI/MRV or CT venogram")], ["No", F.e("Orbital cellulitis pathway")]]), F.a, F.e("Ceftriaxone + cloxacillin/vancomycin ± metronidazole"), F.a, F.e("Heparin if no contraindication; drain sinus/tooth")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it orbital cellulitis", "Delay, death", "Look for CN palsy, bilateral signs, confusion"],
["Plain CT only", "May miss thrombosis", "Contrast MRI/MRV or CT venogram"],
["Ignoring the source", "Persistent seeding", "Drain sinus/tooth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which cranial nerve is usually first affected?", "The 6th (abducens) (Merck).")}
${qa("Intern/MO", "Three features separating CST from orbital cellulitis?", "Cranial nerve dysfunction, bilateral involvement, altered mental state (Merck).")}
${qa("Specialist", "Commonest organism?", "Staphylococcus aureus, about 70% (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Cavernous sinus thrombosis. Updated Apr 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/orbital-diseases/cavernous-sinus-thrombosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (bacterial meningitis; antibiotic table). Thimphu; 2024.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-4">Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke 2024;55(3):e77-e90. doi:10.1161/STR.0000000000000456</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; meningitis doses used"],
["Merck (Apr 2026)", "<span class='pass'>Read directly</span>", "Main source"],
["Cloxacillin CNS dose, duration", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cstcheck"]], "qc")}` }
]
});
