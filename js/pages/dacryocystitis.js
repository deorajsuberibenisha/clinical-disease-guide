/* Dacryocystitis and congenital nasolacrimal duct obstruction (dacryostenosis). NEW disease (batch N-85, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: cefalexin 250 mg (DH), cloxacillin 250 mg capsule and injection.
   Merck Manual Professional, Dacryocystitis (Jan 2026: infection of lacrimal sac, sometimes abscess; usually staphylococcal or
   streptococcal; acute — pain, erythema, oedema around sac; chronic — mass under medial canthal tendon, chronic conjunctivitis;
   warm compresses + oral antibiotics (first-generation cephalosporin or penicillinase-resistant penicillin) mild, IV severe; MRSA if
   no response; abscess can be drained; early endoscopic DCR may hasten resolution (Lilja 2023 RCT); chronic usually needs DCR).
   Merck Dacryostenosis (Jan 2026: membrane at valve of Hasner persists; usually by 4 weeks — tearing, purulent discharge; often
   resolves by about 6–9 months; before 1 year sac compression 4–5 times daily; after 1 year probing under GA; silastic tube if
   recurrent). AAO EyeWiki, Dacryocystitis (Dec 2026: acute < 3 months; children — S. aureus, beta-haemolytic strep, H. influenzae;
   adults — S. epidermidis, S. aureus, S. pneumoniae, Pseudomonas; MRSA rising; oral empirical gram-positive antibiotics; IV if
   progressing, orbital cellulitis or complicated; warm compresses and Crigler massage in children; probing discouraged in acute
   cases (false passages); DCR for adult NLDO after inflammation controlled; congenital NLDO ~6% of newborns, up to 90% resolve by
   1 year; probing successful in 70%; neonatal dacryocystitis 1/3884 births; complications — fistula, abscess, meningitis,
   cavernous sinus thrombosis, vision loss, death). */
registerPage({
id: "dacryocystitis",
title: "Dacryocystitis and Blocked Tear Duct",
subtitle: "The tear duct drains tears from the inner corner of the eye into the nose. In babies a thin membrane often blocks it, causing a watery, sticky eye that usually clears by the first birthday with gentle massage. When the tear sac gets infected (dacryocystitis) there is a painful red swelling beside the nose that needs antibiotics; adults with a chronic blockage usually need an operation (DCR).",
age: "Newborns (blocked duct); infants; older adults", specs: ["eye", "paeds"],
keywords: ["dacryocystitis", "nasolacrimal duct obstruction", "NLDO", "blocked tear duct", "dacryostenosis", "watery eye baby", "sticky eye infant", "lacrimal sac massage", "Crigler massage", "probing", "dacryocystorhinostomy", "DCR", "epiphora"],
related: ["eyelid-disorders", "orbital-cellulitis", "redeye-child", "redeye-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About 6% of newborns have a blocked tear duct and up to 90% clear by age 1 (EyeWiki).${r(2)} A red, tender swelling below the inner corner of the eye is an infected tear sac — antibiotics, warm compresses, and urgent care if the eyelids or orbit swell (Merck; EyeWiki).${r(1)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Watery sticky eye from ~4 weeks (Merck).</p></div>
<div><h4>Massage</h4><p>Sac compression 4–5 times daily (Merck).</p></div>
<div><h4>Probe</h4><p>After 1 year if persists (Merck).</p></div>
<div><h4>Infection</h4><p>Painful red swelling at the inner canthus (Merck).</p></div>
<div><h4>Treat</h4><p>Anti-staphylococcal antibiotic + warm compress (Merck).</p></div>
<div><h4>Adult chronic</h4><p>Dacryocystorhinostomy (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has cloxacillin (capsule and injection) and cefalexin (district hospitals) — both fit Merck's advice of a penicillinase-resistant penicillin or first-generation cephalosporin. Teach parents the massage; most babies need nothing more. A newborn with a red swollen tear sac, or any child or adult with eyelid swelling, fever or reduced eye movement, needs IV antibiotics and the eye team (EyeWiki).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Form", "Detail"], [
["Congenital NLDO", "Membrane at valve of Hasner (Merck); ~6% of newborns (EyeWiki)"],
["Acute dacryocystitis", "Sac infection, &lt; 3 months (EyeWiki)"],
["Chronic dacryocystitis", "Mass under medial canthal tendon, chronic conjunctivitis (Merck)"],
["Neonatal dacryocystitis", "1 in 3,884 births (EyeWiki)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Tear duct", [F.s("Duct blocked (membrane or acquired narrowing)"), F.a, F.e("Tears pool in sac"), F.a, F.e("Bacteria multiply — dacryocystitis"), F.a, F.b([["Spread", F.e("Abscess, orbital cellulitis")], ["Chronic", F.e("Mucocele, discharge")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki", "This guide"], [
["Abscess", "Can be drained", "No probing in acute (false passages)", "Drain abscess; no probing"],
["DCR timing", "Early endoscopic DCR may hasten resolution", "After inflammation controlled", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Situation", "Features"], [
["Congenital NLDO", "Watering, sticky discharge from ~4 weeks; white eye (Merck)"],
["Acute dacryocystitis", "Pain, redness, swelling over sac (Merck)"],
["Chronic", "Watering, mucus regurgitates on pressing sac (EyeWiki)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Conjunctivitis", "Red conjunctiva; no sac swelling"],
["Congenital glaucoma", "Watering + light sensitivity + large hazy cornea — urgent"],
["Orbital/preseptal cellulitis", "Whole lid swelling, fever"],
["Ophthalmia neonatorum", "First days, profuse pus"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Culture of discharge", "Acute dacryocystitis, guides antibiotics (EyeWiki)"],
["CT orbits", "Suspected orbital spread"],
["Lacrimal irrigation", "Adults, after inflammation settles"]])}
` },

{ id: "staging", title: "Tear-duct plan", html: `
<p>Enter age and tick the findings; the tool gives the next step (Merck; EyeWiki).</p>
<div class="calc" data-calc="nldoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Congenital NLDO</b>: lacrimal sac massage 4–5 times daily; probing after 1 year (Merck); probing succeeds in 70% (EyeWiki).${r(1)}</li>
<li><b>Acute dacryocystitis, mild</b>: warm compresses + oral ${dr("cloxacillin")} or ${dr("cefalexin")} (Merck class; dose from drug card).</li>
<li><b>Severe, orbital cellulitis, or neonate</b>: IV antibiotics, culture-guided; consider MRSA if no response (Merck; EyeWiki).</li>
<li>No probing during acute infection (EyeWiki); abscess may need drainage (Merck).</li>
<li><b>Chronic / adult</b>: dacryocystorhinostomy once settled (Merck; EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("cloxacillin"), "Penicillinase-resistant penicillin (Merck)", "NEML"],
[dr("cefalexin"), "First-generation cephalosporin (Merck)", "NEML (DH)"],
["IV antibiotics", "Severe or complicated (Merck; EyeWiki)", "Culture-directed"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns", "Infected sac = IV antibiotics; risk of orbital spread"],
["Infants &lt; 1 year", "Massage; most resolve (EyeWiki)"],
["Older adults", "Acquired blockage — DCR"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-week-old with watery, sticky eye, white conjunctiva", "Massage; reassure; review"],
["18-month-old still watering", "Probing under anaesthesia (Merck)"],
["70-year-old with red tender lump beside nose, fever", "Antibiotics; check orbit; DCR later"],
["Watering + light sensitivity + big cloudy cornea in baby", "Congenital glaucoma — urgent eye referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (EyeWiki)"], [
["Abscess, fistula", ""],
["Orbital cellulitis", ""],
["Meningitis, cavernous sinus thrombosis", "Rare, serious"],
["Vision loss, death", "Rare"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Infants: review at 6–12 months; refer for probing after 1 year (Merck). Adults: DCR assessment after infection settles.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Dacryocystitis on CT", src: "images/dacryocystitis-ct.png", mod: "Axial CT, orbits", ctx: "Acute dacryocystitis", loc: "Medial canthus", find: "Arrow shows a soft-tissue swelling at the inner corner of the right orbit over the lacrimal sac", interp: "CT is for suspected spread into the orbit; the diagnosis itself is clinical (Merck)", by: "James Heilman, MD", page: "https://commons.wikimedia.org/wiki/File:Dacryocystitis2017.png", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Watery or swollen inner eye", [F.d("Red tender swelling?"), F.a, F.b([["Yes", F.e("Dacryocystitis — antibiotics; IV if severe/neonate")], ["No", F.d("Infant < 1 year?")]]), F.a, F.b([["Yes", F.ok("Massage; wait")], ["No", F.e("Probing (child) / DCR (adult)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotic drops for NLDO", "Doesn't open the duct", "Massage"],
["Probing an acutely infected sac", "False passage (EyeWiki)", "Treat infection first"],
["Missing congenital glaucoma", "Blindness", "Check cornea and light sensitivity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Site of congenital blockage?", "Valve of Hasner (Merck).")}
${qa("Intern/MO", "Resolution by age 1?", "Up to 90% (EyeWiki).")}
${qa("Specialist", "Operation for chronic adult dacryocystitis?", "Dacryocystorhinostomy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Dacryocystitis; Dacryostenosis. Jan 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/eyelid-and-lacrimal-disorders/dacryocystitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American Academy of Ophthalmology EyeWiki. Dacryocystitis. Dec 2026. <a href="https://eyewiki.org/Dacryocystitis" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, EyeWiki", "<span class='pass'>Read directly</span>", "2026"],
["Antibiotic doses", "<span class='unv'>Not read</span>", "Sources give class only"],
["Calculator", "<span class='pass'>Tested</span>", "nldoplan"]], "qc")}` }
]
});
