/* Skull base fracture, all ages. Batch 464, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "skull-base-fracture",
title: "Skull Base Fracture (Basilar Skull Fracture)",
subtitle: "Signs, CSF leak, no tubes through the nose, CT, and when antibiotics help",
age: "All ages", specs: ["emerg", "nsurg", "ent", "surg", "paeds"],
keywords: ["skull base fracture", "basilar skull fracture", "basal skull fracture", "base of skull fracture", "BSF", "raccoon eyes", "panda eyes", "Battle sign", "Battle's sign", "haemotympanum", "hemotympanum", "CSF leak", "CSF rhinorrhoea", "CSF otorrhoea", "clear fluid from nose", "blood from ear after fall", "halo sign", "temporal bone fracture", "petrous fracture", "anterior cranial fossa fracture", "facial palsy after head injury", "pneumocephalus", "beta-2 transferrin", "head injury"],
related: ["headinjury-adult","headinjury-child","csf-rhinorrhoea","meningitis-adult","meningitis-child","cervical-artery-dissection","carotid-cavernous-fistula","maxillofacial-fractures","hearing-loss","trauma-adult","spinal-injury-adult"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A break in the floor of the skull is often found at the bedside before the scan: two black eyes, a bruise behind the ear, blood behind the eardrum, or clear fluid from the nose or ear. Treat the brain injury first. Then look for the three things that hurt people later: a CSF leak, a nerve palsy and a torn artery.</p>
<div class="glance">
<div><h4>Look for</h4><ul><li>Bruising round both eyes</li><li>Bruising behind the ear</li><li>Blood behind the eardrum or from the ear</li><li>Clear fluid from nose or ear</li></ul></div>
<div><h4>Do not</h4><ul><li>Put any tube through the nose</li><li>Syringe, pack or probe the ear</li><li>Let the patient blow the nose</li></ul></div>
<div><h4>Scan</h4><p>CT head within 1 hour, with thin bone cuts of the skull base. A normal skull X-ray does not rule it out.</p></div>
<div><h4>Antibiotics</h4><p>Not as routine prevention in a closed fracture, even with a leak.${r(4, 5)} Give them for meningitis or an open wound.</p></div>
<div><h4>CSF leak</h4><p>Head up 30°, no straining. Most stop by themselves. Still leaking after 7 days: neurosurgeon to consider repair.${r(5)}</p></div>
<div><h4>Vaccine</h4><p>A leak is a reason for pneumococcal vaccine if the person is not already covered.${r(5, 14)}</p></div>
<div><h4>Nerves and vessels</h4><p>Record facial movement and hearing on arrival. Ask for CT angiography of the neck and skull base vessels.${r(12)}</p></div>
</div>
${box("red", "Call for help now", `<ul><li>GCS below 13, falling GCS, unequal pupils, fits or a new weak limb: treat as ${P("headinjury-adult", "severe head injury")} or ${P("headinjury-child", "head injury in a child")}.</li><li>Heavy bleeding from nose, mouth or ear.</li><li>Fever, neck stiffness or new confusion at any time after the injury: ${P("meningitis-adult", "meningitis")}.</li></ul>`)}
${box("bt", "Bhutan note", `<p>The STG asks for referral of head injury with GCS 12 or less, and for children asks for head raised 15–30°, oxygen, IV saline, a first dose of antibiotic and immediate referral with an escort.${r(1)} CT is at the bigger hospitals, so any sign of a base fracture at a PHC or 10-bedded hospital is a reason to phone and send.</p>`)}
` },

{ id: "overview", title: "What it is and why it matters", html: `
<p>The skull base is the floor the brain sits on. It carries the nose and sinuses in front, the ear in the middle, and the spinal cord opening at the back. Nerves and the carotid arteries pass through holes in it. A fracture here can join the clean space round the brain to the dirty space of the nose or ear.</p>
${tbl(["Part broken", "What is next to it", "Usual signs"], [
["Front (anterior fossa)", "Roof of the nose, eye sockets, smell nerve, optic nerve", "Black eyes, clear fluid from the nose, loss of smell, poor vision"],
["Middle (temporal bone, sphenoid)", "Ear, facial nerve, carotid artery, eye movement nerves", "Blood from the ear, bruise behind the ear, deafness, dizziness, facial palsy"],
["Back (posterior fossa, clivus, condyles)", "Brainstem, lower cranial nerves, vertebral arteries", "Trouble swallowing, hoarse voice, neck pain; check the neck bones"]])}
<h3>How common</h3>
<ul>
<li>CSF leaks in about 1–3% of closed brain injuries and 10–30% of skull base fractures, in a Korean review.${r(6)} In a large California record study of isolated base fractures the hospital rate of leak was lower: 2.3% in children and 1.8% in adults.${r(24)}</li>
<li>Meningitis was uncommon in that same study: about 0.5% of children and 0.6% of adults while in hospital.${r(24)}</li>
<li>In one Ethiopian hospital, 60 of 1395 head injury scans (4.3%) showed a temporal bone fracture.${r(20)}</li>
<li>No Bhutan figure was found.</li></ul>
<h3>Usual causes</h3>
<p>Road crashes, falls from height and assault. In one American series of 729 children, the two commonest causes were falls from one level to another (average age 4) and riding without a helmet (average age 11).${r(23)}</p>
` },

{ id: "patho", title: "How it happens", html: `
${F.chart("From blow to complication", [
F.s("Strong blow to the head or face"), F.a,
F.s("Thin bone of the skull floor cracks; the lining (dura) is stuck to it and tears"), F.a,
F.b([["Dura torn", F.s("CSF runs into the nose, sinuses or ear"), F.e("Air can enter; germs can enter: meningitis")], ["Nerve canal hit", F.s("Nerve cut, crushed or swollen"), F.e("Loss of smell, sight, hearing, facial movement")], ["Carotid canal hit", F.s("Artery lining tears"), F.e("Clot, stroke, fistula, later bleeding")]]), F.a,
F.ok("Most small tears seal as swelling settles and scar forms")])}
<ul>
<li><b>Bruises come late.</b> Blood tracks slowly through tissue, so black eyes and the bruise behind the ear may appear hours to days after the injury. Look again the next day.</li>
<li><b>Why the nose can leak from an ear fracture.</b> If the eardrum is whole, CSF from a temporal fracture runs down the Eustachian tube and out of the nose.</li>
<li><b>Timing of leaks.</b> More than half of traumatic leaks show within 48 hours and almost all within 3 months.${r(6)}</li>
<li><b>Which germs.</b> Those that live in the nose: pneumococcus first, and <i>Haemophilus influenzae</i>.${r(3, 6)}</li></ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
<p>The main argument is about preventive antibiotics. Bhutan documents lean one way; the trials and the American infection guideline lean the other. Both are shown here so you can decide with your senior.</p>
${tbl(["Question", "Bhutan documents", "Trials and other guidelines", "This page"], [
["Antibiotic to prevent meningitis", "STG 2024: first dose before referring a child with head injury.<br>Emergency manual 2018: first-generation cephalosporin if there is a CSF leak, a penetrating injury or heavy dirt.", "Cochrane: 5 trials, 208 people; no clear fall in meningitis, death or need for surgery. Wider non-trial data on 2168 people agreed. IDSA 2017: do not give for base fracture with leak.", "Closed fracture, with or without leak: no routine antibiotic. Open or penetrating wound, or fever: treat. A single dose before a long transfer of a child is the local instruction; follow it or ask the receiving doctor, but do not continue it as a course."],
["Evidence on the other side", "Not discussed", "One older pooled analysis of leak patients found meningitis in 2.5% with antibiotics and 10% without", "These were mostly not trials. The larger Cochrane review did not confirm it. One trial showed the nose germs became more resistant."],
["When to repair a leak", "Not stated", "IDSA: more than 7 days. Korean review: more than 10 days", "Tell the neurosurgeon at the start; plan repair from day 7"],
["Stomach tube", "Emergency manual lists a nasogastric tube in severe head injury, without a warning", "Nasal tube contraindicated in skull base fracture", "Use the mouth, not the nose, until CT excludes a front base fracture"]])}
<p>Sources for this table: ${r(1, 2, 4, 5, 6, 11)}. Our ${P("headinjury-child", "head injury in children")} page follows the STG and gives an antibiotic for a basal fracture. This page differs because the trial evidence does not support a course, and it asks for more careful watching instead.</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["Sign", "How to look", "What it suggests"], [
["Panda (raccoon) eyes", "Bruising of both lids, often with no injury to the eye itself", "Front base fracture; also broken nose or face"],
["Battle sign", "Bruise over the bone behind the ear", "Temporal bone fracture"],
["Blood behind the eardrum", "Otoscope: dark blue or red drum", "Temporal bone fracture"],
["Blood from the ear", "Is the canal cut, or does blood come through the drum?", "Temporal fracture or torn drum or canal"],
["Clear fluid from one nostril or ear", "Lean forward for a minute; ask about a salty taste or drip in the throat", "CSF leak"],
["Cannot smell", "Coffee or soap, one side at a time, when awake", "Smell nerve torn; seldom returns after 3–4 months " + r(10)],
["Cannot hear, room spins", "Whisper test, Weber and Rinne with a tuning fork", "Inner or middle ear damage"],
["Face droops", "Raise eyebrows, close eyes, show teeth; write the time", "Facial nerve injury"],
["Double or poor vision", "Each eye alone; pupils; eye movements", "Optic nerve, eye movement nerve or cavernous sinus injury"],
["Hoarse, cannot swallow", "Palate, cough, tongue", "Back base fracture"]])}
${box("amber", "Facial nerve: when did it start?", `<p>Write whether the face moved on arrival. A complete palsy from the first moment suggests a cut or crushed nerve and may need surgery. A palsy that comes later is usually swelling and mostly gets better without an operation.${r(9)} If nobody recorded the first examination, the choice becomes a guess.</p>`)}
<h3>Children</h3>
<ul><li>Vomiting, sleepiness and a boggy scalp may be the only signs in a baby. Look in both ears.</li>
<li>In the PECARN rule, for age 2 and over, a sign of a basal fracture is high risk and needs CT. See ${P("headinjury-child", "head injury in children")}.</li>
<li>A story that does not fit the injury: think of ${P("child-abuse", "child abuse")}.</li></ul>
` },

{ id: "ddx", title: "What else could it be?", html: `
${tbl(["Finding", "Other causes", "How to tell"], [
["Two black eyes", "Broken nose, facial fracture, scalp bleed tracking down", "CT of face and base; see " + P("maxillofacial-fractures", "facial fractures") + " and " + P("nasal-fracture", "nasal fracture")],
["Clear fluid from the nose", "Crying, cold, allergy, tears through a broken duct", "One-sided, worse on leaning forward, salty: CSF until shown otherwise"],
["Blood from the ear", "Cut canal, torn drum, blast", "Look with an otoscope; CT of the temporal bone. See " + P("eardrum-perforation-barotrauma", "torn eardrum")],
["Facial palsy", "Bell palsy, stroke", "Injury that day; other ear signs. See " + P("bells-palsy-adult", "Bell palsy")],
["Dizziness after injury", "Loose ear crystals, concussion, vertebral artery tear", "Positional test later; image vessels if neck pain or other nerve signs"],
["Red, bulging, throbbing eye", "Carotid-cavernous fistula, blood behind the eye", "Listen for a noise over the eye. See " + P("carotid-cavernous-fistula", "fistula")],
["Headache and fever days later", "Meningitis, abscess, sinusitis, flu", "Treat as meningitis first"]])}
` },

{ id: "invest", title: "Tests", html: `
${tbl(["Test", "When", "What it gives"], [
["CT head", "All with a sign of base fracture; within 1 hour", "Bleed, air inside the skull, fluid in sinuses or ear air cells, the fracture"],
["Thin-cut bone CT of the base (1–2 mm)", "Same visit if the scanner can do it", "Finds about 89% of leak sites in one review " + r(6)],
["CT angiography from arch to circle of Willis", "Skull base fracture is on the adult screening list for artery injury " + r(12), "Torn carotid or vertebral artery"],
["CT of the neck bones", "Any major injury or reduced consciousness", "Linked neck fracture"],
["Skull X-ray", "Not as a replacement for CT", "Misses most base fractures"],
["Beta-2 transferrin of the fluid", "Leak doubtful, if a laboratory can run it", "Found 89.5% of leaks in one clinic; false positives happen (specificity 78%) " + r(8)],
["Hearing test", "All temporal fractures, once stable " + r(9), "Conductive or nerve loss"],
["Lumbar puncture", "Suspected meningitis, only after CT shows it is safe", "Cells, glucose, culture"]])}
<h3>Bedside tests for CSF, and their limits</h3>
${tbl(["Test", "Meaning", "Limit"], [
["Halo (ring) on gauze or sheet", "Blood in the middle, pale ring outside", "Other fluids mixed with blood can do the same. It supports, never proves"],
["Glucose strip", "CSF has glucose; above 20 mg/dL was called positive", "Blood gives a false positive; meningitis gives a false negative. Do not rely on it " + r(6)],
["Lean forward", "Drip from one nostril with the head down", "Useful when present; absence means little"]])}
<p>Collect 1 mL or more if you can into a plain sterile tube and label the side. Do not let the patient blow the nose into the pot; mucus and blood spoil the test.${r(8)} The beta-2 transferrin test was not found on a Bhutan list; ask JDWNRH whether it can be sent out. If not, the story, the side and thin-cut CT decide.</p>
` },

{ id: "staging", title: "Types and severity", html: `
<h3>Temporal bone fractures</h3>
${tbl(["Type", "Share", "What to expect"], [
["Inner ear spared", "About 90% " + r(9), "Middle ear bleeding; hearing loss often conductive and may recover"],
["Inner ear broken", "About 10% " + r(9), "More nerve deafness, vertigo, facial palsy and CSF leak"]])}
<p>The older names describe the line of the break: lengthwise (70–90%) and crosswise (10–30%).${r(6)} The inner-ear wording is more useful because it predicts the damage.</p>
<h3>Practical risk groups</h3>
${tbl(["Group", "Features", "Place of care"], [
["Lower", "GCS 15, normal nerves, no bleed, no air in the skull, no leak, CT done", "Observe; a child may go home after review if conditions below are met"],
["Middle", "Leak, air in the skull, hearing loss, facial palsy, vomiting", "Hospital with CT, surgeon and ENT advice"],
["High", "GCS below 13, brain bleed, open wound, artery injury, fever", "JDWNRH neurosurgery or intensive care"]])}
<p>These groups are a working order for this page, not a tested score.</p>
` },

{ id: "manage", title: "Treatment, step by step", html: `
${tbl(["Time", "Do", "Detail"], [
["First 10 minutes", "Airway, neck, breathing, circulation", "Hold the neck still. Jaw thrust. Mouth airway, not a nose airway. Oxygen to SpO₂ 94–98%. Keep adult systolic pressure at 100–110 mmHg or more; see " + P("headinjury-adult", "head injury")],
["If a tube is needed", "Intubate by mouth", "Oral rapid-sequence tube, not through the nose " + r(10)],
["Stomach", "Tube by mouth, gently, under vision", "Only if needed. No nasal tube"],
["10–60 minutes", "GCS, pupils, face movement, hearing, leak", "Write times. Look in both ears once with an otoscope"],
["Within 1 hour", "CT head with base and neck", "Or refer now if there is no CT"],
["Within hours", "CT angiography", "Before the patient leaves the CT centre if possible"],
["First day", "Pain relief, head up 30°, soft stools, anti-sickness drug", "Stop coughing and straining. Tetanus cover if there is a wound"],
["Daily", "Leak, temperature, neck stiffness, nerves, GCS", "Use one chart"]])}
<h3>CSF leak</h3>
<ol>
<li>Head of the bed up 30°. No nose blowing, straining or drinking through a straw. Sneeze with the mouth open.</li>
<li>Nose: a loose gauze under the nostril, changed when wet. Ear: a clean dry pad outside. Do not pack, syringe or put drops in.${r(9)}</li>
<li>No routine antibiotic.${r(4, 5)} Record temperature every 4–6 hours.</li>
<li>Bed rest for about 3 days was used in the Korean review; most early leaks stop.${r(6)} Ear leaks usually stop in a few days.${r(9)}</li>
<li>Still leaking: neurosurgeon may use a drain in the back. The review used 10–15 mL an hour.${r(6)} This needs a ward that can watch it all the time; too much drainage can pull air into the skull.</li>
<li>Leak beyond 7 days: plan repair.${r(5)} Repair through the nose with a telescope closes 90–98%.${r(6)} See ${P("csf-rhinorrhoea", "CSF leak from the nose")}.</li></ol>
${box("amber", "Operate early, do not wait for day 7", `<p>Penetrating injury, a clot pressing on the brain, meningitis with a leak, a large pocket of air, or brain tissue coming out of the wound.${r(6)}</p>`)}
<h3>Torn artery</h3>
<p>A Scandinavian guideline advises low-molecular-weight heparin in antithrombotic dose, started within 24–48 hours of finding the tear, then aspirin 75 mg by mouth once a day for adults, or 3–5 mg/kg once a day for children, for at least 3 months, with repeat imaging.${r(12)} An American guideline found far fewer strokes with antithrombotic treatment (odds ratio 0.20).${r(13)} With fresh brain bleeding this is a joint decision for the neurosurgeon; never start it alone. See ${P("cervical-artery-dissection", "neck artery tear")}.</p>
<h3>Facial nerve and hearing</h3>
<ul>
<li>Protect the open eye: artificial tears by day, ointment and tape at night.</li>
<li>Immediate complete palsy: call ENT the same day. Surgery is considered when nerve tests are bad and CT shows the canal is broken.${r(9)} One small series operated when the nerve signal had dropped by 95% or more.${r(19)}</li>
<li>Late or partial palsy: observe. Steroids are often used; no good trial data were found.</li>
<li>Repeat the hearing test after the blood clears, in about 4–6 weeks.</li></ul>
<h3>Bhutan: who does what</h3>
${tbl(["Level", "Can do", "Refer"], [
["PHC / 10-bedded", "Neck care, oxygen, oral airway, IV line, GCS chart, tetanus, phone call", "Any sign of a base fracture"],
["District hospital", "CT if available, observe GCS 15 without leak, treat pain and sickness, start meningitis treatment", "GCS below 15, leak, palsy, bleed, no CT, open wound"],
["JDWNRH", "CT angiography, neurosurgery, ENT, hearing tests, intensive care", "Abroad if skull base repair or vessel treatment is not possible here"]])}
<p>Local practice may differ. Send the patient with head up, neck protected, an escort who can manage an airway, and a written chart of GCS, pupils, face movement and leak.</p>
` },

{ id: "drugs", title: "Medicines with doses", html: `
<h3>Closed fracture, no fever</h3>
<p>No antibiotic is needed. Simple pain relief:</p>
${tbl(["Drug", "Adult", "Child", "Limit"], [
[dr("paracetamol"), "500 mg–1 g by mouth every 4–6 hours", "10–15 mg/kg by mouth every 6 hours", "Adult 4 g a day, 2 g with liver disease " + r(21)],
["Anti-inflammatory drugs", "Avoid until CT shows no bleeding", "Same", "They can worsen bleeding"],
[dr("tranexamic_acid"), "Only within 3 hours and with the criteria on the head injury page", "See the child page", "Not for a base fracture alone"]])}
<p>Worked sum: a 20 kg child, paracetamol 15 mg/kg × 20 kg = 300 mg for each dose, every 6 hours.</p>
<h3>Meningitis after the fracture</h3>
<p>Take blood cultures. Give the first dose at once; do not wait for CT or a lumbar puncture. Call JDWNRH.</p>
${tbl(["Drug", "Adult", "Child", "Notes"], [
[dr("vancomycin"), "15 mg/kg IV every 12 hours, each dose over at least 1 hour", "15 mg/kg IV every 6 hours, each dose over at least 1 hour; no more than 60 mg/kg a day", "Check kidney function and drug level. Above 2 g a day in a child only with drug levels " + r(3)],
["plus ceftazidime", "50 mg/kg IV every 8 hours, no more than 2 g a dose", "Bhutan guideline. US label for age 1 month to 12 years: 30–50 mg/kg every 8 hours, no more than 6 g a day " + r(3, 25)],
["or plus " + dr("meropenem"), "40 mg/kg IV every 8 hours, no more than 2 g a dose", "Alternative to ceftazidime. WHO and US label; from 3 months of age " + r(3, 21, 25)],
["If only " + dr("ceftriaxone") + " is in the cupboard", "2 g IV every 12 hours", "100 mg/kg IV once a day, no more than 4 g a day", "WHO dose for meningitis; US label gives the 4 g limit. Start it, then refer " + r(21, 25)]])}
<p>IDSA also advises vancomycin with ceftazidime, cefepime or meropenem after head trauma.${r(5)} Doses are for normal kidneys. Under 3 months, get the dose from the child or newborn specialist. Call the child specialist for every child, but do not hold back the first dose.</p>
${box("blue", "Worked sums", `<p><b>Adult 60 kg.</b> Vancomycin 15 × 60 = 900 mg every 12 hours.</p><p><b>Child 12 kg.</b> Vancomycin 15 × 12 = 180 mg every 6 hours. With ceftazidime 50 × 12 = 600 mg every 8 hours, or meropenem 40 × 12 = 480 mg every 8 hours. If only ceftriaxone is there: 100 × 12 = 1200 mg once a day.</p>`)}
<p><b>What you may have.</b> Ceftazidime and meropenem are not on the 2025 medicines list.${r(18)} The 2022 national formulary places vancomycin and the 1 g ceftriaxone vial at national and regional referral hospitals, and the 250 mg ceftriaxone vial at every level.${r(26)} Give what you have and send the patient the same day.</p>
<p><b>How long.</b> The Bhutan table lists 21 days.${r(3)} IDSA gives 10–14 days for <i>S. aureus</i> and gut-type germs, and some experts give 21.${r(5)} The specialist decides from the germ and the leak.</p>
<h3>Open or penetrating wound</h3>
<p>This is a different injury. The Bhutan emergency manual advises a first-generation cephalosporin and a tetanus dose if the last was more than 5 years ago.${r(2)} An American trauma centre gives ampicillin-sulbactam 3 g IV every 6 hours for 24 hours in adults with an open skull fracture, and nothing for a closed base fracture with a leak.${r(7)} Ask the neurosurgeon which drug and how long.</p>
<h3>Pneumococcal vaccine when there is a leak</h3>
${tbl(["Person", "Dose (United States schedule)"], [
["Adult, never had a conjugate vaccine", "One dose of PCV20 or PCV21. If only PCV15 is there, follow with PPSV23 after 1 year or more; 8 weeks may be considered with a leak"],
["Adult, had PCV13 only", "One dose of PCV20 or PCV21, 1 year or more later"],
["Child 2–5 years who had the 3 Bhutan baby doses of PCV13, the last at 9 months", "One dose of PCV15 or PCV20, 8 weeks or more after the last dose. If PCV15 was used, add PCV20 or PPSV23 at least 8 weeks later. The United States rule wants a dose after the first birthday, so it does not count this child as complete"],
["Child 2–5 years, no dose or fewer than 3 doses", "Two doses of PCV15 or PCV20, 8 weeks or more apart"],
["Child who had a full PCV13 course with a dose after the first birthday", "One dose of PCV20 or PPSV23, 8 weeks or more after the last dose"],
["Child 6–18 years, never vaccinated", "One dose of PCV20, or PCV15 followed by PPSV23"]])}
<p>Under 2 years, ask the vaccine programme. Source: CDC ${r(14)}. Bhutan gives PCV13 to babies at 6 weeks, 10 weeks and 9 months, since January 2019.${r(18)} Children born before then, and adults, are mostly not covered. PCV13 is on the 2025 medicines list; PCV20 and PPSV23 were not seen on it.${r(18)} Ask the vaccine programme what can be given. In one American hospital meningitis still followed 5 of 94 acute leaks, and none of these had proven pneumococcus,${r(22)} so a vaccine does not replace watching.</p>
` },

{ id: "populations", title: "Children, pregnancy, older people", html: `
<h3>Children</h3>
<ul>
<li>A simple base fracture means GCS 15, normal nerves, no displaced bone, no bleed and no air on CT. In 174 such children over 10 years there were no deaths, no meningitis, no vessel injury and no late bleeding. Three had a leak. The authors felt they can go home if they drink well, have no leak, are seen by the right specialists and have sure follow-up.${r(15)}</li>
<li>An older study of 114 such children found vomiting in 6% and meningitis in 1%.${r(16)}</li>
<li>Where the home is hours from a CT scanner, observe overnight even if the child looks well.</li>
<li>Vessel injury: children have their own scores. A base fracture with a raised score, a neck sign or a nerve sign needs CT angiography.${r(17)}</li>
<li>A baby with a swelling that grows 3–6 weeks after a skull fracture may have a growing fracture.${r(10)} Refer.</li></ul>
<h3>Pregnancy</h3>
<p>CT of the head is done when needed. Lie her tilted to the left in later pregnancy. Check the baby after the mother is stable.</p>
<h3>Older people and those on blood thinners</h3>
<p>Low threshold for CT and repeat CT. Write the name and last dose of the blood thinner. Small falls can break the base.</p>
<h3>Other</h3>
<ul><li>No spleen, HIV, steroids: meningitis may be faster and quieter. Check vaccines.</li><li>Alcohol: do not blame drowsiness on drink.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the man who kept wiping his nose</h3>
<p>A 34-year-old man falls from a truck. He is awake, GCS 15, with a cut eyebrow. He goes home with painkillers. On day 3 his wife brings him back. He says he has a cold; water drips from the left nostril when he ties his shoes and tastes salty. Both lids are bruised. Temperature is 36.9 °C.</p>
<ol>
<li><b>What now?</b> One-sided, salty, worse on bending: treat as a CSF leak from a front base fracture. Admit, head up 30°, no nose blowing.</li>
<li><b>Test.</b> CT head with thin base cuts shows a small break in the roof of the nose and a little air.</li>
<li><b>Antibiotic?</b> No. He has no fever and no open wound.</li>
<li><b>Vaccine?</b> Yes, if one can be found; he had none as a child.</li>
<li><b>Day 6.</b> Dry for two days. He can go home with written warning signs and a review.</li>
<li><b>Day 11.</b> He returns with headache, fever and a stiff neck. Now it is meningitis: cultures, vancomycin with ceftazidime or meropenem at once, CT, and repair of the tear once he is stable. A leak that has stopped can still have an open path.</li></ol>
${tbl(["Situation", "Approach"], [
["A nurse is about to pass a nasogastric tube in a man with panda eyes", "Stop. Use the mouth if a tube is needed"],
["Ear bleeding after a fall; someone wants to wash it out", "No. Look once, put a dry pad outside, refer for CT"],
["Face moved on arrival, droops on day 3", "Late palsy: observe, protect the eye, ENT review"],
["CT shows only a temporal fracture, but the left arm is weak", "CT does not explain the sign: think of a torn carotid; CT angiography now"],
["No CT for 8 hours because the road is closed", "Head up, frequent GCS checks, no nasal tube, phone JDWNRH, first antibiotic dose for a child as the STG says or as advised"]])}
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "When", "Clue", "Action"], [
["Meningitis", "In one series 4–24 days after the leak was found " + r(22), "Fever, headache, stiff neck, confusion", "Antibiotics at once"],
["Lasting leak", "Beyond 7 days", "Salty drip, low-pressure headache", "Repair"],
["Air under pressure in the skull", "Early, or after drainage", "Falling GCS, headache", "Lie flat with oxygen, stop the drain, neurosurgeon"],
["Artery tear and stroke", "Minutes to weeks", "New weakness, neck pain, one small pupil", "CT angiography"],
["Carotid-cavernous fistula", "Days to weeks", "Red bulging eye with a noise", "Vessel specialist"],
["Deafness, dizziness", "At once", "Failed whisper test", "Hearing test, ENT"],
["Loss of smell", "At once", "Food has no taste", "Gas and smoke safety advice"],
["Pituitary damage", "Days to months", "Passing much urine, tiredness, low sodium", "See " + P("hypopituitarism", "pituitary failure") + " and " + P("diabetes-insipidus", "diabetes insipidus")],
["Tube passed into the brain", "At insertion", "Tube will not advance, no stomach contents, GCS falls", "Do not pull it out; call the neurosurgeon"]])}
<p>In a review of 62 reported cases of a nasal tube entering the skull, 36 followed trauma.${r(11)} Of persistent leaks, about 19% led to meningitis, and about 10% of those with meningitis died, in the Korean review.${r(6)}</p>
` },

{ id: "followup", title: "Going home and follow-up", html: `
<h3>Safe to go home when all are true</h3>
<ul><li>GCS 15 and back to normal, eating and drinking</li><li>CT done; no bleed and no air</li><li>No leak while watched, at least overnight</li><li>Nerves and hearing checked</li><li>An adult at home and a way back</li></ul>
<h3>Advice in plain words</h3>
<ul><li>No nose blowing, heavy lifting or straining until told.</li><li>No swimming or water in the ear while the drum is torn.</li><li>Return the same day for clear fluid from nose or ear, fever, bad headache, stiff neck, vomiting, fits, sleepiness, a drooping face, double vision or weakness.</li><li>The risk of meningitis lasts weeks, not days. Keep the discharge paper and show it to any health worker.</li></ul>
${tbl(["When", "Check"], [
["1 week", "Leak, fever, headache, nerves"],
["4–6 weeks", "Hearing test, eardrum, facial movement, smell"],
["3 months", "Repeat vessel scan if an artery was torn; hormone symptoms; vaccine done"]])}
<p>The visit times are a practical plan; no trial sets them. Flying: no reliable figure found. Ask the neurosurgeon, and do not fly with air in the skull.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected skull base fracture", [
F.s("Head injury with panda eyes, bruise behind ear, blood in ear, or clear fluid"), F.a,
F.s("Neck still, oxygen, mouth airway only, GCS, pupils, face movement"), F.a,
F.d("GCS below 13, falling, or pupils unequal?"), F.a,
F.b([["Yes", F.e("Severe head injury care, oral tube, urgent CT and neurosurgeon")], ["No", F.s("CT head with thin base cuts within 1 hour, CT angiography"), F.d("Fever or stiff neck?")]]), F.a,
F.b([["Yes", F.e("Cultures, vancomycin plus ceftazidime or meropenem now")], ["No", F.d("CSF leak?")]]), F.a,
F.b([["Leak", F.s("Head up 30°, no nose blowing, vaccine, no routine antibiotic"), F.e("Past 7 days: repair")], ["No leak", F.s("Observe; check nerves and hearing"), F.ok("Home with written warning signs")]])])}
<h3>Calculator</h3>
<div class="calc" data-calc="skullbasecalc"></div>
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Nasal tube or nasal airway", "Can pass into the brain", "Use the mouth"],
["Normal skull X-ray, so sent home", "X-ray misses base fractures", "CT if there is a sign"],
["Cephalosporin for a week 'for the leak'", "No proven gain; breeds resistance", "Watch and vaccinate"],
["Calling the drip a cold", "Meningitis weeks later", "Ask: one side? salty? worse bending?"],
["Facial movement not written down", "Cannot tell early from late palsy", "Record it on arrival"],
["Syringing a bloody ear", "Pushes germs in", "Dry pad only"],
["Weak arm blamed on a small bruise", "Misses a torn carotid", "CT angiography"],
["Forgetting the neck", "Cord injury", "Collar and CT of the neck"]])}
<ul><li>Look behind the ears again on day 2.</li><li>A leak that stops is good news, not proof that the hole has closed.</li></ul>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name four bedside signs of a skull base fracture.", "Panda eyes, bruise behind the ear, blood behind the eardrum or from the ear, and clear fluid from the nose or ear.")}
${qa("Student", "Why is a nasogastric tube dangerous here?", "It can go through the broken roof of the nose into the brain. Use the mouth.")}
${qa("Student", "Can a temporal bone fracture make the nose leak CSF?", "Yes. If the eardrum is whole, fluid runs down the Eustachian tube to the nose.")}
${qa("Intern / MO", "A closed base fracture is leaking CSF. Afebrile. Antibiotic?", "Not routinely. Trials show no clear benefit and IDSA advises against it. Watch for meningitis and give pneumococcal vaccine if possible.")}
${qa("Intern / MO", "The gauze shows a ring. Does it prove CSF?", "No. Other fluids mixed with blood can make a ring. Use the story, thin-cut CT and beta-2 transferrin if available.")}
${qa("Intern / MO", "Day 11, fever and stiff neck. First drugs for an adult in Bhutan?", "Vancomycin 15 mg/kg IV 12-hourly with ceftazidime 2 g or meropenem 2 g IV 8-hourly. If you only have ceftriaxone, give 2 g IV every 12 hours and refer.")}
${qa("Intern / MO", "Which children with a base fracture may go home from the emergency room?", "GCS 15, normal nerves, CT with no bleed or air, no leak, drinking well, seen by the right specialist, with sure follow-up and a short journey back.")}
${qa("Specialist", "When do you repair a traumatic leak?", "Consider it when the leak passes 7 days. Earlier for penetrating injury, pressure from a clot, meningitis, large air pocket or herniated brain.")}
${qa("Specialist", "Immediate against delayed facial palsy: what changes?", "Immediate and complete suggests a cut or crushed nerve; test the nerve and consider surgery if the canal is displaced. Delayed is usually swelling; observe.")}
${qa("Specialist", "Why ask for CT angiography?", "A base fracture is on the adult screening list for blunt artery injury, and stroke can follow after a quiet interval that gives time to treat.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: §1.5.1 Head injury; §12.1.4 Head injury in children.</li>
<li id="ref-2">Emergency Medical Services Division, Ministry of Health, Bhutan. Clinical Orientation Manual 2018, chapter 11 (head injury). The Emergency Medical Kits booklet also warns against a nose airway with a broken skull base.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Antibiotic Guideline 2018: meningitis after head trauma or neurosurgery (adults); meningitis by germ (children).</li>
<li id="ref-4">Ratilal BO, et al. Antibiotic prophylaxis for preventing meningitis in patients with basilar skull fractures. Cochrane Database Syst Rev 2015; CD004884. <a href="https://doi.org/10.1002/14651858.CD004884.pub4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Tunkel AR, et al. 2017 IDSA clinical practice guidelines for healthcare-associated ventriculitis and meningitis. Clin Infect Dis 2017;64:e34–65. <a href="https://doi.org/10.1093/cid/ciw861" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Oh JW, et al. Traumatic cerebrospinal fluid leak: diagnosis and management. Korean J Neurotrauma 2017;13:63–7. <a href="https://doi.org/10.13004/kjnt.2017.13.2.63" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Vanderbilt University Medical Center trauma service. Antibiotic prophylaxis in cranio-facial trauma, 2026. <a href="https://www.vumc.org/trauma-and-scc/sites/default/files/public_files/Protocols/Antibiotics-in-Craniofacial-Trauma-v2026.pdf" target="_blank" rel="noopener">vumc.org</a></li>
<li id="ref-8">Eide JG, et al. Diagnostic accuracy of beta-2 transferrin gel electrophoresis for detecting CSF rhinorrhea. Laryngoscope 2025;135:94–6. <a href="https://doi.org/10.1002/lary.31845" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">MSD Manual Professional. Temporal bone fractures. msdmanuals.com (read Jan 2027).</li>
<li id="ref-10">MSD Manual Professional. Traumatic brain injury. msdmanuals.com (read Jan 2027).</li>
<li id="ref-11">Wolter G, et al. Intracranial injury following nasogastric tube placement after skull base surgery: a case report and systematic review. Cureus 2025;17:e89085. <a href="https://doi.org/10.7759/cureus.89085" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Brommeland T, et al. Best practice guidelines for blunt cerebrovascular injury. Scand J Trauma Resusc Emerg Med 2018;26:90. <a href="https://doi.org/10.1186/s13049-018-0559-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Kim DY, et al. Evaluation and management of blunt cerebrovascular injury: EAST guideline. J Trauma Acute Care Surg 2020;88:875–87. <a href="https://doi.org/10.1097/TA.0000000000002668" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Centers for Disease Control and Prevention. Pneumococcal vaccination: risk indications and schedules. cdc.gov (read Jan 2027).</li>
<li id="ref-15">Ryan S, et al. Ten-year analysis of complications related to simple basilar skull fractures in children. Pediatr Emerg Care 2024;40:137–40. <a href="https://doi.org/10.1097/PEC.0000000000002966" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Kadish HA, Schunk JE. Pediatric basilar skull fracture: do children with normal neurologic findings require hospitalization? Ann Emerg Med 1995;26:37–41. <a href="https://doi.org/10.1016/S0196-0644(95)70235-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Murillo A, et al. Diagnosis and management of pediatric blunt cerebrovascular injuries: a narrative review. J Clin Med 2026;15:4069. <a href="https://doi.org/10.3390/jcm15114069" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">National Essential Medicines List 2025, Bhutan; and the WHO immunization portal entry for Bhutan (PCV13 schedule).</li>
<li id="ref-19">Shu W, et al. Facial nerve decompression through an endoscopic transcanal approach for traumatic facial paralysis. J Int Adv Otol 2023;19:199–205. <a href="https://doi.org/10.5152/iao.2023.22924" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Yimam EW, et al. Imaging patterns of temporal bone fracture among patients with head injury, Ethiopia. Ethiop J Health Sci 2023;33:979–86. <a href="https://doi.org/10.4314/ejhs.v33i6.8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">World Health Organization. The WHO AWaRe antibiotic book. Geneva, 2022 (meningitis doses; paracetamol doses).</li>
<li id="ref-22">Lamore RF, et al. Pneumococcal vaccination rates and meningitis in acute CSF leak. Ann Otol Rhinol Laryngol 2024;133:975–8. <a href="https://doi.org/10.1177/00034894241273159" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Magit A, et al. Pediatric basilar skull fracture mechanisms and trends from 2007 to 2018. Otolaryngol Head Neck Surg 2021;164:1307–13. <a href="https://doi.org/10.1177/0194599820960727" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">McCutcheon BA, et al. Outcomes of isolated basilar skull fracture: readmission, meningitis, and CSF leak. Otolaryngol Head Neck Surg 2013;149:931–9. <a href="https://doi.org/10.1177/0194599813508539" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">US Food and Drug Administration. Prescribing information for ceftazidime, meropenem and ceftriaxone injection: children's doses in meningitis (read Jan 2027).</li>
<li id="ref-26">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: vancomycin, ceftriaxone.</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Status", "Note"], [
["Read in full or the needed section", "<span class='pass'>Yes</span>", "1, 2, 3, 6, 7, 9, 10, 11, 12, 14, 18, 21, 25, 26. For 5, the recommendation list on the society page"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "4, 8, 13, 15, 16, 22, 23, 24. Parts only of 17, 19, 20"],
["Meningitis doses", "<span class='pass'>Checked</span>", "Adult: Bhutan guideline, drug choice agrees with IDSA. Child: Bhutan guideline or WHO against the US label"],
["Bhutan table layout", "<span class='flag'>Caution</span>", "The printed meningitis table is hard to read. The child vancomycin limit is printed as 60 g/kg a day; this page reads it as 60 mg/kg"],
["Not found", "<span class='flag'>Gap</span>", "Bhutan case numbers, a safe time to fly, whether beta-2 transferrin is available here"],
["Calculator", "<span class='pass'>Tested</span>", "skullbasecalc"]], "qc")}
` }
]
});
})();
