/* Peripheral nerve injury (limbs), batch N-466, 1 Jan 2027. Sources are listed in the references and the quality check section. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "peripheral-nerve-injury",
title: "Peripheral nerve injury of the limbs",
subtitle: "Cut, crushed, stretched or compressed limb nerves: bedside tests, when to explore, and recovery",
age: "All ages", specs: ["ortho", "surg", "emerg", "neuro", "rehab"],
keywords: ["peripheral nerve injury", "nerve cut", "nerve laceration", "neurapraxia", "neuropraxia", "axonotmesis", "neurotmesis", "Seddon", "Sunderland", "wrist drop", "foot drop", "claw hand", "median nerve injury", "ulnar nerve injury", "radial nerve injury", "sciatic nerve injection injury", "injection palsy", "tourniquet palsy", "plaster palsy", "Tinel sign", "nerve repair", "nerve graft", "neuroma", "numb hand after cut", "digital nerve"],
related: ["hand-injuries","radial-peroneal-nerve-palsy","flexor-tendon-injury","compartment-syndrome-limb","supracondylar-child","humerus-fractures-adult","brachial-plexopathy","neonatal-brachial-plexus-palsy","nerve-conduction-emg","neuropathic-pain","complex-regional-pain-syndrome","ulnar-neuropathy-cubital","carpal-tunnel-adult","wounds","leprosy","fracture-rehab"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Any limb wound, fracture or dislocation can hide a nerve injury. Test and write down movement and feeling for each main nerve before anaesthetic, before reduction or plaster, and again afterwards.${r(3)} A nerve that is not working under a cut should be treated as a cut nerve until a surgeon has seen it.</p>
<div class="glance">
<div><h4>Cut with a deficit</h4><p>Specialist advice within 24 hours.${r(3)} Best results come from repair within 24 hours; aim for no later than 14 days.${r(5)}</p></div>
<div><h4>Dislocation with a deficit</h4><p>Reduce at once.${r(3)} Recheck the nerve straight after.</p></div>
<div><h4>New deficit in a plaster or bandage</h4><p>Loosen or split everything down to the skin and reposition the limb. Not better: urgent senior advice.${r(3)}</p></div>
<div><h4>Closed injury, limb otherwise safe</h4><p>Often a conduction block that recovers fully within about 3 months.${r(4)} Re-examine on a fixed plan; do not just wait.</p></div>
<div><h4>Nerve tests</h4><p>Not reliable before 7 to 10 days. First useful study at about 2 weeks.${r(4)}</p></div>
<div><h4>Regrowth</h4><p>About 1 mm a day after a delay of about 1 month.${r(5, 6)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The national guideline lists motor and sensory examination for peripheral nerve injury in its trauma table, but has no section on treating it.${r(1)} A PHC or 10-bedded hospital can do the most useful things: examine, record, control bleeding, clean, splint, give tetanus cover and refer early. ${dr("amitriptyline")} 25 mg and ${dr("gabapentin")} 300 mg are on the essential medicines list down to district hospitals.${r(2)} Where nerve repair is done differs: phone the regional referral hospital or JDWNRH; local practice may differ.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A limb nerve carries movement, feeling, and the nerve supply to sweat glands and small blood vessels. Injury may be from a cut, a stretch, pressure, crush, heat, an injection into the nerve, or poor blood supply. In the arm the radial nerve is injured most, then the ulnar and median; in the leg the sciatic is injured most, then the peroneal (fibular).${r(23)}</p>
${tbl(["How it happens", "Common example", "What is likely"], [
["Cut", "Glass or knife at the wrist, palm or finger", "Nerve partly or fully divided. Will not heal unless repaired"],
["Fracture", "Radial nerve with a humeral shaft fracture; median nerve with an extension-type supracondylar fracture in a child" + r(6), "Mostly a stretched or bruised nerve in continuity. A few are trapped in the fracture"],
["Dislocation", "Axillary nerve with the shoulder" + r(7) + "; nerve at the elbow", "Stretch. Urgent reduction takes the tension off"],
["Pressure", "Tight plaster, tourniquet, crossed legs, long surgery, crutch in the armpit", "Conduction block if short; axon loss if long"],
["Injection", "Sciatic nerve after an injection in the buttock" + r(10), "Chemical and needle damage, often very painful"],
["Gunshot or blast", "See " + P("gunshot-wounds", "Gunshot wounds"), "The damaged length is not clear at first" + r(5)]
])}
<p><b>Injury caused by treatment matters:</b> published series put it at 8% to 25% of all peripheral nerve injuries.${r(4)} Injury at birth is a different subject: see ${P("neonatal-brachial-plexus-palsy", "Newborn brachial plexus palsy")}.</p>
` },

{ id: "patho", title: "What happens to the nerve", html: `
${F.chart("From injury to recovery", [
F.s("Nerve pressed, stretched or cut"), F.a,
F.d("Is the axon still whole?"), F.a,
F.b([["Yes", F.ok("Neurapraxia: signal blocked at one point, nerve beyond it still conducts. Recovers fully, usually within 3 months")], ["No", F.s("Axonotmesis or neurotmesis: the part beyond the injury dies back (Wallerian degeneration)")]]), F.a,
F.d("Is the supporting tube still whole?"), F.a,
F.b([["Yes", F.s("Axons can grow back about 1 mm a day")], ["No", F.e("No useful recovery unless the ends are joined or grafted")]]), F.a,
F.s("Muscle must be reached in time: the motor end-plates are lost by about 1 year")])}
<p>In the first group, sweating and skin blood flow are usually kept. When axons are lost, the skin becomes dry and red, nerve pain may start, and a tingling point on tapping (Tinel sign) moves slowly down the limb as the nerve grows.${r(4)}</p>
<p><b>Why time matters.</b> Axons must reach the muscle end-plates within about 1 year of injury.${r(5)} So a high cut, far from the hand, has less spare time than a cut at the wrist.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Question", "What sources say", "Use here"], [
["How soon should a cut nerve be repaired?", "British standard: formal advice within 24 hours." + r(3) + " A 2021 review: mixed or motor nerves within 24 hours if possible; late arrivals within 14 days of being seen if the injury is under 6 months old; digital and other sensory nerves within 14 days." + r(5) + "", "Call the same day. Travel time in Bhutan makes the early call more, not less, important"],
["Radial palsy with a closed humeral fracture", "Older teaching was to explore if it appeared after reduction. Recent children's guidance no longer treats that alone as a reason." + r(6) + " The British standard still asks for immediate advice on a new deficit after a procedure.", "New deficit after reduction: phone the surgeon at once and let them decide"],
["When to do nerve tests in a child's fracture", "Ulnar palsy with forearm fracture: 3 to 6 weeks. Radial palsy with humeral fracture: some experts wait until 6 months." + r(6), "Examination comes first. Test only if the result will change the plan"],
["Blunt or gunshot injury", "Waiting 2 to 3 weeks lets the edge of the damaged nerve show itself." + r(5) + "", "Clean and cover the wound now; plan the nerve repair with the surgeon"],
["When to refer a closed pressure palsy", "This app's page " + P("radial-peroneal-nerve-palsy", "Radial and peroneal nerve palsy") + ": no recovery by 6 to 8 weeks. Reviews of injury and fracture: 3 to 4 months" + r(4, 6), "Pressure palsy of the radial or peroneal nerve with no change by 6 to 8 weeks: test and refer. Other closed injuries: by 12 weeks"],
["Raising gabapentin", "One Scottish guideline goes up by 300 mg each week;" + r(15) + " the Northern Ireland formulary goes up by 300 mg each day to a usual maximum of 1,800 mg a day, and sees little gain above 2,400 mg." + r(16), "Weekly steps are safer for outpatients, older people and those on other sedatives"]
])}
` },

{ id: "presentation", title: "Clinical features and bedside tests", html: `
<h3>Ask</h3>
<ul><li>What happened, what object, when, and was weakness or numbness there at once or only after treatment (reduction, injection, plaster, tourniquet, nerve block)?</li>
<li>Burning or electric pain? Nerve pain means axons are damaged, so do not call it a simple neurapraxia.${r(4)}</li>
<li>Which hand is dominant, what work, and did the limb have any weakness before (diabetes, ${P("leprosy", "leprosy")})?</li></ul>
<h3>Examine: one movement and one skin spot for each nerve</h3>
${tbl(["Nerve", "Ask the patient to", "Test feeling at", "Typical look when lost"], [
["Axillary", "Lift the arm out to the side (deltoid)" + r(7), "Skin over the lower deltoid" + r(7), "Flat shoulder, weak lift after a shoulder dislocation"],
["Musculocutaneous", "Bend the elbow with the palm up (biceps, brachialis)" + r(7), "Thumb side of the forearm, not the hand" + r(7), "Weak elbow bending"],
["Radial", "Lift the wrist and straighten the fingers", "Back of the first web space (between thumb and index)" + r(6, 21), "Wrist drop"],
["Posterior interosseous branch of radial", "Thumbs up" + r(6), "No skin spot", "Wrist still lifts but fingers and thumb do not straighten" + r(6)],
["Median", "Lift the thumb away from the palm" + r(7), "Tip of the index finger, palm side" + r(6), "Cannot oppose; high injury also loses bending of thumb, index and middle fingertip joints" + r(7)],
["Anterior interosseous branch of median", "Make a round OK sign" + r(6), "No skin spot", "Thumb and index pinch flat, not round"],
["Ulnar", "Spread the fingers against resistance" + r(6), "Tip of the little finger, palm side" + r(6), "Clawing of ring and little fingers; Froment sign: thumb tip bends when gripping paper" + r(6)],
["Femoral", "Straighten the knee" + r(8), "Front and inner thigh; inner leg" + r(8), "Knee gives way"],
["Common peroneal (fibular)", "Lift the foot and turn it outward" + r(9), "Front-outer lower leg and top of the foot" + r(9), "Foot drop, high-stepping walk"],
["Tibial", "Push the foot down, curl the toes" + r(8), "Sole of the foot" + r(8), "Cannot stand on tiptoe"],
["Sciatic", "All of the peroneal and tibial movements", "Below the knee, both areas above" + r(9), "Flail foot; peroneal part is often worse" + r(10)]
])}
<h3>Finger nerves</h3>
<p>Before any digital block, compare light touch on both sides of the fingertip with the other hand. Numbness on one side under a cut means a cut digital nerve until proved otherwise. Test both finger tendons at the same time: ${P("flexor-tendon-injury", "Flexor tendon injury")}.</p>
<h3>Children and patients who cannot help</h3>
<p>Play the three hand games: thumbs up, OK sign, spread fingers.${r(6)} In a small or sleepy child look for a dry patch of skin, or soak the fingers in warm water: skin without a nerve supply does not wrinkle.${r(6)} If you cannot test, write "not able to test" and repeat later. Never write "nerves intact" by guess.</p>
${box("red", "Red flags", `<ul><li>Cut or stab wound with any loss of feeling or movement</li><li>Weakness that gets worse or appears after reduction, plaster, surgery or a nerve block that should have worn off</li><li>Severe and rising pain, pain on passive stretch, tense swelling: ${P("compartment-syndrome-limb", "compartment syndrome")} until proved otherwise</li><li>Cold, pale or pulseless limb</li><li>Joint still out of place with a deficit</li><li>Severe burning nerve pain</li></ul>`)}
<h3>The typical patient</h3>
<p>A carpenter cuts the front of his wrist on glass. The skin wound is 2 cm and bleeding has stopped. His fingers bend, but the tip of the index finger feels dull and he cannot lift the thumb away from the palm. The small wound hides a divided median nerve.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points to it", "How to tell it apart"], [
["Compartment syndrome", "Pain out of proportion, tense limb, pain on stretch", "An emergency in its own right: release as soon as it is diagnosed. Do not wait: in one series 68% regained normal function when released within 12 hours, against 8% when later" + r(5) + ". See " + P("compartment-syndrome-limb", "Compartment syndrome")],
["Arterial injury", "Cold, pale, weak pulse, large bleed", "Check pulse and refill. A limb without blood also goes numb and weak"],
["Tendon injury", "One joint does not move, feeling normal", "Passive wrist movement should still make the fingers move if tendons are whole. See " + P("flexor-tendon-injury", "Flexor tendon injury")],
["Neck or back root problem", "Neck or back pain, pattern wider than one nerve", "Foot drop from the L5 root also weakens turning the foot in and lifting the hip sideways" + r(9) + ". See " + P("sciatica-radiculopathy", "Sciatica")],
["Plexus injury", "Several nerves at once after a fall from a motorcycle or height", P("brachial-plexopathy", "Brachial plexopathy")],
["Stroke or spinal cord", "Brisk reflexes, stiffness, upgoing toe", "Look at the face, speech and other limb"],
["Slow pressure on a nerve", "Weeks to months, night symptoms", P("carpal-tunnel-adult", "Carpal tunnel") + ", " + P("ulnar-neuropathy-cubital", "ulnar nerve at the elbow")],
["Leprosy", "Thick nerve, numb skin patch", P("leprosy", "Leprosy") + "; sudden nerve pain or weakness: " + P("leprosy-reactions", "leprosy reactions")],
["Snake bite, toxin, general neuropathy", "Both sides, or eyelids and breathing involved", "Full neurological examination"],
["Pain stops movement", "All muscles seem weak", "Repeat after pain relief, but before a nerve block"]
])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What it tells you"], [
["X-ray of the injured part, and for glass or metal", "Same day", "Fracture, dislocation, fragment. See " + P("soft-tissue-foreign-body", "Soft-tissue foreign body")],
["Surgical exploration", "Open wound with a deficit", "The only way to be sure. Nerve tests must never delay it" + r(4)],
["Ultrasound by someone trained", "Any time", "May show a nerve that is cut, trapped or has a neuroma" + r(4, 6)],
["MRI", "Suspected blood clot or unclear deep lesion", "Clot, mass, root or plexus injury" + r(4)],
["Nerve conduction study", "Not before 7 to 10 days; first at about 2 weeks", "Signal kept beyond the injury: conduction block. Signal lost by 2 weeks: axon loss" + r(4)],
["Needle EMG", "From 10 to 30 days", "Fibrillations show that muscle has lost its nerve" + r(4) + ". Later it can show early re-supply"],
["Repeat tests", "After a procedure or compression injury: about 6 weeks, then 12 weeks" + r(5), "No change at 12 weeks is a reason to explore"]
])}
<p><b>A normal early test does not mean a normal nerve.</b> In the first days the cut end still conducts. What tests can show is explained in ${P("nerve-conduction-emg", "Nerve conduction and EMG")}.</p>
<p>Blood tests are only for other reasons: surgery, infection, or a second cause such as diabetes.</p>
` },

{ id: "staging", title: "Grading and recovery calculator", html: `
${tbl(["Seddon", "Sunderland", "What is damaged", "Recovery without surgery"], [
["Neurapraxia", "1", "Insulating layer only", "Full, usually within 3 months" + r(4)],
["Axonotmesis", "2", "Axon; the tubes are whole", "Good; regrowth up to 2 to 3 mm a day" + r(4)],
["Axonotmesis", "3", "Axon and its tube", "Partial; 1 mm a day or less" + r(4)],
["Between the two", "4", "All but the outer sheath; scar blocks the way", "None that is useful; the Tinel point stays still" + r(4)],
["Neurotmesis", "5", "Nerve fully divided", "None; needs repair" + r(4)],
["Mixed", "6", "Different grades in one nerve", "Different for each part" + r(5)]
])}
<p>You cannot grade on day 1 in a closed injury. Grade by watching: recovery by 3 months suggests grade 1; a Tinel point that moves down suggests 2 or 3; a fixed one suggests 4 or 5.</p>
<div class="calc" data-calc="nerveregrowcalc"></div>
<p><b>Worked sum.</b> Radial nerve cut in the upper arm, 150 mm above the first forearm muscle. 150 mm at 1 mm a day is 150 days, plus about 30 days of delay, so about 180 days or 6 months after repair. If nothing has returned by then, do not keep waiting.</p>
` },

{ id: "manage", title: "Management", html: `
<h3>A. First hour, at any facility</h3>
<ol><li>Treat life threats first. Stop bleeding with direct pressure. Do not clamp blindly in a wound: nerves run beside arteries.</li>
<li>Check pulse, skin colour, movement and feeling. Write the findings with the time.${r(3)}</li>
<li>Reduce a dislocation straight away. Reduce and hold an unstable fracture as soon as it is safe.${r(3)} Recheck the nerve.</li>
<li>Clean the wound, give tetanus cover (${P("wounds", "Wounds")}; ${P("tetanus-adult", "Tetanus")}), take an X-ray if glass, metal or fracture is possible.</li>
<li>Cover, splint in a safe position, raise the limb, give pain relief.</li>
<li>Phone the surgeon. Do not use a long-acting nerve block before the examination has been recorded.</li></ol>
<h3>B. Who needs surgery, and how fast</h3>
${tbl(["Situation", "Action", "Time"], [
["Nerve damaged during an operation", "Call a nerve surgeon from theatre" + r(3), "Immediately"],
["New deficit after surgery, reduction or plaster, not better after bandages are loosened, plaster split to the skin and limb gently repositioned", "Senior and specialist advice" + r(3), "Immediately"],
["Cut or penetrating wound with a deficit", "Formal specialist advice, plan exploration" + r(3), "Within 24 hours"],
["Fracture with nerve injury, fracture not being operated", "Specialist advice" + r(3), "Within 24 hours"],
["Fracture with nerve injury that will be fixed", "Specialist advice" + r(3), "Before the operation"],
["Compression by clot, swelling or a misplaced fragment, still present at 2 hours", "Consider release" + r(5), "Within 8 hours"],
["Mixed or motor nerve cut", "Direct repair without tension" + r(5), "Within 24 hours if possible; otherwise within 14 days"],
["Digital or other sensory nerve cut", "Repair" + r(5), "Within 14 days; late cases up to 3 months"],
["Crush, blast or gunshot", "Clean now, define the damage and repair or graft later" + r(5), "2 to 3 weeks"],
["Closed injury with no recovery", "Explore, or refer for it" + r(4, 6), "Decide at 3 to 4 months, earlier if pain is severe or the deficit is complete and worsening"],
["More than 6 months", "Graft, nerve transfer or tendon transfer" + r(5), "Refer now; tendon transfer can still help later"]
])}
<h3>C. In theatre without a nerve surgeon</h3>
<p>Wash out, remove dead tissue, stop bleeding with fine bipolar or ties away from the nerve. If a cut nerve is seen, do not trim it. Mark each end with a coloured 4-0 non-absorbable stitch so it does not pull back and can be found.${r(4)} Record the level and draw it. Close or cover the skin, splint, and transfer.</p>
<h3>D. Closed injury: watch on purpose</h3>
<ul><li>See at 2 weeks, 6 weeks and 12 weeks. At each visit grade power from 0 to 5, mark the numb area, and mark the Tinel point in centimetres from a bone.</li>
<li>Humeral shaft fracture in a child with radial palsy: refer if no sign of recovery at 6 weeks.${r(6)} Other children's fractures: refer if nothing by 3 to 4 months.${r(6)}</li>
<li>Wrist drop or foot drop from pressure: refer if there is no recovery by 6 to 8 weeks, as on ${P("radial-peroneal-nerve-palsy", "Radial and peroneal nerve palsy")}.</li></ul>
<h3>E. Splint, skin and therapy from day 1</h3>
${tbl(["Loss", "Splint", "Purpose"], [
["Radial (wrist drop)", "Wrist held slightly back", "Gives grip back and stops the wrist stiffening" + r(21)],
["Ulnar (claw)", "Blocks the knuckles of ring and little fingers from over-straightening", "Stops fixed claw"],
["Median", "Keeps the thumb out in front of the palm", "Keeps the web space open"],
["Peroneal (foot drop)", "Ankle-foot splint", "Safer walking, prevents tight heel cord" + r(21)]
])}
<ul><li>Move every joint fully by hand, several times a day. A nerve that recovers into a stiff hand has little use.</li>
<li>Numb skin burns and ulcers without warning. Teach daily checks, care with stoves, hot water bags and heaters, and shoes that fit.</li>
<li>Mirror therapy and desensitisation help pain and relearning.${r(4)}</li></ul>
<h3>F. Injection injury of the sciatic nerve</h3>
<ul><li>Immediate electric pain down the leg during a buttock injection is the warning. Stop and withdraw at once. About 1 in 10 start later, minutes to hours after.${r(10)}</li>
<li>Examine, record, treat pain, fit an ankle splint, start therapy, and report the event openly.</li>
<li>Mild and improving: watch for 3 to 6 months. Complete loss, severe lasting pain or no recovery: refer early for exploration.${r(10)}</li>
<li>Prevention: avoid the dorsogluteal site. In one series of 217 patients every injury followed an injection there, most often of a pain-killer of the NSAID type.${r(11)} Infants, thin people and those over 75 are at most risk.${r(10)} Give by mouth or vein when that works as well.</li></ul>
<h3>G. Tourniquet and plaster palsy</h3>
<ul><li>In theatre: keep tourniquet time under 120 minutes; beyond 150 minutes is rarely justified.${r(14)} Pressure above systolic: adult arm 50 to 100 mmHg, adult leg 70 to 130 mmHg, under 16 years 50 to 100 mmHg.${r(14)} Use padding and a cuff wider than half the limb.</li>
<li>After a field tourniquet for bleeding, nerve palsy was the commonest complication, in about 1 in 10.${r(13)} Life comes first, but note the time it went on.</li>
<li>Plaster: pad the fibular neck and the elbow. Any new numbness or weakness means split to the skin now, not tomorrow.</li></ul>
<h3>H. Who goes where in Bhutan</h3>
${tbl(["Level", "Do", "Refer"], [
["PHC, 10-bedded", "Examine, record, pressure, clean, splint, tetanus, pain relief", "Same day for any cut with a deficit, dislocation that will not reduce, or a cold limb"],
["District hospital", "X-ray, reduction, split plaster, wound toilet, tag nerve ends if seen", "Phone within hours; transfer with a written nerve chart and the time of injury"],
["Regional hospital, JDWNRH", "Exploration, fracture fixation, repair when skills are present, therapy", "Brachial plexus, long gaps and nerve transfers may need care outside the country; local practice may differ"]
])}
` },

{ id: "drugs", title: "Medicines", html: `
<p>No medicine makes a nerve grow back. Medicines treat pain so that the limb can move.</p>
${tbl(["Medicine", "Adult", "Child", "Cautions"], [
[dr("paracetamol"), "500 mg to 1 g by mouth every 6 hours, at most 4 g in 24 hours" + r(24), "STG: 15 mg/kg three times a day" + r(1) + ". A children's review: 10 to 15 mg/kg every 6 hours" + r(19) + ". Never more than 1 g a dose or 4 doses in 24 hours", "First-step pain relief, not for burning nerve pain. Use less in small, underweight adults and in liver disease"],
[dr("ibuprofen"), "400 mg every 8 hours for 3 to 5 days" + r(1), "7.5 to 10 mg/kg three times a day for 3 to 5 days" + r(1) + ", at most 1,200 mg a day" + r(19), "With food. Avoid in kidney disease, ulcer, late pregnancy. Does not work on nerve pain" + r(19)],
[dr("amitriptyline"), "Start 10 to 25 mg at night. Go up by 10 to 25 mg every 3 to 7 days. Usual 25 to 75 mg" + r(15, 16) + "; one guideline allows 100 mg" + r(15) + ". Frail: start 10 mg, at most 50 mg" + r(15), "Specialist only. A trial in ages 7 to 18 used 10 mg at night for 6 weeks" + r(18, 22), "Dry mouth, drowsiness, constipation, low blood pressure. Care in glaucoma, enlarged prostate and older people" + r(16) + ". Keep tablets locked away from children"],
[dr("gabapentin"), "300 mg at night, up by 300 mg each week to 1,200 to 1,800 mg a day in 3 doses" + r(15) + ". Highest used 3,600 mg a day" + r(15, 16) + ". Frail: start 100 mg, at most 1,800 mg a day" + r(15), "Specialist only, from 6 years: 5 to 40 mg/kg a day in 3 doses" + r(19) + "; the trial used 300 mg three times a day" + r(18, 22), "Sleepy, dizzy. Slows breathing with opioids, in lung disease and in older people" + r(16) + ". Lower the dose in kidney disease"]
])}
<h3>Gabapentin in kidney disease, adults</h3>
${tbl(["eGFR (mL/min/1.73 m²)", "Total a day, in 3 doses"], [
["50 to 79", "600 to 1,800 mg" + r(15)], ["30 to 49", "300 to 900 mg" + r(15)], ["15 to 29", "150 to 600 mg" + r(15)], ["Under 15", "150 to 300 mg, less as the kidneys fail further" + r(15)]])}
<p>A dose of 150 mg a day is given as 100 mg three times a day on alternate days.${r(15)} With only 300 mg capsules this cannot be done safely: ask the hospital pharmacy first.</p>
<h3>Child worked sum</h3>
<p>Child of 30 kg, gabapentin started low at 5 mg/kg a day: 30 × 5 = 150 mg a day, or 50 mg three times a day. The essential list has only the 300 mg capsule,${r(2)} so this small dose needs a pharmacy-made liquid or a hospital supply. Do not open capsules by guess.</p>
<h3>How to use them</h3>
<ul><li>Pick one. Review at 2 to 4 weeks. If 6 to 8 weeks at the highest dose the patient can bear gives no benefit, stop it slowly and change.${r(15)}</li>
<li>Be honest about benefit. For gabapentin about 7 people need treatment for 1 to get half their pain relieved.${r(17)}</li>
<li>If it helps, continue at least 3 months, then try lowering.${r(4)}</li>
<li>Amitriptyline with ${dr("tramadol")} can cause serotonin excess:${r(15)} avoid the pair, or give no more than 10 to 20 mg of amitriptyline a day.${r(16)}</li>
<li>Strong opioids are a last step for nerve pain, short and supervised. See ${P("neuropathic-pain", "Neuropathic pain")}.</li></ul>
<h3>Not needed</h3>
<p>No reliable evidence was found in the sources read that steroids or vitamin B tablets speed recovery after a nerve is cut or crushed.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What is different"], [
["Children", "Most nerve injuries with arm fractures are neurapraxia." + r(6) + " In supracondylar fractures half had recovered by about 2.3 months and 92% by 6 months; the ulnar nerve is slower (75% by 6 months)." + r(6) + " After a clean cut they also do better than adults; age 16 or under is a good sign" + r(5) + ". In a small French series 10 of 11 injuries were from glass and nearly all regained full strength" + r(20)],
["Infants", "Never inject into the buttock; the muscle is thin and the sciatic nerve is close." + r(10) + " Use the outer thigh"],
["Older people", "Results after repair are less good than in the young" + r(5) + ". Foot drop causes falls. Keep amitriptyline low: confusion, low blood pressure on standing, blocked urine" + r(16)],
["Pregnancy", "Examine and repair as usual. Avoid " + dr("ibuprofen") + " late in pregnancy. Discuss any nerve-pain medicine with the obstetric team"],
["Diabetes", "A nerve that is already sick is hurt by less pressure. Check both feet: " + P("diabeticfoot-adult", "Diabetic foot")],
["Leprosy", "Numbness may be old. A new painful, weak nerve is a reaction and needs same-week treatment: " + P("leprosy-reactions", "Leprosy reactions")],
["Manual workers and farmers", "Time off is long. Write clear work notes, arrange therapy near home, and plan tendon transfer early if the nerve will not return"]
])}
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>A worked case: the boy who fell from a walnut tree</h3>
<p>A 7-year-old fell from a walnut tree. His elbow is swollen; the X-ray shows an extension-type supracondylar fracture. He cries when touched. The hand is pink with a radial pulse. The health assistant asks him to copy three signs: he makes thumbs up and spreads his fingers, but his OK sign is flat and his index fingertip will not bend.</p>
<p><b>Think:</b> the anterior interosseous branch of the median nerve is not working. He has no skin numbness because that branch has none. This is the common nerve injury with this fracture.</p>
<p><b>Do:</b> record it with the time, splint without bending the elbow tightly, give ${dr("paracetamol")} 15 mg/kg (22 kg: 330 mg), nil by mouth, and refer the same day for reduction and pinning. Repeat the three signs on arrival and after the operation. If the nerve is the same or better, expect recovery over weeks to months. If a new deficit has appeared after reduction, the nerve may be trapped and the surgeon must decide on opening.${r(6)} See ${P("supracondylar-child", "Supracondylar fracture")}.</p>
<h3>Other hard moments</h3>
${tbl(["Situation", "What to do"], [
["Nerve block given before anyone tested the hand", "Write that down. Retest when it wears off. If numbness lasts beyond 24 hours (most blocks wear off in 12 to 24 hours), suspect injury" + r(4)],
["Small glass cut on the finger, one side numb, seen on day 5", "Still in time. Refer for repair within 14 days" + r(5)],
["Foot drop after plaster for a tibial fracture", "Split to the skin, pad the fibular neck, check for compartment syndrome, recheck in an hour, phone"],
["Wrist drop, closed humeral fracture, warm hand", "Splint the wrist, treat the fracture, review at 2, 6 and 12 weeks. See " + P("humerus-fractures-adult", "Humerus fractures")],
["No recovery at 5 months, patient told to keep waiting", "Refer now. The usual motor window is 6 to 9 months" + r(4)],
["Nerve looked whole at surgery but the limb is numb", "A whole-looking nerve may be badly damaged inside. Follow as a closed injury, tests at 2 weeks"]
])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Time of repair of a motor nerve", "Good or excellent strength"], [
["Under 24 hours", "85.7%" + r(5)], ["1 to 30 days", "80.0%" + r(5)], ["1 to 3 months", "71.9%" + r(5)], ["3 to 6 months", "52.9%" + r(5)], ["Over 6 months", "About 25%" + r(5)]])}
<p>These figures come from one review of 270 mixed nerve repairs, and the first row is only 7 nerves; nerve, level and age differ between rows, so use them to show why time matters, not to promise a result.</p>
${tbl(["Complication", "Sign", "Action"], [
["Stiff joints, fixed claw, tight heel cord", "Passive movement lost", "Therapy and splints from day 1"],
["Painful neuroma", "Electric pain on touching the scar", "Desensitise, treat pain; surgery if it lasts 3 to 6 months" + r(5)],
["Complex regional pain syndrome", "Pain, swelling, colour and sweating change beyond one nerve", P("complex-regional-pain-syndrome", "Complex regional pain syndrome")],
["Burns and ulcers on numb skin", "Painless wound", "Teach daily skin checks"],
["Wasting and weak grip", "Hollow web space, thin calf", "Refer for tendon transfer"],
["Low mood, lost income", "Poor sleep, missed therapy", "Ask at every visit; involve social support"]
])}
<p>After sciatic injection injury the outlook is mixed: of 103 patients followed in one centre about two thirds had lasting significant problems.${r(11)} In another group of 48, two thirds had nerve pain.${r(12)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
${tbl(["When", "Check", "Act if"], [
["Day 1 to 2 after plaster or reduction", "Movement, feeling, pain, swelling", "Any change: split plaster, phone"],
["2 weeks", "Wound, full nerve chart, first nerve study if it will change the plan", "Complete loss under a wound that was never explored: refer"],
["6 weeks", "Power 0 to 5, Tinel point, splint, pain score", "No sign of recovery in a child's radial palsy: refer" + r(6)],
["12 weeks", "As above, repeat study if available", "No recovery: refer, do not rebook"],
["Every 3 months to 1 year or more", "Regrowth, hand use, work, mood", "Recovery stops early: consider transfer"]
])}
<h3>What to tell the patient</h3>
<ul><li>A nerve grows slowly, about 1 mm a day, so improvement is counted in months.</li>
<li>Tingling that moves down the limb is a good sign.</li>
<li>Move the joints yourself every day and wear the splint as shown.</li>
<li>Look at numb skin daily. Keep it away from the bukhari, hot water and sharp tools.</li>
<li>Come back at once for a tight plaster, blue or cold fingers, or pain that keeps rising.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Limb injury: is a nerve hurt?", [
F.s("Test one movement and one skin spot for each nerve. Record the time"), F.a,
F.d("Any loss?"), F.a,
F.b([["No", F.ok("Record it. Test again after any reduction, plaster or surgery")], ["Yes", F.s("Check pulse, compartments, joint position, tight dressings")]]), F.a,
F.d("Limb in danger, joint out, or deficit new since treatment?"), F.a,
F.b([["Yes", F.e("Reduce, split the plaster to skin, or release the compartment now. Call senior")], ["No", F.d("Open wound over the nerve?")]]), F.a,
F.b([["Open", F.e("Specialist advice within 24 hours. Explore and repair, or tag the ends and transfer")], ["Closed", F.s("Splint, therapy, pain relief. See at 2, 6 and 12 weeks")]]), F.a,
F.d("Recovering by 12 weeks?"), F.a,
F.b([["Yes", F.ok("Continue therapy and review")], ["No", F.e("Nerve study and referral before the 6 to 9 month window closes")]])])}
` },

{ id: "pearls", title: "Pearls and mistakes", html: `
${tbl(["Mistake", "Why it harms", "Better"], [
["Testing after the local anaesthetic", "The injury is hidden and later blamed on you", "Test first, write the time"],
["\"Sensation intact\" written without testing", "Delay of weeks", "Name the nerves tested"],
["Calling every closed palsy neurapraxia", "The repair window is lost", "Neurapraxia is proved by recovery, not by hope"],
["Ordering nerve tests on day 2", "False comfort", "Wait to 2 weeks, and never delay exploration for them"],
["Cutting a tight plaster but leaving the padding", "The wool is often the tight part", "Open everything to the skin" + r(3)],
["Missing the anterior interosseous nerve", "No numbness, so no complaint", "Ask for the OK sign"],
["Injecting the buttock by habit", "Sciatic injury", "Use the outer thigh, or another route"],
["Waiting a year before referral", "Muscle can no longer be re-supplied", "Refer at 3 to 4 months without recovery"]
])}
${box("green", "Remember", `<p>Cut plus numb equals explore. New after treatment equals release and call. Closed equals follow with dates in the diary.</p>`)}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the three Seddon grades.", "Neurapraxia (signal block, axon whole), axonotmesis (axon lost, sheath at least partly whole) and neurotmesis (nerve divided).")}
${qa("Student", "Which three hand signs test the three nerves quickly in a child?", "Thumbs up for the posterior interosseous (radial), OK sign for the anterior interosseous (median), and finger spreading for the ulnar nerve.")}
${qa("Student", "Where is the best single skin spot for the radial, median and ulnar nerves?", "Back of the first web space, palm side of the index tip, and palm side of the little fingertip.")}
${qa("Intern/MO", "A patient in a new plaster cannot feel the top of the foot or lift it. First step?", "Split the plaster and padding to the skin, reposition the limb, check for compartment syndrome. Not better: immediate senior and specialist advice.")}
${qa("Intern/MO", "When are nerve conduction studies first useful, and why not earlier?", "About 2 weeks. Before 7 to 10 days the part beyond a cut still conducts, so the result can look better than the nerve is.")}
${qa("Intern/MO", "You see a cut median nerve in a wound and there is no nerve surgeon. What do you do?", "Wash out, do not trim the nerve, mark both ends with a coloured 4-0 non-absorbable stitch, cover the wound, splint, record the level and transfer.")}
${qa("Intern/MO", "How do you tell an L5 root lesion from common peroneal palsy?", "Both cause foot drop. L5 also weakens turning the foot inward and lifting the hip sideways; peroneal palsy spares them.")}
${qa("Specialist", "Why is a high ulnar nerve cut worse than one at the wrist?", "Axons grow about 1 mm a day and must reach the hand muscles before the end-plates are lost at about 1 year. From above the elbow this is often too far, so an early distal nerve transfer may be considered.")}
${qa("Specialist", "Radial palsy, closed humeral fracture in a child, no recovery at 6 weeks. Next?", "Refer to an upper limb specialist. Ultrasound may show entrapment. Late direct repair of the radial nerve can still work up to 6 months because the muscles are near.")}
${qa("Specialist", "What features after an operation suggest more than a neurapraxia?", "Nerve pain, dry red skin, a worsening deficit, a complete deficit beyond the expected block, and a Tinel point at the operation site.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. Trauma assessment table; analgesic doses.</li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-3">British Orthopaedic Association. BOAST: Peripheral nerve injury, version 2.0, December 2021. <a href="https://www.boa.ac.uk/resource/boast-peripheral-nerve-injury.html" target="_blank" rel="noopener">boa.ac.uk</a></li>
<li id="ref-4">Bage T, Power DM. Iatrogenic peripheral nerve injury: a guide to management for the orthopaedic limb surgeon. EFORT Open Rev 2021;6(8):607-617. <a href="https://doi.org/10.1302/2058-5241.6.200123" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">MacKay BJ, Cox CT, Valerio IL, et al. Evidence-based approach to timing of nerve surgery: a review. Ann Plast Surg 2021;87(3):e1-e21. <a href="https://doi.org/10.1097/SAP.0000000000002767" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Ho CA, Gottschalk HP, Samora JB, et al. Diagnosis and management of nerve injuries caused by pediatric upper extremity fractures. J Pediatr Soc North Am 2023;5(2):708. <a href="https://doi.org/10.55275/JPOSNA-2023-708" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Neal SL, Fields KB. Peripheral nerve entrapment and injury in the upper extremity. Am Fam Physician 2010;81(2):147-155. <a href="https://www.aafp.org/pubs/afp/issues/2010/0115/p147.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-8">TeachMeAnatomy. The femoral nerve; The tibial nerve. <a href="https://teachmeanatomy.info/lower-limb/nerves/" target="_blank" rel="noopener">teachmeanatomy.info</a></li>
<li id="ref-9">Saber B, Agrawal DK. Foot drop: an anatomical, clinical, and electrodiagnostic approach to localization. J Spine Res Surg 2026;8(3):50-55. <a href="https://doi.org/10.26502/fjsrs00101" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Park CW, Cho WC, Son BC. Iatrogenic injury to the sciatic nerve due to intramuscular injection: a case report. Korean J Neurotrauma 2019;15(1):61-66. <a href="https://doi.org/10.13004/kjnt.2019.15.e4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Geyik S, Geyik M, Yigiter R, et al. Preventing sciatic nerve injury due to intramuscular injection: ten-year single-center experience and literature review. Turk Neurosurg 2017;27(4):636-640. <a href="https://doi.org/10.5137/1019-5149.JTN.16956-16.1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Fidancı H, Öztürk İ. The relationship between nerve conduction studies and neuropathic pain in sciatic nerve injury due to intramuscular injection. Korean J Pain 2021;34(1):124-131. <a href="https://doi.org/10.3344/kjp.2021.34.1.124" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Xacur-Trabulce A, Casas-Fuentes G, Ruiz-Vasconcelos V, et al. Tourniquet-related complications in extremity injuries: a scoping review. World J Emerg Surg 2025;20(1):57. <a href="https://doi.org/10.1186/s13017-025-00625-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">British Orthopaedic Association. The safe use of intraoperative tourniquets, October 2021. <a href="https://www.boa.ac.uk/resource/boast-the-safe-use-of-intraoperative-tourniquets.html" target="_blank" rel="noopener">boa.ac.uk</a></li>
<li id="ref-15">NHS Greater Glasgow and Clyde. Chronic non-malignant neuropathic pain, version 6, September 2023 (review date September 2025 has passed). <a href="https://rightdecisions.scot.nhs.uk/media/maka5d4z/chronic-non-malignant-neuropathic-202.pdf" target="_blank" rel="noopener">rightdecisions.scot.nhs.uk</a></li>
<li id="ref-16">Northern Ireland Formulary. 4.7.3 Neuropathic pain. <a href="https://niformulary.hscni.net/formulary/4-0-central-nervous-system/4-7-analgesics/4-7-3-neuropathic-pain/" target="_blank" rel="noopener">niformulary.hscni.net</a></li>
<li id="ref-17">Finnerup NB, Attal N, Haroutounian S, et al. Pharmacotherapy for neuropathic pain in adults: a systematic review and meta-analysis. Lancet Neurol 2015;14(2):162-173. <a href="https://doi.org/10.1016/S1474-4422(14)70251-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Brown S, Johnston B, Amaria K, et al. A randomized controlled trial of amitriptyline versus gabapentin for complex regional pain syndrome type I and neuropathic pain in children. Scand J Pain 2016;13:156-163. <a href="https://doi.org/10.1016/j.sjpain.2016.05.039" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Coluzzi F, Di Stefano G, Scerpa MS, et al. The challenge of managing neuropathic pain in children and adolescents with cancer. Cancers 2025;17(3):460. <a href="https://doi.org/10.3390/cancers17030460" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Fleurette J, Gaume M, De Tienda M, et al. Peripheral nerve injuries of the upper extremity in a pediatric population: outcomes and prognostic factors. Hand Surg Rehabil 2022;41(4):481-486. <a href="https://doi.org/10.1016/j.hansur.2022.04.003" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Merck Manual Professional. Mononeuropathies; also used on this app's page ${P("radial-peroneal-nerve-palsy", "Radial and peroneal nerve palsy")}. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/mononeuropathies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-22">Einhorn LM, Hudon J, Ingelmo P. The pharmacological treatment of neuropathic pain in children. Curr Neuropharmacol 2024;22(1):38-52. <a href="https://doi.org/10.2174/1570159X21666230804110858" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Lavorato A, Aruta G, De Marco R, et al. Traumatic peripheral nerve injuries: a classification proposal. J Orthop Traumatol 2023;24(1):20. <a href="https://doi.org/10.1186/s10195-023-00695-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Paracetamol 500 mg tablets. UK summary of product characteristics, section 4.2. <a href="https://www.medicines.org.uk/emc/product/5164/smpc" target="_blank" rel="noopener">medicines.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Result", "Note"], [
["British nerve and tourniquet standards", "<span class='pass'>Read in full</span>", "Both 2021"],
["Bage 2021, Park 2019, foot drop review 2026, Glasgow pain guideline", "<span class='pass'>Read in full text</span>", "Park is one case with a review"],
["MacKay 2021, Ho 2023", "<span class='pass'>Main parts of the full text read</span>", "Percentages by time of repair come only from MacKay, which takes them from one review of 270 nerve repairs"],
["Geyik 2017, Fleurette 2022, Brown 2016, Finnerup 2015", "<span class='flag'>Abstract only</span>", "Trial doses in Brown confirmed in the 2024 children's review"],
["Merck Manual", "<span class='flag'>Read through the app's existing page</span>", "Splinting and sensory patterns"],
["Femoral and tibial tests", "<span class='flag'>One teaching source</span>", "Plain anatomy"],
["Ulnar and median splint designs; visit dates at 2, 6 and 12 weeks", "<span class='flag'>Practical plan</span>", "Built from the test and referral times above; no trial found"],
["Bhutan", "<span class='flag'>No national section on treating nerve injury</span>", "Where repair is done was not confirmed; local practice may differ"]
], "qc")}
` }
]
});
})();
