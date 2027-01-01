/* Epidermoid (sebaceous) cyst — adults and children */
registerPage({
id: "epidermoid-cyst",
title: "Epidermoid Cyst (Sebaceous Cyst)",
subtitle: "A harmless skin cyst with a small dark opening: when to leave it, drain it, scan it or remove it",
age: "Adults and children", specs: ["surg", "derm", "medicine", "paeds"],
keywords: ["epidermoid cyst", "sebaceous cyst", "epidermal cyst", "epidermal inclusion cyst", "infundibular cyst", "punctum", "infected sebaceous cyst", "ruptured cyst", "pilar cyst", "trichilemmal cyst", "wen", "dermoid cyst", "Gardner syndrome", "cyst excision", "punch incision", "minor surgery", "lidocaine maximum dose", "skin lump"],
related: ["lumps-lipoma-cyst","ssti-adult","ssti-child","skin-abscess-adult","local-anaesthetic-toxicity","familial-adenomatous-polyposis","soft-tissue-sarcoma","skin-cancer","pilomatrixoma","neck-cysts-child","hidradenitis-suppurativa","keloid-scars"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An epidermoid cyst is a small sac under the skin filled with keratin, the material of dead skin. It is not made of oil glands, although many people call it a sebaceous cyst. Most can be left alone. The whole wall must come out to stop it from returning. In a child, a lump on the midline of the face or scalp is a different matter: scan before touching it.</p>
<div class="glance">
<div><h4>Typical look</h4><p>Smooth round lump fixed to the skin, moves over the deeper tissue, with a small dark opening.${r(1)}</p></div>
<div><h4>Leave it</h4><p>If it is typical, quiet and does not trouble the patient.</p></div>
<div><h4>Red and painful</h4><p>Usually a burst cyst with a reaction to keratin, not a true infection. Drain it if tense or full of pus.${r(1, 3, 4)}</p></div>
<div><h4>Antibiotics</h4><p>Not routine after drainage. Give them for fever, fast pulse, spreading redness or weak immunity.${r(4)}</p></div>
<div><h4>Scan first</h4><p>Child with a midline face or scalp lump, nose or temple lump, or lump since birth. Also any growing, hard, fixed or large lump.${r(12, 13)}</p></div>
<div><h4>Plain lidocaine</h4><p>3 mg/kg and never above 200 mg, at every age. That is only 10 mL of 2%.</p></div>
<div><h4>Vial trap</h4><p>A full 30 mL vial of 2% holds 600 mg, three times the limit.</p></div>
<div><h4>Many cysts</h4><p>With jaw or skull bumps, think of Gardner syndrome and bowel polyps.${r(2, 15)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on skin cysts. The medicines list 2025 has plain lidocaine 2% in a 30 mL vial at all levels. Lidocaine 2% with adrenaline 1:200,000 is for district hospitals with an operating room.${r(25)} A quiet small cyst on the trunk can be removed at a hospital with minor surgery. Face cysts, large cysts and all doubtful lumps need a surgeon. MRI needs referral. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>It is the most common skin cyst.${r(1)} It can appear on the face, neck, trunk, scrotum and behind the ears.${r(2)} It may follow acne, a blocked hair opening, or a wound that pushes skin cells under the surface.</p>
${tbl(["Name", "What it is"], [
["Epidermoid or epidermal cyst", "Lined by surface-type skin, filled with keratin. Often has an opening (punctum)"],
["\"Sebaceous cyst\"", "Old everyday name for the same cyst"],
["Pilar (trichilemmal) cyst", "From the hair root. About 80% are on the scalp. Runs in families" + r(1)],
["Milia", "Pin-head white cysts, mostly on the face"],
["Dermoid cyst", "Trapped skin tissue from before birth, may hold hair. May reach deeper than it looks" + r(12, 14)]])}
<h3>Why it matters</h3>
<ul>
<li>It is often treated with repeated antibiotics that do not cure it.</li>
<li>Poor removal leaves wall behind and it returns.</li>
<li>A few lumps called cysts are something else. In a 2026 series, 30 of 474 clinical "cysts" had another diagnosis under the microscope. Two were a skin sarcoma.${r(3)}</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>Skin cells are trapped below the surface. They keep making keratin, which collects as a soft, white, smelly paste. The sac grows slowly over months or years.</p>
${F.chart("Quiet cyst to red, painful cyst", [
F.s("Skin cells trapped under the surface"), F.a,
F.s("Keratin collects in a thin-walled sac"), F.a,
F.d("Does the wall break?"), F.a,
F.b([["No", F.ok("Slow growth, no pain")], ["Yes", F.s("Keratin leaks into the tissue")]]), F.a,
F.e("Strong reaction: red, hot, painful, like an abscess"), F.a,
F.b([["Settles", F.s("Scar around the sac; harder to remove later")], ["Germs join in", F.e("True abscess or spreading infection")]])])}
<h3>Is a red cyst infected?</h3>
<p>Often not. In one cohort of 444 cysts, a culture grew something in 64% of inflamed cysts and in 48% of quiet ones. Most were normal skin germs. <i>Staphylococcus aureus</i> was found in only 24 inflamed cysts, 13 of them MRSA.${r(3)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Inflamed cyst: drain now, remove now, or wait?", "American infection guideline: cut and drain" + r(4) + ". American family physicians: wait about a week for it to settle, then remove" + r(2) + ". A 2026 cohort removed all at once with 3.1% complications" + r(3), "Drain if tense or pus is present. Remove later when quiet. Removal at once is for trained surgeons"],
["Send pus for culture?", "Not recommended for an inflamed cyst" + r(4), "Send it if there is fever, weak immunity, or no improvement"],
["Send every cyst to the laboratory?", "One source: only if the look or feel is unusual" + r(2) + ". But 6% of clinical cysts in a later series were something else" + r(3), "Send all where the service exists. Always send odd, large, fast-growing or returning ones"],
["Adrenaline in fingers, nose and ears?", "The label advises care in areas with end arteries" + r(6) + ". A family medicine review accepts it in fingers, nose and ears if blood flow is good" + r(23), "Use plain lidocaine there unless you are trained and the blood supply is normal"],
["Most plain lidocaine for an adult", "United States label: 4.5 mg/kg, up to 300 mg" + r(6) + ". This app: 3 mg/kg, up to 200 mg", "Stay at 3 mg/kg and 200 mg. Cyst removal rarely needs more"],
["Steroid into an inflamed cyst?", "Merck allows triamcinolone if there is no infection, but gives no dose" + r(1) + ". The label does not list cysts of this type" + r(8), "No reliable dose was found. Specialist only"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Quiet cyst</h3>
<ul>
<li>Round, smooth, firm or slightly soft. A few millimetres to several centimetres.</li>
<li>Attached to the skin at one point, but slides over deeper tissue.</li>
<li>A small dark opening in the middle is the best clue. White, cheesy, bad-smelling paste may come out.${r(1)}</li></ul>
<h3>Inflamed cyst</h3>
<ul>
<li>Fast swelling, redness, heat and pain over a lump that was there before.</li>
<li>May burst and drain paste and pus.</li>
<li>The patient is usually well. Fever, fast pulse or spreading redness means true infection until proved otherwise.</li></ul>
<h3>Questions to ask</h3>
<p>How long has it been there? Is it growing? Since birth? Earlier burst, drainage or surgery? Other cysts, jaw or skull bumps, or bowel cancer in the family? Diabetes, steroids, blood thinners, allergy to local anaesthetic?</p>
<h3>In children</h3>
<p>Epidermoid cysts are less common before puberty. Before you use this name in a small child, think of a <a href="#/d/pilomatrixoma">pilomatrixoma</a> (hard as stone), a lymph node, a dermoid cyst or a <a href="#/d/neck-cysts-child">birth cyst of the neck</a>. Cysts before puberty, many of them, or in odd places also raise the thought of Gardner syndrome.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "How it differs", "What to do"], [
["<a href=\"#/d/lumps-lipoma-cyst\">Lipoma</a>", "Softer, lobed, under the skin and not fixed to it, no opening", "Leave, or scan if growing"],
["<a href=\"#/d/skin-abscess-adult\">Abscess</a>", "No lump before, pain from the start, soft centre", "Drain"],
["Pilar cyst", "Scalp, smooth and firm, no opening, thick wall, family history", "Same treatment; often comes out whole"],
["Dermoid cyst", "From birth or early childhood; eyebrow, nose, midline", "No cutting. Scan and refer"],
["<a href=\"#/d/hidradenitis-suppurativa\">Hidradenitis</a>", "Armpit and groin, many, tunnels and scars", "Different long-term treatment"],
["<a href=\"#/d/lymphnode-adult\">Lymph node</a>", "Deeper, not fixed to skin, neck, armpit or groin", "Find the cause"],
["<a href=\"#/d/neck-lump-adult\">Neck cancer spread</a>", "Adult, neck lump, cystic on scan", "Never cut first; refer"],
["<a href=\"#/d/skin-cancer\">Skin cancer</a>", "Ulcer, bleeding, pearly edge, pigment", "Biopsy"],
["<a href=\"#/d/dermatofibrosarcoma-protuberans\">Skin sarcoma (DFSP)</a>", "Firm, slowly growing plate or lumps", "Scan, planned biopsy"],
["<a href=\"#/d/myiasis\">Fly larva in the skin</a>", "Small hole that moves or bubbles, travel", "Remove the larva"],
["<a href=\"#/d/pilonidal-sinus\">Pilonidal sinus</a>", "Cleft between the buttocks, pits with hair", "Separate surgery"]])}
<h3>Cyst, lipoma or abscess at the bedside</h3>
${tbl(["Feature", "Epidermoid cyst", "Lipoma", "Abscess"], [
["Fixed to skin", "Yes, at one point", "No", "Skin is red and tight"],
["Opening", "Often", "No", "May point and burst"],
["Feel", "Firm, smooth", "Soft, lobed", "Tender, may give under pressure"],
["Time", "Months to years", "Years", "Days"],
["Ultrasound", "Dark sac touching the skin with a small tail to the surface", "Flat, in the fat layer", "Fluid, blood flow around it"]])}
<p>The tail to the surface is called the submarine sign. It was the strongest single scan clue for a cyst in 205 patients.${r(17)} It was also seen more often in burst cysts than in abscesses.${r(18)}</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "Notes"], [
["None", "Typical small cyst with an opening", "The diagnosis is made by looking and feeling"],
["Ultrasound", "No opening, deep, larger than 5 cm, growing, near vessels, breast or joint", "No blood flow is expected inside a simple cyst" + r(19)],
["MRI", "Midline face or scalp, nose, suspected deep extension, solid part in the wall", "For extension into the skull it found all cases in one series (100%). CT found 73% and ultrasound 50%" + r(13)],
["CT of the bone", "Added to MRI when a skull gap matters", "Uses radiation; not for routine screening in children" + r(14)],
["Pus culture", "Fever, weak immunity, MRSA before, or not better", "Not needed for a simple inflamed cyst" + r(4)],
["Blood sugar", "Repeated infections", "Find hidden diabetes"],
["Histology", "All removed cysts where possible", "A must if solid, large, growing, returning or odd"],
["Needle sample", "Only after a scan, if cancer is possible", "Plan it with the surgeon who would operate"]])}
<h3>Who must be scanned before anyone cuts?</h3>
${box("red", "Scan first", `<ul>
<li>Any child with a lump on the midline of the forehead or scalp, on the nose, or at the temple. Midline forehead and scalp dermoids reached inside the skull in 54.5%, against 17.5% at the side.${r(13)}</li>
<li>A lump present since birth or early childhood, at any age.</li>
<li>A pit on the nose, with or without a hair coming out. This is a typical sign of a nasal dermoid.${r(14)}</li>
<li>A lump that swells when the child cries, is soft and blue, or pulsates: possible link with the brain or a vessel.</li>
<li>A lump in the midline over the spine.</li></ul>
<p>Those figures come from a referral hospital, so the risk in ordinary clinics is probably lower. It is still high enough to scan first. The last two points are practical advice.</p>`)}
<p>In another series of 62 dermoid cysts, 84% were around the eye. Bone was worn away in 9 of 43 checked. Ten of 47 scans had been read as lipoma.${r(11)}</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Group", "Findings", "Action"], [
["Leave", "Typical, quiet, no trouble", "Explain and discharge"],
["Plan", "Typical, quiet, troublesome or catches on clothes", "Planned removal"],
["This week", "Red, tender, patient well", "Warm compress and pain relief, or drain if tense or full of pus"],
["Today", "Fever, fast pulse, spreading redness, weak immunity, face near the eye", "Drain, antibiotic, blood tests, admit if unwell"],
["Scan and refer", "Scan-first group, growing, hard, fixed, ulcer, above 5 cm, returned after surgery", "No cutting locally"]])}
<div class="calc" data-calc="epidcystcalc"></div>
<h3>Refer to a surgeon</h3>
<ul>
<li>Face, eyelid, ear, breast, genitals, hand, or near a nerve. At the back of the scalp, neck and jaw angle, think about the nerves underneath.</li>
<li>Returned after one proper removal.</li>
<li>Cancer suspected. Warning signs in reported cancers were fast growth, large size, many years, and a solid part in the wall on scan.${r(9)}</li>
<li>Many cysts or a family history of bowel polyps.</li></ul>
<p>Urgent ultrasound rules for a growing lump are on the <a href="#/d/lumps-lipoma-cyst">lumps page</a>. A growing lump in a child needs a scan even faster than in an adult.</p>
` },

{ id: "manage", title: "Management", html: `
<h3>Quiet cyst: choose together</h3>
<p>Leaving it is safe when the look is typical. Removal leaves a scar, and can lead to bleeding, infection or return. Good reasons to remove are pain, repeated swelling, rubbing, looks, or doubt about the diagnosis.</p>
<h3>Removal step by step</h3>
${tbl(["Step", "What to do"], [
["1. Check", "Right patient and site, scan-first list, allergy, blood thinner, consent for scar and return. Weigh the patient"],
["2. Work out the limit", "Most lidocaine in mg and mL before you draw it up. Only put that amount on the tray"],
["3. Mark", "Line along the skin folds, round the opening, before the anaesthetic hides it"],
["4. Clean and drape", "Skin antiseptic, sterile field, eye protection. The paste can spray" + r(2)],
["5. Numb", "Thin needle (30 gauge for skin, 25 gauge beneath" + r(2) + "). Inject around and below the cyst, not into it. Draw back first, inject slowly, wait, then test"],
["6. Open", "Ellipse that includes the opening, or a 2–3 mm cut or 3 mm punch for a small cyst" + r(2, 3)],
["7. Free the sac", "Stay close to the wall with blunt scissors. If using a small cut, press out the paste, then pull the wall out with a fine clamp" + r(2)],
["8. Check the wall", "Lay the pieces together. Look for wall left behind" + r(2)],
["9. Solid mass found?", "Stop. Do not scoop it out. Close, refer, or take a planned sample" + r(2)],
["10. Stop bleeding", "Firm pressure, then wash with saline"],
["11. Close", "Deep stitch if there is a gap, then skin stitches. A 2–3 mm cut usually needs none" + r(2)],
["12. Send", "Specimen in formalin with site, size and history"]])}
<h3>Which method?</h3>
${tbl(["Method", "Good for", "Evidence"], [
["Ellipse", "Large, scarred, returned or doubtful cyst", "Wound about 2.3 cm in a trial of 60 patients" + r(20)],
["Punch or small cut", "Quiet cyst of 1–2 cm, face", "Wound about 0.7 cm, and returns stayed low" + r(20)],
["Laser opening", "Where available", "Return in 8.3% against 3.3% with surgery after one year; the difference could be chance" + r(21)]])}
<h3>Inflamed cyst</h3>
${tbl(["Step", "Time", "What"], [
["1. Look for danger", "First minutes", "Temperature above 38°C or below 36°C, pulse above 90, breathing above 24, or white cells above 12,000 or below 4000 per µL" + r(4, 26) + ". The skin guideline prints 400 for the low limit; the usual sepsis limit is 4000, so use 4000. If unwell follow <a href=\"#/d/sepsis-adult\">sepsis</a>"],
["2. Small, no pus", "Day 1–3", "Warm compress, pain relief, no squeezing"],
["3. Tense or pus", "Same day", "Numb, cut over the softest point, empty the paste and pus, wash, loose dressing" + r(4)],
["4. Antibiotic?", "After drainage", "Only for the signs in step 1, spreading redness, weak immunity, or failed drainage"],
["5. Review", "24–48 hours", "Redness shrinking? If not, look for more pus, MRSA or another diagnosis"],
["6. Remove the wall", "When quiet, usually weeks later", "Drainage alone often lets it return" + r(1)]])}
<p>Anaesthetic works poorly in hot, red tissue. Numb a ring of normal skin around it, and keep within the same total limit.</p>
${box("green", "Evidence that antibiotics are seldom needed", `<p>In the 2026 cohort, 271 inflamed cysts were removed and closed at once without routine antibiotics. Complications were 3.1%, against 1.3% for quiet cysts. Only one patient, whose immunity was weak, needed antibiotics.${r(3)} The surgeons were experienced, only the early weeks after surgery were followed, and it was not a randomised trial. The summary of that paper counts 254 inflamed cysts, so its numbers do not fully agree.</p>`)}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<h3>Local anaesthetic</h3>
${tbl(["Medicine", "Adult", "Child", "Most in one session"], [
["Lidocaine plain 1% (10 mg/mL) or 2% (20 mg/mL)", "Smallest volume that works", "Smallest volume that works; 1% gives more room", "3 mg/kg, never above 200 mg at any age: 20 mL of 1% or 10 mL of 2%"],
["Lidocaine 2% with adrenaline 1:200,000", "Smallest volume that works. Lower in old age, heart or liver disease", "The label gives no separate child figure" + r(7) + ". Stay at 3 mg/kg", "Adult 7 mg/kg, never above 500 mg" + r(7) + ": 25 mL of 2%"]])}
${tbl(["Weight", "Plain: most mg", "1% plain", "2% plain"], [
["10 kg", "30 mg", "3 mL", "1.5 mL"],
["20 kg", "60 mg", "6 mL", "3 mL"],
["30 kg", "90 mg", "9 mL", "4.5 mL"],
["50 kg", "150 mg", "15 mL", "7.5 mL"],
["67 kg or more", "200 mg", "20 mL", "10 mL"]])}
<p>The Bhutan 2025 list has plain lidocaine in 2%, not 1%.${r(25)} To make 1%, mix equal volumes of 2% and sterile normal saline, and label the syringe. This tip is practical advice.</p>
${box("red", "Stop the injection if", `<p>The patient has tingling lips, ringing ears, a metal taste, confusion, twitching, or a slow pulse. Call for help, give oxygen, and follow <a href="#/d/local-anaesthetic-toxicity">local anaesthetic toxicity</a>. Know where the lipid emulsion is before you start.</p>`)}
<h3>Antibiotics, only when needed</h3>
${tbl(["Medicine", "Adult", "Child", "Most and warnings"], [
[dr("cefalexin"), "500 mg by mouth every 8 hours for 5 days" + r(5), "25 mg/kg every 12 hours for 5 days; from 30 kg 500 mg every 8 hours" + r(5), "Adult here 1.5 g a day. Child under 30 kg: 625 mg a dose, 1.25 g a day" + r(5) + ". The <a href=\"#/d/ssti-child\">child page</a> holds each dose at 500 mg, which is easier with 250 mg capsules. Not after a severe or immediate penicillin allergy" + r(4)],
[dr("cloxacillin"), "500 mg by mouth every 6 hours for 5 days" + r(5), "15 mg/kg every 6 hours for 5 days" + r(5), "500 mg a dose, 2 g a day. Empty stomach. Not in penicillin allergy"],
[dr("doxycycline") + " if MRSA or penicillin allergy", "100 mg by mouth every 12 hours" + r(4), "8 years or older: 2.2 mg/kg every 12 hours" + r(24) + ". Not under 8 years" + r(4), "100 mg a dose, 200 mg a day" + r(24) + ". Not in pregnancy"],
[dr("cotrimoxazole") + " if MRSA", "160–320 mg of the trimethoprim part every 12 hours" + r(4) + ". The Bhutan tablet is 80/400 mg" + r(25) + ", so 2–4 tablets a dose", "4–6 mg/kg of the trimethoprim part every 12 hours" + r(4, 24), "Child: 320 mg trimethoprim a day, 160 mg a dose" + r(24) + ". Bhutan syrup has 40 mg trimethoprim in 5 mL" + r(25) + ". Not in sulfa allergy, late pregnancy or newborns"]])}
<p>Treat for 5 days, and longer only if it is slow to settle. Severe infection needs medicine into a vein and admission: see <a href="#/d/ssti-adult">skin infection in adults</a> and <a href="#/d/ssti-child">in children</a>. Cefalexin is not at every level in Bhutan. Cloxacillin is more widely listed.${r(25)}</p>
<h3>Pain relief</h3>
${tbl(["Medicine", "Adult", "Child", "Most"], [
[dr("paracetamol"), "500 mg–1 g every 4–6 hours" + r(5), "10–15 mg/kg every 6 hours" + r(5), "Adult 1 g a dose, 4 g a day; 2 g a day in liver disease" + r(5) + ". Child 60 mg/kg a day"],
[dr("ibuprofen"), "200–400 mg every 6–8 hours with food" + r(5), "3 months or older: 5–10 mg/kg every 6–8 hours" + r(5), "400 mg a dose, 2.4 g a day" + r(5) + "; child 40 mg/kg a day within that. Not in ulcer, kidney disease or late pregnancy"]])}
<h3>Worked sums</h3>
<ul>
<li>Adult 58 kg, plain lidocaine: 58 × 3 = 174 mg = 8.7 mL of 2% or 17.4 mL of 1%.</li>
<li>Child 16 kg, cefalexin: 16 × 25 = 400 mg every 12 hours.</li>
<li>Child 16 kg, cloxacillin: 16 × 15 = 240 mg every 6 hours; 250 mg is the practical dose.</li>
<li>Child 20 kg, co-trimoxazole: 80–120 mg of trimethoprim every 12 hours = 10–15 mL of the 40 mg in 5 mL syrup.</li></ul>
<p>Merck mentions doxycycline to calm an inflamed cyst.${r(1)} It gives no dose, and no trial was found.</p>
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Babies and children", "Scan-first list. Many need general anaesthesia, so plan with a children's surgeon. Count the lidocaine with care"],
["Pregnancy", "Wait until after birth if it is quiet. Lidocaine in small amounts is used when drainage is needed. No doxycycline; no ibuprofen late"],
["Diabetes, HIV, steroids, cancer treatment", "Lower limit for antibiotics and culture. Check sugar. Review the next day"],
["Long-term kidney disease, cancer or transplant", "In nine patients whose cyst became cancer, four had weak immunity from kidney disease or cancer" + r(10) + ". Scan and remove odd cysts early"],
["On a blood thinner", "Small removal is often possible. Check INR, plan pressure and stitches, ask before stopping"],
["Keloid-prone skin", "Chest, shoulder and ear scars can become thick. See <a href=\"#/d/keloid-scars\">keloids</a>. Avoid removal for looks alone"],
["Scrotal cysts", "Often many and harmless. Remove only if troublesome"],
["Breast cyst of the skin", "Breast examination and imaging before removal"]])}
<h3>Gardner syndrome</h3>
<p>This is a form of <a href="#/d/familial-adenomatous-polyposis">familial adenomatous polyposis</a>. It brings bowel polyps that become cancer if untreated, with bone bumps (osteomas), extra or missing teeth, skin cysts and fibrous lumps.${r(15)} The skin signs can appear years before the polyps. About 1 in 4 patients has no family history.${r(16)} A single ordinary cyst in an adult does not need bowel tests. Many cysts, cysts in a child, or cysts with jaw bumps do need a referral.</p>
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>A driver with a hot lump on his back</h3>
<p>A 41-year-old man, 58 kg, has had a pea-sized lump on his upper back for six years. Four days ago it became painful. It is now 3 cm, red and tense. He is well. Temperature is 37.1°C and pulse 82. A shop gave him amoxicillin two days ago, without effect.</p>
<p><b>What is it?</b> The old lump with a dark opening points to a burst epidermoid cyst. Tension and a soft centre mean it should be opened.</p>
<p><b>How much lidocaine?</b> 58 × 3 = 174 mg, or 8.7 mL of 2% plain. The nurse draws up 6 mL and puts the vial away.</p>
<p><b>What is done?</b> A ring of skin is numbed. A cut lets out pus and white paste. The space is washed and covered loosely.</p>
<p><b>Antibiotic?</b> No. There is no fever, no fast pulse, no spreading redness and no weak immunity. The amoxicillin is stopped.</p>
<p><b>Next.</b> He is seen after two days and is better. Two months later the small lump is back and quiet. The whole wall is removed through an ellipse and sent to the laboratory. The report confirms an epidermoid cyst.</p>
<h3>Short scenarios</h3>
${tbl(["Situation", "Best next step"], [
["Girl of 2, firm lump on the bridge of the nose with a tiny pit", "No squeezing, no cut. MRI and specialist"],
["Boy of 4, firm lump at the outer eyebrow since birth", "Likely dermoid. Scan, then planned removal"],
["Woman of 66, back cyst for 20 years, doubled in 3 months", "Urgent scan. Do not shell it out"],
["Student of 19, eight cysts, bony bump on the jaw", "Ask about the family; refer for bowel assessment"],
["Man with diabetes, red cyst, fever 38.6°C, pulse 112", "Drain, culture, antibiotic, sugar, sepsis check, admit"],
["During removal the lump is solid", "Stop, close, refer with a clear letter"],
["Child of 12 kg needs a tense, inflamed cyst on the back drained", "Most plain lidocaine 36 mg = 1.8 mL of 2% or 3.6 mL of 1%"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Problem", "Figure or comment"], [
["Burst and inflammation", "Common. It scars the sac and makes removal harder"],
["Return after removal", "3.3% one year after standard face surgery in one study" + r(21) + ". Higher if wall is left"],
["Any complication after removal", "2.5% of 444 in one cohort" + r(3)],
["Wound infection with large cysts", "10% fell to 2% after one clinic set up a standard method" + r(22)],
["Scar or keloid", "Chest, shoulder, ear"],
["Nerve injury", "Rare; more likely on the face, neck and back of the scalp"],
["Cancer in the wall", "Rare. Quoted as 0.1–2.2%" + r(9) + "; surgical series probably overstate it"]])}
<p>In nine patients with cancer from a cyst, the mean time from first lump was 15 years, and five had been drained or operated before.${r(10)} So send a cyst that returns again and again to the laboratory.</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<h3>After removal</h3>
<ul>
<li>Press on the dressing for 10 minutes if it bleeds. Come back if it does not stop.</li>
<li>Keep it covered for the first day. After that, short washing and gentle drying is fine. One study found no more infection when wounds got wet within 12 hours.${r(23)}</li>
<li>Avoid heavy lifting and stretching for about two weeks for cysts on the back or shoulder. This is practical advice.</li></ul>
${tbl(["Site", "Stitches out after"], [
["Face", "3–5 days" + r(23)],
["Scalp and arms", "7–10 days" + r(23)],
["Trunk, legs, hands and feet", "10–14 days" + r(23)],
["Palms and soles", "14–21 days" + r(23)]])}
<p>The source says these times rest on expert opinion.</p>
<h3>Dates to set</h3>
<ul>
<li>After drainage: 24–48 hours, then until closed. Plan removal when quiet.</li>
<li>Histology: give a date and a person to call. Do not rely on "no news".</li>
<li>Simple cyst fully removed: no further visits.${r(2)}</li></ul>
<h3>What to tell the patient</h3>
<ul>
<li>It is not caused by dirt, and it is not spread to others.</li>
<li>Do not squeeze it or open it with a needle. It can burst inwards and swell.</li>
<li>Return the same day for fever, spreading redness, more pain, or bleeding.</li>
<li>Return for any lump that grows fast, becomes hard, or breaks down.</li>
<li>Antibiotics may calm a true infection, but they do not remove the sac.</li></ul>
<p>Check tetanus vaccine at the same visit.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("A lump that looks like a skin cyst", [
F.d("Child with a midline face, scalp, nose or temple lump, or a lump since birth?"), F.a,
F.b([["Yes", F.e("Do not cut. MRI, then specialist")], ["No", F.d("Growing, hard, fixed, ulcer, or above 5 cm?")]]), F.a,
F.b([["Yes", F.e("Urgent ultrasound and surgeon")], ["No", F.d("Red, hot, painful?")]]), F.a,
F.b([["Yes", F.s("Use the inflamed cyst chart")], ["No", F.d("Does it trouble the patient?")]]), F.a,
F.b([["Yes", F.ok("Remove the whole wall; send to the laboratory")], ["No", F.ok("Leave it; explain when to return")]])])}
${F.chart("Inflamed cyst", [
F.d("Fever, fast pulse, spreading redness or weak immunity?"), F.a,
F.b([["Yes", F.e("Drain, culture, antibiotic, sepsis check")], ["No", F.d("Tense or pus?")]]), F.a,
F.b([["Yes", F.s("Drain today; no routine antibiotic")], ["No", F.s("Warm compress, pain relief")]]), F.a,
F.s("Review in 24–48 hours"), F.a,
F.b([["Better", F.ok("Remove the wall when quiet")], ["Not better", F.e("More pus, MRSA, or another diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Better"], [
["Antibiotic course after course for a burst cyst", "Drain it, then remove the wall later"],
["Opening a child's nose or midline scalp lump in clinic", "MRI first. It can reach the brain"],
["Using a whole 30 mL vial of 2% lidocaine", "Work out the limit in mL before you draw it up"],
["Leaving the opening behind", "Include it in the ellipse"],
["Leaving pieces of wall", "Lay the pieces together and check"],
["Scooping out a solid lump", "Stop and refer. An unplanned cut makes cancer surgery harder"],
["Throwing the specimen away", "About 6% of clinical cysts were something else" + r(3)],
["Calling every red cyst infected", "Look for fever, fast pulse and spreading redness"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is inside an epidermoid cyst?", "Keratin from the skin cells that line the sac. It is not oil from sebaceous glands.")}
${qa("Student", "Which sign separates it best from a lipoma?", "A small opening (punctum) and attachment to the skin. A lipoma lies under the skin and slides freely.")}
${qa("Student", "Why does a cyst return after it is drained?", "The wall is still there and keeps making keratin.")}
${qa("Intern/MO", "What is the most plain 2% lidocaine for a 50 kg adult and for a 90 kg adult?", "50 kg: 150 mg = 7.5 mL. 90 kg: the ceiling of 200 mg applies = 10 mL.")}
${qa("Intern/MO", "A red, tense cyst in a well patient: antibiotic?", "No routine antibiotic. Drain it. Add an antibiotic for fever, fast pulse or breathing, abnormal white cells, spreading redness or weak immunity.")}
${qa("Intern/MO", "Which children must be scanned before a lump is touched?", "Those with a midline forehead, scalp or nose lump, a lump at the temple, a nasal pit, or a lump since birth.")}
${qa("Specialist", "Which scan is best for extension into the skull?", "MRI. In one series it found all cases. CT found 73% and ultrasound 50%. CT is added to show the bone.")}
${qa("Specialist", "Can an inflamed cyst be removed and closed in one session?", "A 2026 cohort did this with 3.1% complications and no routine antibiotics. It needs skill and was not a randomised trial, so drainage and later removal remain reasonable.")}
${qa("Specialist", "Which features suggest cancer in a cyst?", "Fast growth after years, large size, pain or ulcer, repeated return, and a solid part in the wall that takes up contrast.")}
${qa("Viva", "A teenager has many epidermoid cysts and a jaw osteoma. What is the concern and the next step?", "Gardner syndrome, a form of familial adenomatous polyposis. Take a family history and refer for bowel examination and gene testing, because the polyps can become cancer.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional. Cutaneous cysts. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/cutaneous-cysts" target="_blank" rel="noopener">page</a></li>
<li id="ref-2">Zuber TJ. Minimal excision technique for epidermoid (sebaceous) cysts. Am Fam Physician 2002;65:1409–12. <a href="https://www.aafp.org/pubs/afp/issues/2002/0401/p1409.html" target="_blank" rel="noopener">page</a></li>
<li id="ref-3">Gwak H, et al. Microbiological and clinical outcomes of single-stage minimal excision of inflamed epidermal cysts without routine antibiotic treatments. Medicine 2026;105:e48589. <a href="https://doi.org/10.1097/md.0000000000048589" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Stevens DL, et al. Practice guidelines for skin and soft tissue infections, Infectious Diseases Society of America. Clin Infect Dis 2014;59:e10–52. <a href="https://doi.org/10.1093/cid/ciu296" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">WHO. AWaRe antibiotic book, 2022, with infographics annex. <a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noopener">page</a></li>
<li id="ref-6">Lidocaine hydrochloride injection, United States label. DailyMed, Dec 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b2dd84e-cee8-4e58-d494-395a65a353a0" target="_blank" rel="noopener">label</a></li>
<li id="ref-7">Xylocaine (lidocaine) with epinephrine, United States label. DailyMed, Nov 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27c2e78d-d037-470d-b4fa-44c33d78f788" target="_blank" rel="noopener">label</a></li>
<li id="ref-8">Kenalog-10 (triamcinolone acetonide), United States label. DailyMed. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=653ec195-0966-478d-be47-6b1ff158e111" target="_blank" rel="noopener">label</a></li>
<li id="ref-9">Usuzaki T, et al. Squamous cell carcinoma arising from an epidermal cyst: 5 cases. Radiol Case Rep 2026;21:4721–30. <a href="https://doi.org/10.1016/j.radcr.2026.06.127" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Kim JY, et al. Squamous cell carcinoma arising from epidermal cyst: a case series of 9 patients with a literature review. Ann Plast Surg 2024;92:575–9. <a href="https://doi.org/10.1097/sap.0000000000003880" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Choi JS, et al. Dermoid cysts: epidemiology and diagnostic approach based on clinical experiences. Arch Plast Surg 2018;45:512–6. <a href="https://doi.org/10.5999/aps.2018.00017" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Oh HJ, et al. Craniofacial epidermoid and dermoid cysts. J Craniofac Surg 2023;34:2405–9. <a href="https://doi.org/10.1097/scs.0000000000009561" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Meira Pazelli A, et al. Imaging yield and surgical outcomes of nasal, medial brow, forehead, and scalp dermoid cysts. Cleft Palate Craniofac J 2026;63:126–32. <a href="https://doi.org/10.1177/10556656241295572" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Quan S, et al. Pediatric nasal dermoid sinus cysts. Front Pediatr 2025;13:1708853. <a href="https://doi.org/10.3389/fped.2025.1708853" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Koh KJ, Park HN, Kim KA. Gardner syndrome associated with multiple osteomas, intestinal polyposis, and epidermoid cysts. Imaging Sci Dent 2016;46:267–72. <a href="https://doi.org/10.5624/isd.2016.46.4.267" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Besteiro B, et al. Importance of extraintestinal manifestations in early diagnosis of Gardner syndrome. Case Rep Gastrointest Med 2020:7394928. <a href="https://doi.org/10.1155/2020/7394928" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Lee DH, et al. Ultrasound feature-based diagnostic model focusing on the "submarine sign" for epidermal cysts. Korean J Radiol 2019;20:1409–21. <a href="https://doi.org/10.3348/kjr.2019.0241" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Kim JN, et al. Usefulness of strain elastography in the differential diagnosis of ruptured epidermal cyst and superficial abscess. Ultrasonography 2022;41:198–203. <a href="https://doi.org/10.14366/usg.21040" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Pressney I, et al. Description of the MRI and ultrasound imaging features of giant epidermal cysts. Br J Radiol 2020;93:20200413. <a href="https://doi.org/10.1259/bjr.20200413" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Lee HE, et al. Comparison of the surgical outcomes of punch incision and elliptical excision in treating epidermal inclusion cysts: a prospective, randomized study. Dermatol Surg 2006;32:520–5. <a href="https://doi.org/10.1111/j.1524-4725.2006.32105.x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Kim KT, Sun H, Chung EH. Comparison of complete surgical excision and minimally invasive excision using CO2 laser for removal of epidermal cysts on the face. Arch Craniofac Surg 2019;20:84–8. <a href="https://doi.org/10.7181/acfs.2018.02152" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Jerjes W, et al. Enhancing outcomes and efficiency in large epidermal cyst management: quality improvement approach in primary care. Clin Pract 2024;14:2433–44. <a href="https://doi.org/10.3390/clinpract14060190" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Laceration repair: a practical approach. Am Fam Physician 2017;95:628–36. <a href="https://www.aafp.org/pubs/afp/issues/2017/0515/p628.html" target="_blank" rel="noopener">page</a></li>
<li id="ref-24">Canadian Paediatric Society. Skin and soft tissue infections, medicine table, May 2026. <a href="https://cps.ca/uploads/documents/2026_May_14_-_Skin_and_Soft_Tissue_Infections_-_Table_2_-_English.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-25">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-26">Kalantari A, Mallemat H, Weingart SD. Sepsis definitions: the search for gold and what CMS got wrong. West J Emerg Med 2017;18:951–6. <a href="https://doi.org/10.5811/westjem.2017.4.32795" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["References 1, 3 and 12", "<span class='pass'>Read in full</span>", "Merck, 2026 cohort, face and skull cysts"],
["References 2, 4–9, 11, 14–17, 22–24, 26", "<span class='pass'>Main parts read</span>", "Guideline recommendations and dose tables, labels, WHO book, reviews and cases"],
["References 10, 13 and 18–21", "<span class='flag'>Summary only</span>", "The MRI, CT and ultrasound figures and the trial of punch or ellipse come from summaries"],
["Plain lidocaine limit", "<span class='flag'>App safety limit</span>", "3 mg/kg, 200 mg, as on the toxicity page. The United States label allows adults 4.5 mg/kg, 300 mg"],
["Lidocaine with adrenaline", "<span class='pass'>Checked</span>", "Label and the toxicity page agree for adults. No child figure on the label"],
["Cefalexin and cloxacillin", "<span class='pass'>Checked</span>", "WHO book and the app's skin infection pages"],
["Doxycycline and co-trimoxazole", "<span class='pass'>Checked</span>", "American and Canadian tables; the child ceilings come from the Canadian table alone"],
["Paracetamol and ibuprofen", "<span class='pass'>Checked</span>", "WHO book. The Bhutan guideline gives children paracetamol 15 mg/kg and ibuprofen 7.5–10 mg/kg a dose, three times a day, in its migraine section. Child daily totals are our own sums"],
["Triamcinolone into an inflamed cyst", "<span class='flag'>No dose found</span>", "Left out on purpose"],
["Triage groups, review times, lifting advice", "<span class='flag'>Practical advice</span>", "No guideline found"],
["Bhutan figures", "<span class='flag'>Not available</span>", "None found"]], "qc")}
` }
]
});
