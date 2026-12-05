/* Dry eye disease (keratoconjunctivitis sicca) — adults. NEW page (batch N-26, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Keratoconjunctivitis sicca' (last updated Jun 2026: two types, often mixed — aqueous
   tear-deficient (inadequate volume; idiopathic in postmenopausal women; Sjögren disease, RA, SLE) and evaporative (commoner; poor oil layer — meibomian
   gland dysfunction, blepharitis); incomplete lid closure (nocturnal lagophthalmos, Bell/facial palsy), reduced blinking (Parkinson disease); drugs —
   isotretinoin, sedatives with anticholinergic effects, diuretics, beta-blockers, oral contraceptives, all anticholinergics incl. antihistamines;
   dehydration; better on humid/rainy days; findings — fluorescein staining between lids, rapid blinking, dull conjunctiva with folds (aqueous) or foam at
   lid margin and abundant tears (evaporative); diagnosis clinical, Schirmer test, tear break-up time, ocular surface staining; treatment — frequent
   artificial tears (low-viscosity for aqueous; viscous/lipid-containing for evaporative), ointment at night (lagophthalmos), hydration, humidifier, avoid
   drafts, no smoking; omega-3 not helpful; punctal occlusion, partial tarsorrhaphy; cyclosporine/lifitegrast drops (months to work, sting); varenicline
   nasal spray; perfluorohexyloctane for meibomian dysfunction; autologous serum drops; scleral lenses; AAO guideline cited).
   Bhutan STG 2024: 'severely dry eyes' listed as a risk for corneal ulcer/keratitis (grep). NEML 2025: carboxymethylcellulose 1% eye drops listed.
   Warm compresses/lid hygiene for blepharitis are standard teaching — see eyelid-disorders; Schirmer cut-off not captured — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "dry-eye",
title: "Dry Eye Disease",
subtitle: "Gritty, burning, tired eyes that are better on rainy days: treat with frequent lubricant drops, lid care for blocked oil glands, humidity, no smoke — and check drugs, Sjögren disease and incomplete eyelid closure",
age: "Adult", specs: ["eye", "rheum"],
keywords: ["dry eye", "dry eye disease", "keratoconjunctivitis sicca", "artificial tears", "lubricant eye drops", "carboxymethylcellulose", "meibomian gland dysfunction", "blepharitis", "Sjögren", "gritty eyes", "burning eyes", "Schirmer test", "tear break-up time", "lagophthalmos", "punctal plugs", "screen use eyes"],
related: ["eyelid-disorders", "redeye-adult", "scleroderma-ctd", "ra-adult", "sle-adult", "bells-palsy-adult", "parkinsons-adult", "menopause-adult", "acne-rosacea", "refractive-error"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Dry eye results from too few tears (aqueous-deficient) or tears that evaporate too fast (evaporative, the commoner type, from poor eyelid oil). It is usually managed with lubricants and simple measures ${r(1)}.</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Gritty, burning, red, tired eyes; reflex watering; better on humid days ${r(1)}.</p></div>
<div><h4>Causes</h4><p>Age (postmenopausal), Sjögren/RA/SLE, meibomian dysfunction, blepharitis, poor lid closure, drugs ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Artificial tears often; ointment at night; humidity; no smoke ${r(1)}.</p></div>
<div><h4>Refer</h4><p>Pain, reduced vision, corneal ulcer, severe or unresponsive dryness ${r(1)} ${LB.exp("REFERRAL CRITERIA")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carboxymethylcellulose 1% eye drops are on the NEML 2025 ${r(3)}. The STG lists severely dry eyes as a risk for corneal infection ${r(2)}. Dry, cold winters, wood-stove smoke and wind at altitude worsen symptoms ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Causes " + r(1)], [
["Aqueous tear-deficient", "Idiopathic in postmenopausal women; Sjögren disease, RA, SLE " + P("scleroderma-ctd", "Sjögren/CTD")],
["Evaporative (commoner)", "Meibomian gland dysfunction, blepharitis " + P("eyelid-disorders", "Eyelid disorders")],
["Poor lid closure / blinking", "Bell palsy, nocturnal lagophthalmos, Parkinson disease " + P("bells-palsy-adult", "Bell palsy")],
["Drugs", "Isotretinoin, anticholinergics incl. antihistamines, sedatives, diuretics, beta-blockers, oral contraceptives"],
["Environment", "Dry, drafty, smoky air; dehydration"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Tear film failure", [F.b([["Too little water", F.s("Aqueous-deficient")], ["Too little oil", F.s("Evaporative (meibomian)")]]), F.a, F.s("Surface dries → epithelial damage, inflammation"), F.a, F.e("Irritation, reflex watering, blurred vision, keratitis risk")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Omega-3 supplements", "Most evidence shows no benefit " + r(1)],
["Anti-inflammatory drops (cyclosporine, lifitegrast)", "Help some patients; sting; months to work " + r(1)],
["Which tear drop", "Low-viscosity for aqueous-deficient; viscous/lipid drops for evaporative " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Burning, grittiness, foreign-body feeling, redness, fluctuating blur; frequent blinking ${r(1)}.</li>
<li>Paradoxical watering (evaporative type) with foam at the lid margin ${r(1)}.</li>
<li>Worse with wind, heating, screens; better in rain, fog, shower ${r(1)} ${LB.exp("SCREENS")}.</li>
<li>Dry mouth + dry eyes → think Sjögren ${r(1)} ${P("scleroderma-ctd", "Sjögren")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 56-year-old woman has gritty burning eyes for months, worse by the bukhari in winter; she also has a dry mouth and joint pains. → Dry eye with possible Sjögren: lubricant drops 4–6 times daily, humidify room, avoid smoke; rheumatology tests ${r(1)} ${LB.exp("DROP FREQUENCY")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Allergic conjunctivitis", "Itch, seasonal " + P("allergic-rhinitis", "Allergic rhinitis")],
["Blepharitis", "Crusted, red lid margins " + P("eyelid-disorders", "Eyelid")],
["Infective conjunctivitis", "Discharge " + P("redeye-adult", "Red eye")],
["Keratitis / uveitis / glaucoma", "Pain, photophobia, reduced vision — urgent " + P("glaucoma", "Glaucoma") + ", " + P("uveitis", "Uveitis")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Clinical diagnosis; fluorescein staining (interpalpebral) ${r(1)}.</li>
<li>Schirmer test (tear volume), tear break-up time (evaporation) ${r(1)} ${LB.exp("CUT-OFFS NOT CAPTURED")}.</li>
<li>Autoimmune tests if Sjögren/RA/SLE suspected ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Dry eye type and plan", html: `<div class="calc" data-calc="dryeyecheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Artificial tears frequently (carboxymethylcellulose); viscous or lipid-containing drops for evaporative type ${r(1)} ${r(3)}.</li>
<li>Lubricant ointment at bedtime for lagophthalmos or morning irritation ${r(1)}.</li>
<li>Stay hydrated, humidify, avoid drafts and smoke; stop smoking ${r(1)}.</li>
<li>Review drugs (antihistamines, anticholinergics, isotretinoin) ${r(1)}.</li>
<li>Lid hygiene and warm compresses for meibomian dysfunction/blepharitis ${LB.exp("NOT IN EXTRACT")} ${P("eyelid-disorders", "Eyelid disorders")}.</li>
<li>Refractory: ophthalmology — punctal occlusion, cyclosporine/lifitegrast, perfluorohexyloctane, autologous serum, tarsorrhaphy, scleral lenses ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Carboxymethylcellulose 1% drops", "Artificial tears " + r(1), "Listed " + r(3)],
["Lubricant ointment", "Night use " + r(1), LB.exp("CHECK")],
["Cyclosporine / lifitegrast drops", "Inflammatory dry eye (specialist) " + r(1), "Not found"],
["Perfluorohexyloctane", "Meibomian dysfunction " + r(1), "Not found"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Postmenopausal women:</b> commonest group for aqueous deficiency ${r(1)} ${P("menopause-adult", "Menopause")}.</li>
<li><b>Bell palsy:</b> eye protection, ointment, taping at night ${r(1)} ${P("bells-palsy-adult", "Bell palsy")}.</li>
<li><b>Contact lens wearers:</b> dryness, infection risk ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Dry eye with sudden pain and reduced vision", "Corneal ulcer — urgent ophthalmology " + r(2)],
["Facial palsy, eye won't close", "Ointment, tape/shield at night, refer if exposure keratitis " + r(1)],
["Drops not helping after weeks", "Check type (lid disease?), drugs; specialist " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Corneal erosions, keratitis/ulcer, reduced vision and quality of life ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Most cases need lifelong lubricants ${r(1)}; review if symptoms change.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Gritty, burning eyes", [F.d("Pain, reduced vision, photophobia?"), F.a, F.b([["Yes", F.s("Urgent eye review (keratitis, uveitis, glaucoma)")], ["No", F.s("Dry eye: type, drugs, lids, systemic disease")]]), F.a, F.s("Artificial tears, night ointment, humidity, no smoke"), F.a, F.e("Refractory → ophthalmology")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Watery eyes so not dry'", "Evaporative dry eye missed", "Look for lid oil problems " + r(1)],
["Antihistamine tablets for itchy dry eyes", "Worsen dryness", "Review drugs " + r(1)],
["Ignoring dry mouth", "Sjögren missed", "Ask and test " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two main types of dry eye?", "Aqueous tear-deficient and evaporative (commoner).")}
${qa("Intern/MO", "Name three drug classes that cause dry eye.", "Anticholinergics/antihistamines, diuretics, beta-blockers (also isotretinoin, oral contraceptives).")}
${qa("Registrar", "Tests to classify dry eye?", "Schirmer test, tear break-up time, ocular surface staining.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Keratoconjunctivitis sicca. Last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/corneal-disorders/keratoconjunctivitis-sicca" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, corneal ulcer/keratitis risk factors.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck keratoconjunctivitis sicca", "<span class='pass'>Read</span>", "Jun 2026"], ["AAO guideline / TFOS", "<span class='unv'>Not read</span>", "Marked"], ["Schirmer cut-off, drop frequency", "<span class='unv'>Not captured</span>", "Marked"]], "qc")}` }
]
});
})();
