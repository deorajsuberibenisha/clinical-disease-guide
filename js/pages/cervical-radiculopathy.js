/* Cervical radiculopathy — adults, rarely children */
registerPage({
id: "cervical-radiculopathy",
title: "Cervical Radiculopathy",
subtitle: "Arm pain from a pinched neck nerve: find the root, rule out the cord, give it time",
age: "Adults; rare in children", specs: ["medicine", "ortho", "neuro", "nsurg", "rehab", "emerg"],
keywords: ["cervical radiculopathy", "pinched nerve in the neck", "trapped nerve", "slipped disc neck", "cervical disc prolapse", "brachialgia", "arm pain", "Spurling test", "C6 radiculopathy", "C7 radiculopathy", "neck traction", "cervical collar", "epidural steroid", "ACDF", "foraminal stenosis", "gabapentin"],
related: ["neckpain-adult","cervical-spondylotic-myelopathy","sciatica-radiculopathy","neuropathic-pain","carpal-tunnel-adult","ulnar-neuropathy-cubital","brachial-plexopathy","shoulder-adult","spinal-epidural-abscess","spinal-cord-tumours","thoracic-outlet-syndrome","potts-adult"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A disc or bony spur irritates a nerve root in the neck. Pain runs down the arm, often with tingling, and sometimes with weakness. Most people get much better without surgery. The main job on day one is to make sure the spinal cord is safe.</p>
<div class="glance">
<div><h4>Typical patient</h4><p>Aged about 50, with neck pain and sharp pain down one arm. C7 is the root most often hit, then C6.${r(1, 9)}</p></div>
<div><h4>Check the cord every time</h4><p>Clumsy hands, unsteady walk, brisk reflexes, bladder trouble. Any of these means myelopathy until an MRI shows otherwise.${r(1, 2)}</p></div>
<div><h4>Urgent MRI</h4><p>Cord signs, fever or cancer history with pain, or weakness that is getting worse.${r(1, 2)}</p></div>
<div><h4>No red flag</h4><p>No scan at first. Image if there is no gain after 4–6 weeks.${r(1)} Check power again at 1–2 weeks (practical).</p></div>
<div><h4>Medicines</h4><p>Paracetamol or a short NSAID course. Nerve-pain medicines have little proof here. Try one, and stop it if it does not help.${r(14)}</p></div>
<div><h4>Collar or physiotherapy</h4><p>Either one eased arm pain faster over six weeks. By six months there was no difference from waiting.${r(7)}</p></div>
<div><h4>Surgery</h4><p>For cord signs, worsening weakness, or severe pain that stays after weeks of care. It works faster; later results are often similar.${r(3, 11, 12)}</p></div>
<div><h4>Neck steroid injection</h4><p>May ease pain for a few months. Rare harm is catastrophic: stroke, paralysis, death.${r(19, 20)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this condition.${r(25)} The 2025 medicines list has paracetamol, ibuprofen 400 mg, amitriptyline 25 mg, gabapentin 300 mg and prednisolone. Pregabalin and duloxetine were not found in it.${r(25)} MRI is at the national referral hospital (JDWNRH); physiotherapy is at JDWNRH, regional and many district hospitals, as on the <a href="#/d/neckpain-adult">neck pain page</a>. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>Radiculopathy means the nerve root is not working well: lost feeling, weakness or a lost reflex. Radicular pain is the shooting arm pain from the same root. They often come together, but pain can come alone.</p>
<ul><li>In one American county about 83 of every 100,000 people a year had it: 107 men and 64 women. The peak age was 50–54 years.${r(9)}</li>
<li>Only about 15% remembered a strain or injury before it. A clear disc prolapse was the cause in about 22%; the rest had wear-and-tear narrowing or both.${r(9)}</li>
<li>No Bhutan rate was found.</li></ul>
${tbl(["Cause", "Clue"], [
["Disc prolapse", "Younger adult, sudden severe pain"],
["Bony narrowing of the nerve canal", "Older adult, slow start, pain on looking up"],
["Less common: infection, tumour, fracture, shingles", "Fever, weight loss, night pain, injury, rash"]])}
<p>It matters for three reasons: pain can be severe, weakness can last, and the same disc can press on the cord. See <a href="#/d/cervical-spondylotic-myelopathy">cervical myelopathy</a>.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("How a neck nerve becomes painful", [
F.s("Disc bulge or bony spur narrows the root canal"), F.a,
F.s("Pressure and inflammation around the root"), F.a,
F.b([["Root irritated", F.ok("Shooting arm pain, tingling")], ["Root conducts badly", F.d("Numbness, weakness, lost reflex")], ["Cord also pressed", F.e("Myelopathy: urgent")]]), F.a,
F.ok("Irritation settles; pain eases over weeks to months")])}
<h3>Which root?</h3>
<p>In the neck the root leaves above its own bone. So the C6–C7 disc hits the C7 root. C8 leaves between C7 and T1.</p>
<h3>What usually happens</h3>
${tbl(["Time", "What studies saw"], [
["First 6 weeks", "Arm pain fell clearly even with no special treatment: about 19 points on a 100-point scale in the waiting group of a trial" + r(7)],
["4–6 months", "Most disc patients had a large improvement" + r(10)],
["6–12 months", "In a cohort that had care without surgery, 55% called themselves recovered" + r(27)],
["2–3 years", "About 83% of disc patients were fully recovered" + r(10)],
["About 5 years", "90% had no or mild symptoms. About 32% had a repeat episode and 26% had surgery at some point" + r(9)]])}
<p>These are different groups, so the numbers do not line up exactly. Tell the patient: improvement is likely, but it may take months, and some ache can stay.</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "Different views", "What this page does, and why"], [
["When to scan without red flags", "American family physicians: after 4–6 weeks without gain" + r(1) + ". Our <a href=\"#/d/neckpain-adult\">neck pain page</a>: 6–12 weeks", "Scan when the result would change care: from 4–6 weeks if pain is severe, up to 12 weeks if slowly improving. MRI is far away for many"],
["Collar", "Trial: a semi-hard collar with rest for 3 weeks, then weaned by week 6, eased arm pain" + r(7) + ". Neck pain page: avoid long use", "No conflict. Short use for root pain only, with a stop date. Never for months"],
["Manipulation", "Danish guide allows manual therapy" + r(17) + ". The spine society says benefit is uncertain and harm is possible" + r(3), "No fast thrust to the neck when there is weakness, numbness or cord signs. Gentle hands-on care is fine"],
["Traction", "Danish guide: may be tried" + r(17) + ". Trials disagree" + r(1) + " and certainty is very low" + r(30), "Only by a physiotherapist, and never with cord signs"],
["Acupuncture", "Danish guide advises against it for root pain" + r(17), "Not recommended"],
["Neck epidural steroid", "Neurology academy review: short-term relief, long-term unknown" + r(19) + ". US label: not approved for this route, with reports of stroke and death" + r(20), "Not a routine step. Specialist decision after MRI"],
["Surgery or not", "One 2026 analysis of 11 studies: no clear difference after 12 months" + r(12) + ". Another of five trials: surgery better, above all for disc prolapse" + r(13), "Early relief is the gain. Let the patient choose unless the cord or power is at risk"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Root by root</h3>
${tbl(["Root (disc)", "Pain", "Weak movement", "Numb area", "Reflex"], [
["C4 (C3–4)", "Lower neck, top of shoulder", "None reliable", "Cape area of the shoulder", "None"],
["C5 (C4–5)", "Neck, shoulder, outer upper arm", "Lifting the arm sideways, bending the elbow", "Outer upper arm", "Biceps"],
["C6 (C5–6)", "Outer arm and forearm to the thumb", "Bending the elbow, lifting the wrist up", "Outer forearm, thumb", "Brachioradialis"],
["C7 (C6–7)", "Back of the arm and forearm to the middle finger", "Straightening the elbow, bending the wrist down", "Back of forearm, middle finger", "Triceps"],
["C8 (C7–T1)", "Inner forearm to ring and little fingers", "Gripping: bending the fingers", "Inner forearm, little finger", "None"],
["T1 (T1–2)", "Inner forearm", "Spreading the fingers", "Inner forearm near the elbow", "None"]])}
<p>Table from an American review.${r(1)} Real patients overlap. Pain often does not follow the map, so trust weakness and reflexes more.</p>
<h3>Ask</h3>
<ul><li>Where does it run? What makes it worse: looking up, turning to that side, cough?</li>
<li>Does resting the hand on top of the head help? This points to a root.</li>
<li>Weak grip, dropping things, trouble with buttons, unsteady walk, bladder or bowel change, electric shock down the back on bending the neck.</li>
<li>Fever, weight loss, cancer, TB, injection drug use, HIV, steroids, recent fall.</li></ul>
<h3>Bedside tests and how good they are</h3>
${tbl(["Test", "How", "Accuracy", "Use"], [
["Spurling", "Tilt and extend the neck to the painful side; press gently down. Positive if arm pain comes", "Finds 38–98%; correct when negative in 84–100%" + r(4), "A positive test supports the diagnosis. Stop at the first arm pain"],
["Nerve stretch test (median)", "Arm out, wrist and elbow straightened, neck tilted away", "Finds 70%; correct when negative in 71%" + r(4), "Helpful only with others"],
["All four nerve stretch tests", "Median, two radial and ulnar positions", "Finds 97%; correct when negative in 51%" + r(4), "If all are negative, root pain is unlikely"],
["Hand on head", "Rest the palm on the head", "Finds 49%; correct when negative in 76%" + r(4), "Weak alone"],
["Gentle neck pull", "Lift the head; arm pain eases", "Finds 33%; correct when negative in 97%" + r(4), "Supports if positive"],
["Reflex loss", "Compare both sides", "Finds about 21–28%; correct when negative in 81–99%" + r(6), "Strong if present; absence means little"]])}
<p>The 2026 review rates this evidence as very low.${r(4)} In 85 patients checked against MRI, four signs were counted: neck pull, Spurling, turning under 60° to the painful side, and the median stretch test. With none, no one had root disease. With three, 78% did. With all four, all did.${r(5)} Only 27 of them had the disease, so treat this as a guide.</p>
${box("red", "Do not press or stretch the neck", `<p>after injury, with fever, known cancer or TB of the spine, rheumatoid neck disease, or any cord sign. Protect the neck and image first. This list is practical advice.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points towards it", "Quick check"], [
["Cervical myelopathy", "Clumsy hands, stiff legs, brisk reflexes", "Hoffmann sign, walking heel to toe, MRI. See <a href=\"#/d/cervical-spondylotic-myelopathy\">myelopathy</a>"],
["Carpal tunnel syndrome", "Night tingling in thumb to ring finger", "No weakness of elbow straightening or wrist lifting" + r(1) + ". See <a href=\"#/d/carpal-tunnel-adult\">carpal tunnel</a>"],
["Ulnar nerve at the elbow", "Little finger numb", "Bending the thumb tip stays strong" + r(1) + ". See <a href=\"#/d/ulnar-neuropathy-cubital\">ulnar nerve</a>"],
["Radial nerve branch trapped in the forearm", "Finger drop", "Elbow straightening and wrist bending stay strong" + r(1)],
["Shoulder disease", "Pain on moving the shoulder, not the neck", "See <a href=\"#/d/shoulder-adult\">shoulder pain</a>"],
["Brachial plexus inflammation", "Terrible shoulder pain for days, then weakness as pain fades", "Patchy weakness over several roots. See <a href=\"#/d/brachial-plexopathy\">brachial plexus</a>"],
["Shingles", "Burning pain, then rash in a band", "Look at the skin again after 2–3 days"],
["Heart attack", "Left arm pain with effort, sweat, breathlessness", "ECG first. See <a href=\"#/d/acs-adult\">heart attack</a>"],
["Tumour at the top of the lung", "Inner arm pain, small pupil, hand wasting, smoker", "Chest X-ray. See <a href=\"#/d/lung-cancer-adult\">lung cancer</a>"],
["Neck artery tear", "New severe neck pain or headache, droopy lid, dizziness", "Do not manipulate. See <a href=\"#/d/cervical-artery-dissection\">artery tear</a>"],
["Spine infection or TB", "Fever, night pain, weight loss", "ESR, CRP, MRI. See <a href=\"#/d/spinal-epidural-abscess\">epidural abscess</a> and <a href=\"#/d/potts-adult\">spinal TB</a>"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What to know"], [
["No test", "Clear root pain, no red flag, first weeks", "The diagnosis is clinical"],
["MRI neck", "Cord signs, suspected infection or tumour, lasting or worsening weakness, or no gain after 4–6 weeks" + r(1), "Best test. In fresh cases the right root was pressed in 73%, but 45% also showed pressure that did not fit the symptoms" + r(8)],
["Neck X-ray", "Injury, suspected cancer, or no gain after 4–6 weeks" + r(1), "Cannot show a nerve. About 65% of healthy people aged 50–59 have wear on X-ray" + r(1)],
["CT, or CT with contrast in the spinal fluid", "MRI not possible or unclear" + r(1, 3), "Shows bone well"],
["Nerve tests (EMG)", "Doubt between root and a trapped nerve in the arm" + r(1), "Evidence for routine use was not enough" + r(3) + ". Early tests can be normal"],
["ESR, CRP, blood count, sugar, HIV if at risk", "Fever, night pain, weight loss, diabetes", "Normal tests do not fully rule out infection"],
["ECG", "Any doubt about the heart", "Before neck tests"]])}
<p>In people over 64 with no symptoms, 57% had a disc prolapse on MRI and 26% had some cord contact.${r(1)} Treat the patient, not the picture. The scan must match the side and the root.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Level", "Findings", "Action"], [
["Emergency", "Cord signs that are new or getting worse, bladder or bowel change, weak legs, suspected abscess, injury with nerve signs", "Protect the neck, call, send the same day. An NHS spine pathway sends suspected cord pressure under two weeks old, or worsening, through the emergency department" + r(26)],
["Urgent: days", "Weakness that is getting worse, or movement not possible against gravity", "MRI and surgeon within days (practical time limit)"],
["Soon: within 2 weeks", "Stable clear weakness, or pain not controlled", "Review, then MRI"],
["Routine", "Pain and tingling only, or mild stable weakness", "Treat, check again in 1–2 weeks, decide at 4–6 weeks"]])}
<div class="calc" data-calc="cervradcalc"></div>
<h3>Grade the power the same way each visit</h3>
<p>5 normal; 4 weak against resistance; 3 only against gravity; 2 moves with gravity removed; 1 flicker; 0 none. Write root, side, grade and date.</p>
${tbl(["Place", "Can do"], [
["Primary health centre", "Root check, cord check, pain relief, work advice, recheck. Refer all red flags"],
["District hospital", "X-ray, ESR, physiotherapy where present, second-line medicine, phone a specialist"],
["Referral hospital (JDWNRH)", "MRI, spine surgery opinion, nerve tests where available"]])}
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step"], [
["Day 1", "Rule out cord, infection, tumour, fracture, heart. Record power. Explain the good outlook. Start simple pain relief"],
["Week 1–2", "Recheck power and cord signs. Keep moving. Add physiotherapy or a short collar if pain is strong"],
["Week 2–6", "If nerve pain disturbs sleep, try one nerve-pain medicine with a stop date"],
["Week 4–6", "Not better: MRI and specialist opinion"],
["Week 6–12", "Severe pain that matches the scan: discuss surgery. Improving: carry on"],
["Any time", "Cord sign or worse power: stop the plan and send urgently"]])}
<h3>Movement and physiotherapy</h3>
<ul><li>Stay active. Danish guidance supports information, activity, exercise and hands-on care.${r(17)}</li>
<li>In a trial of 205 people with pain for under a month, 12 physiotherapy sessions in 6 weeks with home exercise cut arm pain by about 12 points more than waiting (100-point scale). A semi-hard collar did the same. By 6 months all three groups were alike.${r(7)}</li>
<li>Start with easy neck turning, shoulder blade squeezes and a deep neck nod. Stop any exercise that sends pain further down the arm. This programme is practical advice.</li></ul>
<h3>Collar</h3>
<p>If used: semi-hard, daytime, for up to 3 weeks, then wean and stop by week 6.${r(7)} Do not drive in it. Not for plain neck ache.</p>
<h3>Sleep and work</h3>
<ul><li>One pillow that keeps the neck level. Try the hand on the head or a pillow under the arm.</li>
<li>Most can do light work at once. For 2–6 weeks avoid heavy lifting, loads on the head or from a forehead strap, long overhead work and long looking up.</li>
<li>Screen at eye level; move every 30 minutes. No driving if turning is limited or medicines cause sleepiness.</li>
<li>Farmers and drivers may need a letter for lighter duty. No trial sets these limits; they are practical advice.</li>
<li>After surgery, 85% of 3,929 working Swedes were back at one year, 67% full time.${r(29)}</li></ul>
<h3>Steroid injection into the neck canal</h3>
<p>A review of 90 trials in neck and back found a probable short-term fall in pain: about one in four more people gained. Long-term benefit is not known.${r(19)} The steroid label warns of spinal cord infarction, paralysis of legs or all limbs, blindness, stroke and death, with and without X-ray guidance. This use is not approved.${r(20)} It must never be done without imaging, and not in a district clinic.</p>
<h3>Surgery</h3>
${tbl(["Reason", "Timing"], [
["Cord compression with signs", "Urgent. See <a href=\"#/d/cervical-spondylotic-myelopathy\">myelopathy</a>"],
["Important weakness that is getting worse", "Within days to a few weeks. No trial gives an exact limit"],
["Severe arm pain after 6–12 weeks of good care, with a matching scan", "Planned, patient's choice. American family physicians suggest asking a surgeon after 4–8 weeks without gain" + r(1)],
["Mild stable symptoms", "Not needed"]])}
<ul><li>Common operations: disc removal with fusion from the front (ACDF), disc replacement, or opening the root canal from behind.</li>
<li>The spine society suggests surgery for faster relief.${r(3)} In a 2026 analysis of 384 patients, the gain in neck function at one year was only about 4 points on a 100-point scale, and arm pain was not clearly different. In the randomised trials alone, arm pain was about 10 points lower after surgery.${r(11)}</li>
<li>Risks include hoarse voice, trouble swallowing, infection, root or cord injury, and later wear at the next level. One lasting voice nerve injury was reported in that analysis.${r(11)}</li></ul>
${box("amber", "Avoid", `<p>bed rest, months in a collar, repeated scans without a question, two nerve-pain medicines at once, long opioid use, and neck thrusts.</p>`)}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>No medicine heals the root faster. A 2023 expert review found little proof for paracetamol, NSAIDs, gabapentin, pregabalin or amitriptyline in neck root pain.${r(14)} They are used for comfort. Give each a fair trial and a stop date.</p>
${tbl(["Medicine", "Adult dose", "Highest", "Cautions"], [
[dr("paracetamol"), "1 g by mouth every 6 hours" + r(21, 22), "1 g a dose, 4 g a day. 3 g a day with liver risk factors" + r(21), "Count hidden paracetamol in cold medicines"],
[dr("ibuprofen"), "400 mg three times a day with food, for 1–2 weeks" + r(21, 22), "MSF: 1,200 mg a day" + r(22) + ". Bhutan formulary allows 600 mg four times a day (2.4 g)" + r(21) + ". This page stops at 1,200 mg", "Not with ulcer or bleeding history, asthma set off by NSAIDs, heart failure, heart disease, kidney disease, blood thinners or late pregnancy"],
[dr("diclofenac") + " injection", "75 mg deep IM once; not more than 2 days" + r(21), "150 mg a day" + r(21), "Same as ibuprofen. Do not give both"],
[dr("amitriptyline"), "10–25 mg at night. Raise by 10–25 mg every 3–7 days if needed. Usual 25–75 mg" + r(21, 24), "75 mg as one dose; 100 mg a day" + r(21, 24) + ". Over 65 or heart disease: care above 75 mg" + r(24), "Not after recent heart attack, or with heart block or rhythm disease" + r(21) + ". Glaucoma, urine retention, suicide risk. Half a 25 mg tablet gives 12.5 mg. Wean over weeks"],
[dr("gabapentin"), "300 mg day 1, 300 mg twice day 2, 300 mg three times day 3. Then up by 300 mg every 2–3 days if it helps" + r(21, 23), "US label: 1,800 mg a day, no clear gain above" + r(23) + ". Formulary limit 3,600 mg" + r(21), "Lower in kidney disease (below). Sleepy, dizzy, falls. With opioids or lung disease it can stop breathing" + r(23) + ". Do not stop suddenly"],
[dr("prednisolone") + ", optional", "50 mg each morning for 5 days, then down to zero over 5 days" + r(18), "50 mg a day, 10 days in all", "One small trial of 59 people; its paper says both over and under one month of pain. Checked only to the end of treatment" + r(18) + ". Not with infection, TB, uncontrolled diabetes or any red flag"]])}
<h3>Gabapentin in kidney disease</h3>
${tbl(["Kidney function (mL/min)", "Whole day's dose" + r(21)], [
["50–80", "600–1,800 mg, in three doses"],
["30–50", "300–900 mg, in divided doses"],
["15–30", "300 mg on alternate days, up to 600 mg a day"],
["Under 15", "300 mg on alternate days, up to 300 mg a day"]])}
<h3>Honest notes</h3>
<ul><li>Gabapentin-type medicines did not work for root pain from the lower back and caused more harm than placebo.${r(16)} There is no good neck trial. In an American records study, neck patients given gabapentin had more side effects and more opioid use than those given an NSAID.${r(15)}</li>
<li>Amitriptyline takes 2–4 weeks to show its effect.${r(24)} Review at 4 weeks. If pain is not clearly better, wean off.</li>
<li>Pregabalin and duloxetine were not found in the Bhutan 2025 list.${r(25)} They have the same weak evidence here.</li>
<li>Opioids: only for a few days in severe pain, by a doctor. In Bhutan tramadol is listed as an injection only.${r(25)} It is not a home treatment for this.</li>
<li>Muscle relaxants such as diazepam: no useful proof was found. Avoid.</li></ul>
<h3>Children</h3>
${tbl(["Medicine", "Child dose", "Highest"], [
[dr("paracetamol"), "15 mg/kg by mouth every 6 hours" + r(22) + ". Example 20 kg: 300 mg", "1 g a dose; 60 mg/kg a day, never above 4 g" + r(22)],
[dr("ibuprofen"), "Over 3 months: 5–10 mg/kg three times a day" + r(22) + ". Example 20 kg: 100–200 mg", "400 mg a dose; 30 mg/kg a day, never above 1,200 mg" + r(22) + ". Bhutan lists only the 400 mg tablet, so small doses may not be possible" + r(25)]])}
<p>Amitriptyline is not licensed for pain under 18 years${r(24)} and gabapentin is not established for nerve pain in children.${r(23)} Leave these to a specialist.</p>
` },

{ id: "populations", title: "Children, pregnancy, older people and other groups", html: `
${tbl(["Group", "What changes"], [
["Children and teenagers", "Very rare. The youngest person in the large American study was 13" + r(9) + ". A reported teenager had neck bones joined from birth" + r(28) + ". Look for injury, infection, tumour or a bone problem. Refer every child with arm weakness; MRI early"],
["Newborn with a weak arm", "This is a birth nerve injury. See <a href=\"#/d/neonatal-brachial-plexus-palsy\">newborn arm palsy</a>"],
["Pregnancy", "Paracetamol first. Avoid NSAIDs in late pregnancy. Physiotherapy and short collar are fine. MRI without contrast if needed. Hand tingling is more often carpal tunnel"],
["Older people", "More cord disease and more falls. Check the walk. Start amitriptyline at 10–12.5 mg and gabapentin at 300 mg at night, or avoid both"],
["Diabetes", "Nerve and trapped-nerve disease can mimic or add. Steroids raise sugar"],
["Cancer, TB, HIV, injection drug use", "MRI early, even with a normal X-ray"],
["Rheumatoid arthritis or Down syndrome", "The top neck joint may be loose. No traction, no manipulation; X-ray first"],
["Blood thinners", "No neck injection without a specialist plan. No NSAID"]])}
<p>Rows without a number are practical advice.</p>
` },

{ id: "scenarios", title: "Hard situations and a worked case", html: `
${tbl(["Situation", "What to do"], [
["MRI shows two or three bad levels", "Match with side, weakness and reflex. Treat the level that fits"],
["Scan is normal, pain goes on", "13–15% of fresh cases had a normal-looking scan" + r(8) + ". Recheck shoulder, wrist, elbow, plexus, lung top"],
["Both arms tingle", "Think of the cord first, then both-sided carpal tunnel"],
["Pain gone but arm weak", "Not always good news. Check power the same day; consider nerve loss or plexus inflammation"],
["Asks for an injection", "Explain short relief and rare disaster. Offer time, physiotherapy or a surgeon's opinion"],
["Lives two days from Thimphu", "Phone with root, side, power grade and cord signs. Send a walking video. Agree a date for recheck"]])}
<h3>Worked case: a weaver who cannot push</h3>
<p>A 46-year-old weaver has had pain from the right neck to the middle finger for 10 days. She cannot push a door with that arm.</p>
<ol><li><b>Examine.</b> Elbow straightening 4 out of 5 on the right, triceps reflex lost, middle finger numb. Spurling brings the pain. Legs, walk and Hoffmann sign are normal. No fever. ECG normal.</li>
<li><b>Name it.</b> Right C7 root, mild weakness, no cord sign.</li>
<li><b>Act.</b> Explain. Paracetamol 1 g four times a day and ibuprofen 400 mg three times a day with food for 7 days. Loom work in short spells, no lifting. Physiotherapy referral. Back in 1 week, sooner if legs or bladder change.</li>
<li><b>One week.</b> Power still 4. Sleep is poor. Amitriptyline 12.5 mg at night is added, review in 4 weeks.</li>
<li><b>Five weeks.</b> Pain is half, power 4+. No scan now. Amitriptyline is weaned at 8 weeks.</li>
<li><b>If instead</b> power had dropped to 3, or the knee jerks had become brisk, she would have gone for MRI at once.</li></ol>
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "How it shows", "Action"], [
["Lasting weakness", "Wasting, no gain over weeks", "MRI, surgeon, strengthening"],
["Myelopathy", "Clumsy, unsteady, bladder change", "Urgent MRI"],
["Long-term pain", "Over 3 months", "See <a href=\"#/d/neuropathic-pain\">nerve pain</a>; check mood, sleep and work"],
["Medicine harm", "Bleeding ulcer, kidney injury, falls, sleepiness", "Stop; short courses only"],
["After surgery: swelling in the neck", "Trouble breathing or swallowing in the first hours or days", "Emergency. Sit up, oxygen, call the surgeon and airway team; the wound may need opening"],
["After surgery: new shoulder weakness", "C5 palsy, days later", "Call the surgeon. In one series of 63, about 79% recovered fully" + r(31)],
["After injection", "Weak limbs, blindness, drowsy within minutes to 2 days", "Emergency; stroke and cord care"]])}
` },

{ id: "followup", title: "Follow-up, prevention and patient advice", html: `
${tbl(["When", "Check"], [
["1–2 weeks", "Power grade, cord signs, pain, sleep, medicine harm"],
["4–6 weeks", "Is it clearly better? If not, MRI or specialist"],
["3 months", "Work, mood, stop medicines"],
["Later", "Only if it returns. About one in three has another episode" + r(9)]])}
<h3>Tell the patient</h3>
<ul><li>A nerve in your neck is irritated. Most people improve over weeks to months without surgery.</li>
<li>Gentle movement is safe. Pain does not always mean damage.</li>
<li><b>Come back the same day if:</b> your hands get clumsy, your legs feel weak or stiff, you walk unsteadily, you cannot pass or hold urine, the arm gets weaker, or you have fever.</li>
<li>Do not let anyone jerk or crack your neck.</li></ul>
<p>Prevention: no method is proven. Good lifting habits, breaks, fitness and not smoking are sensible.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Arm pain from the neck", [
F.s("Neck and arm pain, tingling or weakness"), F.a,
F.d("Cord signs, fever, cancer, injury, or chest pain?"), F.a,
F.b([["Yes", F.e("Same-day action: protect neck, ECG, MRI, refer")], ["No", F.s("Find the root: weakness, reflex, feeling")]]), F.a,
F.d("Weakness getting worse, or under 3 out of 5?"), F.a,
F.b([["Yes", F.e("MRI and surgeon within days")], ["No", F.s("Explain, pain relief, move, physiotherapy or short collar")]]), F.a,
F.s("Recheck at 1–2 weeks"), F.a,
F.d("Clearly better at 4–6 weeks?"), F.a,
F.b([["Yes", F.ok("Carry on, stop medicines")], ["No", F.s("MRI; discuss surgery if it matches")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Test the legs in every arm pain.</b></li>
<li>Weak elbow straightening plus a lost triceps reflex is C7. Carpal tunnel never does that.</li>
<li>Pain that eases with the hand on the head suggests a root. Pain on lifting the arm suggests the shoulder.</li>
<li>Write the power grade. Without it nobody can say that it got worse.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Missing cord signs", "Lasting disability", "Hoffmann, knee reflexes, walk, each visit"],
["MRI for everyone in week one", "Shows harmless wear; worry and travel", "Scan by red flag or at 4–6 weeks"],
["Operating on a picture", "Wrong level, no relief", "Symptoms must match"],
["Collar for months", "Stiff, weak neck", "Up to 3 weeks, then wean"],
["Raising gabapentin without benefit", "Falls, sleepiness, slow breathing", "Stop if no gain"],
["Calling left arm pain a neck problem", "Missed heart attack", "ECG first"],
["Forceful neck treatment", "Cord or artery injury", "Gentle exercise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which root gives a lost triceps reflex?", "C7.")}
${qa("Student", "Which disc usually presses the C6 root?", "C5–C6.")}
${qa("Student", "Name three signs of cord trouble.", "Clumsy hands, unsteady walk, brisk reflexes or a Hoffmann sign.")}
${qa("Intern/MO", "Pain to the thumb for 5 days, normal power, no red flag. Scan?", "No. Treat, recheck at 1–2 weeks, and scan at 4–6 weeks if there is no gain.")}
${qa("Intern/MO", "What does a negative Spurling test tell you?", "Not much alone. It misses many cases. Four negative nerve stretch tests are more useful to make root pain unlikely.")}
${qa("Intern/MO", "What is the usual top dose of amitriptyline for a fit adult, and for a 72-year-old?", "No single dose over 75 mg and 100 mg a day. At 72, take care above 75 mg and start at 10–12.5 mg.")}
${qa("Intern/MO", "Who should get a collar?", "Someone with strong fresh root pain, for up to 3 weeks with a weaning date.")}
${qa("Specialist", "What did the Dutch trial of collar, physiotherapy and waiting show?", "Collar and physiotherapy each cut arm pain about 12 points more at 6 weeks. At 6 months there was no difference.")}
${qa("Specialist", "How often does MRI show pressure that does not fit the symptoms?", "In 45% of patients with fresh root disease in one study.")}
${qa("Specialist", "How should surgery be presented when power is stable?", "Faster relief, but results after a year are similar in many studies. Reviews disagree, and disc prolapse may gain more.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Childress MA, Becker BA. Nonoperative management of cervical radiculopathy. Am Fam Physician 2016;93:746–54. <a href="https://www.aafp.org/pubs/afp/issues/2016/0501/p746.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Childress MA, Stuek SJ. Neck pain: initial evaluation and management. Am Fam Physician 2020;102:150–6. <a href="https://www.aafp.org/pubs/afp/issues/2020/0801/p150.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">North American Spine Society. Diagnosis and treatment of cervical radiculopathy from degenerative disorders. <a href="https://www.spine.org/Portals/0/assets/downloads/ResearchClinicalCare/Guidelines/CervicalRadiculopathy.pdf" target="_blank" rel="noopener">Guideline</a></li>
<li id="ref-4">Thoomes EJ, Arvanitidis M, van Geest S, et al. Diagnostic accuracy of physical examination tests for painful cervical radiculopathy. BMC Musculoskelet Disord 2026;27:338. <a href="https://doi.org/10.1186/s12891-026-09551-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Grondin F, Cook C, Hall T, et al. Independent validation of a clinical prediction rule for cervical radiculopathy. Braz J Phys Ther 2026;30:101581. <a href="https://doi.org/10.1016/j.bjpt.2026.101581" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Yousif MS, Occhipinti G, Bianchini F, et al. Neurological examination for cervical radiculopathy: a scoping review. BMC Musculoskelet Disord 2025;26:334. <a href="https://doi.org/10.1186/s12891-025-08560-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Kuijper B, Tans JT, Beelen A, et al. Cervical collar or physiotherapy versus wait and see policy for recent onset cervical radiculopathy: randomised trial. BMJ 2009;339:b3883. <a href="https://doi.org/10.1136/bmj.b3883" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Kuijper B, Tans JT, van der Kallen BF, et al. Root compression on MRI compared with clinical findings. J Neurol Neurosurg Psychiatry 2011;82:561–3. <a href="https://doi.org/10.1136/jnnp.2010.217182" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Radhakrishnan K, Litchy WJ, O'Fallon WM, Kurland LT. Epidemiology of cervical radiculopathy: Rochester, Minnesota, 1976–1990. Brain 1994;117:325–35. <a href="https://doi.org/10.1093/brain/117.2.325" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Wong JJ, Côté P, Quesnele JJ, et al. Course and prognostic factors of symptomatic cervical disc herniation with radiculopathy. Spine J 2014;14:1781–9. <a href="https://doi.org/10.1016/j.spinee.2014.02.032" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Santos M, de Barros B, Awwad M, Abdullah F. ACDF versus conservative management for degenerative cervical radiculopathy: systematic review. J Spine Surg 2026;12. <a href="https://doi.org/10.21037/jss-2026-0382" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Kale KM, Chai YH, Patel S, et al. Nonoperative management and surgery for cervical radiculopathy: meta-analysis. Spine 2026;51:E487–99. <a href="https://doi.org/10.1097/brs.0000000000005704" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Dar KH, Alzarooni A, Kaczmarek J, et al. Nonsurgical versus surgical treatment for cervical radiculopathy: meta-analysis of randomised trials. Eur J Orthop Surg Traumatol 2026;36:181. <a href="https://doi.org/10.1007/s00590-026-04755-5" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Peene L, Cohen SP, Brouwer B, et al. Cervical radicular pain. Pain Pract 2023;23:800–17. <a href="https://doi.org/10.1111/papr.13252" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Baumann AN, Trager RJ, McGlamery D, et al. Gabapentin versus NSAIDs for cervical radiculopathy. J Clin Neurosci 2026;146:111896. <a href="https://doi.org/10.1016/j.jocn.2026.111896" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Enke O, New HA, New CH, et al. Anticonvulsants in low back pain and lumbar radicular pain. CMAJ 2018;190:E786–93. <a href="https://doi.org/10.1503/cmaj.171333" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Kjaer P, Kongsted A, Hartvigsen J, et al. Danish guidelines for recent onset neck pain or cervical radiculopathy. Eur Spine J 2017;26:2242–57. <a href="https://doi.org/10.1007/s00586-017-5121-8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Ghasemi M, Masaeli A, Rezvani M, et al. Oral prednisolone in the treatment of cervical radiculopathy: randomised trial. J Res Med Sci 2013;18:S43–6. <a href="https://europepmc.org/article/PMC/PMC3743318" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-19">Armon C, Narayanaswami P, Potrebic S, et al. Epidural steroids for cervical and lumbar radicular pain: AAN review. Neurology 2025;104:e213361. <a href="https://doi.org/10.1212/wnl.0000000000213361" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Methylprednisolone acetate injection, United States label (epidural warning). <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a363f0cd-9c8e-4622-9271-171706846b96" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-21">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (paracetamol, ibuprofen, diclofenac, amitriptyline, gabapentin).</li>
<li id="ref-22">Médecins Sans Frontières. Essential drugs: paracetamol (Oct 2024) and ibuprofen. <a href="https://medicalguidelines.msf.org/sites/default/files/pdf/guideline-339-en.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-23">Gabapentin capsules, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=969cccfc-e56a-49da-9d36-47c0c3fad7f8" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-24">Amitriptyline tablets, United Kingdom product sheet. <a href="https://www.medicines.org.uk/emc/product/14334/smpc" target="_blank" rel="noopener">emc</a></li>
<li id="ref-25">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024 (searched: no section on this condition).</li>
<li id="ref-26">South Tees Hospitals NHS. Clinical management guidelines: spinal pathway, December 2025. <a href="https://www.southtees.nhs.uk/wp-content/uploads/2026/05/Clinical-Management-Guidelines-Spinal-Pathway-December-2025-v2.3.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-27">Sleijser-Koehorst MLS, et al. Clinical course and prognostic models for the conservative management of cervical radiculopathy. Eur Spine J 2018;27:2710–9. <a href="https://doi.org/10.1007/s00586-018-5777-8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">Samartzis D, Lubicky JP, Herman J, et al. Symptomatic cervical disc herniation in a pediatric Klippel-Feil patient. Spine 2006;31:E335–8. <a href="https://doi.org/10.1097/01.brs.0000217628.32344.73" target="_blank" rel="noopener">doi</a></li>
<li id="ref-29">El-Hajj VG, Gustafsson MRV, et al. Return to work after surgery for cervical radiculopathy: Swedish cohort of 3,929 patients. Neurosurgery 2026;99:671–80. <a href="https://doi.org/10.1227/neu.0000000000003927" target="_blank" rel="noopener">doi</a></li>
<li id="ref-30">Plener J, Csiernik B, To D, et al. Conservative management of cervical radiculopathy: a systematic review. Clin J Pain 2023;39:138–46. <a href="https://doi.org/10.1097/ajp.0000000000001092" target="_blank" rel="noopener">doi</a></li>
<li id="ref-31">Ago K, Nagoshi N, Yamane J, et al. Clinical course and prognostic factors of C5 palsy after cervical spine surgery. Keio J Med 2026. <a href="https://doi.org/10.2302/kjm.2026-0006-oa" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Point", "Status"], [
["Read in full or in the relevant part", "<span class='pass'>1–7, 11, 18, 20–26</span>"],
["Read as abstract only", "<span class='flag'>8–10, 12–17, 19, 27–31</span>. Full papers may hold more detail"],
["Doses", "<span class='pass'>Two sources for paracetamol, ibuprofen, amitriptyline and gabapentin</span>. Diclofenac injection and the kidney table rest on the Bhutan formulary; the prednisolone course rests on one small trial"],
["Accuracy of tests", "<span class='flag'>Very low certainty</span>. The four-sign rule rests on one study of 85 people"],
["Practical advice without a trial", "<span class='flag'>Work limits, first exercises, time limits for weakness, list of people whose neck must not be stretched, and the special groups table</span>"],
["Not found", "<span class='flag'>Bhutan rate, a guideline for children, a proven time limit for surgery when power falls</span>"]], "qc")}
` }
]});
