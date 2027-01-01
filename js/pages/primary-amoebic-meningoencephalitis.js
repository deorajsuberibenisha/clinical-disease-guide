/* Primary amoebic meningoencephalitis (Naegleria fowleri), all ages. Batch 467, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "primary-amoebic-meningoencephalitis",
title: "Primary Amoebic Meningoencephalitis (Naegleria fowleri)",
subtitle: "Looks like bacterial meningitis; ask about warm water in the nose",
age: "All ages", specs: ["id", "neuro", "emerg", "medicine", "paeds"],
keywords: ["primary amoebic meningoencephalitis", "primary amebic meningoencephalitis", "PAM", "Naegleria fowleri", "Naegleria", "brain-eating amoeba", "brain eating amoeba", "amoebic meningitis", "amoebic encephalitis Kerala", "swimming meningitis", "hot spring meningitis", "nasal rinsing infection", "jala neti infection", "neti pot", "free-living amoeba", "miltefosine", "amphotericin B", "CSF wet mount", "Acanthamoeba", "granulomatous amoebic encephalitis"],
related: ["meningitis-adult","meningitis-child","viral-encephalitis","japanese-encephalitis","tb-meningitis","brain-abscess","raised-icp-adult","icp-child","coma-adult","statusep-child","amoebiasis","kala-azar"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A rare infection that kills in days. A germ from warm fresh water goes up the nose, along the smell nerve and into the brain. It looks exactly like bacterial meningitis: fever, headache, vomiting, stiff neck, cloudy fluid full of neutrophils. The Gram stain shows no bacteria. The one question that changes everything is: <b>did water go up the nose in the last two weeks?</b></p>
<div class="glance">
<div><h4>Suspect</h4><p>Meningitis picture, no bacteria seen, and swimming, diving, hot spring, well water or nose rinsing 1–12 days before the illness.${r(2)}</p></div>
<div><h4>Test now</h4><p>Ask the laboratory for a <b>wet mount of fresh, warm spinal fluid within 30 minutes</b>. Do not chill it. Look for moving amoebae.${r(3, 10)}</p></div>
<div><h4>Treat on suspicion</h4><p>Bacterial meningitis drugs first, then add amoeba drugs without waiting for PCR.</p></div>
<div><h4>Core drugs</h4><ul><li>${P("kala-azar", "Amphotericin B")} IV</li><li>${dr("azithromycin")}</li><li>${dr("rifampicin")}</li><li>Posaconazole or ${dr("fluconazole")}</li><li>Miltefosine by mouth</li><li>${dr("dexamethasone")}</li></ul><p>${r(1)}</p></div>
<div><h4>Brain swelling</h4><p>This is what usually kills. Treat pressure as hard as in a severe head injury.${r(2, 15)}</p></div>
<div><h4>Never</h4><p>More than <b>1.5 mg/kg a day</b> of conventional amphotericin B: heart arrest.${r(4)}</p></div>
<div><h4>Not catching</h4><p>It does not pass between people and not by drinking the water.${r(2)}</p></div>
</div>
${box("red", "Same hour", `<ul><li>${dr("ceftriaxone")} and ${dr("dexamethasone")} go in first, as on the ${P("meningitis-adult", "adult")} and ${P("meningitis-child", "child")} meningitis pages. Most people with this picture have bacterial meningitis.</li><li>Phone an infectious disease doctor and the pharmacy at the referral hospital. Some of these drugs must be found.</li><li>US CDC gives doctors advice day and night: +1 770 488 7100.${r(1)}</li></ul>`)}
${box("bt", "Bhutan note", `<p>No Bhutan case was found in the sources read, and the STG does not mention this disease. But hot springs, warm southern rivers and travel to India put people at some risk. The Bhutan 2025 medicines list has <b>liposomal</b> amphotericin B at referral hospitals only. Conventional amphotericin B, miltefosine and posaconazole are <b>not in the list</b>.${r(6)} The STG does name miltefosine and amphotericin for visceral leishmaniasis,${r(7)} so ask the national leishmaniasis programme.</p>`)}
` },

{ id: "overview", title: "What it is and who gets it", html: `
<p><i>Naegleria fowleri</i> is a single-cell animal that lives in warm fresh water and soil and eats bacteria. It likes heat: it grows well at 30–46 °C.${r(8)} It does not live in sea water.${r(2)}</p>
<h3>How it gets in</h3>
<ul>
<li>Jumping, diving or playing in warm lakes, rivers, canals, ponds and hot springs.</li>
<li>Rinsing the nose with tap or well water: jala neti, sinus rinses, washing before prayer.</li>
<li>Pools and tanks with too little chlorine. Babies bathed in well water.${r(14)}</li>
<li>Not by drinking, not from another person.${r(2)}</li></ul>
<h3>Where and how often</h3>
${tbl(["Place", "What was found"], [
["World", "381 cases recorded from 1965 to 2018; 92% died" + r(12)],
["United States", "180 cases from 1937 to 2025. Four lived" + r(2)],
["Karachi, Pakistan", "39 patients at one hospital from 2010 to 2021. 85% male, middle age 34, nearly all between May and September. Few had swum: washing the nose with tap water was the likely route" + r(9) + " 19 cases in 2014–2015 alone had no swimming" + r(11)],
["India, published reports", "24 patients from 1998 to 2025. Two in three had water contact" + r(13)],
["Kerala, 2025", "A large outbreak of amoebic brain infection. See the next box"]])}
${box("amber", "Kerala: the reports do not agree", `<ul>
<li>One 2026 paper counts 200 laboratory-confirmed <i>Naegleria</i> cases in six districts, with 45.5% dying among those with a known result.${r(16)}</li>
<li>Two other Indian groups say most cases proved by PCR were a different amoeba, <i>Acanthamoeba</i>.${r(8, 17)} In one Kozhikode series of 12 patients all had amoebae on the wet mount, 5 were <i>Acanthamoeba</i> by PCR, 7 were PCR-negative and none was <i>Naegleria</i>.${r(10)}</li>
<li>So the better survival may partly reflect a different germ. Do not promise a family 50% for true PAM.</li>
<li>What is safe to take from it: look at fresh fluid early, treat early, give several drugs together.</li></ul>`)}
` },

{ id: "patho", title: "How it does harm", html: `
${F.chart("From water to brain", [
F.s("Warm fresh water is forced up the nose"), F.a,
F.s("Amoebae stick to the lining at the roof of the nose"), F.a,
F.s("They crawl along the smell nerves through the bone into the front of the brain"), F.a,
F.b([["Amoebae", F.s("Eat and dissolve brain tissue")], ["The body's answer", F.s("Huge numbers of neutrophils, bleeding, swelling")]]), F.a,
F.e("Pressure rises, the brain shifts, breathing stops")])}
<ul>
<li>Illness starts about 5 days after exposure (range 1 to 12). Death comes about 5 days after the first symptom (range 1 to 18).${r(2)}</li>
<li>That leaves a window of a day or two. Survivors in reports were mostly treated within 24–48 hours.${r(12)}</li>
<li>The form in the fluid moves and has no hard shell. Cysts are not seen in human tissue.${r(10)}</li></ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Question", "Positions", "What this page does"], [
["Amphotericin B: which form?", "CDC prefers the old conventional form. Liposomal needed ten times the amount to stop the amoeba in the test tube and did worse in mice. Bhutan lists only liposomal.", "Ask for conventional at once. If only liposomal is on the shelf, do not wait with nothing: give it on specialist advice while you search."],
["Amphotericin dose", "CDC: 1.5 mg/kg per <b>day</b>, split in two. A Karachi paper prints 1.5 mg/kg <b>every 12 hours</b>, which is double.", "CDC dose. The US label says never above 1.5 mg/kg a day because hearts have stopped."],
["Posaconazole or fluconazole?", "CDC now prefers posaconazole (stronger in the laboratory). Most survivors had fluconazole.", "Posaconazole if it can be found today; otherwise fluconazole today."],
["Drug into the spine", "CDC lists it. The India and Kerala reports read here do not describe it as routine.", "Only by a team used to doing it, never at a district hospital."],
["Steroid", "CDC includes 4 days of dexamethasone. All five North American survivors had it.", "Give it. It is the same dose as for bacterial meningitis."],
["Child under 18 in Kerala", "One hospital used co-trimoxazole in place of amphotericin in two children.", "For <i>Naegleria</i>, keep amphotericin. Co-trimoxazole may fit <i>Acanthamoeba</i>; specialist choice."]])}
<p>Sources: ${r(1, 4, 6, 9, 10, 18)}. India's national alert and the Kerala state protocol could not be opened, so their exact doses are not quoted.</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["Stage", "What you see"], [
["Day 1–2", "Bad frontal headache, fever, nausea, vomiting. Seems like flu, sinusitis or migraine"],
["Day 2–4", "Stiff neck, light hurts, confusion, sleepy, odd behaviour"],
["Day 3–6", "Fits, squint or other nerve palsies, coma, one large pupil, stiff posture"],
["Sometimes", "Change of smell or taste early on. Uncommon, but ask" + r(2)]])}
<h3>How often, in 39 Karachi patients</h3>
<p>Fever 95%, headache 72%, vomiting 69%, fits 26%. Half stayed in hospital 2 days or less, most because they died.${r(9)}</p>
<h3>Questions to ask in every meningitis, all year round</h3>
<ol>
<li>In the last 2 weeks, did you swim, dive, fall into water, or visit a hot spring?</li>
<li>Do you rinse your nose? With what water? Was it boiled?</li>
<li>Where does your water at home come from: tap, tank, well?</li>
<li>Any travel to Kerala, Karachi or another warm place?</li>
<li>Was a baby bathed in well or spring water?</li></ol>
<p>No history of water does not rule it out. The one Karachi survivor had none.${r(9)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Illness", "How it differs", "What to do"], [
["Bacterial meningitis", "Same fluid. Bacteria on Gram stain or culture; rash in meningococcal disease", "Treat as this first, always: " + P("meningitis-adult", "adult") + ", " + P("meningitis-child", "child")],
["Meningitis already given antibiotics", "Gram stain empty, patient improving", "If not better at 24–48 hours, think of amoeba and TB"],
["Herpes or Japanese encephalitis", "Lymphocytes, sugar usually normal, odd behaviour", P("viral-encephalitis", "aciclovir now") + "; " + P("japanese-encephalitis", "JE")],
["TB meningitis", "Weeks, not days; lymphocytes; very high protein", P("tb-meningitis", "TB meningitis")],
["Brain abscess or pus under the skull", "One-sided weakness, ear or sinus disease", "CT before spinal tap: " + P("brain-abscess", "brain abscess")],
["<i>Acanthamoeba</i> brain infection", "Often slower, over weeks. Skin sores or weak immunity in some, but in India many were healthy" + r(17), "Wet mount, PCR, scan for lumps. Different drugs"],
["Cerebral malaria, scrub typhus, leptospirosis", "Fever area, rash, black scab, yellow eyes", "Blood film, rapid tests, doxycycline"],
["Bleed around the brain", "Worst headache in seconds, no fever at first", "CT"]])}
<p>Gut amoebiasis is a different germ. ${P("amoebiasis", "Metronidazole")} is not a treatment for this illness.</p>
` },

{ id: "invest", title: "Tests", html: `
<h3>Spinal tap</h3>
<p>Do it early if safe. Scan first, and start drugs before the scan, if there is coma, a fit, one-sided weakness, a big pupil or swollen optic discs. In this illness pressure is often very high: measure it and take only what you need.</p>
${tbl(["Fluid test", "Usual result"], [
["Look", "Cloudy, sometimes blood-stained"],
["White cells", "High, mostly neutrophils. Karachi: middle value 3000 per mm³ (half lay between 1350 and 7500), 80% neutrophils" + r(9)],
["Sugar", "Low. Middle value 14 mg/dL (0.8 mmol/L)" + r(9)],
["Protein", "High. Middle value 344 mg/dL (3.4 g/L)" + r(9)],
["Gram stain", "No bacteria. Heating the slide can destroy the amoebae, so a clean Gram stain is a clue, not comfort" + r(3)]])}
${box("green", "Wet mount: how to do it", `<ol>
<li>Tell the technician before you start. Carry the tube in your hand, not on ice.</li>
<li>Look within 30 minutes of taking the fluid.${r(10)} Do not freeze or chill this drop (bench advice).</li>
<li>One drop on a clean slide, cover slip, low light, 40× lens. A gently warmed slide helps them move (bench advice).</li>
<li>Look for cells of 10–25 µm with a big round dot in the centre, that <b>crawl steadily</b>.${r(10)} White cells also creep, but slowly, and have a split nucleus.</li>
<li>Film it with a phone and send it to the referral laboratory.</li>
<li>Giemsa or Wright stain on a second, air-dried slide.${r(3)}</li></ol>`)}
<ul>
<li><b>How good is it?</b> Positive in 27 of 39 (69%) in Karachi${r(9)} and in 96% of Indian reports.${r(13)} A negative slide does not rule it out. Repeat it.</li>
<li><b>PCR</b> proves the species.${r(3)} Keep part of the fluid for it. After the wet mount, the Kerala team held this part at 4–8 °C and sent it on ice packs.${r(10)} In Kerala it took 10–14 days to come back from Chandigarh,${r(10)} so never wait for it. Ask the Royal Centre for Disease Control where to send it.</li>
<li><b>CT or MRI</b> may be normal early. Later: swelling, blocked fluid, dead or bleeding areas at the front.</li>
<li><b>Blood:</b> cultures, glucose, CBC, creatinine, potassium, magnesium, liver tests, malaria film, HIV. Pregnancy test before miltefosine.</li></ul>
` },

{ id: "staging", title: "How sure, how sick, and the first doses", html: `
${tbl(["Level", "Facts", "Action"], [
["Possible", "Neutrophil meningitis, no bacteria on Gram stain, no water story", "Meningitis drugs; wet mount; ask again about water"],
["Likely", "As above plus water up the nose in the last 2 weeks, or worse after 24–48 hours of ceftriaxone", "Start amoeba drugs now; transfer"],
["Near certain", "Moving amoebae in fresh fluid", "Full set of drugs; PCR for species; intensive care"],
["Proved", "PCR or antigen stain positive", "Finish 28 days; tell public health"]])}
<p>These levels are a working plan for this page, not an official case definition.</p>
<p><b>Signs of worst risk:</b> GCS 8 or less, big pupil, fits, slow pulse with high blood pressure. Go to pressure control at once.</p>
<div class="calc" data-calc="pamdose"></div>
` },

{ id: "manage", title: "Treatment step by step", html: `
<h3>0 to 1 hour: any hospital</h3>
<ol>
<li>Airway, oxygen, glucose. Stop fits with ${dr("diazepam")} or ${dr("midazolam")}.</li>
<li>Blood culture, then ${dr("dexamethasone")} 0.15 mg/kg (our meningitis pages cap it at 10 mg) and the ceftriaxone plan from the meningitis page. Add ${dr("aciclovir")} if herpes is possible.</li>
<li>Spinal tap if safe, with a fresh wet mount.</li>
<li>Water story? Start what you have: ${dr("azithromycin")} and ${dr("fluconazole")} are listed down to district hospitals. ${dr("rifampicin")} on its own is listed only for referral hospitals; do not use the TB mixed tablets to make up a dose without advice.${r(6)}</li>
<li>Phone ahead for amphotericin and miltefosine. Send with an escort.</li></ol>
<h3>1 to 6 hours: referral hospital</h3>
${tbl(["Drug", "Dose, adult and child", "How long"], [
["Amphotericin B, conventional, IV", "1.5 mg/kg a <b>day</b>, as 0.75 mg/kg every 12 hours; then 1 mg/kg once a day", "3 days, then 11 days (14 in all)"],
[dr("azithromycin") + " IV or by mouth", "10 mg/kg once a day, max 500 mg", "28 days"],
[dr("rifampicin") + " IV or by mouth", "10 mg/kg once a day, max 600 mg", "28 days"],
["Posaconazole, IV or slow-release tablet", "Adult: 300 mg twice on day 1, then 300 mg once a day.<br>Child: 6–10 mg/kg twice on day 1, then once a day. Max 300 mg a day after the first day", "28 days, with blood levels"],
["Miltefosine, by mouth", "Under 45 kg: 50 mg twice a day. 45 kg and over: 50 mg three times a day. Max 2.5 mg/kg a day", "28 days"],
[dr("dexamethasone") + " IV", "0.6 mg/kg a day, as 0.15 mg/kg every 6 hours", "4 days"],
["Amphotericin B into the spinal fluid", "1.5 mg once a day for 2 days, then 1 mg every other day for 8 days. Expert team only, preservative-free, double-checked", "10 days"]])}
<p>All from CDC, November 2026.${r(1)} CDC gives no cap for the amphotericin mg/kg dose in very heavy people; discuss with pharmacy.</p>
${box("red", "Amphotericin B: two products that must not be mixed up", `
<p><b>Conventional (deoxycholate).</b> Never above 1.5 mg/kg in a day. Overdose stops the heart.${r(4)}</p>
<ul><li>Mix 50 mg with 10 mL sterile water (5 mg/mL). Then dilute in <b>5% dextrose only</b> to 0.1 mg/mL. Salt water makes it clump.</li>
<li>Run over 2 to 6 hours. A test dose of 1 mg in 20 mL over 20–30 minutes may be given; in this illness go straight on to the full dose if it is tolerated.</li>
<li>Pulse, blood pressure and temperature every 30 minutes for 2–4 hours.</li></ul>
<p><b>Liposomal.</b> Ordinary doses are 3–6 mg/kg a day.${r(5, 19)} Those numbers could kill if given as conventional. Mix 50 mg with 12 mL water (4 mg/mL), pass through the 5 micron filter, dilute in 5% dextrose to 1–2 mg/mL, run over 2 hours.${r(5)} No tested liposomal dose for PAM was found. If it is all you have, the meningitis dose for another fungus is 6 mg/kg a day;${r(5, 19)} agree it with a specialist.</p>
<p>Read the vial aloud with a second person. Write the product name in full on the chart.</p>`)}
<p><b>Worked sum, adult 60 kg, conventional:</b> 1.5 × 60 = 90 mg a day = 45 mg every 12 hours. 45 mg = 9 mL of the 5 mg/mL mix. At 0.1 mg/mL that is 450 mL of 5% dextrose over 2–6 hours, twice a day.</p>
<p><b>Worked sum, child 20 kg:</b> 1.5 × 20 = 30 mg a day = 15 mg every 12 hours = 3 mL of mix, in 150 mL. Azithromycin 200 mg once. Rifampicin 200 mg once. Dexamethasone 3 mg every 6 hours. Miltefosine: see below.</p>
<h3>Miltefosine by weight: the limit and the bands do not match</h3>
<p>The capsule is 50 mg and CDC's limit is 2.5 mg/kg a day.${r(1)} Twice a day (100 mg) fits that limit only from 40 kg, one capsule a day only from 20 kg, and three a day only from 60 kg. So at 45–59 kg the usual adult dose is 2.5–3.3 mg/kg.</p>
<ul><li><b>12 years and over, 30–44 kg:</b> the US label gives 50 mg twice a day for leishmaniasis.${r(21)} WHO gives the same from 25 kg, and 50 mg once a day below 25 kg.${r(23)}</li>
<li><b>2 to 11 years:</b> WHO uses 2.5 mg/kg for the whole day in leishmaniasis.${r(23)} 50 mg twice a day is too much for most of them.</li>
<li><b>Under 2 years:</b> no dose found.</li></ul>
<p>None of these is tested in <i>Naegleria</i>. For any child, agree the dose with a specialist or CDC on the phone; do not delay the other drugs.</p>
<h3>Pressure in the head</h3>
<p>US survivors were managed with the same pressure rules as head injury.${r(15)}</p>
<ol><li>Head up 30°, straight. Oxygen. No fever. Sedate and ventilate if GCS is 8 or less.</li>
<li>3% saline 3–5 mL/kg (adult max 250 mL) over 10–20 minutes, or ${dr("mannitol")} 0.5–1 g/kg over 15–20 minutes if not in shock.${r(19)} Mannitol also strains the kidneys that amphotericin is hurting.</li>
<li>Ask the neurosurgeon about a drain if fluid is blocked, and a pressure monitor.</li>
<li>Details: ${P("raised-icp-adult", "adult")}, ${P("icp-child", "child")}.</li></ol>
<h3>Daily checks</h3>
<p>Potassium, magnesium and creatinine every day on amphotericin; replace early. Dexamethasone also lowers potassium. Liver tests and CBC twice a week. Repeat spinal fluid with wet mount when the patient is not improving and it is safe. (The timing is practical advice.)</p>
<h3>If it is bacterial after all</h3>
<p>Bacteria grow and no amoeba is seen: stop amoeba drugs. Until then continue both.</p>
<h3>Bhutan levels</h3>
${tbl(["Place", "Job"], [
["PHC", "Spot meningitis, first antibiotic dose, treat fits, write down the water story, send now"],
["District hospital", "Above, plus spinal tap and wet mount if safe, film it, start tablets by tube, mannitol or 3% saline if stocked"],
["Regional hospital", "Liposomal amphotericin is listed here. CT, intensive care, call JDWNRH"],
["JDWNRH", "Full treatment, neurosurgery. Ask about urgent import of conventional amphotericin and miltefosine, and about referral to India"]])}
` },

{ id: "drugs", title: "Medicines: cautions", html: `
${tbl(["Drug", "How to give", "Watch", "Bhutan 2025 list"], [
["Amphotericin B, conventional", "0.1 mg/mL in 5% dextrose, 2–6 hours. Max 1.5 mg/kg a day", "Shivers, fever, low potassium and magnesium, kidney failure, heart rhythm", "Not in the list"],
["Amphotericin B, liposomal", "1–2 mg/mL in 5% dextrose, 2 hours, own filter", "Same but milder. Flush the line with dextrose first. The Bhutan formulary says not under 1 month of age" + r(19), "Referral hospitals"],
[dr("azithromycin"), "IV: 1 mg/mL over 3 hours or 2 mg/mL over 1 hour. Never as a push" + r(20), "Long QT, liver", "500 mg IV: down to district hospitals"],
[dr("rifampicin"), "IV: in 500 mL over 3 hours or 100 mL over 30 minutes" + r(20) + "", "Liver. Red urine. Lowers the level of many drugs, azoles included", "Single tablets 150 and 300 mg: referral hospitals only"],
["Posaconazole", "IV, or whole slow-release tablets: the label says do not crush. CDC notes some teams did crush them. In coma, IV is safer. The older liquid is not advised" + r(1, 20), "Long QT, liver. Many clashes", "Not in the list"],
[dr("fluconazole"), "Used in most survivors. The Karachi survivor had 800 mg on day 1, then 400 mg a day" + r(9) + ". The Bhutan formulary's highest child dose, for another brain fungus, is 6–12 mg/kg a day" + r(19), "Long QT, liver. Lower dose in kidney failure", "Yes"],
["Miltefosine", "With food. By tube only after pharmacy advice", "Vomiting, kidney and liver. Harms the unborn baby: contraception during and for 5 months after" + r(21), "Not in the list"],
[dr("dexamethasone"), "IV or by mouth", "High sugar, low potassium", "Yes, all levels"],
["3% saline, " + dr("mannitol"), "See pressure steps", "Sodium above 155: stop", "Referral hospitals"]])}
<ul>
<li><b>QT:</b> azithromycin, an azole, low potassium and low magnesium together can cause a deadly rhythm. ECG before and each day at first. The Bhutan formulary lists fluconazole as not to be given with other QT drugs;${r(19)} here the illness usually kills, so a senior must decide.</li>
<li><b>Fits:</b> ${dr("levetiracetam")} is easier than ${dr("phenytoin")} here. Phenytoin lowers posaconazole, posaconazole raises phenytoin, and the label advises avoiding the pair.${r(20)}</li>
<li><b>Nitroxoline</b> is a trial drug with no survivors so far. CDC's donated stock for new patients has run out.${r(1)}</li>
<li><b>Chlorpromazine</b> was used in Karachi. It has no proven benefit and adds to long QT and sleepiness.</li></ul>
` },

{ id: "populations", title: "Children, pregnancy, weak kidneys", html: `
<h3>Children</h3>
<ul>
<li>Classic patient in many countries: a healthy older child or teenager who swam in hot weather. In Karachi most were adults.${r(9)}</li>
<li>Children do a little better: 8 of 37 lived (22%) against 2 of 28 adults (7%) in a review of 65 reported cases.${r(12)}</li>
<li><b>Babies can get it.</b> Thirteen babies aged 11 days to 12 months are on record, many bathed in well water. All had fever; fits, sleepiness and vomiting were common.${r(14)} A baby with neutrophil meningitis, no bacteria and a well at home needs a wet mount.</li>
<li>Dexamethasone is not used for ordinary meningitis under 3 months in our child page. For a proved amoeba in a young baby, ask a specialist.</li>
<li>No ceftriaxone in a jaundiced or preterm newborn: use cefotaxime.</li></ul>
<h3>Pregnancy</h3>
<p>The illness kills, so treat. Amphotericin is rated category B in the Bhutan formulary.${r(19)} Miltefosine is labelled not for use in pregnancy.${r(21)} A senior team, with the woman's family, must weigh it.</p>
<h3>Kidney disease</h3>
<p>Do not hold amphotericin back because creatinine rises. Karachi's only survivor needed dialysis and recovered.${r(9)} Keep well filled and avoid other kidney poisons such as gentamicin and ibuprofen.</p>
<h3>Diabetes</h3>
<p>In the Kerala study, people with diabetes were more likely to die (odds about 2.6 times).${r(16)} Check glucose often, above all on dexamethasone.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the schoolboy back from holiday</h3>
<p>A 14-year-old, 42 kg, comes to a district hospital in July. Two days of severe headache, vomiting and fever of 39.6 °C. Today he is confused and the neck is stiff. No rash. GCS 13. Spinal fluid: cloudy, 4200 white cells, 88% neutrophils, sugar 0.9 mmol/L, protein 3.8 g/L. Gram stain: no bacteria.</p>
<ol>
<li><b>First dose?</b> Ceftriaxone and dexamethasone were already in before the spinal tap. Right.</li>
<li><b>What question is missing?</b> His mother says he spent last week with cousins near the border, jumping into a slow, warm river. Seven days from water to illness fits.</li>
<li><b>What now?</b> The tube is still warm. Wet mount: round cells with one big central dot, crawling. Filmed and sent by phone.</li>
<li><b>In the district hospital:</b> azithromycin 420 mg and, if single tablets are there, rifampicin 420 mg by tube, fluconazole after a call to the specialist, head up, glucose.</li>
<li><b>At the referral hospital:</b> conventional amphotericin 1.5 × 42 = 63 mg a day, so 31.5 mg every 12 hours in 315 mL of 5% dextrose. Dexamethasone 0.15 × 42 = 6.3 mg every 6 hours. Miltefosine 50 mg twice a day: 100 mg ÷ 42 = 2.4 mg/kg a day, inside the limit.</li>
<li><b>Six hours later</b> GCS 8, left pupil large. Airway, 3% saline 4 × 42 = 168 mL over 15 minutes, CT, neurosurgeon.</li>
<li><b>His cousins?</b> Nothing to treat. Tell them to come at once with any headache or fever in the next 2 weeks.</li></ol>
<h3>Other traps</h3>
${tbl(["Situation", "What to do"], [
["Amphotericin vial says 50 mg, no one sure which kind", "Stop. Find the box. Read \"liposomal\" or \"deoxycholate\" aloud. Do not guess"],
["Wet mount negative but strong water story", "Treat, repeat the fluid, send PCR"],
["Slow illness over weeks with amoebae seen", "Think <i>Acanthamoeba</i>. Different drugs. Specialist"],
["Family wants to know if the town tap is unsafe", "Tell the district health officer the same day. Do not name a source without testing"]])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Problem", "When", "What to do"], [
["Brain shift", "Day 2–6", "Pressure steps, neurosurgeon"],
["Fits without shaking", "Any time in coma", "EEG"],
["Blocked fluid (hydrocephalus)", "Days to weeks", "CT, drain"],
["Kidney failure, low potassium", "From day 2 of amphotericin", "Daily tests, fluids, dialysis if needed"],
["Diabetes insipidus or low sodium", "Any time", "Urine volume, sodium"]])}
<h3>Honest numbers</h3>
<ul>
<li>Older world figure: 92% died.${r(12)}</li>
<li>Karachi: 1 of 39 lived.${r(9)}</li>
<li>Newer review of 65 published cases: 10 lived (15%). All had several drugs together, for about 26 days.${r(12)} Survivors are more likely to be written up, so the true figure is lower.</li>
<li>Indian published cases: 64% died, with the same bias.${r(13)}</li>
<li>In Kerala, treatment within 2 days of the first symptom: 30% died; later: 50%. The difference could be chance.${r(16)}</li></ul>
<p>Some survivors recover fully. Others have poor learning, fits or weakness.</p>
` },

{ id: "followup", title: "Prevention, family talk and public health", html: `
<h3>Safe water for the nose</h3>
<ul>
<li>Use water sold as sterile or distilled, or boil tap water for <b>1 minute</b> and cool it. Above about 2,000 m, boil for <b>3 minutes</b>.${r(22)} Thimphu, Paro and Bumthang are above this height.</li>
<li>If boiling is impossible: plain household bleach, left 30 minutes. Bleach of 4–5.9%: 5 drops per litre. Bleach of 6–8.25%: 4 drops per litre. Double it if the water is cloudy or very cold; filter cloudy water first.${r(22)}</li>
<li>Wash and dry the rinse pot after each use.</li>
<li>Washing before prayer: let water touch only the front of the nose, or use boiled water.</li></ul>
<h3>Safe swimming</h3>
<ul>
<li>In warm, still or slow fresh water: keep the head above water, wear a nose clip, do not dive, do not stir up mud.${r(2, 8)}</li>
<li>Keep the head out of hot springs.</li>
<li>Pools and tanks: clean, drained and chlorinated.</li></ul>
<h3>Telling the family</h3>
${box("green", "Words you can use", `<ul>
<li>"This is a very rare infection from water that went up the nose. Nobody did anything wrong."</li>
<li>"Most people with it have died. A few have lived, usually with early strong treatment. We are giving that treatment now."</li>
<li>"You cannot catch it from him. You can sit with him and hold his hand."</li>
<li>"We will tell you each day what has changed, good or bad."</li></ul>`)}
<h3>Public health</h3>
<p>Phone the district health officer the same day as acute brain infection with a suspected amoeba. Ward care: normal hand washing is enough; keep droplet precautions until meningococcus is excluded.</p>
<h3>After survival</h3>
<p>Finish 28 days. Hearing test, eye check, learning and mood review at 4–6 weeks, then 3, 6 and 12 months. Kidney test and potassium until normal. (Dates are practical advice.)</p>
${box("red", "After swimming or nose rinsing, come at once if", `<ul><li>Fever with bad headache, vomiting, stiff neck or confusion starts within 2 weeks. Say "water went up my nose".</li></ul>`)}
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Meningitis with no bacteria on the slide", [
F.s("Fever, headache, stiff neck or confusion: ceftriaxone and dexamethasone now"), F.a,
F.s("Spinal fluid: many neutrophils, low sugar, Gram stain empty"), F.a,
F.d("Water up the nose in 2 weeks, or worse on ceftriaxone?"), F.a,
F.b([["Yes", F.s("Fresh warm wet mount in 30 minutes, PCR"), F.e("Start amoeba drugs before the result")], ["No", F.s("Wet mount anyway if it can be done"), F.ok("Carry on meningitis care, review at 24 hours")]]), F.a,
F.d("Which amphotericin is in your hand?"), F.a,
F.b([["Conventional", F.s("0.75 mg/kg every 12 hours, over 2–6 hours in 5% dextrose")], ["Liposomal", F.s("Different dose: specialist agrees it")]]), F.a,
F.s("Azithromycin, rifampicin, azole, miltefosine, dexamethasone"), F.a,
F.ok("Pressure control, daily potassium and creatinine, 28 days")])}
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Not asking about water", "The diagnosis is missed until death", "Ask in every meningitis"],
["Fluid left in the fridge", "Amoebae stop moving and look like white cells", "Keep warm, look at once"],
["Trusting the Gram stain", "Heat breaks the amoebae", "Wet mount and Giemsa"],
["Waiting for PCR", "It comes back after death", "Treat on suspicion"],
["Mixing amphotericin in saline", "It clumps", "5% dextrose only"],
["Giving 1.5 mg/kg twice a day", "Double the safe limit", "1.5 mg/kg is for the whole day"],
["Giving metronidazole", "Works on gut amoeba only", "Use the list above"],
["Isolating the family in fear", "It does not spread between people", "Let them stay"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How does the amoeba reach the brain?", "Up the nose with water, then along the smell nerves through the thin bone at the roof of the nose.")}
${qa("Student", "Can you catch it by drinking lake water?", "No. It has to go up the nose.")}
${qa("Student", "What does the spinal fluid look like?", "Like bacterial meningitis: many neutrophils, low sugar, high protein, but no bacteria.")}
${qa("Intern / MO", "Why not refrigerate the fluid?", "Cold stops the amoebae moving, and movement is how you recognise them. Look within 30 minutes.")}
${qa("Intern / MO", "Conventional amphotericin for 50 kg on day 1?", "1.5 × 50 = 75 mg for the whole day: 37.5 mg every 12 hours, each in 375 mL of 5% dextrose over 2–6 hours.")}
${qa("Intern / MO", "Child of 16 kg. What is wrong with miltefosine 50 mg twice a day?", "100 ÷ 16 = 6.3 mg/kg a day, far above the 2.5 mg/kg limit. Even one capsule is above it. Get specialist advice; start the other drugs.")}
${qa("Intern / MO", "What do you give first when unsure between bacteria and amoeba?", "Ceftriaxone and dexamethasone as for bacterial meningitis. Then add amoeba drugs the same hour if the story fits.")}
${qa("Specialist", "Why does CDC prefer conventional amphotericin?", "Liposomal needed about ten times the concentration in the laboratory (1 against 0.1 µg/mL) and did less well in mice.")}
${qa("Specialist", "Why read the Kerala death rate with care?", "Other Indian groups found that most PCR-proved cases were Acanthamoeba. A third of patients had no final result when the study closed.")}
${qa("Specialist", "Which interaction matters with fits and posaconazole?", "Phenytoin lowers posaconazole. Use levetiracetam. Rifampicin may lower azoles too, so check levels.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">US Centers for Disease Control and Prevention. Clinical care of Naegleria fowleri infection, 6 Nov 2026. <a href="https://www.cdc.gov/naegleria/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-2">CDC. Clinical features of Naegleria fowleri infection, Nov 2026. <a href="https://www.cdc.gov/naegleria/hcp/clinical-signs/index.html" target="_blank" rel="noopener">clinical</a>; <a href="https://www.cdc.gov/naegleria/signs-symptoms/index.html" target="_blank" rel="noopener">symptoms and timing</a>; <a href="https://www.cdc.gov/naegleria/about/index.html" target="_blank" rel="noopener">about, spread and case counts</a></li>
<li id="ref-3">CDC. Naegleria: diagnosis and laboratory testing. <a href="https://www.cdc.gov/naegleria/hcp/diagnosis-testing/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">US product label: amphotericin B for injection (conventional), 2026. <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
<li id="ref-5">US product label: AmBisome (liposomal amphotericin B). <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-7">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: visceral leishmaniasis.</li>
<li id="ref-8">Khurana S. The outbreak of amoebic meningoencephalitis in Kerala: a wake-up call. Indian J Med Res 2025;162:559–62. <a href="https://doi.org/10.25259/IJMR_2975_2025" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Rehman SU, et al. Clinical manifestations and outcome of patients with primary amoebic meningoencephalitis in Pakistan. PLoS One 2023;18:e0290394. <a href="https://doi.org/10.1371/journal.pone.0290394" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Sankar P, et al. Microbiological profile of meningoencephalitis due to pathogenic free-living amoebae: a case series from Kerala. Cureus 2026;18:e103922. <a href="https://doi.org/10.7759/cureus.103922" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Ghanchi NK, et al. Naegleria fowleri meningoencephalitis associated with public water supply, Pakistan, 2014. Emerg Infect Dis 2016;22:1835–7. <a href="https://doi.org/10.3201/eid2210.151236" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Sarantopoulos A, et al. Global review on Naegleria fowleri cases. Infect Dis Rep 2026;18:25 (also cites the earlier review of 381 cases). <a href="https://doi.org/10.3390/idr18020025" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Singh S, et al. Primary amoebic meningoencephalitis in India: review. Indian J Med Microbiol 2026;65:101293. <a href="https://doi.org/10.1016/j.ijmmb.2026.101293" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Mahdavi J, et al. Primary amoebic meningoencephalitis in neonates and infants. BMC Infect Dis 2026;26:1462. <a href="https://doi.org/10.1186/s12879-026-13925-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Linam WM, et al. Successful treatment of an adolescent with Naegleria fowleri primary amebic meningoencephalitis. Pediatrics 2015;135:e744–8. <a href="https://doi.org/10.1542/peds.2014-2292" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Kadukkatti V, et al. Host factors, inflammatory markers, and clinical outcomes of Naegleria fowleri meningoencephalitis. Commun Med 2026;6:290. <a href="https://doi.org/10.1038/s43856-026-01658-8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Gupta N, et al. Beyond granulomatous amoebic encephalitis: non-flagellated amoebic CNS infection in India. Infection 2026;54:3327–37. <a href="https://doi.org/10.1007/s15010-026-02986-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Goswick SM, Brenner GM. Activities of therapeutic agents against Naegleria fowleri in vitro and in a mouse model. J Parasitol 2003;89:837–42. <a href="https://doi.org/10.1645/GE-87R" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: liposomal amphotericin B, fluconazole.</li>
<li id="ref-20">US product labels: azithromycin injection, rifampin injection, posaconazole. <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
<li id="ref-21">US product label: miltefosine (Impavido), 2026. <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
<li id="ref-22">CDC. How to safely rinse sinuses. <a href="https://www.cdc.gov/naegleria/prevention/sinus-rinsing.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-23">World Health Organization. Control of the leishmaniases. Technical Report Series 949, 2010: miltefosine by age and weight.</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Check", "Result", "Note"], [
["Read in full, or the needed part", "<span class='pass'>Yes</span>", "1–12, 14, 16, 17, 19–23"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "13, 15, 18. The older review of 381 cases was read only as quoted in 12"],
["Treatment doses", "<span class='flag'>One source</span>", "The whole regimen comes from CDC, based on laboratory work and a handful of survivors. Maximum doses, strengths and speeds were checked against product labels"],
["Not opened", "<span class='flag'>Gap</span>", "India's national alert and the Kerala state protocol"],
["Not found", "<span class='flag'>Gap</span>", "A tested liposomal dose for this illness; a tested miltefosine dose for children with this illness (the WHO and label doses are for leishmaniasis); any Bhutan case. Cooling as treatment was not confirmed, so it is not advised here"],
["Calculator", "<span class='pass'>Tested</span>", "pamdose"]], "qc")}
` }
]
});
})();
