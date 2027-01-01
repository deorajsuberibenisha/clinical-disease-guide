/* Tension pneumothorax — adults, children and newborns */
registerPage({
id: "tension-pneumothorax",
title: "Tension Pneumothorax",
subtitle: "Trapped air squeezes the heart and lungs: recognise at the bedside, let the air out now",
age: "All ages", specs: ["emerg", "surg", "resp", "paeds", "picu", "nicu", "medicine"],
keywords: ["tension pneumothorax", "collapsed lung emergency", "needle decompression", "needle thoracostomy", "needle thoracocentesis", "finger thoracostomy", "chest decompression", "chest drain", "obstructive shock", "traumatic cardiac arrest", "air leak newborn", "ventilated patient sudden collapse", "high altitude pneumothorax"],
related: ["pneumothorax-adult","pneumothorax-child","thoracic-trauma","trauma-adult","trauma-child","pleural-procedures","haemothorax","arrest-adult","mechanical-ventilation","safe-transfer","neonatal-transport","altitude-adult","re-expansion-pulmonary-oedema"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Air enters the chest but cannot leave. Pressure rises, the lung collapses and blood cannot return to the heart. A patient who is failing with signs on one side needs the air released now. Do not wait for an X-ray.</p>
<div class="glance">
<div><h4>Awake patient</h4><p>Distress, chest pain, fast breathing and pulse, falling oxygen, quiet on one side. Low pressure can come late.${r(5)}</p></div>
<div><h4>On a ventilator</h4><p>Sudden low oxygen, low pressure and high airway pressure. Arrest can follow in minutes.${r(5, 6)}</p></div>
<div><h4>Late or missing signs</h4><p>A shifted windpipe and full neck veins are uncommon or late. Do not wait for them.${r(5)}</p></div>
<div><h4>Adult needle</h4><p>About 7–8 cm long, 14 gauge or wider. Second space at the front, or fourth or fifth space at the side.${r(1, 2, 5)}</p></div>
<div><h4>Left side</h4><p>A long needle at the left side can reach the heart. The front site is safer there.${r(1, 2)}</p></div>
<div><h4>Needle fails</h4><p>Do not repeat again and again. Open the chest with a finger if trained, then place a drain.${r(2)}</p></div>
<div><h4>Arrest after injury</h4><p>Open both sides of the chest at once. Do not pause to prove the diagnosis.${r(3)}</p></div>
<div><h4>After the needle</h4><p>It is only a bridge. Place a chest drain and watch for tension coming back.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 say to decompress a tension pneumothorax with a needle at once, give oxygen and pain relief, and transfer all chest injuries to a higher centre.${r(9)} They give no needle length or site. The 2025 medicines list has oxygen, lignocaine, morphine and ketamine; no chest drain or needle device was found in it.${r(9)} A rural Bhutan clinic saved a 21-year-old woman with a needle, and then with an 18 French nasogastric tube to an underwater seal for a four-hour transfer.${r(8)} Each health centre should know today where its longest cannula, drain and seal bottle are. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>A pneumothorax is air between the lung and chest wall. It becomes a tension pneumothorax when the trapped air causes serious breathing or circulation failure.</p>
${tbl(["Setting", "Common causes"], [
["Injury", "Broken ribs, stab, gunshot, fall, road crash, blast"],
["Ventilation", "Mask or tube ventilation with a small earlier leak, stiff or emphysema lungs, high pressures"],
["Medical procedures", "Neck or chest vein lines, pleural tap, nerve block, chest compressions"],
["Lung disease", "Emphysema, asthma, tuberculosis, pneumonia, cystic disease"],
["Newborn", "Immature lungs, meconium, resuscitation, mask or tube ventilation"],
["Drain problem", "Kinked, blocked or clamped tube; water seal above the patient"],
["Open chest wound", "Dressing closed on all sides"]])}
<ul><li>In large studies, 6–13% of traumatic cardiac arrests had a tension pneumothorax.${r(3)} It is one of the few causes that can be reversed in a minute.</li>
<li>In a Swiss group of ten hospitals, 0.56 of every 100 births had a pneumothorax, mostly not tension.${r(15)}</li>
<li>No Bhutan rate was found.</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From leak to arrest", [
F.s("Air leaks into the pleural space"), F.a,
F.d("Can it get out?"), F.a,
F.b([["Yes", F.ok("Simple pneumothorax")], ["No", F.e("Pressure rises with each breath")]]), F.a,
F.s("Lung collapses; the other lung is pushed"), F.a,
F.e("Low oxygen, then less blood back to the heart"), F.a,
F.e("Low pressure, slow pulse, arrest"), F.a,
F.ok("Opening the chest lets blood return")])}
<h3>Two different patients</h3>
<p>A review collected 183 cases.${r(6)}</p>
${tbl(["", "Breathing alone (86)", "On assisted ventilation (97)"], [
["How it moves", "Body compensates; distress comes first", "Pressure is pushed in with every breath"],
["Low oxygen reported", "50%", "92%"],
["Low pressure and arrest", "Less often; 9% went on to stop breathing", "Odds of low pressure about 13 times and arrest about 18 times higher"],
["Time", "Often longer warning", "Most who crashed did so within minutes"]])}
<p>These are published cases, which tend to be the dramatic ones. They show the pattern, not exact risk.</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "Different views", "What this page does, and why"], [
["Adult needle site", "ATLS: fourth or fifth space, just in front of the mid-axillary line. European Trauma Course: second space, mid-clavicular line" + r(1) + ". UK military guide: front first, side second" + r(5), "Both are accepted. Use the one you can find quickly. Prefer the front on the left side and in severe obesity"],
["Which wall is thinner?", "A 51-study analysis: the side is thinner on average" + r(1) + ". In 110 very obese people: the front is thinner" + r(7), "Body shape decides. In severe obesity a 5 cm needle was too short in 22% at the front and 82% at the side; an 8.3 cm needle in none and 21%" + r(7)],
["Needle length", "ATLS: 5 cm in small adults, 8 cm in larger adults" + r(1) + ". The analysis authors suggest 7 cm; military guides use about 8 cm" + r(1, 2, 5), "7–8 cm for most adults. 5 cm only in small adults or if nothing else exists"],
["Needle or finger?", "ATLS and most guides: needle first. UK prehospital statement: in traumatic arrest the needle is no longer first" + r(3), "Needle for a breathing patient. Finger opening for an arrested or ventilated patient when a trained person is there"],
["Child needle site", "UK intensive care transport, Perth and a Singapore study favour the front" + r(10, 12, 14) + ". German CT work and UK military favour the fourth space at the side" + r(5, 11), "Front first, in line with the nipple, because it is taught most and matches the <a href=\"#/d/pneumothorax-child\">child pneumothorax page</a>. Side if the front cannot be used"],
["Child needle width", "Perth hospital: 14–16 gauge" + r(12) + ". UK transport team: 22 gauge in a baby up to 16 gauge at 15 years" + r(10), "By age. A wide needle in a small child can hurt lung and vessels"],
["Drain size", "Trauma courses like large tubes; newer trials in stable patients show similar results with 14 French" + r(2, 4), "Small for air in stable people. Larger for blood, unstable injury or a big leak on a ventilator"]])}
<p>The BTS adult rules cover spontaneous pneumothorax and planned procedures. They do not give a needle length for tension, so no BTS length is quoted here.</p>
` },

{ id: "presentation", title: "Clinical presentation", html: `
${tbl(["Sign", "Breathing alone", "On a ventilator"], [
["Early", "Chest pain, fear, short words, fast breathing and pulse", "Oxygen falls, airway pressure rises, bag becomes hard to squeeze"],
["Chest", "Less movement and quieter on one side; may sound hollow", "Same, often hard to hear; air under the skin"],
["Circulation", "Pulse fast; pressure may hold for a time", "Pressure falls fast"],
["Late", "Blue, drowsy, slow pulse, neck veins, windpipe shift", "No pulse"]])}
<p>Neck veins can be flat when the patient has also lost blood.</p>
<h3>Ten-second check</h3>
<ol><li>Look: which side moves less? Wound? Swollen chest?</li>
<li>Feel: air crackles, broken ribs, windpipe.</li>
<li>Listen: top front and side, both sides.</li>
<li>Check the tube: too deep in the right main airway? Blocked?</li>
<li>Ask: new line, new ventilation, injury, emphysema or asthma?</li></ol>
${box("red", "Treat without an X-ray if", `<p>there are signs of a pneumothorax and the patient has shock, very low oxygen, falling alertness or arrest. If the patient is stable enough to talk and keep pressure, get a quick ultrasound or X-ray while the needle and drain are made ready.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points towards it", "Quick check"], [
["Tube in the right main airway", "Just intubated, quiet left side", "Look at tube depth, pull back a little"],
["Blocked tube or mucus plug", "High pressure, suction catheter will not pass", "Disconnect, hand ventilate, suction"],
["Severe asthma with trapped air", "Both sides quiet, long breath out", "Disconnect and let the air out; then look for pneumothorax. See <a href=\"#/d/severe-asthma\">severe asthma</a>"],
["Massive blood in the chest", "Injury, dull sound, flat veins", "Ultrasound, blood, drain. See <a href=\"#/d/haemothorax\">haemothorax</a>"],
["Cardiac tamponade", "Equal breath sounds, full veins, chest wound", "Heart ultrasound. See <a href=\"#/d/cardiac-tamponade\">tamponade</a>"],
["Big lung clot", "Clear chest, leg swelling, sudden collapse", "Heart ultrasound, CT when stable"],
["Large bulla", "Known emphysema, stable", "Old films, CT. Do not put a needle in a stable bulla"],
["Stomach or bowel in the chest", "Left side after a crash, bowel sounds in the chest, newborn with flat belly", "Gastric tube, X-ray, ultrasound. See <a href=\"#/d/diaphragmatic-injury\">diaphragm injury</a>"],
["Anaphylaxis", "Rash, wheeze, both sides", "Adrenaline"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Place", "What to know"], [
["Clinical judgement", "First", "Findings at the bedside come before pictures" + r(5)],
["Lung ultrasound", "At once if the machine is beside you", "No sliding, barcode pattern. Sensitivity was about 91% against 47% for a lying chest X-ray in injury" + r(2) + ". No sliding also happens with a tube in one lung, old scars or bullae. A normal scan does not rule it out" + r(5)],
["Chest X-ray", "Stable patient, and after the drain", "Film in a lying patient can miss air at the front. Look for a deep dark angle at the side"],
["Cold light in newborns", "At once", "A bright glow helps, but a thick chest or bright room can hide it" + r(13)],
["Blood gas, lactate", "After release", "Guides recovery"],
["CT", "Stable patient after treatment", "Other injuries, bullae"],
["Blood count, clotting, group", "After release", "Never delay for these"]])}
<h3>How do I know it worked?</h3>
<p>Judge the patient: oxygen up to 90% or more, pulse or alertness returns, easier breathing, or lower airway pressure.${r(2)} A hiss is helpful, but noise may hide it and its absence does not prove failure.${r(5)}</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Level", "Findings", "Action"], [
["Arrest", "No pulse", "After injury: open both sides now. Medical arrest: CPR, and decompress the suspected side"],
["Failing", "Low pressure, oxygen under 90% on high oxygen, drowsy, slow pulse", "Decompress now, before any picture"],
["Worried", "Pain and fast breathing but pressure and oxygen hold", "Oxygen, kit beside the bed, ultrasound or film at once, drain. Do not leave alone"],
["Simple pneumothorax", "Comfortable, stable", "Follow <a href=\"#/d/pneumothorax-adult\">adult</a> or <a href=\"#/d/pneumothorax-child\">child pneumothorax</a>"]])}
<div class="calc" data-calc="tensionptxcalc"></div>
${tbl(["Place", "Can do"], [
["Primary health centre", "Oxygen, needle, dressing of wounds, pain relief, IV line, call. If the trip is long and tension returns: another needle, or an improvised tube by someone trained"],
["District hospital", "Needle or finger opening, chest drain, X-ray or ultrasound, transfer with the drain working"],
["Referral hospital", "Surgery, intensive care, large air leak, both sides, newborn intensive care"]])}
<p>Refer every chest injury after first aid, as the Bhutan guideline says.${r(9)} Also refer continuing air leak, blood in the drain, need for ventilation, a second episode, newborns, and pregnancy.</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step"], [
["First 30 seconds", "Call for help. High-flow oxygen. Say aloud: \"possible tension, right\" or \"left\""],
["At the same time", "If there is a sealed chest wound, lift the dressing first" + r(5) + ". If ventilated, check tube and circuit"],
["Within 1–2 minutes", "Needle or finger opening. No film first"],
["Right after", "Check oxygen, pressure, movement. No better: second needle beside the first, or finger opening"],
["As soon as stable", "Chest drain to underwater seal, then X-ray"],
["Next 6 hours", "Watch closely. Tension can appear or return" + r(5)]])}
<p>The minute targets are practical goals. No trial set them.</p>
<h3>A. Needle in an adult</h3>
<ol><li>Choose the longest suitable cannula: 7–8 cm, 14 gauge or 10 gauge.${r(2, 5)} A 5 cm, 14 gauge cannula at the front is expected to fail in about 4 of 10 adults.${r(3)}</li>
<li><b>Front:</b> second space, mid-clavicular line or slightly outside it. The UK guide says in line with the nipple or outside it. Go just above the third rib.${r(5)}</li>
<li><b>Side:</b> fourth or fifth space, just in front of the mid-axillary line. Stay above nipple level in men.</li>
<li>Clean fast. Enter at 90 degrees to the chest wall, above the rib below.</li>
<li>When air comes or the pleura gives way, slide the plastic tube in and take the needle out.</li>
<li>Leave it open to air or with a three-way tap. Fix it. It can kink or block in minutes.</li>
<li>After two failed needles, move to finger opening or a drain.${r(2)}</li></ol>
<p>In a pooled analysis, the needle did not reach the pleura in about 33% on scans, and clinical failure was about 50%. Each extra centimetre lowered failure by about 8 points.${r(1)} Studies differed greatly, so these numbers are rough. With a long needle at the left side, the heart was within reach in many scans.${r(2)}</p>
<h3>B. Finger opening (finger thoracostomy)</h3>
<p>For trained staff. Best for a patient in arrest or already on positive pressure ventilation. In a patient breathing alone, an open hole can suck air in; place a drain at once.</p>
<ol><li>Arm up. Fourth or fifth space, just in front of the mid-axillary line, inside the safe triangle.</li>
<li>Cut 2–4 cm along the rib.${r(16)} Spread down to the top of the rib with blunt forceps.</li>
<li>Push through the pleura with control. Air or blood escapes.</li>
<li>Sweep with a finger: feel the lung, and check for sharp ribs, diaphragm or stuck lung.</li>
<li>Cover loosely, never airtight. If the patient worsens, open the hole again with a clean gloved finger.</li>
<li>Place the drain in hospital. In one review, tension returned in 13.9% after finger opening and 3.2% after a tube.${r(2)}</li></ol>
<h3>C. Chest drain</h3>
${tbl(["Situation", "Adult size", "Why"], [
["Air only, stable", "Under 14 French" + r(4), "Enough for most, less pain"],
["On a ventilator with a large leak, or unstable injury", "Consider larger" + r(4), "Needs more flow. In this app 28 French is the usual larger size; a tube over 32 French is rarely needed" + r(4)],
["Blood and air", "14 French can work in stable patients; larger if massive or clotting" + r(2, 4), "Not proven in tension or massive bleeding"]])}
<ul><li><b>Site:</b> safe triangle, fourth or fifth space, in front of the mid-axillary line. Borders: edge of the chest muscle, edge of the back muscle, nipple level, below the armpit.${r(4, 16)}</li>
<li>Get air or fluid back before you dilate. Use blunt dissection for big tubes. No sharp trocar.</li>
<li>Connect to a seal with the tube end under water. Keep the bottle upright and below the chest.${r(4)}</li>
<li>Look for swinging and bubbling. X-ray within a few hours.${r(4)}</li>
<li><b>Never clamp a bubbling drain</b>, even for transport.${r(4)}</li>
<li>No routine suction at the start.${r(4)}</li></ul>
<h3>D. Arrest after injury</h3>
<ol><li>Control bleeding, open the airway, give oxygen.</li>
<li>Open both sides of the chest by finger. Use a long wide needle on both sides only if nobody can do this.${r(3)}</li>
<li>Do this before or right after intubation. Positive pressure can cause the arrest in an untreated tension pneumothorax.${r(3)}</li>
<li>Give blood. Treat tamponade if present. Chest compressions should not delay these steps.${r(3, 17)}</li></ol>
<h3>E. Sudden fall on a ventilator</h3>
<p>Disconnect and hand ventilate gently with 100% oxygen. Check tube, block, breath stacking and machine. If one side is quiet and the patient is failing, decompress it. Then lower pressure and breath size; see <a href="#/d/mechanical-ventilation">ventilation</a>.</p>
<h3>F. No chest drain in the clinic</h3>
<p>The Bhutan case shows one rescue: after tension came back at one hour, staff used an 18 French nasogastric tube connected to an underwater seal. The patient travelled four hours and then got a standard drain.${r(8)} This is one case, not proof of safety. Use it only when transfer is impossible without drainage, with phone support.</p>
${box("amber", "Do not wait for", `<p>an X-ray, blood pressure to fall, windpipe shift, a perfect sterile field, blood tests, a consultant, or consent from a patient who is dying. Do give a clear one-line explanation if the patient is awake.</p>`)}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>No medicine treats the tension. Use these for comfort after the air is out, or for the drain.</p>
${tbl(["Medicine", "Adult", "Child", "Limits and how to give"], [
["Oxygen", "High flow by mask with bag. Then 94–98%, or 88–92% in severe lung disease with risk of high carbon dioxide, as on the <a href=\"#/d/pneumothorax-adult\">adult page</a>", "High flow by mask" + r(10), "Do not use mask pressure support before the drain is in" + r(10)],
["Lidocaine plain, into skin, rib edge and pleura", "Up to 3 mg/kg, never above 200 mg" + r(4, 18), "Up to 3 mg/kg, never above 200 mg; newborn up to 3 mg/kg" + r(18), "Wait at least 4 hours before another dose" + r(18) + ". Pull back before each injection. See <a href=\"#/d/local-anaesthetic-toxicity\">toxicity</a>"],
[dr("morphine"), "5 mg slow IV every 4 hours as needed; less if old or frail" + r(18) + ". Ceiling here 10 mg a dose, 60 mg a day", "6 months–11 years: 0.1 mg/kg IV, up to 5 mg. 12–17 years: 5 mg. Both over at least 5 minutes" + r(18) + ". Not again within 4 hours without senior advice", "Only after pressure and breathing recover. Read the ampoule: 10 or 15 mg/mL. Dilute to 1 mg/mL; adults 1–2 mg a minute" + r(18) + ". Under 6 months: specialist only"],
[dr("ketamine") + ", by staff trained in airway care", "Anaesthetic range 1–4.5 mg/kg IV over at least 60 seconds. For a chest drain use the lowest end, 1 mg/kg or less" + r(18, 20), "1 month–17 years: start at 1 mg/kg IV over at least 60 seconds; to 11 years no more than 2 mg/kg" + r(18), "Fast injection can stop breathing. The Bhutan formulary bars it in head injury, raised brain pressure, stroke, high blood pressure and severe heart disease" + r(18) + ". Halve the dose in shock (practical advice). Monitor; see <a href=\"#/d/procedural-sedation\">sedation</a>"],
[dr("cefazolin") + ", once, for a drain after injury", "1–2 g IV" + r(21), "10–17 years: 1 g under 50 kg, 2 g from 50 kg" + r(21) + ". Under 10 years: no dose for this use was read", "Over about 30 minutes" + r(21) + ". American trauma surgeons conditionally advise an antibiotic in adults; certainty is low" + r(19)]])}
<h3>Lidocaine sums</h3>
${tbl(["Weight", "Most, in mg", "1% (10 mg/mL)", "2% (20 mg/mL), listed in Bhutan"], [
["3 kg", "9 mg", "0.9 mL", "0.45 mL"],
["10 kg", "30 mg", "3 mL", "1.5 mL"],
["20 kg", "60 mg", "6 mL", "3 mL"],
["50 kg", "150 mg", "15 mL", "7.5 mL"],
["70 kg or more", "200 mg", "20 mL", "10 mL"]])}
<p>Some guides allow more in adults: BTS up to 250 mg and a United Kingdom product sheet up to 4.5 mg/kg or 200 mg.${r(4, 22)} This app keeps 3 mg/kg and 200 mg at every age.</p>
<ul><li>In a dying patient, decompress without waiting for local anaesthetic.</li>
<li>Do not use nitrous oxide (gas and air). It enters the trapped space and makes it larger.${r(16)}</li>
<li>Fluid or blood is for bleeding. It does not replace release of air.</li></ul>
` },

{ id: "populations", title: "Children, newborns, pregnancy and other groups", html: `
<h3>Children</h3>
<p>Give oxygen and decompress at once without film or sedation. A drain must follow.${r(10)}</p>
${tbl(["Age", "Cannula by UK transport team" + r(10), "Length studied", "Drain for air"], [
["Infant", "22 gauge; 24 gauge can be used in the very small" + r(5, 11), "2.5 cm" + r(11, 14), "8–12 French" + r(10)],
["About 5 years", "20 gauge", "3.2 cm" + r(11, 14), "8–12 or 14 French, by size" + r(10)],
["About 10 years", "18 gauge", "4.5 cm" + r(11) + "; up to 5 cm from 10 years" + r(14), "14–20 French" + r(10)],
["About 15 years", "16 gauge", "5 cm" + r(14), "14–20 French" + r(10)]])}
<ul><li><b>Front:</b> second space, a little outside the mid-clavicular line, in line with the nipple. In scans of children the nearest vital organ was 1.9–2.2 cm away there, against 0.8–1.0 cm at the mid-clavicular line.${r(23)}</li>
<li><b>Side:</b> fourth space at the front or middle of the armpit. At the mid-axillary line the nipple level marks the fourth or fifth space in over 80%.${r(23)}</li>
<li>Attach a syringe, pull back as you go, and stop advancing the needle when air comes.${r(5)} In small children the pleura lies only about 1–2 cm deep.${r(14)} Do not push the needle to the hub.</li>
<li>Keep the needle straight. Pointing towards the middle is dangerous, above all on the left.${r(5, 11)}</li>
<li>For blood or major injury, a Melbourne guide uses larger tubes: 16 French under 2 years, 20 at 2–4, 24 at 5–8, 28 at 9–12 and 32 at 13–16 years.${r(16)}</li>
<li>Over 10 mL/kg of fluid in the first hour: a UK child team advises clamping and reassessing.${r(10)} This is for fluid, not for a bubbling drain.</li></ul>
<h3>Newborns</h3>
<ul><li>Think of it with sudden blue colour, slow pulse, low pressure, or one side of the chest swollen.</li>
<li>If unstable, do not wait for X-ray. Use cold light or ultrasound if it is beside you.${r(13)}</li>
<li>Kit: 20–22 gauge cannula, or 23 gauge butterfly needle, three-way tap and 10 mL syringe.${r(13)} The <a href="#/d/pneumothorax-child">child page</a> lists 23–25 gauge butterfly needles.</li>
<li>Second space, mid-clavicular line, just above the third rib, at 90 degrees. Avoid the nipple. Other site: fourth to fifth space, mid-axillary line.${r(13)}</li>
<li>Pull back gently as you enter. Turn the tap so air goes out and never back in. Stop at resistance.${r(13)}</li>
<li>A butterfly is removed after aspiration. A tension leak usually needs a drain.${r(13)} Size 8–12 French.${r(10)}</li>
<li>In a Swiss study, needle aspiration failed in 37% and a drain in 9%.${r(15)}</li>
<li>Release the air before intubation if possible.${r(13)}</li></ul>
${tbl(["Group", "What changes"], [
["Late pregnancy", "Diaphragm is higher. UK military guide: third or fourth space at the side instead of the fifth" + r(5) + ". Tilt the mother to the left and call obstetrics"],
["Severe obesity", "Front site with the longest needle" + r(7) + ", or finger opening. At the side go higher, third or fourth space, because the diaphragm is pushed up" + r(5)],
["Emphysema", "Bulla can look the same. If dying, decompress; if stable, get a film or CT"],
["Asthma", "Trapped air on both sides first: disconnect the bag. Then look for a one-sided problem"],
["Tuberculosis", "Protect staff when opening the chest. Continue TB treatment. Long air leaks are common, so refer"],
["Blood thinners", "Do not delay release. Correct before the drain only if stable"]])}
` },

{ id: "scenarios", title: "High altitude, air transport, hard situations and a worked case", html: `
<h3>Altitude and transport</h3>
<ul><li>Gas grows as pressure falls. At a cabin height of 2,438 m (8,000 feet) trapped moist gas expands by about 38% compared with sea level.${r(24)} Many Bhutan roads cross passes higher than this, so the same physics applies, though no study of road passes was found.</li>
<li>Drain a pneumothorax before a flight or high pass when the patient was unstable, is ventilated, or cannot be treated on the way. This is practical advice.</li>
<li>Use a drain with a seal below the chest, or a one-way valve. Small babies may not drain well through a valve.${r(10)} Never clamp.</li>
<li>Carry a second needle, scalpel, forceps, spare tube, tape, oxygen for twice the trip, and suction.</li>
<li>Helicopter noise hides breath sounds. Watch oxygen, pressure, chest movement and the water level.</li>
<li><b>Later airline travel:</b> BTS says wait 7 days after a film shows full expansion. An untreated closed pneumothorax should not fly. Some trauma evidence suggests 72 hours after drain removal may be safe.${r(24)} Use 7 days unless the chest team decides otherwise. Medical flights are outside that advice.</li></ul>
${tbl(["Situation", "What to do"], [
["Needle placed, no better", "Wrong side, too short, kinked, blood, or wrong diagnosis? Second needle next to it, then finger opening"],
["Better, then worse after 20 minutes", "The cannula has blocked. Repeat and place the drain"],
["Drain in place, patient crashes", "Look for a clamp, kink, clot, loose tube or raised bottle. If not fixed at once, open the hole with a finger"],
["Bubbling stops and water does not swing", "Lung is up, or tube is blocked. Check the patient, then the film"],
["Open chest wound", "Dressing fixed on three sides, as Bhutan's guideline says" + r(9) + ", or a vented seal. Drain through a new cut, not the wound"],
["Needle used, but there was no pneumothorax", "You may have made one. Film, and close watching; drain before ventilation or flight"]])}
<h3>Worked case: a trekker who was "only winded"</h3>
<p>A 29-year-old man slips on a trail and hits a rock. At the health centre, two hours from hospital, he says it hurts to breathe. Oxygen is 91%. Fifteen minutes later it is 80% on a mask, pulse 138, pressure 84/50, and he cannot finish a word. The left chest barely moves and is quiet. The windpipe is central. His weight is 65 kg.</p>
<ol><li><b>Is the central windpipe reassuring?</b> No. Shift is late and often absent.</li>
<li><b>X-ray?</b> No. He is failing.</li>
<li><b>Where?</b> Left side, so the front: second space, at the mid-clavicular line or a little outside, above the third rib. An 8 cm, 14 gauge needle goes in straight.</li>
<li><b>Result:</b> oxygen 94%, pressure 112/70 within two minutes. No clear hiss was heard.</li>
<li><b>Before the road:</b> the trip crosses a pass. Advice is given by phone. A trained officer places a drain. Lidocaine 3 × 65 = 195 mg at most, which is 9.75 mL of 2%.</li>
<li><b>On the road:</b> bottle below the chest, tube open, a second needle taped to the stretcher. At a bend the oxygen drops: the tube was kinked under him. Straightened, he recovers.</li></ol>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "How it happens", "Prevent or treat"], [
["Tension returns", "Needle kinks or falls out", "Early drain; stay beside the patient"],
["Bleeding from a vessel", "Needle too near the breastbone or under the rib", "Stay outside the mid-clavicular line, above the rib"],
["Injury to heart, lung, liver or spleen", "Long needle, wrong angle, too low", "Right site, 90 degrees, stop when air comes"],
["Lung swelling after re-expansion", "Lung was down for days", "Cough and low oxygen, usually in the first hour. Oxygen; do not clamp a pneumothorax drain" + r(4) + ". The app's <a href=\"#/d/re-expansion-pulmonary-oedema\">page on this</a> mentions short clamping after long collapse; do not do this while the drain bubbles, as tension can return"],
["Infection or empyema", "Hurried opening", "Clean technique in hospital; one antibiotic dose after injury" + r(19)],
["Drain outside the triangle", "Inexperience", "Check landmarks; ask for help"],
["Large continuing bubbles", "Torn airway or lung hole", "Second drain, surgeon; see <a href=\"#/d/thoracic-trauma\">chest trauma</a>"]])}
<p>Early placement problems were seen in 24% of drains by junior staff and 5% by seniors in one report.${r(2)} Outcome depends on the time to release and on other injuries. No reliable single survival figure was found.</p>
` },

{ id: "followup", title: "Follow-up and after-care", html: `
${tbl(["When", "Check"], [
["First 2 hours", "Every 30 minutes: pulse, pressure, oxygen, breathing, pain, swinging, bubbling" + r(12)],
["Next 4 hours", "Every hour, then every 4 hours if steady" + r(12)],
["Each day", "Site, tube depth, seal, air leak, fluid, need for the tube. Small tubes: 30 mL saline flush every 6–8 hours in adults" + r(4)],
["Before removal", "Lung up on film, no bubbling, patient well"],
["After removal", "Film and advice"],
["2–4 weeks", "Film and review, as on the <a href=\"#/d/pneumothorax-adult\">adult page</a>"]])}
<ul><li>A tension episode is a reason to discuss surgery to prevent a repeat, even after the first time, as on the <a href="#/d/pneumothorax-adult">adult page</a>.</li>
<li>Stop smoking. No scuba diving unless a definitive operation was done and the chest team agrees.</li>
<li>Deep breaths, walking and enough pain relief.</li></ul>
<h3>Words for the patient</h3>
<ul><li>"Air was trapped and pressing on your heart. We let it out."</li>
<li>"Keep the bottle below your chest and never clamp or pull the tube."</li>
<li>"Come at once for new chest pain or breathlessness."</li>
<li>"Ask us before flying or going to a very high place."</li></ul>
` },

{ id: "images", title: "Images and what they show", html: `${fig({ title: "Tension pneumothorax (drawing)", src: "images/tension-ptx-schematic.png", mod: "Drawing", ctx: "How pressure builds", find: "Air trapped on one side pushes the heart and middle of the chest away", interp: "Blood return falls. Treat before any X-ray when the patient is failing", by: "Baedr-9439", page: "https://commons.wikimedia.org/wiki/File:Tension-pneumothorax.png", lic: "CC0" })}
${fig({ title: "Left pneumothorax on chest X-ray", src: "images/ptx-signs.jpg", mod: "Chest X-ray", ctx: "Pneumothorax without tension", loc: "Left side", find: "Lung edge seen, with no lung marks outside it", interp: "Useful in a stable patient. A failing patient should not wait for this film", by: "Karthik Easvur", page: "https://commons.wikimedia.org/wiki/File:X-ray_of_pneumothorax_signs.jpg", lic: "CC BY-SA 3.0" })}` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Breathless, one side quiet", [
F.s("Oxygen, help, kit to the bedside"), F.a,
F.d("Pulse present?"), F.a,
F.b([["No, after injury", F.e("Finger opening on both sides")], ["No, medical", F.e("CPR and decompress the suspected side")], ["Yes", F.d("Shock, very low oxygen or drowsy?")]]), F.a,
F.b([["Yes", F.e("Decompress now, no film")], ["No", F.s("Ultrasound or film at once; prepare drain")]]), F.a,
F.d("Better?"), F.a,
F.b([["Yes", F.ok("Chest drain, then film")], ["No", F.s("Second needle once, then finger opening; think again")]]), F.a,
F.s("Watch for return; transfer with drain open and seal below the chest")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Treat the failing patient, not the film.</b></li>
<li>A cannula in the chest is a short bridge, not a treatment.</li>
<li>On the left, respect the heart. At the front, stay outside the mid-clavicular line.</li>
<li>After any new ventilation or central line, sudden collapse means tension until checked.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Waiting for windpipe shift", "Late sign", "Act on failure plus one-sided signs"],
["Short cannula in a large adult", "Never reaches the space", "7–8 cm, or finger opening"],
["Needle inside the mid-clavicular line", "Vessels and heart", "On the line or outside it"],
["Same needle size for a child", "Lung and heart injury", "Choose by age; stop when air comes"],
["Mask pressure or intubation before release", "Pressure rises; arrest", "Decompress first when possible"],
["Clamping the drain for the ambulance", "Tension on the road", "Keep open, bottle low"],
["Dressing closed on four sides", "Makes tension", "Three sides or vented"],
["Leaving after the needle works", "Tension comes back unseen", "Stay, place the drain"],
["Needle for every breathless patient", "Makes a pneumothorax", "If stable, scan first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does the pressure fall in tension pneumothorax?", "Trapped air stops blood returning to the heart.")}
${qa("Student", "Name two late signs.", "Shifted windpipe and full neck veins.")}
${qa("Student", "What must follow a needle?", "A chest drain.")}
${qa("Intern/MO", "A ventilated patient suddenly has low oxygen, high airway pressure and no sounds on the right. What now?", "Disconnect and hand ventilate, check the tube quickly, and decompress the right side without a film if failing.")}
${qa("Intern/MO", "Which needle and site for a large adult, left side?", "About 8 cm, 14 gauge or wider, second space at the mid-clavicular line or slightly outside it.")}
${qa("Intern/MO", "What is the most plain lidocaine for a 40 kg patient?", "3 × 40 = 120 mg: 12 mL of 1% or 6 mL of 2%.")}
${qa("Intern/MO", "Which cannula would you take for an infant?", "22 gauge, about 2.5 cm, with a syringe. Stop when air comes.")}
${qa("Specialist", "Why do ATLS and the European Trauma Course choose different sites?", "Wall thickness, needle length and the risk to the heart vary among studies. Evidence is weak and mixed.")}
${qa("Specialist", "Why is the needle no longer first in traumatic arrest for UK prehospital teams?", "It fails often: about 42.5% expected with a 5 cm cannula. Finger opening is surer.")}
${qa("Specialist", "What did the study of severe obesity show?", "The chest wall at the front was thinner. An 8.3 cm needle was long enough there in all 110 people but too short in 21% at the side.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Ahmad SJS, Degiannis JR, Head M, et al. Meta-analysis of needle length and decompression site for tension pneumothorax, with comments on ATLS and ETC guidance. World J Emerg Surg 2025;20:39. <a href="https://doi.org/10.1186/s13017-025-00613-7" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Makin S, Logan S, Martin-Bates A. Prehospital thoracic decompression: needle, finger, and tube techniques. Eur J Trauma Emerg Surg 2026;53:1. <a href="https://doi.org/10.1007/s00068-026-03392-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Weegenaar C, Perkins Z, Lockey D. Pre-hospital management of traumatic cardiac arrest: 2024 position statement. Scand J Trauma Resusc Emerg Med 2024;32:139. <a href="https://doi.org/10.1186/s13049-024-01304-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">British Thoracic Society. Clinical statement on pleural procedures. Thorax 2023;78(Suppl 3):s43–68. <a href="https://doi.org/10.1136/thorax-2022-219371" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">UK Ministry of Defence. Clinical guidelines for operations: needle thoracocentesis, reviewed December 2026. <a href="https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-procedures/needle-thoracocentesis/" target="_blank" rel="noopener">Guideline</a></li>
<li id="ref-6">Roberts DJ, Leigh-Smith S, Faris PD, et al. Clinical presentation of patients with tension pneumothorax: a systematic review. Ann Surg 2015;261:1068–78. <a href="https://doi.org/10.1097/SLA.0000000000001073" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Schaefer L, Stein E, Schwarz A, et al. Needle thoracostomy: implications of chest wall thickness. Ann Emerg Med 2027;89:56–64. <a href="https://doi.org/10.1016/j.annemergmed.2026.06.014" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Rinzin U, Rinzin C, LeVine S. Nasogastric tube as an improvised chest drain for tension pneumothorax in a rural clinic (Bhutan). Int J Emerg Med 2026;19:198. <a href="https://doi.org/10.1186/s12245-026-01335-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (chest injury and pneumothorax); National Essential Medicines List 2025.</li>
<li id="ref-10">Children's Acute Transport Service, London. Pleural effusion and pneumothorax guideline, 2026. <a href="https://cats.nhs.uk/wp-content/uploads/cats_pleural_2026.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-11">Leonhard G, Overhoff D, Wessel L, et al. Optimal needle size for decompression of tension pneumothorax in children. Scand J Trauma Resusc Emerg Med 2019;27:90. <a href="https://doi.org/10.1186/s13049-019-0671-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Perth Children's Hospital. Intercostal catheters and needle thoracocentesis. <a href="https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Intercostal-Catheters-and-Needle-Thoracocentesis" target="_blank" rel="noopener">Guideline</a></li>
<li id="ref-13">Child and Adolescent Health Service, Western Australia. Neonatal guideline: pneumothorax, 2023. <a href="https://www.cahs.health.wa.gov.au/~/media/HSPs/CAHS/Documents/Health-Professionals/Neonatology-guidelines/Pneumothorax.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-14">Ang A, Yao SHW, Chen ZJ, et al. Needle thoracostomy in a Singapore paediatric cohort: a chest CT study. Emerg Med J 2026. <a href="https://doi.org/10.1136/emermed-2025-215602" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Baudat-Nguyen J, Schneider J, Roth-Kleiner M, et al. Neonatal pneumothorax in a 10-hospital network in Switzerland. Am J Perinatol 2024;41:e3305–12. <a href="https://doi.org/10.1055/s-0043-1777861" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Royal Children's Hospital Melbourne, trauma service. Management of traumatic pneumothorax and haemothorax. <a href="https://www.rch.org.au/uploadedFiles/Main/Content/trauma-service/Management%20of%20traumatic%20pneumothorax%20and%20haemothorax%20%20(with%20COVID%20box).pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-17">Resuscitation Council UK. Special circumstances guidelines 2025. <a href="https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines" target="_blank" rel="noopener">RCUK</a></li>
<li id="ref-18">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (lignocaine, morphine, ketamine).</li>
<li id="ref-19">Freeman JJ, Asfaw SH, Vatsaas CJ, et al. Antibiotic prophylaxis for tube thoracostomy in trauma (EAST guideline). Trauma Surg Acute Care Open 2022;7:e000886. <a href="https://doi.org/10.1136/tsaco-2022-000886" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Ketamine (Ketalar) injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=14e8f864-8b8a-4e7e-8439-e510d3107063" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-21">Cefazolin for injection, United States label (B. Braun), 2025. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=17f8f038-c204-4dab-80d7-6f7ac41ddbec" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-22">Lidocaine 1% injection, United Kingdom product sheet. <a href="https://www.medicines.org.uk/emc/product/6277/smpc" target="_blank" rel="noopener">emc</a></li>
<li id="ref-23">Terboven T, Heblich LA, Weiss C, et al. The nipple as a landmark for needle decompression in children. Prehosp Emerg Care 2021;25:747–52. <a href="https://doi.org/10.1080/10903127.2020.1831670" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Coker RK, Armstrong A, Church AC, et al. BTS clinical statement on air travel for passengers with respiratory disease. Thorax 2022;77:329–50. <a href="https://doi.org/10.1136/thoraxjnl-2021-218110" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["References 1–5, 8, 10–13, 15–17", "<span class='pass'>Main text read</span>", "Guidelines in the parts about pneumothorax"],
["References 6, 7, 14, 23", "<span class='flag'>Summary only</span>", "Abstracts"],
["ATLS and European Trauma Course", "<span class='flag'>Not opened directly</span>", "Course books are not free; their advice is taken from reference 1"],
["Reference 24 and 19", "<span class='flag'>Relevant parts read</span>", "Air travel advice excludes medical flights and helicopters"],
["Needle size in children", "<span class='flag'>Sources differ</span>", "Shown openly; scan studies, not trials"],
["Melbourne drain sizes", "<span class='flag'>One source</span>", "The table rows shifted when the file was read; matched to the formula printed below it"],
["Lidocaine", "<span class='pass'>Three sources</span>", "Lowest limits used"],
["Morphine and ketamine", "<span class='pass'>Bhutan formulary and United States label</span>", "The labels give adult morphine up to 0.1–0.2 mg/kg; the lower Bhutan dose is used. The morphine ceilings, the 4-hour gap in children and the half ketamine dose in shock are cautions of this page"],
["28 French as the larger adult size", "<span class='flag'>One source and app practice</span>", "Flow test in the BTS statement"],
["Road passes, minute targets, kit list", "<span class='flag'>Practical advice</span>", "No study found"],
["Stock of devices in Bhutan", "<span class='flag'>Not available</span>", "Ask each hospital"]], "qc")}
` }
]
});
