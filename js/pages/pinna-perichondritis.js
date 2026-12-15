/* Perichondritis of the pinna and auricular haematoma — NEW (batch N-113, 14 Dec 2026).
   Related: otitis-adult, relapsing-polychondritis, burns-adult, ssti-adult, animal-bite-wounds, maxillofacial-fractures.
   Sources read: Merck Manual Professional, Perichondritis of the ear (May 2026: inflammation of the perichondrium; causes — trauma incl. burns,
   insect bites, cartilage piercings, vasculitis/relapsing polychondritis, spread of superficial infection; separation of perichondrium →
   avascular necrosis and cauliflower ear in weeks; abscess often S. aureus, septic necrosis gram-negative; clinical diagnosis; prompt oral
   antibiotic, typically a fluoroquinolone (good cartilage penetration), sometimes aminoglycoside + semisynthetic penicillin; often systemic
   glucocorticoid; remove foreign material; abscess — incision, drain 24–72 h, through-and-through mattress sutures through dental rolls;
   culture-guided; evaluate for inflammatory disorder if not clearly infectious). Bhutan STG 2024: no section (checked). NEML 2025: ciprofloxacin,
   gentamicin, cloxacillin (checked). Marked: Pseudomonas emphasis, ciprofloxacin dose, haematoma timing, children (expert). No image used. */
registerPage({
id: "pinna-perichondritis",
title: "Perichondritis and haematoma of the ear (pinna)",
subtitle: "A red, hot, swollen ear after a cartilage piercing, burn or blow can destroy the cartilage within weeks and leave a permanent 'cauliflower ear'. The ear lobe is spared because it has no cartilage. Antibiotics that reach cartilage — and draining any pus or blood — save the shape of the ear.",
age: "All ages; adolescents and young adults (piercing, sport)", specs: ["ent", "emerg"],
keywords: ["perichondritis", "pinna infection", "auricular perichondritis", "ear cartilage infection", "high ear piercing infection", "auricular haematoma", "cauliflower ear", "ear abscess", "red swollen ear"],
related: ["otitis-adult", "relapsing-polychondritis", "burns-adult", "ssti-adult", "animal-bite-wounds", "maxillofacial-fractures"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Perichondritis follows trauma, burns, insect bites and <b>cartilage piercings</b> (Merck).${r(1)} Treat promptly with a <b>fluoroquinolone</b> (cartilage penetration, covers Pseudomonas), often with a steroid; <b>drain abscesses</b> and bolster the ear to prevent cauliflower ear (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Lobe spared.</p></div>
<div><h4>Cause</h4><p>High piercing.</p></div>
<div><h4>Drug</h4><p>Ciprofloxacin.</p></div>
<div><h4>Pus</h4><p>Drain + bolster.</p></div>
<div><h4>Blood</h4><p>Drain early.</p></div>
<div><h4>Risk</h4><p>Cauliflower ear.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section ${r(2)}. ${dr("ciprofloxacin")}, ${dr("gentamicin")} and ${dr("cloxacillin")} are on the NEML ${r(2)}. Cartilage piercings done at fairs and private shops, archery/khuru injuries, and bukhari burns are typical causes ${LB.loc()}. Refer abscesses to ENT at a regional hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `
${tbl(["Cause", "Note"], [
["Cartilage piercing", "Pseudomonas, S. aureus"],
["Trauma, haematoma", "Sport, fights"],
["Burns, frostbite", LB.exp()],
["Insect bites, spreading cellulitis/otitis externa", "Merck"],
["Relapsing polychondritis, vasculitis", "Non-infectious, bilateral (see relapsing-polychondritis)"]])}
` },

{ id: "patho", title: "Why the cartilage dies", html: `
${F.chart("Mechanism (Merck)", [F.e("Cartilage has no own blood supply — fed by perichondrium"), F.a, F.e("Pus or blood lifts perichondrium"), F.a, F.e("Avascular necrosis in weeks"), F.a, F.e("Cauliflower ear")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["First antibiotic", "Anti-staph (cloxacillin)", "Fluoroquinolone", "Fluoroquinolone (Merck)"],
["Steroid", "Often given", "Not routine", "Specialist decision (Merck: often) " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Red, hot, painful, swollen pinna; lobe spared ${LB.exp()}.</li>
<li>Fluctuance = abscess; tense swelling after blow = haematoma.</li>
<li>Fever, spread to face in severe cases.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Cellulitis of ear", "Includes lobe " + LB.exp()],
["Otitis externa", "Canal pain, discharge (see otitis-adult)"],
["Relapsing polychondritis", "Bilateral, nose, recurrent (Merck)"],
["Contact dermatitis", "Itch, earring metal"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Pus culture", "Abscess (Merck)"],
["Glucose", "Diabetes risk " + LB.exp()],
["ESR, ANCA, referral", "Non-infectious, bilateral (Merck)"]])}
` },

{ id: "staging", title: "Red ear tool", html: `
<p>Enter weight and age and tick features: the tool separates perichondritis, abscess, haematoma and polychondritis (Merck).</p>
<div class="calc" data-calc="perichond"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Remove earring/foreign material (Merck) ${r(1)}.</li>
<li>${dr("ciprofloxacin")} 750 mg BD for 10–14 days ${LB.exp()} (fluoroquinolone — Merck).</li>
<li>Severe/diabetic: IV ciprofloxacin, or ${dr("gentamicin")} + ${dr("cloxacillin")} (Merck).</li>
<li>Abscess: incise, drain 24–72 h, through-and-through bolster sutures (Merck).</li>
<li>Haematoma: drain early, compression bolster ${LB.exp()}.</li>
<li>Review 24–48 h.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("ciprofloxacin"), "750 mg BD oral", "First-line (Merck); dose " + LB.exp()],
[dr("gentamicin"), "5 mg/kg IV daily", "With cloxacillin, severe " + LB.exp()],
[dr("cloxacillin"), "1–2 g IV 6-hourly", "Staph cover " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Specialist advice; ciprofloxacin acceptable when needed " + LB.exp()],
["Diabetes", "Lower threshold for IV " + LB.exp()],
["Burns of ear", "Prevent pressure; topical antibiotic " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["17-year-old, red upper ear 5 days after helix piercing", "Remove stud, ciprofloxacin, review 48 h"],
["Archer with tense swollen ear after a blow", "Drain haematoma, bolster"],
["Recurrent red ears and nose without injury", "Relapsing polychondritis"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Cauliflower ear", "Merck"],
["Septic necrosis of cartilage", "Merck"],
["Recurrent, destructive course", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Daily–alternate-day checks until settling; bolster removed by ENT ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red swollen ear", [F.s("Fluctuant?"), F.a, F.b([["Yes", F.e("Drain + bolster + antibiotic")], ["No", F.d("Infection likely?")]]), F.a, F.b([["Yes", F.e("Ciprofloxacin; review 48 h")], ["No", F.e("Polychondritis work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Amoxicillin alone", "No Pseudomonas cover", "Fluoroquinolone"],
["Needle aspiration only, no bolster", "Re-accumulates", "Bolster"],
["Leaving the stud in", "Ongoing infection", "Remove"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is the lobe spared?", "No cartilage " + LB.exp())}
${qa("Intern/MO", "Antibiotic class?", "Fluoroquinolone (Merck).")}
${qa("Specialist", "How to prevent re-accumulation after drainage?", "Through-and-through bolster sutures (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Perichondritis of the ear (May 2026). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/external-ear-disorders/perichondritis-of-the-ear" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck perichondritis", "<span class='pass'>Read directly</span>", "Causes, treatment"],
["Bhutan STG/NEML", "<span class='pass'>Checked</span>", "No section; drugs listed"],
["Doses, haematoma timing, children", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "perichond"]], "qc")}` }
]
});
