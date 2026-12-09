/* Preseptal and orbital cellulitis. NEW disease (batch N-83, 9 Dec 2026). Related to redeye-child, rhinosinusitis-adult.
   Sources read: Bhutan STG 2024 (no orbital section; cellulitis — cloxacillin/cephalexin, IV ceftriaxone if severe). Bhutan STG
   bacterial meningitis dose (ceftriaxone 2 g 12-hourly adult, as on the meningitis-adult page) and WHO Pocket Book child dose
   (ceftriaxone 100 mg/kg/day, as on the meningitis-child page). NEML 2025: amoxicillin 500 mg + clavulanic acid, ceftriaxone,
   vancomycin 500 mg, metronidazole, cloxacillin. Merck Manual Professional, Preseptal and orbital cellulitis (Apr 2026: preseptal
   anterior to septum — vision, movement normal, no proptosis; orbital — reduced motility, pain on eye movement, reduced acuity,
   proptosis, fever; both commoner in children, preseptal far commoner; orbital mostly from ethmoid sinusitis; preseptal from lid
   injury, bites, chalazion, hordeolum; S. pneumoniae, S. aureus, S. pyogenes, H. influenzae (less since Hib vaccine), fungi in
   diabetes/immunosuppression; < 9 years single aerobe, > 15 polymicrobial; CT or MRI if orbital possible, exam difficult or nasal
   discharge; MRI better for cavernous sinus thrombosis; preseptal outpatient amoxicillin/clavulanate only if orbital definitely
   excluded, inpatient IV ampicillin/sulbactam; orbital — admit, meningitis-dose antibiotics: cefotaxime, ceftriaxone, imipenem,
   piperacillin/tazobactam; vancomycin + ertapenem for trauma; metronidazole for dental/anaerobes; surgery if vision compromised,
   abscess (esp. orbital roof), foreign body, or no response; complications — vision loss, cavernous sinus thrombosis, meningitis,
   brain abscess). AAO EyeWiki, Orbital cellulitis (Aug 2026: ~90% from ethmoid/frontal sinuses; leucocytosis 75%; RAPD if optic
   nerve involved; bilateral involvement virtually diagnostic of cavernous sinus thrombosis; CT modality of choice; third-generation
   cephalosporin ± vancomycin, clindamycin, metronidazole; oral switch after 48 h IV improvement; subperiosteal abscess ~10%;
   observation of abscess if < 9 years, small medial abscess, no vision loss/RAPD, no intracranial, frontal or dental source;
   surgery for intracranial spread, optic nerve compromise, worsening after 48 h IV; prompt treatment — excellent prognosis). */
registerPage({
id: "orbital-cellulitis",
title: "Preseptal and Orbital Cellulitis",
subtitle: "Infection around the eye. Preseptal cellulitis stays in the eyelid — the eye itself looks white, sees normally and moves freely — and oral antibiotics usually cure it. Orbital cellulitis is behind the eyelid septum, usually from sinusitis: the eye bulges, hurts to move and may lose vision. That is an emergency needing IV antibiotics, a CT scan and sometimes drainage.",
age: "Mostly children; any age", specs: ["eye", "paeds", "ent", "emerg"],
keywords: ["orbital cellulitis", "preseptal cellulitis", "periorbital cellulitis", "postseptal cellulitis", "swollen eyelid child", "proptosis fever", "painful eye movements", "subperiosteal abscess", "ethmoid sinusitis complication", "cavernous sinus thrombosis", "Chandler"],
related: ["redeye-child", "rhinosinusitis-adult", "ssti-child", "meningitis-child", "meningitis-adult", "eyelid-disorders", "invasive-mould-infections"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Four questions separate the two: Can the child see normally? Do the eyes move fully without pain? Is the eye pushed forward? Is the white of the eye normal? Any "no" = orbital cellulitis until CT proves otherwise (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Preseptal</h4><p>Lid swelling only; oral antibiotics (Merck).</p></div>
<div><h4>Orbital</h4><p>Proptosis, painful/limited movement, reduced vision (Merck).</p></div>
<div><h4>Source</h4><p>Ethmoid sinusitis ~90% (EyeWiki).</p></div>
<div><h4>Image</h4><p>CT orbits/sinuses; MRI if cavernous sinus (Merck).</p></div>
<div><h4>Treat</h4><p>IV ${dr("ceftriaxone")} at meningitis dose (Merck).</p></div>
<div><h4>Surgery</h4><p>Vision threat, abscess, no response (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG orbital section. NEML: amoxicillin–clavulanate, ceftriaxone, vancomycin, metronidazole, cloxacillin. Use meningitis doses as in the Bhutan STG and WHO Pocket Book (see the meningitis pages): ceftriaxone 2 g 12-hourly in adults, 100 mg/kg/day in children. CT is available at regional and national referral hospitals — transfer early if the eye is bulging or vision is falling. Hib vaccination in the EPI has made H. influenzae a less common cause (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Preseptal", "Orbital (Merck)"], [
["Site", "In front of orbital septum", "Behind septum"],
["Cause", "Lid injury, bites, chalazion, stye", "Ethmoid sinusitis; trauma; teeth"],
["Frequency", "Far commoner", "Less common, dangerous"],
["Organisms", "S. aureus, S. pyogenes", "S. pneumoniae, S. aureus; polymicrobial &gt; 15 y"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Orbital cellulitis", [F.s("Ethmoid sinusitis"), F.a, F.e("Spread through thin medial wall"), F.a, F.e("Subperiosteal/orbital abscess, proptosis"), F.a, F.e("Optic nerve compression; cavernous sinus, meninges, brain")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki", "This guide"], [
["Preseptal inpatient", "IV ampicillin/sulbactam", "—", "IV ceftriaxone or ampicillin/sulbactam"],
["Small abscess in young child", "Surgery for abscess, esp. roof", "May observe if strict criteria", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Preseptal", "Orbital"], [
["Lid swelling, redness", "Yes", "Yes"],
["Vision", "Normal", "May fall; RAPD if nerve involved (EyeWiki)"],
["Eye movement", "Full, painless", "Limited, painful"],
["Proptosis", "No", "Yes"],
["Fever", "Possible", "Usual (Merck)"],
["Headache, drowsiness", "—", "Think meningitis (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Allergic lid swelling", "Itch, both eyes, no fever"],
["Insect bite", "Punctum"],
["Nephrotic oedema", "Both eyes, oedema elsewhere"],
["Orbital tumour", "Slow, no fever"],
["Cavernous sinus thrombosis", "Both eyes (EyeWiki)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["CT orbits and sinuses with contrast", "If orbital possible, exam hard, nasal discharge (Merck)"],
["MRI", "Cavernous sinus thrombosis (Merck)"],
["FBC, blood culture", "Leucocytosis in 75% (EyeWiki)"],
["Lumbar puncture", "If meningitis suspected (Merck)"]])}
` },

{ id: "staging", title: "Preseptal or orbital? helper", html: `
<p>Tick the findings and enter age and weight; the tool decides preseptal vs orbital and gives the antibiotic plan.</p>
<div class="calc" data-calc="orbitplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Preseptal</b>: oral ${dr("amoxicillin")}–clavulanate only if orbital cellulitis is definitely excluded; IV if unwell (Merck).${r(2)}</li>
<li><b>Orbital</b>: admit; IV ceftriaxone or cefotaxime at meningitis dose (Merck) — Bhutan doses: 2 g 12-hourly adult, 100 mg/kg/day child; add ${dr("metronidazole")} if dental/anaerobic; vancomycin for trauma or MRSA risk (Merck).</li>
<li>Switch to oral after 48 h of clear improvement on IV (EyeWiki).</li>
<li><b>Surgery</b> (ENT/eye): falling vision, abscess (especially along the roof), foreign body, intracranial spread, or no improvement in 48 h (Merck; EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("ceftriaxone"), "Adult 2 g IV 12-hourly; child 100 mg/kg/day (meningitis doses — STG; WHO)", "Orbital"],
[dr("metronidazole"), "Anaerobes, dental source (Merck)", "NEML"],
["Vancomycin", "Trauma, MRSA (Merck)", "NEML"],
[dr("amoxicillin") + "–clavulanate", "Oral, preseptal only (Merck)", "NEML 500/125 mg"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children &lt; 9", "Single organism; small medial abscess may be observed (EyeWiki)"],
["Diabetes / immunosuppressed", "Fungal infection possible (Merck)"],
["Unvaccinated (Hib)", "H. influenzae (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["5-year-old: swollen red lid after cold, eye white, full movements", "Preseptal — oral co-amoxiclav, review 24 h"],
["Same child next day: eye pushed forward, pain on looking up", "Orbital — IV ceftriaxone, CT"],
["Both eyes now swollen, drowsy", "Cavernous sinus thrombosis/meningitis — MRI, LP"],
["Diabetic or immunosuppressed adult", "Consider fungal infection (Merck) — see invasive mould page"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Vision loss", "Optic neuropathy, ischaemic retinopathy (Merck)"],
["Subperiosteal abscess", "~10% (EyeWiki)"],
["Cavernous sinus thrombosis, meningitis, brain abscess", "Merck"],
["Death", "Rare (EyeWiki)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Prompt treatment gives an excellent prognosis (EyeWiki). Review after discharge; treat underlying sinusitis or dental source.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Orbital cellulitis", src: "images/orbital-cellulitis.jpg", mod: "Clinical photograph", ctx: "Bacterial periocular infection", loc: "Both eyes, worse on the right of the image", find: "Very swollen, red, closed eyelids with scattered spots on the skin", interp: "Lid swelling alone cannot separate preseptal from orbital disease — open the lids and test vision, movement and proptosis (Merck); CT if any doubt", by: "Jonathan Trobe, MD — University of Michigan Kellogg Eye Center", page: "https://commons.wikimedia.org/wiki/File:Orbital_cellulitis_-_no_watermark.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swollen red eyelid", [F.d("Vision, movement, proptosis normal?"), F.a, F.b([["Yes", F.e("Preseptal — oral co-amoxiclav; review 24 h")], ["No / can't tell", F.e("Orbital — IV ceftriaxone, CT")]]), F.a, F.d("Abscess, vision loss, no response 48 h?"), F.a, F.e("Surgical drainage")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Oral antibiotics without checking movement", "Orbital disease missed", "Four questions"],
["Not opening swollen lids", "Proptosis/vision missed", "Lid retractor/help"],
["Low antibiotic doses", "CNS spread", "Meningitis doses (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest source of orbital cellulitis?", "Ethmoid sinusitis (Merck; EyeWiki).")}
${qa("Intern/MO", "Three features of orbital vs preseptal?", "Proptosis, painful/limited eye movement, reduced vision (Merck).")}
${qa("Specialist", "Bilateral signs suggest?", "Cavernous sinus thrombosis (EyeWiki).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (cellulitis; meningitis). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Preseptal and orbital cellulitis. Apr 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/orbital-diseases/preseptal-and-orbital-cellulitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">American Academy of Ophthalmology EyeWiki. Orbital cellulitis. Aug 2026. <a href="https://eyewiki.org/Orbital_Cellulitis" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "No orbital section"],
["Merck, EyeWiki", "<span class='pass'>Read directly</span>", "2026"],
["Antibiotic doses", "<span class='unv'>Indirect</span>", "Merck says 'meningitis dose'; doses from STG/WHO meningitis"],
["Calculator", "<span class='pass'>Tested</span>", "orbitplan"]], "qc")}` }
]
});
