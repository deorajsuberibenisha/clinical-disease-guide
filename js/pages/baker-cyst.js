/* Baker (popliteal) cyst — adults and children */
registerPage({
id: "baker-cyst",
title: "Baker Cyst (Swelling Behind the Knee)",
subtitle: "A joint-fluid pouch behind the knee: treat the knee, rule out a leg clot, and leave most children alone",
age: "Adults and children", specs: ["ortho", "rheum", "surg", "medicine", "emerg", "paeds"],
keywords: ["Baker cyst", "Baker's cyst", "popliteal cyst", "swelling behind knee", "lump behind knee", "ruptured Baker cyst", "pseudothrombophlebitis", "crescent sign", "Foucher sign", "gastrocnemius-semimembranosus bursa", "popliteal aneurysm", "calf swelling", "knee cyst child", "triamcinolone", "Kenacort"],
related: ["knee-pain-adult","unilateral-leg-swelling","vte-adult","calf-pain-approach","d-dimer-interpretation","compartment-syndrome-limb","acute-limb-ischaemia","meniscal-tear","ra-adult","jia-child","septic-arthritis-adult","soft-tissue-sarcoma"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A Baker cyst is joint fluid pushed into a pouch at the back and inner side of the knee. In adults it is nearly always a sign of a problem inside the knee, so treat the knee. In children it is usually harmless and shrinks alone. Two dangers matter: mistaking a leg clot for a cyst, and giving a blood thinner to a ruptured cyst without a scan.</p>
<div class="glance">
<div><h4>Typical sign</h4><p>Smooth lump at the inner side behind the knee. Tense when straight, softer when bent.${r(1, 6)}</p></div>
<div><h4>Best first test</h4><p>Ultrasound, with a full leg vein scan if the calf is swollen or sore.${r(1)}</p></div>
<div><h4>Ruptured cyst</h4><p>Sudden calf pain and swelling. It looks like a clot. Bruising below the inner ankle is a clue.${r(1)}</p></div>
<div><h4>Both can be present</h4><p>Seeing a cyst does not exclude a clot. In one series 7 of 95 patients with a cyst also had a clot.${r(10)}</p></div>
<div><h4>Pulsating lump</h4><p>Possible artery aneurysm. No needle. Doppler scan.</p></div>
<div><h4>Tight, very painful calf</h4><p>Compartment syndrome: an emergency, even with good foot pulses.${r(5, 23)}</p></div>
<div><h4>Adult treatment</h4><p>None if it causes no trouble.${r(2)} If it does: treat the knee, then guided drainage with a steroid.</p></div>
<div><h4>Child treatment</h4><p>One scan, check for arthritis, then wait. Most shrink over years.${r(16, 17)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this cyst. Triamcinolone 40 mg/mL is listed in 2025 for the national and regional referral hospitals, and for district hospitals with an orthopaedic surgeon.${r(25)} A primary health centre can examine, give pain relief and refer. A swollen calf needs a duplex scan, so send the patient to a hospital that can do one. No Bhutan figures were found. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>The pouch is a normal bursa between two tendons, the semimembranosus and the inner head of the gastrocnemius. In many adults it is joined to the knee joint. Extra joint fluid is pushed into it.${r(1)}</p>
${tbl(["Question", "Figure"], [
["Usual age in adults", "35–70 years" + r(1)],
["Adults with a knee problem behind the cyst", "Up to 94%" + r(1)],
["Adults with knee pain who have a cyst", "About 26% of 399 people" + r(2)],
["Adults with no symptoms who have a cyst", "4.7–37%, depending on the test used" + r(1)],
["Children without knee trouble who have a cyst on ultrasound", "2.4% (4 of 168)" + r(13)],
["Children having a knee MRI", "6.3%" + r(14)],
["How often does one rupture?", "5 ruptures among 342 cysts in one series" + r(1)]])}
<h3>Causes in adults</h3>
<p>Osteoarthritis, a torn meniscus, cartilage damage, ligament injury, rheumatoid and other arthritis, gout and, less often, infection. Tuberculosis of the knee can present as a ruptured cyst.${r(30)}</p>
<h3>Causes in children</h3>
<p>Most have no knee disease. None of the cysts found on MRI in one series went with a ligament or meniscus tear.${r(14)} But a cyst is common when a child has arthritis (57% of arthritic knees) or very loose joints (58%). In the same clinic 28% of knees without any risk factor had one.${r(19)}</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>In adults the opening between knee and pouch often works like a one-way valve. Fluid goes in when the knee moves and cannot return easily.${r(1)} The fluid thickens and the pouch grows. This is why draining it alone often fails: the knee keeps making fluid.</p>
${F.chart("How a knee problem becomes a calf problem", [
F.s("Arthritis, torn meniscus or cartilage damage"), F.a,
F.s("Knee makes too much fluid"), F.a,
F.s("One-way flow fills the pouch behind the knee"), F.a,
F.b([["Stays whole", F.ok("Lump, tightness, or nothing at all")], ["Leaks or bursts", F.s("Fluid runs into the calf: pain and swelling")], ["Presses", F.s("Vein, nerve or rarely the artery is squeezed")]]), F.a,
F.e("Bleeding or tight fluid in the calf can raise the pressure in the muscle compartment")])}
<h3>In children</h3>
<p>The cyst is usually a soft bulge of the joint capsule or a swollen bursa, without disease inside the knee.${r(1)} In one long follow-up of 14 untreated cysts, 8 had gone and 6 had shrunk after a mean of 7 years.${r(16)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
<p>No national guideline for this cyst was found. The advice rests on case series, a few small trials and reviews.</p>
${tbl(["Question", "What the sources say", "What to do here"], [
["Is the knee examination enough?", "Sensitivity 74%, specificity 88%. The ranges are wide" + r(6), "Ultrasound if the lump is not typical, hurts, or the calf is swollen"],
["Does a cyst raise the risk of a clot?", "Older reports worried about it. In 357,703 scans, a cyst was seen in 8.0% with a clot and 9.2% without" + r(9), "A cyst does not cause most clots, but it never excludes one"],
["Inject the cyst or the knee joint?", "In 40 patients the cyst shrank more when the steroid went into the cyst" + r(27) + ". Joint injection also shrank it" + r(28), "Either, by a trained person. Joint injection treats the cause as well"],
["Does drainage last?", "12.7% came back in one series" + r(3) + ". In a series of 9 patients relief faded after about 6 months" + r(26), "Tell patients it may return"],
["Remove the cyst wall at keyhole surgery?", "No recurrence in 186 patients with removal, 10 of 125 without. More complications with removal: 6.5% against 1.6%" + r(7), "A choice for the specialist and the patient"],
["Do children's cysts go away?", "43 of 51 untreated cysts disappeared" + r(15) + ". In another clinic 36 of 46 were still there after about 32 months" + r(18), "Both can be true. They are harmless but can take years"]])}
<h3>A difference from another page</h3>
<p>The page on <a href="#/d/unilateral-leg-swelling">one-sided leg swelling</a> advises early anticoagulant treatment when the scan for a likely clot is delayed. That still holds. But if a ruptured cyst or calf bleeding looks likely, call a senior first. A blood thinner given for a wrong diagnosis has led to compartment syndrome.${r(2, 5)}</p>
` },

{ id: "presentation", title: "Clinical presentation", html: `
${tbl(["Stage", "What the patient says", "What you find"], [
["Quiet cyst", "Nothing, or a lump noticed by chance", "Smooth, soft, not tender, inner side behind the knee"],
["Full cyst", "Tightness behind the knee, worse when straight or after walking", "Tense in full extension, softer at part bend (Foucher sign)" + r(6)],
["Pressing cyst", "Leg swelling, tingling in the foot", "Swollen calf or change in feeling in the sole or foot"],
["Ruptured cyst", "Sudden pain, like water running down the calf", "Warm, swollen calf; the lump may be smaller; bruise below the inner ankle" + r(1)],
["Danger", "Pain that keeps rising", "Hard calf, pain on moving the toes, numb or weak foot"]])}
<h3>Examination in order</h3>
<ol>
<li>Patient stands. Look at both knees from behind, then the calves and ankles.</li>
<li>Patient lies on the front. Feel the lump with the knee straight, then at a slight bend.</li>
<li>Feel for a pulse in the lump. Feel the foot pulses on both sides.</li>
<li>Measure both calves at the same level.</li>
<li>Examine the knee for fluid, heat, range, joint-line pain and stability.</li>
<li>Test feeling and movement of the foot and toes.</li></ol>
<h3>In a child</h3>
<p>Parents usually notice a painless lump. Ask about morning stiffness, limp, fever, bleeding and weight loss. Look at all joints. A limp or a swollen knee is not explained by a simple cyst.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue", "What to do"], [
["<a href=\"#/d/vte-adult\">Deep vein thrombosis</a>", "Whole leg swelling, cancer, surgery, pregnancy, long travel, previous clot", "Wells score and duplex scan. Do not rely on signs"],
["Artery aneurysm behind the knee", "Pulsates, mostly older men, cold foot or blue toes", "Doppler. No needle. Check the other knee and the abdominal aorta" + r(21)],
["<a href=\"#/d/compartment-syndrome-limb\">Compartment syndrome</a>", "Pain out of proportion, pain on toe movement", "Surgeon now"],
["<a href=\"#/d/ssti-adult\">Cellulitis</a>", "Spreading red hot skin, fever, entry point", "Mark the edge, treat"],
["<a href=\"#/d/septic-arthritis-adult\">Infected knee</a>", "Hot knee, cannot move it, fever", "Joint fluid the same day"],
["Calf muscle tear", "Sudden pain while pushing off", "Scan if swelling is large"],
["<a href=\"#/d/soft-tissue-sarcoma\">Soft tissue cancer</a>", "Solid, growing, deep, often painless. Some have been mistaken for a cyst" + r(29), "Scan before any needle or cut; refer"],
["Meniscus cyst or ganglion", "Sits at the joint line or in another place", "Ultrasound or MRI"],
["Aneurysm of the vein", "Soft lump, or lung clot with no clear source", "Duplex scan"],
["<a href=\"#/d/popliteal-artery-entrapment\">Trapped artery</a>", "Young athlete, calf pain on running", "Vascular referral"]])}
<h3>Cyst, clot or aneurysm?</h3>
${tbl(["Feature", "Ruptured cyst", "Leg clot", "Artery aneurysm"], [
["Start", "Sudden, often after bending or standing up", "Hours to days", "Slow, or sudden cold foot"],
["Before this", "Known knee arthritis or lump", "Risk factors for clots", "Artery disease, other aneurysms"],
["Bruise at inner ankle", "May be seen", "Not typical", "Not typical"],
["Pulse in the lump", "No", "No", "Yes, unless it has clotted"],
["Settled by", "Ultrasound", "Duplex scan", "Doppler scan"]])}
<p>The start and history rows are guides only. They overlap too much to decide without a scan.</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What it shows"], [
["Ultrasound of the knee", "Any doubt, pain, or before a needle", "Fluid pouch with a neck between the two tendons; leak into the calf; solid parts; blood flow"],
["Duplex scan of the leg veins", "Any calf swelling or pain", "Clot, and can show the cyst at the same visit" + r(1, 10)],
["D-dimer", "Only when the Wells score is 1 or less", "A normal result helps exclude a clot. A raised result does not prove one. See <a href=\"#/d/d-dimer-interpretation\">D-dimer</a>"],
["Knee X-ray, standing", "Adult with knee pain", "Osteoarthritis, calcium, loose bodies"],
["MRI", "Unclear ultrasound, solid parts, locked knee, planned surgery", "Cause inside the knee, full size of the cyst" + r(1)],
["Joint fluid", "Hot knee, fever, or unknown arthritis", "Cells, Gram stain, culture, crystals; tuberculosis tests if slow and destructive"],
["Blood tests", "Arthritis, infection, or on a blood thinner", "Count, CRP, uric acid, rheumatoid tests, INR"],
["Compartment pressure", "Signs unclear or patient cannot speak", "Diastolic pressure minus compartment pressure below 30 mmHg means higher risk" + r(23)]])}
<h3>How much does ultrasound help?</h3>
<p>In 680 scans for a suspected cyst, 51% showed a cyst, 40% were normal, and 9% showed something else. None was cancer.${r(12)} So a typical soft lump with no warning sign does not need an urgent scan.</p>
<h3>Scan warning signs</h3>
<p>Solid parts, blood flow inside, no neck between the tendons, or a place away from the inner side. These do not fit a Baker cyst. Ask for MRI and a specialist before any needle.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Group", "Findings", "Where and when"], [
["Green", "Soft typical lump, no pain, normal calf", "Explain. Routine review"],
["Yellow", "Pain, stiffness, tightness, knee fluid", "Outpatient scan and knee treatment"],
["Orange", "Swollen or sore calf", "Scan the same day; if not possible follow the clot page"],
["Red", "Rising pain with a tight calf, cold or numb foot, pulsating lump with foot changes, hot knee with fever, breathlessness", "Emergency referral now"]])}
<div class="calc" data-calc="bakercystcalc"></div>
${box("red", "Call the surgeon now", `<ul>
<li>Pain out of proportion, or pain on moving the toes.</li>
<li>New numbness or weakness of the foot.</li>
<li>Cold, pale or pulseless foot.</li>
<li>Calf swelling that grows in a person on a blood thinner.</li></ul>
<p>In a woman of 64 on warfarin, a ruptured cyst caused compartment syndrome although the pulses could still be felt.${r(5)}</p>`)}
<p>In a hospital group of 1364 patients, blood vessel problems were found in about 10%. They were more common with cysts larger than 40 mm, rheumatoid arthritis, vein disease, blood thinners and age above 65.${r(11)} That score has not been tested elsewhere, so use it only as a reminder.</p>
` },

{ id: "manage", title: "Management", html: `
<h3>Adult with a whole cyst</h3>
${tbl(["Step", "Time", "What"], [
["1. Exclude danger", "First visit", "Clot, aneurysm, infection, solid lump"],
["2. Explain", "First visit", "No symptoms: no treatment" + r(2)],
["3. Treat the knee", "From day 1", "Exercise, weight loss if heavy, pain relief, arthritis or crystal treatment. See <a href=\"#/d/knee-pain-adult\">knee pain</a>"],
["4. Review", "About 6 weeks", "If still troublesome, send for drainage or joint injection"],
["5. Drainage and steroid", "Planned", "Ultrasound guided, sterile, by a trained person"],
["6. Surgery", "After failure, or locked knee", "Keyhole treatment of the knee, with or without removing the wall" + r(7, 8)]])}
<h3>How drainage was done in the study with long follow-up</h3>
<ol>
<li>Confirm with Doppler that it is a cyst and where the artery, vein and nerve lie.</li>
<li>Check for infection, INR or blood thinner, and allergy.</li>
<li>Clean and drape. Numb the skin.</li>
<li>Pass an 18-gauge spinal needle under ultrasound and draw out the fluid. Send it if it is cloudy, bloody or unexpected.</li>
<li>Puncture the inner walls at least six times so the fluid cannot collect as easily.</li>
<li>Inject triamcinolone 40 mg with a little local anaesthetic.</li>
<li>Compression bandage for 2 weeks, if the foot pulses are good.</li></ol>
<p>Of 48 cysts treated this way, 12.7% came back. The pain and function score fell from about 49 to 17, and no complication was reported.${r(3)} There was no untreated group to compare.</p>
<h3>Ruptured cyst</h3>
${tbl(["Step", "Time", "What"], [
["1. Scan for a clot", "Same day", "Duplex. If it shows a clot, treat the clot; ask a senior about bleeding in the calf"],
["2. Look for compartment syndrome", "At once, then again in hours", "Hourly checks if pain is strong or the calf is tight" + r(23)],
["3. Simple care", "First days", "Rest, ice, raise the leg, light compression if pulses are good, pain relief" + r(1)],
["4. Movement", "When pain allows", "Ankle and knee movement, walk early"],
["5. Review", "24–48 hours, then 1–2 weeks", "Calf size, foot feeling, second scan if worse"],
["6. Expect", "4–12 weeks", "Most settle" + r(1)]])}
<p>Drainage with triamcinolone has also been used after rupture. In 42 patients, calf fluid had gone in 83% at one week and 98% at 12 weeks. But 90.5% needed a second drainage at one week.${r(4)}</p>
<h3>Compartment syndrome</h3>
<p>Open every dressing down to the skin and check again within 30 minutes. If it is clear, or not better, the surgeon opens the compartments at once.${r(23)} Stop the next dose of any blood thinner and ask a senior about reversal. Do not wait for loss of pulses.</p>
<h3>Child</h3>
<ol>
<li>Confirm with one ultrasound.</li>
<li>Look for arthritis, loose joints and a bleeding disorder. Refer if the knee is swollen or the child limps.</li>
<li>Reassure. Normal play is allowed.</li>
<li>Review once a year or if it changes. This interval is practical advice.</li>
<li>No routine needle and no routine operation. Ask a children's surgeon only if it is very large, painful or unclear.</li></ol>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "Most and warnings"], [
["Triamcinolone acetonide 40 mg/mL (Bhutan list: referral hospitals, and district hospitals with an orthopaedic surgeon)", "40 mg (1 mL) once into the cyst or the knee" + r(3, 4, 27, 28) + ". The label starts large joints at 5–15 mg and goes up to 40 mg" + r(20), "Not for a simple cyst. For arthritis only by a specialist", "40 mg for one large joint; 80 mg in total at one visit" + r(20) + ". Never into a vein. Not if infection is possible" + r(20)],
["Lidocaine 1% plain (10 mg/mL) for the skin", "Smallest volume that numbs the skin", "Smallest volume that numbs the skin", "3 mg/kg, never above 200 mg, at every age. 50 kg: 150 mg = 15 mL of 1% or 7.5 mL of 2%. The Bhutan 2025 list has plain 2%, not 1%" + r(25) + ". See <a href=\"#/d/local-anaesthetic-toxicity\">toxicity</a>"],
[dr("paracetamol"), "500 mg–1 g by mouth every 4–6 hours" + r(24), "10–15 mg/kg every 6 hours" + r(24), "Adult: 1 g a dose, 4 g a day; 2 g a day in liver disease" + r(24) + ". Child: 15 mg/kg a dose and 60 mg/kg a day, never above the adult ceiling"],
[dr("ibuprofen"), "200–400 mg by mouth every 6–8 hours with food" + r(24), "3 months or older: 5–10 mg/kg every 6–8 hours" + r(24), "400 mg a dose. 2.4 g a day" + r(24) + "; child 40 mg/kg a day within that. Not with blood thinners, kidney disease, ulcer or late pregnancy"]])}
<h3>Worked sums</h3>
<ul>
<li>Child 20 kg, paracetamol: 200–300 mg a dose, at most 4 doses a day (1200 mg).</li>
<li>Child 20 kg, ibuprofen: 100–200 mg a dose, at most 800 mg a day.</li>
<li>Adult 45 kg, plain lidocaine: 45 × 3 = 135 mg = 13.5 mL of 1% or 6.7 mL of 2%.</li></ul>
<h3>Steroid injection: what to warn about</h3>
<ul>
<li>Pain can flare for a day or two. Sugar can rise in diabetes.${r(20)}</li>
<li>Infection is rare but serious. Return at once for fever or a hot knee.</li>
<li>Skin can thin or lose colour if the steroid leaks outside.${r(20)}</li>
<li>An injection into a joint can damage joint tissue.${r(20)} No safe number for this cyst was found.</li></ul>
<p>The 2 mL mixture used in the long follow-up study held 1 mL of triamcinolone 40 mg/mL, 0.5 mL of 1% lidocaine and 0.5 mL of 0.5% bupivacaine.${r(3)} That is only 5 mg of lidocaine and 2.5 mg of bupivacaine. The summary of the same paper gives another mixture (2 mL of 0.5% bupivacaine, 10 mg), so follow your own hospital's method. Count the skin lidocaine in the total.</p>
${box("amber", "Blood thinners", `<p>Do not start a treatment dose only because the calf is swollen and a cyst is known. Score the risk, scan, and follow <a href="#/d/vte-adult">the clot page</a> for medicines and doses. In a patient already on ${dr("warfarin")}, check the INR.</p>`)}
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Children", "Usually no knee disease. Look for arthritis and very loose joints" + r(19) + ". Wait"],
["Boy with a bleeding disorder", "Think of blood in the joint. No needle without factor cover. See <a href=\"#/d/haemophilia-vwd\">haemophilia</a>"],
["Pregnancy", "Calf swelling is a clot until the scan says no. See <a href=\"#/d/vte-pregnancy\">clots in pregnancy</a>. Avoid ibuprofen late in pregnancy"],
["Rheumatoid arthritis", "Larger cysts, more ruptures and vessel problems" + r(11) + ". Better disease control shrinks them. See <a href=\"#/d/ra-adult\">rheumatoid arthritis</a>"],
["On a blood thinner", "Higher risk of bleeding into the cyst or calf" + r(5, 11) + ". Review early. No elective needle before the dose is discussed"],
["Older adult", "Check foot pulses before compression. Use paracetamol before ibuprofen"],
["Diabetes", "Sugar rises after a steroid. Plan extra checks for a week"],
["After knee replacement", "A new cyst may mean wear or infection of the joint. Call the orthopaedic team first"]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>A shopkeeper with a swollen calf</h3>
<p>A 61-year-old woman stands up from a low stool and feels a sharp pain in the left calf. By evening the calf is swollen and warm. She has had knee pain for years. There is no cancer, surgery or long travel. The left calf is 3.5 cm larger than the right.</p>
<p><b>What is the first worry?</b> A leg clot. Her calf is tender and more than 3 cm larger, which raises her Wells score. Another likely cause takes points away. The score cannot settle it, so she needs a duplex scan.</p>
<p><b>What else must be checked now?</b> Foot pulses, feeling, toe movement, and pain when the toes are moved. All are normal. There is a faint bruise under the inner ankle.</p>
<p><b>Scan.</b> The veins are open. There is a collapsed pouch behind the knee and fluid between the calf muscles. This is a ruptured cyst.</p>
<p><b>Plan.</b> Rest, ice, leg raised, paracetamol, and a light bandage. No blood thinner. She is told to come back at once if pain rises or the foot goes numb. She is seen the next day, and again after two weeks. Her knee arthritis is then treated.</p>
<h3>Short scenarios</h3>
${tbl(["Situation", "Best next step"], [
["Boy of 6 with a painless lump, normal knee", "One ultrasound, reassure, yearly look"],
["Girl of 5 with a lump, limp and morning stiffness", "Think of arthritis. Examine all joints, blood tests, refer. See <a href=\"#/d/jia-child\">childhood arthritis</a>"],
["Man of 70, lump pulsates, toes are blue", "No needle. Doppler and vascular surgeon now"],
["On warfarin, known cyst, calf very tight", "INR, hold the next dose, surgeon at once"],
["Lump is hard, grows over 2 months", "Scan and MRI before any biopsy"],
["Scan for a clot negative, D-dimer high, still swollen", "Repeat the scan in 6–8 days, as on the leg swelling page"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "What to know"], [
["Rupture or leak", "Uncommon. Most settle in 4–12 weeks without a procedure" + r(1)],
["Leg clot", "Can be present with a cyst: 7 of 95 in one series" + r(10)],
["Compartment syndrome", "Rare; about ten earlier cases in a 2019 review" + r(5) + ". Blood thinners add risk"],
["Nerve or vein pressure", "Tingling in the foot, swelling. In one series 6 cysts pressed on a vein" + r(10)],
["Bleeding into the cyst", "Mostly with a blood thinner or injury"],
["Infection", "Rare. Includes tuberculosis" + r(30)],
["Return after simple open removal", "Up to 63%" + r(7)],
["Return after keyhole treatment", "0–8%" + r(7)]])}
<p>In children the outlook is very good. In one study 85% of 20 knees had a smaller or absent cyst after an average of 53 months.${r(17)}</p>
<h3>If it turns out to be an artery aneurysm</h3>
<p>The danger is clotting and loss of the leg. Up to 24% of people with a silent aneurysm get symptoms within 1–2 years.${r(22)} Repair is advised from 20 mm.${r(21, 22)} In those who come with a suddenly blocked leg, early amputation was about 14%.${r(22)}</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<ul>
<li><b>Ruptured cyst:</b> 24–48 hours, then 1–2 weeks, then 6 weeks.</li>
<li><b>After injection:</b> about 2 weeks for infection or bruising, then 3 months for the knee.</li>
<li><b>Troublesome cyst without a procedure:</b> about 6 weeks.</li>
<li><b>Child:</b> once a year, or sooner if it changes.</li></ul>
<p>These times are practical advice. No source sets them.</p>
<h3>What to tell the patient</h3>
<ul>
<li>It is a pouch of joint fluid. It is not cancer and does not turn into cancer.</li>
<li>The lump is the result. The knee is the cause. Strong thigh muscles help.</li>
<li>Avoid deep squatting for a while if it hurts.</li>
<li>Do not let anyone massage hard, cut or drain it outside a hospital.</li>
<li>Come back the same day for a swollen calf, rising pain, numb or cold foot, fever, or trouble breathing.</li></ul>
<h3>For parents</h3>
<p>The lump may stay for years and still be harmless. Your child can run and play. Return for a limp, a swollen joint, fever, or a lump that becomes hard.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Lump behind the knee", [
F.s("Examine knee straight and bent; feel for a pulse"), F.a,
F.d("Pulse, cold foot, fever, tight calf or breathlessness?"), F.a,
F.b([["Yes", F.e("Emergency path: surgeon, Doppler, joint fluid or clot care")], ["No", F.d("Calf swollen or sore?")]]), F.a,
F.b([["Yes", F.s("Wells score and duplex scan the same day")], ["No", F.d("Typical soft lump at the inner side?")]]), F.a,
F.b([["No", F.e("Scan soon; no needle first")], ["Yes, child", F.ok("One scan, check joints, wait")], ["Yes, adult", F.s("Find and treat the knee problem")]]), F.a,
F.d("Adult still troubled after about 6 weeks?"), F.a,
F.b([["Yes", F.s("Guided drainage with steroid, then surgeon if it fails")], ["No", F.ok("Routine review")]])])}
${F.chart("Sudden calf pain in a person with a known cyst", [
F.d("Pain out of proportion, or pain on toe movement?"), F.a,
F.b([["Yes", F.e("Open dressings, surgeon now")], ["No", F.s("Duplex scan of the leg veins")]]), F.a,
F.b([["Clot", F.s("Treat the clot; ask a senior if the calf also holds blood")], ["No clot, fluid in calf", F.ok("Ruptured cyst: rest, ice, raise, review in 24–48 hours")], ["No scan today", F.s("Call a senior; weigh clot risk against bleeding")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Better"], [
["\"There is a cyst, so it is not a clot\"", "Scan the veins as well" + r(10)],
["Blood thinner for weeks without a scan", "Scan first where possible; a ruptured cyst can bleed" + r(2, 5)],
["Needle into a pulsating lump", "Doppler first"],
["Trusting good foot pulses", "Compartment syndrome can exist with normal pulses" + r(5)],
["Draining the cyst and ignoring the knee", "It fills again"],
["Operating on a child early", "Most shrink without treatment" + r(15, 16, 17)],
["Calling every lump behind the knee a Baker cyst", "9% of scans showed something else" + r(12)],
["Steroid into a hot knee", "Take fluid and exclude infection first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Between which two tendons does a Baker cyst lie?", "Between the semimembranosus and the inner (medial) head of the gastrocnemius.")}
${qa("Student", "What is the Foucher sign?", "The lump is tense when the knee is straight and becomes softer when it is bent.")}
${qa("Student", "What is the main difference between a cyst in an adult and in a child?", "In an adult there is usually disease inside the knee. In a child there usually is not, and it tends to shrink alone.")}
${qa("Intern/MO", "A man with a known cyst has sudden calf swelling. What is the first test?", "A duplex scan of the leg veins. A cyst and a clot can be present together, and signs cannot separate them.")}
${qa("Intern/MO", "Which findings in a ruptured cyst need a surgeon now?", "Pain out of proportion, pain on moving the toes, a tight calf, numbness or weakness, or a cold foot. Good pulses do not exclude compartment syndrome.")}
${qa("Intern/MO", "What is the most plain lidocaine for a 45 kg adult?", "3 mg/kg = 135 mg, which is 13.5 mL of 1% or 6.7 mL of 2%. The ceiling is 200 mg at any weight.")}
${qa("Specialist", "What did the meta-analysis of keyhole surgery show about removing the cyst wall?", "No recurrence in 186 patients with removal and 10 in 125 without. Complications were higher with removal, 6.5% against 1.6%.")}
${qa("Specialist", "How good is the evidence for drainage with steroid?", "Mostly small series without a control group, plus a few small trials. Relief is common, but it can fade by about six months, and the knee disease decides the long-term result.")}
${qa("Specialist", "What size of artery aneurysm behind the knee should be repaired?", "20 mm or more is the usual guide. Clot inside, emboli or poor run-off can justify repair at a smaller size. Screen the other knee and the aorta.")}
${qa("Viva", "Why is a wrong diagnosis of clot dangerous in a ruptured cyst?", "A blood thinner can cause bleeding into the calf and compartment syndrome. So scan early and get senior advice if the scan is delayed.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Zmerly H, et al. Ruptured Baker's cyst demystified. Cureus 2026;18:e101686. <a href="https://doi.org/10.7759/cureus.101686" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Nanduri A, et al. Baker's cyst. Cureus 2021;13:e20403. <a href="https://doi.org/10.7759/cureus.20403" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Smith MK, et al. Treatment of popliteal (Baker) cysts with ultrasound-guided aspiration, fenestration, and injection. Sports Health 2015;7:409–14. <a href="https://doi.org/10.1177/1941738115585520" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Mortada M, Amer YA, Zaghlol RS. Efficacy and safety of musculoskeletal ultrasound guided aspiration and intra-lesional corticosteroids injection of ruptured Baker's cyst. Clin Med Insights Arthritis Musculoskelet Disord 2020;13. <a href="https://doi.org/10.1177/1179544120967383" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Erkus S, et al. Compartment syndrome secondary to Baker's cyst rupture. Int J Crit Illn Inj Sci 2019;9:82–6. <a href="https://doi.org/10.4103/ijciis.ijciis_84_18" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Tang L, et al. Diagnostic accuracy of physical examination for popliteal cysts: a meta-analysis. Front Med 2026;13:1797462. <a href="https://doi.org/10.3389/fmed.2026.1797462" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Han JH, et al. Arthroscopic treatment of popliteal cysts with and without cystectomy. Knee Surg Relat Res 2019;31:103–12. <a href="https://doi.org/10.5792/ksrr.18.068" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Van Nest DS, et al. Popliteal cysts: a systematic review of nonoperative and operative treatment. JBJS Rev 2020;8:e0139. <a href="https://doi.org/10.2106/jbjs.rvw.19.00139" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Daniels P, et al. Popliteal cysts are not a risk factor for lower extremity deep vein thrombosis. J Thromb Thrombolysis 2022;54:492–9. <a href="https://doi.org/10.1007/s11239-022-02685-7" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Langsfeld M, et al. Baker's cysts mimicking the symptoms of deep vein thrombosis. J Vasc Surg 1997;25:658–62. <a href="https://doi.org/10.1016/s0741-5214(97)70292-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Nikolić D, et al. Development and internal validation of a clinical nomogram for predicting vascular complications in patients with Baker's cysts. Phlebology 2026. <a href="https://doi.org/10.1177/02683555261452410" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Charnock M, Kinsella M, Chopra A. Ultrasound for suspected Baker's cyst: a test of limited clinical value? Ultrasound 2024;32:36–42. <a href="https://doi.org/10.1177/1742271x231183356" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Seil R, et al. Prevalence of popliteal cysts in children. Arch Orthop Trauma Surg 1999;119:73–5. <a href="https://doi.org/10.1007/s004020050358" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">De Maeseneer M, et al. Popliteal cysts in children: prevalence, appearance and associated findings at MR imaging. Pediatr Radiol 1999;29:605–9. <a href="https://doi.org/10.1007/s002470050659" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">De Greef I, Molenaers G, Fabry G. Popliteal cysts in children: a retrospective study of 62 cases. Acta Orthop Belg 1998;64:180–3.</li>
<li id="ref-16">Van Rhijn LW, Jansen EJ, Pruijs HE. Long-term follow-up of conservatively treated popliteal cysts in children. J Pediatr Orthop B 2000;9:62–4. <a href="https://doi.org/10.1097/01202412-200001000-00015" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Akagi R, et al. Natural history of popliteal cysts in the pediatric population. J Pediatr Orthop 2013;33:262–8. <a href="https://doi.org/10.1097/bpo.0b013e318281e9bf" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Harcke HT, Niedzielski A, Thacker MM. Popliteal cysts in children: another look. J Pediatr Orthop B 2016;25:539–42. <a href="https://doi.org/10.1097/bpb.0000000000000272" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Neubauer H, et al. Popliteal cysts in paediatric patients. Arthritis 2011:751593. <a href="https://doi.org/10.1155/2011/751593" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Triamcinolone acetonide 40 mg/mL and 10 mg/mL injection, United States labels. DailyMed, 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=069e145d-7992-4f56-9fcb-20782ecc2d53" target="_blank" rel="noopener">40 mg/mL</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=653ec195-0966-478d-be47-6b1ff158e111" target="_blank" rel="noopener">10 mg/mL</a></li>
<li id="ref-21">Farber A, et al. Society for Vascular Surgery clinical practice guidelines on popliteal artery aneurysms. J Vasc Surg 2022;75:109S–20S. <a href="https://doi.org/10.1016/j.jvs.2021.04.040" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Bertagna G, et al. Contemporary management of popliteal artery aneurysms. Medicina 2025;61:2026. <a href="https://doi.org/10.3390/medicina61112026" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">British Orthopaedic Association. Standard on compartment syndrome of the limbs, updated 2025. <a href="https://www.boa.ac.uk/resource/boast-10-pdf.html" target="_blank" rel="noopener">page</a></li>
<li id="ref-24">WHO. AWaRe antibiotic book, 2022, infographics annex (pain and fever medicine doses). <a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noopener">page</a></li>
<li id="ref-25">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-26">Stroiescu AE, et al. Management of symptomatic Baker's cysts with ultrasound and fluoroscopic-guided aspiration followed by therapeutic injection with Depomedrone and bupivacaine. Ulster Med J 2023;92:24–8. <a href="https://europepmc.org/article/PMC/PMC9899033" target="_blank" rel="noopener">full text</a></li>
<li id="ref-27">Bandinelli F, et al. Ultrasound follow-up of Baker's cysts injection with steroids in knee osteoarthritis. Clin Rheumatol 2012;31:727–31. <a href="https://doi.org/10.1007/s10067-011-1909-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">Acebes JC, et al. Ultrasonographic assessment of Baker's cysts after intra-articular corticosteroid injection in knee osteoarthritis. J Clin Ultrasound 2006;34:113–7. <a href="https://doi.org/10.1002/jcu.20210" target="_blank" rel="noopener">doi</a></li>
<li id="ref-29">Arumilli BR, et al. Painful swollen leg: think beyond deep vein thrombosis or Baker's cyst. World J Surg Oncol 2008;6:6. <a href="https://doi.org/10.1186/1477-7819-6-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-30">Al Mahmood MR, Mehedi ABM. Ruptured tubercular Baker's cyst: a case report. Case Rep Rheumatol 2025. <a href="https://doi.org/10.1155/crrh/8840886" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["References 1 and 3", "<span class='pass'>Read in full</span>", "Review of ruptured cysts; drainage study"],
["References 2, 4–7, 20, 22–24, 26", "<span class='pass'>Main parts read</span>", "Small studies, label, standard and WHO book"],
["References 8–19, 21, 27–30", "<span class='flag'>Summary only</span>", "Full text not open. The vascular guideline itself was not read; its size limit is repeated in reference 22"],
["Triamcinolone 40 mg", "<span class='pass'>Checked</span>", "Four cyst studies used 40 mg, and it is the adult ceiling for a large joint on the label"],
["Lidocaine plain 3 mg/kg, 200 mg", "<span class='flag'>App safety limit</span>", "As on the local anaesthetic page. The United States label allows more for adults (4.5 mg/kg, 300 mg)"],
["Paracetamol and ibuprofen", "<span class='pass'>Checked</span>", "WHO book. The Bhutan guideline gives children paracetamol 15 mg/kg and ibuprofen 7.5–10 mg/kg a dose, three times a day, in its migraine section. The child daily totals are our own sums"],
["Share of knees cured by surgery", "<span class='flag'>Weak evidence</span>", "Case series, no large trial"],
["Triage groups and review times", "<span class='flag'>Practical advice</span>", "No guideline found"],
["Bhutan figures", "<span class='flag'>Not available</span>", "None found"]], "qc")}
` }
]
});
