/* Paronychia, ingrown toenail and nail-fold infections — all ages. NEW page (batch N-11, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Acute Paronychia, Chronic Paronychia, Ingrown Toenail (Lipner, full review Oct 2025);
   Bhutan STG 2024 §16.1 fungal (chronic paronychia: miconazole 2% cream BD, keep hands warm and dry) and §16.1.2 bacterial skin infection
   (oral cloxacillin or cephalexin; severe IV ceftriaxone or cloxacillin); Bhutan NEML 2025 (cloxacillin 250 mg, cefalexin 250 mg,
   cotrimoxazole, miconazole 2% cream, tacrolimus 0.1% ointment, betamethasone dipropionate 0.05%). Onychomycosis is on the Fungal skin page. */
registerPage({
id: "paronychia",
title: "Paronychia (acute and chronic)",
subtitle: "A red, hot, painful nail fold is acute paronychia: soak, give an antistaphylococcal antibiotic and lift the fold to drain pus. A swollen fold without pus that lasts weeks in a wet-work job is chronic paronychia — keep hands dry. Ingrown toenails need cotton packing or partial nail removal",
age: "All ages", specs: ["derm", "surg", "medicine"],
keywords: ["paronychia", "acute paronychia", "chronic paronychia", "nail fold infection", "whitlow", "herpetic whitlow", "felon", "pulp space infection", "ingrown toenail", "onychocryptosis", "nail infection", "hangnail", "wedge resection", "partial nail avulsion", "phenol matrixectomy", "candida paronychia", "nail fold swelling"],
related: ["ssti-adult","ssti-child","fungal-skin","diabeticfoot-adult","eczema"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The skin folds around the nail can be infected suddenly (<b>acute paronychia</b>, usually <i>Staphylococcus aureus</i> or streptococci entering through a hangnail, nail-biting or trauma) or inflamed slowly (<b>chronic paronychia</b>, an irritant dermatitis from wet work, often with <i>Candida</i>) (Merck). In toes, infection usually starts at an <b>ingrown toenail</b>.</p>
<div class="glance">
<div><h4>Acute</h4><p>Hours to days; red, hot, throbbing fold, pus. <b>Warm soaks + cloxacillin or cefalexin</b>; drain any pus (Merck, STG).</p></div>
<div><h4>Drain</h4><p>Lift the nail fold off the nail with a blade or elevator — <b>no skin incision</b> needed; wick 24–48 h (Merck).</p></div>
<div><h4>Chronic</h4><p>Weeks; no pus, lost cuticle, swollen fold, ridged nail. <b>Keep hands dry</b>, gloves, topical steroid or tacrolimus; antifungal if yeast (Merck; STG: miconazole).</p></div>
<div><h4>Ingrown toenail</h4><p>Cotton wisp under the nail edge, wider shoes; partial nail removal under ring block if infected or recurrent (Merck).</p></div>
<div><h4>Danger</h4><p>Pulp swelling (felon), finger held bent and painful to stretch (flexor tenosynovitis), diabetes with spreading toe infection.</p></div>
<div><h4>Look-alikes</h4><p>Herpetic whitlow (vesicles — never incise), squamous cell carcinoma, melanoma under the nail (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 2024 covers chronic paronychia within candidiasis (miconazole 2% cream twice daily; keep hands warm and dry) and gives oral <b>cloxacillin or cephalexin</b> for bacterial skin infection, IV ceftriaxone or cloxacillin if severe. All are on NEML 2025; tacrolimus 0.1% ointment and betamethasone dipropionate are specialist-level. Farmers, cooks and dish-washers in hostels and monasteries are at risk of chronic paronychia. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Types of nail-fold problems", html: `
${tbl(["Type", "Typical patient", "Key feature", "First step"], [
["Acute paronychia", "Nail-biter, hangnail, manicure, finger-sucking child", "Red, hot, tender fold; pus at the margin", "Soaks + antibiotic; drain pus"],
["Chronic paronychia", "Wet work (cooks, cleaners), diabetes, hand eczema", "Lost cuticle, swollen fold, no pus, nail ridges, weeks–months", "Keep dry, gloves, topical steroid ± antifungal"],
["Ingrown toenail", "Teenagers, tight shoes, nails cut curved", "Nail edge digs into the fold ± granulation tissue", "Cotton packing; partial avulsion"],
["Felon (pulp abscess)", "Untreated paronychia, puncture", "Tense, very painful fingertip pulp", "Urgent surgical drainage"],
["Herpetic whitlow", "Child with cold sores, health worker", "Grouped vesicles, burning pain", "No incision; aciclovir if early"]])}
<p>From Merck acute and chronic paronychia and ingrown toenail chapters.${r(1)}${r(2)}${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("From broken cuticle to infection", [F.s("Cuticle seals the gap between fold and nail"), F.a, F.s("Hangnail, biting, trauma, wet work or ingrown nail breaks the seal"), F.a, F.b([["Acute", F.e("Bacteria (S. aureus, strep) enter → pus under the fold within days")], ["Chronic", F.e("Water and irritants enter → inflamed thick fold, Candida colonises → nail ridges")]]), F.a, F.e("Untreated: pulp abscess (felon), tenosynovitis, osteomyelitis; in diabetes, foot infection")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "Bhutan STG 2024", "This guide"], [
["Antibiotic for acute paronychia", "Dicloxacillin or cephalexin 250 mg four times daily; clindamycin; TMP-SMX where MRSA common", "Cloxacillin or cephalexin for bacterial skin infection", "Cloxacillin or cefalexin (NEML); cotrimoxazole if MRSA suspected or penicillin allergy"],
["Chronic paronychia", "Irritant dermatitis first: avoid water, topical steroid or tacrolimus; antifungal only if yeast", "Candida section: miconazole 2% cream BD; keep hands warm and dry", "Both: dry hands + steroid cream; add miconazole when Candida likely"],
["Drainage", "Instrument between nail and fold; no skin incision; culture", "Not described", "Merck technique"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li><b>Acute paronychia:</b> pain, warmth, redness and swelling of the side or base of the nail fold over hours to days; yellow pus visible along the margin or under the nail (Merck).</li><li><b>Chronic paronychia:</b> several fingers, often the index and middle fingers of the dominant hand; cuticles missing; fold swollen, red, tender at times; no pus; nails ridged (Beau lines), discoloured (Merck; STG).</li><li><b>Ingrown toenail:</b> pain at the corner of the big toenail, worse with shoes; red swollen fold; later pus and red granulation tissue (Merck).</li></ul>
<h3>The typical patient</h3>
<p>Sonam, 24, a hostel cook, has a throbbing right middle finger for 3 days after pulling a hangnail. The side of the nail fold is red, tense, with a yellow pus line along the nail. The pulp is soft and the finger moves freely. <b>Acute paronychia with pus</b>. After a ring block, a blade is slid flat between the fold and the nail to lift the fold; pus drains; a gauze wick is left for 24 hours; she takes cloxacillin 500 mg 6-hourly for 5 days and soaks the finger in warm water three times a day. Her other fingers have no cuticles and puffy folds from constant wet work — she is also taught about gloves and drying hands for <b>chronic paronychia</b>.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Felon (pulp space abscess)", "Tense, swollen, throbbing fingertip pad — surgical drainage"],
["Flexor tenosynovitis", "Whole finger swollen, held bent, pain on passive extension, tender along the tendon — emergency"],
["Herpetic whitlow", "Clustered vesicles, burning; history of cold sores — do NOT incise (Merck)"],
["Squamous cell carcinoma / subungual melanoma", "Persistent one-nail lesion, dark streak, non-healing granulation — biopsy (Merck)"],
["Pyogenic granuloma", "Bleeding red lump at the fold"],
["Psoriasis, eczema of the nail fold", "Other skin or nail signs"],
["Osteochondroma (toes, young people)", "Recurrent ingrown nail under 20 years — X-ray (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Acute paronychia is a clinical diagnosis. <b>Culture the pus</b> when drained (Merck), especially if recurrent or not improving.</li><li>Blood glucose if recurrent, chronic, or a toe infection in an adult.</li><li>X-ray if a felon has been present for days (osteomyelitis), a foreign body is suspected, or a young person has recurrent ingrown toenails (osteochondroma) (Merck).</li><li>Chronic paronychia: KOH scraping or culture for Candida if available; biopsy of any single persistent lesion that does not respond.</li></ul>
` },

{ id: "staging", title: "Nail-fold infection planner", html: `
<p>Choose the problem and tick findings to get the treatment plan and drug doses (Merck 2025, Bhutan STG 2024, NEML 2025).</p>
<div class="calc" data-calc="parocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Acute paronychia without pus</h3>
<ul><li>Warm water soaks 10–15 minutes three to four times a day (Merck).</li><li>Oral antibiotic against staphylococci and streptococci: <b>cloxacillin 500 mg 6-hourly</b> or <b>cefalexin 500 mg 6-hourly</b> (adult) for 5–7 days; Merck quotes cephalexin 250 mg four times daily. Children: cloxacillin or cefalexin 12.5 mg/kg 6-hourly. Penicillin allergy or MRSA concern: cotrimoxazole (Merck).</li><li>Paracetamol or ibuprofen; elevate the hand.</li></ul>
<h3>2. Acute paronychia with pus (drainage)</h3>
<ol><li>Digital (ring) block with plain lidocaine (no adrenaline needed): at most 3 mg/kg, never above 200 mg.${r(6)}</li><li>Slide a blade (No. 11), elevator or small artery forceps flat along the nail, under the swollen fold, to lift it and let pus out — <b>no skin incision is needed</b> (Merck).</li><li>Pus under the nail: remove the overlying part of the nail.</li><li>Send pus for culture; leave a thin gauze wick for 24–48 hours; then soaks (Merck).</li><li>Antibiotic as above if cellulitis extends beyond the fold, or diabetes.</li></ol>
<h3>3. Chronic paronychia</h3>
<ul><li>The key is <b>avoiding water and irritants</b>: rubber gloves over cotton gloves for wet work, dry hands thoroughly, emollient; do not push back or cut cuticles (Merck; STG: keep hands warm and dry).</li><li>Topical steroid (e.g., betamethasone 0.05% twice daily for 2–4 weeks) or tacrolimus 0.1% ointment (Merck first line).</li><li>Add <b>miconazole 2% cream twice daily</b> into the fold when Candida is likely (STG); oral fluconazole only when yeast colonisation is a concern (Merck).</li><li>Takes weeks to months; the cuticle must regrow. Refer to dermatology if no improvement after 3 months, or a single nail with a mass.</li></ul>
<h3>4. Ingrown toenail</h3>
<ul><li>Mild: lift the nail corner and push a small wisp of cotton under it daily; tape the fold away from the nail; wider shoes; cut nails straight across (Merck).</li><li>Infected or recurrent: <b>partial nail avulsion</b> under ring block (remove the offending strip of nail); recurrence → chemical destruction of the lateral matrix with phenol (not if arterial insufficiency) (Merck).</li><li>Antibiotics only if cellulitis spreads beyond the fold.</li></ul>
<h3>5. Refer urgently</h3>
<p>Felon, flexor tenosynovitis, deep spreading infection, diabetic foot infection, suspected tumour.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Use"], [
[dr("cloxacillin"), "Adult 500 mg 6-hourly for 5–7 days (2 × 250 mg caps); child 12.5 mg/kg 6-hourly (max 500 mg)", "Acute paronychia, cellulitis (STG)"],
[dr("cefalexin"), "Adult 500 mg 6-hourly (Merck: 250 mg four times daily for mild); child 12.5 mg/kg 6-hourly", "Alternative to cloxacillin (STG, Merck)"],
[dr("cotrimoxazole"), "Adult 960 mg twice daily; child 24 mg/kg twice daily", "MRSA concern or penicillin allergy (Merck)"],
["Miconazole", "2% cream into the fold twice daily for weeks", "Chronic paronychia with Candida (STG)"],
["Betamethasone", "0.05% cream twice daily, 2–4 weeks", "Chronic paronychia (Merck)"],
["Tacrolimus 0.1% ointment", "Twice daily", "Chronic paronychia, specialist (Merck; NEML specialist level)"],
["Lidocaine", "1–2% plain, ring block, max 3 mg/kg and never above 200 mg" + r(6) + ". 10 kg: 30 mg = 1.5 mL of 2%. 80 kg: 200 mg = 10 mL of 2% or 20 mL of 1%; a finger needs far less", "Drainage, partial nail avulsion"]])}
<p>Antibiotic choices from STG 2024 and Merck; dose amounts from the app's drug cards and NEML strengths.${r(1)}${r(4)}${r(5)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Children</b>", "Finger-sucking and nail-biting cause acute paronychia; oral anaerobes possible — amoxicillin–clavulanate if bite-related"],
["<b>Diabetes, poor circulation</b>", "Toe paronychia can spread fast and threaten the limb — watch for cellulitis, fever (Merck); see Diabetic foot page"],
["<b>Wet-work occupations</b>", "Chronic paronychia; gloves and drying are the treatment"],
["<b>Cancer drugs (EGFR, mTOR inhibitors)</b>", "Drug-induced paronychia — not an infection; oncologist review (Merck)"],
["<b>Pregnancy</b>", "Cloxacillin and cefalexin are safe; avoid cotrimoxazole near term"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Painful fingertip with vesicles in a nurse", "Herpetic whitlow — do not drain; aciclovir if within 48 hours; cover the lesion"],
["Paronychia keeps coming back on one finger", "Culture, glucose, look for a nail spicule or tumour; biopsy if a mass"],
["Diabetic with red, swollen big toe after cutting the nail", "Treat as diabetic foot infection — check pulses, X-ray, IV antibiotics if spreading"],
["Teenager with third ingrown toenail", "Partial avulsion with phenol matrixectomy; X-ray to exclude osteochondroma (Merck)"],
["Dark streak under a nail with fold pigment", "Possible subungual melanoma — urgent biopsy referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Felon, flexor tenosynovitis, osteomyelitis of the terminal phalanx.</li><li>Nail dystrophy (ridges, loss of nail).</li><li>Lymphangitis, cellulitis; in diabetes, limb-threatening foot infection.</li><li>After nail surgery: recurrence, regrowth spicules, infection.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Acute: review in 48 hours after drainage (remove wick); return sooner if pulp swelling, spreading redness or fever.</li><li>Chronic: review at 4–6 weeks; continue hand care for months.</li><li>Ingrown toenail: wound check in 1 week after avulsion; teach straight nail cutting.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image available yet; describe findings from the sections above.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful nail fold", [F.d("Vesicles?"), F.a, F.b([["Yes", F.e("Herpetic whitlow — no incision")], ["No", F.d("Sudden (days) or slow (weeks)?")]]), F.a, F.b([["Days", F.d("Pus or fluctuance?")], ["Weeks, no pus", F.ok("Chronic paronychia: dry hands, steroid ± miconazole")]]), F.a, F.b([["Yes", F.s("Lift fold to drain, culture, wick; antibiotic if cellulitis or diabetes")], ["No", F.s("Soaks + cloxacillin/cefalexin")]]), F.a, F.d("Pulp tense or finger held bent?"), F.a, F.e("Felon / tenosynovitis → urgent surgery")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Incising a herpetic whitlow", "Spreads virus, bacterial superinfection", "Look for vesicles first"],
["Cutting through the skin to drain", "Unneeded scar", "Lift the fold off the nail (Merck)"],
["Antifungal alone for chronic paronychia", "Fails — it is mainly irritant dermatitis", "Dry hands + steroid (Merck)"],
["Missing felon or tenosynovitis", "Finger loss, stiffness", "Examine pulp and tendon sheath"],
["Ignoring a single persistent nail lesion", "Missed cancer", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organisms in acute paronychia?", "Staphylococcus aureus and streptococci (Merck).")}
${qa("Student", "How do you drain an acute paronychia?", "Under ring block, lift the nail fold off the nail with a blade or elevator; no skin incision; wick for 24–48 h.")}
${qa("Intern/MO", "Main treatment of chronic paronychia?", "Avoid water and irritants (gloves, drying) plus topical steroid or tacrolimus; antifungal (miconazole) if Candida.")}
${qa("Intern/MO", "Which nail-fold infection must never be incised?", "Herpetic whitlow.")}
${qa("Specialist", "Recurrent ingrown toenail: definitive treatment?", "Partial nail avulsion with chemical (phenol) matrixectomy of the lateral matrix — not in arterial insufficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lipner S. Acute Paronychia. Merck Manual Professional Version. Full review October 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/nail-disorders/acute-paronychia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Lipner S. Chronic Paronychia. Merck Manual Professional Version. Full review October 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/nail-disorders/chronic-paronychia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Lipner S. Ingrown Toenail. Merck Manual Professional Version. Full review October 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/nail-disorders/ingrown-toenail" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — §16.1 Fungal skin infection (chronic paronychia) and §16.1.2 Bacterial skin infection.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (plain lignocaine: at most 200 mg; child 3 mg/kg) and 2016 edition (3 mg/kg plain).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck acute/chronic paronychia, ingrown toenail", "<span class='pass'>Read directly</span>", "Organisms, drainage technique, antibiotics, chronic care, nail surgery"],
["Bhutan STG 2024", "<span class='pass'>Read directly</span>", "Chronic paronychia (miconazole, keep hands dry); cloxacillin/cephalexin"],
["Antibiotic choice (two sources)", "<span class='pass'>Checked</span>", "STG and Merck agree on antistaphylococcal penicillin or cephalexin"],
["Adult 500 mg dose", "<span class='unv'>Expert opinion</span>", "Merck gives cephalexin 250 mg QID; 500 mg QID is common practice and the drug-card dose"],
["Child amoxiclav for bite-related", "<span class='unv'>Expert opinion</span>", "Marked"],
["Image", "<span class='pass'>Checked</span>", "CC BY 2.0"],
["Calculator", "<span class='pass'>Tested</span>", "paroplan"]], "qc")}` }
]
});
