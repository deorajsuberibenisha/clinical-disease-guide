/* Phalangeal (finger bone) fractures of the hand, all ages. Batch 464, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "phalangeal-fractures",
title: "Finger Fractures (Phalangeal Fractures of the Hand)",
subtitle: "Check rotation, X-ray the finger, reduce under ring block, splint safely, move early",
age: "All ages", specs: ["ortho", "emerg", "surg", "paeds", "rehab"],
keywords: ["finger fracture", "broken finger", "phalanx fracture", "phalangeal fracture", "proximal phalanx", "middle phalanx", "distal phalanx", "tuft fracture", "fingertip fracture", "crushed finger", "door crush finger", "Seymour fracture", "buddy taping", "buddy strapping", "ring block", "digital block", "gutter splint", "finger rotation", "scissoring", "nail bed injury", "thumb fracture", "jersey finger"],
related: ["hand-injuries","mallet-finger","flexor-tendon-injury","traumatic-amputation","high-pressure-injection-injury","fracture-adult","fractures-child","cast-splint-care","emergency-nerve-blocks","local-anaesthetic-toxicity","wrist-fractures","tetanus-adult"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most broken fingers heal well with a good splint or tape and early movement. The harm comes from three misses: a finger that is turned, a wound that reaches the bone, and a stiff hand left in a splint too long.</p>
<div class="glance">
<div><h4>Look first</h4><p>Bend the fingers into a loose fist. All tips should point to the scaphoid at the thumb side of the wrist. A finger that crosses its neighbour is rotated, whatever the X-ray shows.</p></div>
<div><h4>X-ray</h4><p>Front, side and oblique views of the finger itself, not only the hand.</p></div>
<div><h4>Stable and straight</h4><p>Tape to the next finger for 3–4 weeks and move.${r(6)}</p></div>
<div><h4>Displaced</h4><p>Ring block, pull, bend the knuckle, correct. Splint about 4 weeks with the knuckle bent 70–90° and finger joints nearly straight. X-ray again in 7–10 days.${r(6)}</p></div>
<div><h4>Plain lidocaine</h4><p>No more than 3 mg/kg, and never above 200 mg.${r(20)} For a 60 kg adult: 180 mg, which is 9 mL of 2%. A finger needs about 4 mL or less.${r(3)}</p></div>
<div><h4>Refer</h4><p>Rotation, open fracture, joint involved, slanting or spiral break, many bones, cannot hold the position.</p></div>
<div><h4>Child with blood at the nail fold</h4><p>Think of a Seymour fracture. It is open: wash, give antibiotics within 24 hours, and repair.${r(8)}</p></div>
</div>
${box("red", "Same-day help", `<ul><li>White, cold or blue finger after straightening.</li><li>Open fracture, bone seen, or a part cut off: ${P("traumatic-amputation", "amputation")}.</li><li>Paint or grease gun injury, even with a tiny hole: ${P("high-pressure-injection-injury", "injection injury")}.</li><li>A wound over the knuckle after a punch: treat as a bite. See ${P("hand-injuries", "hand injuries")}.</li></ul>`)}
${box("bt", "Bhutan note", `<p>The STG says: X-ray, and do not manipulate before the X-ray unless the blood supply is poor. Closed fracture: pain relief, reduce, splint, refer. Open fracture: wash, tetanus, antibiotic, splint and refer.${r(1)} Lidocaine 2% is on the medicines list for every level of health facility.${r(4)}</p>`)}
` },

{ id: "overview", title: "What it is and why it matters", html: `
<p>Each finger has three bones: proximal (next to the palm), middle and distal (under the nail). The thumb has two. Tendons glide close to the bone on all sides, so a small change in shape or a few weeks without movement can stiffen the finger.</p>
<ul>
<li>Hand fractures are very common, and about 5% are open, in a UK review.${r(5)}</li>
<li>In children, phalangeal fractures peak at 12–15 years.${r(7)} About 185 in every 100,000 children aged 5–14 years have one each year, in Western figures.${r(8)}</li>
<li>Usual causes: a door, a ball, a fall, a fight, farm tools, machines.</li>
<li>No Bhutan figure was found.</li></ul>
${tbl(["Bone", "Usual cause", "Main worry"], [
["Distal", "Crush, door, hammer", "Nail bed tear, open fracture, sore tip"],
["Middle", "Ball, direct blow", "Joint damage at the middle knuckle, stiffness"],
["Proximal", "Fall, twist, direct blow", "Rotation, bending towards the palm, stiffness"],
["Growth plate (child)", "Finger pulled sideways; door", "Rotation at the base; Seymour fracture at the tip"]])}
` },

{ id: "patho", title: "Why fragments move", html: `
${F.chart("From injury to a stiff finger", [
F.s("Crush, twist or blow breaks the bone"), F.a,
F.b([["Proximal phalanx", F.s("Small hand muscles bend the near piece; the extensor tendon pulls the far piece back"), F.e("The break points towards the palm")], ["Middle phalanx", F.s("Pull depends on which side of the flexor tendon it breaks"), F.e("Bends either way")], ["Distal phalanx", F.s("Held by the nail and pulp"), F.e("Usually stays in place")]]), F.a,
F.s("Swelling, bleeding and sticking of tendons"), F.a,
F.b([["Splinted well, moved early", F.ok("Useful hand")], ["Wrong position or too long", F.e("Stiff knuckle and bent finger joint")]])])}
<ul>
<li><b>Why bend the big knuckle.</b> The side ligaments of the knuckle are tight when it is bent. In that position they do not shorten. Held straight, they shrink, and the knuckle may never bend fully again.</li>
<li><b>Why rotation matters.</b> A small turn at the base becomes a big crossing at the tip when the fingers close.</li>
<li><b>Growth does not mend rotation.</b> In children, a bend near the growth plate can straighten with growth; a twist is not trusted to do so.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Question", "What they say", "This page"], [
["Antibiotic for an open fingertip fracture in an adult", "STG: antibiotic for open fractures." + r(1) + " Pooled trials, 353 open distal fractures: no fewer infections, and no bone infection in either group." + r(9), "Washing well comes first. For a clean crushed tip treated at once, antibiotic adds little. Give it for dirt, bites, late arrival, weak immunity, other finger bones, or a child's Seymour fracture. If you follow the STG and give it, keep it short"],
["Splint angle at the knuckle", "Bhutan manual: 50° for a 4th or 5th finger fracture, 70° for index or middle." + r(3) + " AAFP: 70–90°." + r(6) + " AO: 90°." + r(10) + " UK review: 70–90°." + r(5), "Aim for 70–90°. Our hand injuries page lists 60° as a general resting position; for a proximal phalanx fracture more bend is better"],
["Middle finger joints", "Bhutan manual: 10–15° bent." + r(3) + " AAFP: 20–30° for the middle joint." + r(6) + " AO and UK: straight." + r(5, 10), "Straight or nearly so, never more than about 30°"],
["Fingertip splint time", "MSD: about 2 weeks for a tuft fracture." + r(11) + " AAFP: 4–6 weeks for distal shaft fractures." + r(6), "2 weeks for a tuft; 4–6 weeks for a break across the shaft"],
["Plain lidocaine limit", "Bhutan formulary: 3 mg/kg (2016); 200 mg for age 12 and over, 3 mg/kg for a younger child (2022)." + r(20) + " Bhutan manual 2018: 4 mg/kg in one chapter, 4.5 mg/kg or 300 mg in another." + r(3) + " US label: 4.5 mg/kg, 300 mg." + r(12), "The newest and lowest: 3 mg/kg, never above 200 mg. A finger block needs far less. Our " + P("emergency-nerve-blocks", "nerve block page") + " also uses 3 mg/kg"],
["Adrenaline in a finger", "Bhutan manual: do not use." + r(3) + " US label: take care where end arteries supply the part." + r(12) + " A 2025 review calls it safe at 1:100,000." + r(19), "Use plain lidocaine"]])}
` },

{ id: "presentation", title: "Symptoms and signs", html: `
<h3>Ask</h3>
<p>Time and way of injury. Crush, twist or blow? Hand used most, job, past injury to that finger, diabetes, smoking, tetanus doses, last meal.</p>
<h3>Examine in this order</h3>
<ol>
<li><b>Look.</b> Swelling, bend, short finger, wounds, blood under or at the base of the nail. Take off rings now.</li>
<li><b>Colour and refill.</b> Refill in 2 seconds or less.${r(5)}</li>
<li><b>Feeling.</b> Test both sides of the tip before any block.</li>
<li><b>Rotation.</b> Ask for a loose fist. Compare nails and tips with the other hand. If it is too sore, test again after the block.</li>
<li><b>Tendons.</b> Hold the middle joint straight and ask to bend the tip. Then ask to straighten the tip and the middle joint against your finger.</li>
<li><b>Stability.</b> After a block, press gently from the sides at each joint.</li></ol>
${tbl(["Finding", "Think of"], [
["Finger crosses over in a fist", "Rotated fracture"],
["Tip droops, cannot straighten", P("mallet-finger", "Mallet finger") + "; in a child, Seymour fracture"],
["Tip will not bend", "Torn deep flexor tendon (jersey finger), often the ring finger " + r(6)],
["Middle joint will not straighten against pressure", "Torn central slip; later boutonniere deformity"],
["Nail looks long, its base lies above the skin fold", "Seymour fracture or nail bed tear"],
["Blood under more than half the nail", "Nail bed tear, possible fracture"],
["Numb on one side", "Nerve cut or bruised"]])}
<h3>Children</h3>
<p>A small child will not make a fist on request. Watch play, or bend the wrist back gently: the fingers curl and you can see their line. A rotated fracture can look almost straight on X-ray.${r(7)}</p>
` },

{ id: "ddx", title: "What else could it be?", html: `
${tbl(["Condition", "Clue", "Test"], [
["Dislocation", "Step at the joint", "Side X-ray before and after reduction"],
["Sprain or volar plate tear", "Sore on the palm side of the middle joint", "X-ray for a small chip"],
[P("mallet-finger", "Mallet finger"), "Drooping tip", "Side X-ray"],
["Jersey finger", "Cannot bend the tip after grabbing clothes", "X-ray; urgent hand surgeon"],
[P("flexor-tendon-injury", "Cut tendon"), "Cut on the palm side, finger lies straight", "Explore"],
["Infection of the finger", "Days of pain, red, hot, sausage-shaped", "See " + P("hand-injuries", "hand injuries")],
[P("paronychia", "Nail fold infection"), "No injury, pus at the nail", "Look; X-ray if slow to heal"],
["Bone cyst or tumour", "Breaks with little force", "X-ray shows a hole in the bone"],
["Child abuse", "Baby, or many injuries", "See " + P("child-abuse", "child abuse")]])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li><b>X-ray: front, true side and oblique.</b>${r(5, 6)} Centre on the injured finger and keep the other fingers out of the side view. A hand film alone is not enough in a child.${r(7)}</li>
<li><b>Repeat after reduction</b> and after the splint is on.</li>
<li><b>CT</b> for a broken joint surface if it changes the operation.</li>
<li>Blood tests are not needed for a simple closed fracture.</li></ul>
<h3>Read the film in five steps</h3>
${tbl(["Step", "Look for"], [
["1. Which bone, which part?", "Tuft, shaft, neck, head, base, growth plate"],
["2. Line of the break", "Straight across: often stable after reduction. Slanting, spiral, in pieces: often slips"],
["3. Angle", "Measure on both front and side views"],
["4. Joint", "Step, gap, or a joint that is out of line"],
["5. Length", "Short by more than 2 mm matters " + r(10)]])}
${box("amber", "X-ray cannot show rotation well", `<p>Your eye is the test for rotation. Write in the notes: "no rotation in flexion", or describe it.</p>`)}
<p>In a child with a sore tip, look at the side view for a gap at the back of the growth plate. An X-ray that looks normal does not rule out a Seymour fracture if blood is coming from the nail fold.${r(8)}</p>
` },

{ id: "staging", title: "Stable or unstable?", html: `
${tbl(["", "Treat with tape or splint", "Needs reduction or a surgeon"], [
["Rotation", "None", "Any"],
["Angle, adult", "Less than 10° " + r(6), "10° or more"],
["Angle, child, near the growth plate", "Less than 10° from the front and less than 30° from the side " + r(7), "More than this, or a visible bend. A Swiss trial used 10° and 25° " + r(13)],
["Shortening", "2 mm or less", "More than 2 mm " + r(10)],
["Joint", "Not involved", "Surface broken or out of line " + r(6)],
["Shape", "Straight across, not displaced, tuft", "Slanting, spiral, many pieces, neck or head of the bone"],
["Skin", "Closed", "Open"],
["Number", "One", "Several"]])}
<p>In children a displaced break of the shaft, neck or head usually needs pins, while a displaced break at the base usually does well with reduction and a cast or tape.${r(7)} A child close to the end of growth is judged like an adult.</p>
` },

{ id: "manage", title: "Treatment, step by step", html: `
${tbl(["Time", "Do"], [
["On arrival", "Rings off, raise the hand, cold pack over cloth, pain relief. Check colour and feeling"],
["Before the block", "Test feeling and tendons; write it down"],
["X-ray", "Before moving the bone, unless the finger is white or cold " + r(1)],
["Within the hour", "Ring block, wash any wound, reduce, splint, X-ray again"],
["Open fracture", "Antibiotic and tetanus now; theatre ideally within 24 hours " + r(5)],
["Before leaving", "Check colour, feeling and rotation again. Written advice and a date"]])}
<h3>Which splint for which bone</h3>
${tbl(["Fracture", "Hold it like this", "How long"], [
["Tuft (crushed tip)", "Cap or foam-metal splint over the tip and last joint only. Leave the middle joint free", "About 2 weeks " + r(11)],
["Distal shaft, not displaced", "Last joint straight", "4–6 weeks " + r(6)],
["Middle or proximal, stable, under 10°", "Tape to the next finger, soft pad between", "3–4 weeks " + r(6)],
["Middle or proximal, after reduction", "Gutter splint, two fingers: wrist slightly back, knuckle 70–90°, finger joints straight to 20–30° bent", "About 4 weeks " + r(6, 10)],
["Thumb", "Thumb spica splint", "As for other fingers; refer if displaced " + r(7)],
["Chip from the palm side of the middle joint, joint in line", "Tape, or block the last 20–30° of straightening", "Move from week 1; block for 2–3 weeks " + r(6)],
["Mallet (chip at the back of the tip)", "See " + P("mallet-finger", "mallet finger"), "6 weeks with a bone chip, 8 weeks if only the tendon is torn, as on that page. AAFP says 8 weeks " + r(6)]])}
<p>Little and ring finger: gutter along the little finger side. Index and middle: gutter along the thumb side. Splinting beyond 3–4 weeks often stiffens the hand.${r(5)}</p>
<h3>Ring block</h3>
<ol>
<li>Work out the dose (see medicines). Draw up 2–4 mL of plain lidocaine.</li>
<li>Clean. From the back of the hand, put a fine needle (23–25 G) in beside the base of the finger.</li>
<li>Go down until you touch bone, come back 1–2 mm, draw back for blood, inject about 1 mL. Inject another 1 mL as you come out.</li>
<li>Repeat on the other side. Use no more than 2 mL on each side.${r(3)} Less in a small child.</li>
<li>Wait 5–10 minutes. Test with a light pinch.</li></ol>
<p>Too much fluid in a tight finger can squeeze its blood supply. Do not leave a tie round the finger.</p>
<h3>Reduce a proximal phalanx fracture</h3>
<ol>
<li>Bend the knuckle fully. This locks the near piece.${r(7)}</li>
<li>Pull steadily along the finger.</li>
<li>Press the bend straight. For a sideways bend at the base in a child, push the finger towards the good side until it almost crosses its neighbour.${r(7)}</li>
<li>Bend all fingers. Tips to the scaphoid? No crossing?</li>
<li>Tape to the neighbour with gauze between, then splint while an assistant holds.</li>
<li>X-ray. In a child, aim for 5° or less on both views.${r(7)}</li>
<li>Still turned, short or slipping: splint for comfort and refer. Two tries are enough.</li></ol>
<h3>Buddy tape done well</h3>
<ul><li>Dry gauze or felt between the fingers.</li><li>One strip between the knuckle and middle joint, one between the middle and last joints. Leave the joints free.</li><li>Tape index to middle, ring to little.</li><li>Change when wet. Look at the skin each time.</li></ul>
<p>Evidence in children: in the first Swiss trial of 99 children, tape was as good as a splint and more comfortable.${r(14)} In the next, all 81 fractures had been reduced; the bone slipped in 3 of 43 with tape and 5 of 38 with a splint.${r(13)} In the first trial every slip was in a little finger.${r(14)} In the second, breaks just beyond the growth plate slipped most.${r(13)} A review found the other studies weak.${r(15)}</p>
<h3>Open fracture</h3>
<ol>
<li>Photograph, then cover with a clean wet dressing.</li>
<li>Block the finger. Wash with plenty of clean saline. Remove dirt. Do not close a dirty wound.</li>
<li>Tetanus: ${dr("td_vaccine")} 0.5 mL IM if due.${r(1)} Add ${dr("tetanus_ig")} for a dirty wound in a person never or poorly vaccinated. See ${P("tetanus-adult", "tetanus")}.</li>
<li>Antibiotic as in the table below. Splint. Nil by mouth. Refer.</li></ol>
<h3>Nail injury</h3>
<ul>
<li>Painful blood under the nail with the nail edges whole: make a hole with a hot wire or 18 G needle.${r(11)} No hot wire near nail polish or spirit.</li>
<li>Nail torn off or badly split: remove it, wash, stitch the bed with fine absorbable thread, cover with a non-stick dressing, look again in 24 hours.${r(11)}</li></ul>
<h3>Seymour fracture in a child</h3>
<p>The growth plate at the tip breaks and the nail bed tears into it. The tip droops like a mallet finger, and the base of the nail may sit on top of the skin fold.</p>
<ol>
<li>Start an antibiotic the same day. In one series infection followed 2 of 29 (7%) treated within 24 hours and 13 of 17 (76%) treated later.${r(16)}</li>
<li>Block the finger; give safe sedation if trained. Lift off the nail.</li>
<li>Wash the break. Pull out the nail bed tissue that is trapped in it.</li>
<li>Straighten the tip, repair the nail bed, put the nail or a clean sheet back under the fold.</li>
<li>Splint straight for about 2–4 weeks. Use a pin only if it will not stay.${r(8)}</li>
<li>Wash out within 48 hours at the latest.${r(8)}</li>
<li>No one trained? Cover, splint, give the antibiotic and send the child the same day.</li></ol>
<h3>What needs an operation</h3>
<ul><li>Rotation that cannot be corrected</li><li>Slanting, spiral or multi-piece fractures that slip</li><li>Joint surface stepped or out of line</li><li>Shortening of more than 2 mm</li><li>Open fracture, with tendon, nerve or vessel injury</li><li>Several fingers</li><li>Child: displaced neck, head or shaft</li></ul>
<p>Closed fractures that need surgery do best within 7 days; if a splint fails, within 3 days of finding out.${r(5)} Options are wires, screws, a plate or a small outside frame.</p>
<h3>Bhutan: who does what</h3>
${tbl(["Level", "Can do", "Refer"], [
["PHC / 10-bedded", "Rings off, pain relief, ring block, wash, tape or splint, tetanus, first antibiotic, drain blood under a nail", "No X-ray, open fracture, rotation, child's nail fold injury"],
["District hospital", "X-ray, closed reduction, gutter splint, nail bed repair, follow-up films", "Failed or lost position, joint fracture, neck fracture in a child, tendon injury"],
["JDWNRH or hospital with an orthopaedic surgeon", "Wires, screws, tendon and nerve repair, hand therapy", "Cases beyond local skill"]])}
<p>Local practice may differ. Send the X-rays, the time of injury, and a note on feeling before the block.</p>
` },

{ id: "drugs", title: "Medicines with doses", html: `
<h3>Plain lidocaine for the ring block</h3>
${tbl(["", "Adult and child from 12 years", "Child 1 month to 11 years"], [
["Highest dose", "3 mg/kg, never above 200 mg " + r(20), "3 mg/kg, not again within 4 hours " + r(20) + ". US label from 3 years: 3.3–4.4 mg/kg " + r(12)],
["Worked sum, 2% (20 mg/mL)", "60 kg: 3 × 60 = 180 mg; 180 ÷ 20 = 9 mL", "20 kg: 3 × 20 = 60 mg; 60 ÷ 20 = 3 mL in total"],
["Worked sum, 1% (10 mg/mL)", "60 kg: 180 ÷ 10 = 18 mL", "20 kg: 60 ÷ 10 = 6 mL"],
["What one finger needs", "Up to 2 mL each side " + r(3), "Usually 0.5–1 mL each side"],
["Works in, lasts", "5–15 minutes; about 1–2 hours (the manual gives 45 minutes to 2 hours in one chapter, 1–3 hours in another) " + r(3), "Same"]])}
<ul><li>Under 3 years the US label gives no clear figure: use the least that works, with a senior.</li>
<li>Count all lidocaine given, including infiltration and gel. Use less in liver disease, heart failure and old age.</li>
<li>Numb lips, ringing ears, metal taste, twitching or fits: stop, give oxygen, call for help, and treat as ${P("local-anaesthetic-toxicity", "local anaesthetic poisoning")}.</li></ul>
<h3>Pain relief</h3>
${tbl(["Drug", "Adult", "Child", "Highest"], [
[dr("paracetamol"), "500 mg–1 g by mouth every 4–6 hours", "10–15 mg/kg every 6 hours", "Adult 4 g a day; 2 g with liver disease " + r(17)],
[dr("ibuprofen"), "200–400 mg by mouth every 6–8 hours with food", "5–10 mg/kg every 6–8 hours. Not under 3 months", "Adult 2.4 g a day " + r(17)]])}
<h3>Antibiotic for an open fracture</h3>
${tbl(["Drug", "Adult", "Child", "Notes"], [
[dr("cefazolin"), "1 g IV every 6 hours", "25 mg/kg IV, no more than 1 g a dose, every 8 hours", "Adult: Bhutan guideline, up to 5 days for an open fracture " + r(2) + ". Child: Bhutan bone infection dose; also the dose used for Seymour fractures in Türkiye " + r(2, 18)],
["Large crush wound or bone stripped bare (type III), add " + dr("gentamicin"), "5 mg/kg IV once a day", "Ask the receiving doctor", "The Bhutan table prints every 8 hours; the 2022 formulary gives 5–7 mg/kg once a day, so use once a day. Check kidneys " + r(2, 20)],
["Farm or soil dirt, add gentamicin as above and " + dr("metronidazole"), "7.5 mg/kg IV every 8 hours", "7.5 mg/kg IV every 8 hours", "No more than 500 mg a dose " + r(2, 20)],
["No cefazolin: " + dr("ampicillin") + " with " + dr("gentamicin"), "1 g IV with 5 mg/kg IV, one dose, then refer", "Ask the receiving doctor", "Bhutan guideline " + r(2)],
["By mouth, small clean open fracture or Seymour after washing: " + dr("cefalexin"), "500 mg every 8 hours", "25 mg/kg every 12 hours; from 30 kg, 500 mg every 8 hours", "WHO soft tissue dose " + r(17)],
["Bite or dirty wound: " + dr("coamoxiclav"), "875/125 mg every 8 hours", "Amoxicillin part 80–90 mg/kg a day, split in 2 doses; from 20 kg, 500 mg every 8 hours or 1 g every 12 hours", r(17)]])}
<p>Worked sum: a 16 kg child, cefazolin 25 × 16 = 400 mg every 8 hours; then cefalexin 25 × 16 = 400 mg every 12 hours. Reports on Seymour fractures used 3–10 days; the best length is not known.${r(8)} Severe penicillin allergy: clindamycin is the usual choice; adult 600 mg every 8 hours, child 10 mg/kg every 8 hours, no more than 600 mg a dose.${r(17)} It is not on the 2025 medicines list, so phone the receiving hospital.${r(4)}</p>
` },

{ id: "populations", title: "Children, older people, workers", html: `
<h3>Children</h3>
<ul><li>A bend near the growth plate can straighten with growth. Rotation is corrected now.</li>
<li>Doors: ask for a side X-ray of any crushed tip.</li>
<li>Single foam-metal strips slip off small fingers. Use a splint or cast that includes the hand.${r(7)}</li>
<li>Review in 5–7 days. After that the bone is already sticky and hard to move.${r(7)}</li></ul>
<h3>Older people</h3>
<p>They stiffen fast. Start moving free joints on day 1. Think of ${P("hand-osteoarthritis", "hand arthritis")} on the X-ray.</p>
<h3>Farmers and machine workers</h3>
<p>Dirty wounds, deep crush and late arrival. Explore in theatre. Ask about the job and plan the return.</p>
<h3>Diabetes, steroids, HIV</h3>
<p>Antibiotic sooner, review in 2 days.</p>
<h3>Pregnancy</h3>
<p>Hand X-ray is safe with normal care. Use ${dr("paracetamol")}; avoid ibuprofen late in pregnancy.</p>
<h3>Musicians, weavers, tailors, archers</h3>
<p>Small faults matter to them. Refer early for an opinion.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the goalkeeper with an almost normal film</h3>
<p>A 13-year-old girl stops a football with her left hand. The little finger is swollen at its base. The X-ray shows a thin line at the base of the proximal phalanx, and the report says "minimally displaced". She keeps the hand flat because it hurts.</p>
<ol>
<li><b>What is missing?</b> Nobody has looked at the hand in a fist.</li>
<li><b>Examine.</b> After a ring block she makes a fist. The little finger slides under the ring finger. It is rotated.</li>
<li><b>Dose.</b> She weighs 42 kg: 3 × 42 = 126 mg at most. You use 3 mL of 2% (60 mg).</li>
<li><b>Reduce.</b> Knuckle fully bent, pull, turn and push the finger into line. Now all tips point to the scaphoid.</li>
<li><b>Hold.</b> Tape to the ring finger with gauze, then a little finger side gutter splint. X-ray.</li>
<li><b>Review at 5–7 days</b> with an X-ray and a look at the line of the fist. Splint off at about 3–4 weeks if not tender.</li></ol>
${tbl(["Situation", "Approach"], [
["Boy, 9, door crush, drooping tip, blood at the nail base; 'mallet finger' on the form", "Seymour fracture until shown otherwise. Side X-ray, antibiotic, wash and repair today"],
["Adult, hammer, tuft in pieces, black throbbing nail", "Hole in the nail, cap splint 2 weeks, simple pain relief"],
["Spiral fracture, straight on the film, finger crosses in a fist", "Rotated. Refer for fixation"],
["Ring will not come off a swollen finger", "Raise, cold water, oil, string wrap; cut it if the tip is pale"],
["Fracture seen at 3 weeks with a 20° bend", "Partly healed. Do not force it. Hand surgeon decides on later correction"],
["Cannot bend the tip after grabbing a shirt", "Flexor tendon torn. Surgery is best within 7–10 days " + r(6)]])}
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "Why", "Prevent or treat"], [
["Stiffness", "Too long in a splint, knuckle held straight, swelling", "Right position, off by about 4 weeks, early movement"],
["Healed crooked or rotated", "Missed rotation, slipped after reduction", "Fist test, X-ray at 7–10 days"],
["Bone infection", "Open fracture, late Seymour", "Wash and early antibiotic. See " + P("bonejoint-adult", "bone infection")],
["Not healed", "Gap, poor blood supply, infection, smoking", "See " + P("fracture-nonunion", "non-union")],
["Nail ridge, split or hook", "Nail bed not repaired", "Careful repair; warn the patient"],
["Sore, cold-sensitive tip", "Crushed nerves", "Touch training; may last months"],
["Growth stop", "Growth plate damage or infection", "Follow children for a year"],
["Skin sore or tight splint", "Edges, swelling, wet tape", "Padding; return if numb or blue"],
["Joint arthritis", "Step in the joint surface", "Reduce joint fractures well"]])}
<p>Severe crush of the whole hand can cause ${P("compartment-syndrome-limb", "compartment syndrome")}: pain far beyond the injury and pain on stretching the fingers.</p>
` },

{ id: "followup", title: "Follow-up and recovery", html: `
${tbl(["When", "Do"], [
["24 hours", "Look again at a repaired nail bed or a swollen hand"],
["5–10 days", "X-ray in the splint; check rotation. Children 5–7 days, adults 7–10 days " + r(6, 7)],
["Every 2 weeks", "X-ray if it was reduced; check skin and movement " + r(6)],
["3–4 weeks", "Tape off or splint off if not tender. Start full movement"],
["About 8 weeks", "Heavy work if the X-ray shows healing " + r(10)],
["8–12 weeks", "Most useful function back " + r(5)]])}
<p>The fracture line can stay on the X-ray for months after the finger is firm. Judge by tenderness as well as the film.</p>
<h3>Exercises</h3>
<ul><li>From day 1: move the shoulder, elbow, wrist and every free finger.</li><li>After the splint: straight hand, hook, full fist, 10 times each, several times a day.</li><li>Not improving after 2 weeks: hand physiotherapy. See ${P("fracture-rehab", "after a fracture")}.</li></ul>
<h3>Tell the patient</h3>
<ul><li>Keep the hand above the heart for the first 2–3 days.</li><li>Keep the splint dry. Do not put a stick inside. See ${P("cast-splint-care", "cast care")}.</li><li>Return at once if the tip is blue, white, cold or numb, pain rises, pus or a bad smell appears, or the finger starts to cross.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Injured finger", [
F.s("Rings off. Colour, feeling, tendons, skin, fist test"), F.a,
F.d("White or cold finger?"), F.a,
F.b([["Yes", F.e("Straighten now, then X-ray")], ["No", F.s("X-ray: front, side, oblique")]]), F.a,
F.d("Open, or blood at a child's nail fold?"), F.a,
F.b([["Yes", F.e("Antibiotic, tetanus, wash, splint, surgeon today")], ["No", F.d("Rotated, 10° or more, short, joint involved, slanting?")]]), F.a,
F.b([["No", F.ok("Tape 3–4 weeks and move; tip: cap splint")], ["Yes", F.s("Ring block, reduce, gutter splint, X-ray"), F.d("Straight and not rotated?")]]), F.a,
F.b([["Yes", F.ok("X-ray in 5–10 days; splint about 4 weeks")], ["No, or joint or spiral fracture", F.e("Refer for fixation within 7 days")]])])}
<h3>Calculator</h3>
<div class="calc" data-calc="phalanxcalc"></div>
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Not checking the fist", "Crossed fingers for life", "Block if sore, then look"],
["Hand film only", "Side view hidden by other fingers", "Film of the finger"],
["Splinting the knuckle straight", "Knuckle cannot bend later", "70–90° bend"],
["Six weeks in plaster", "Stiff hand", "Off at about 4 weeks"],
["Whole finger splinted for a tuft fracture", "Stiff middle joint", "Cap the tip only"],
["Calling a child's drooping bloody tip a mallet finger", "Bone infection", "Think Seymour"],
["Testing feeling after the block", "Nerve injury missed", "Test first, write it down"],
["Leaving the ring on", "Strangled finger", "Remove on arrival"],
["No second X-ray", "Slip found too late", "Film at 5–10 days"]])}
<ul><li>Treat the hand, not the film. A finger that lines up in a fist and moves will serve its owner.</li><li>Tape is a treatment, not neglect, when the break is stable.</li></ul>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How do you check a finger for rotation?", "Ask for a loose fist. All fingertips should point to the scaphoid and none should cross. Compare with the other hand.")}
${qa("Student", "Which X-ray views do you ask for?", "Front, true side and oblique views centred on the injured finger.")}
${qa("Student", "Why is the knuckle splinted in a bent position?", "Its side ligaments are at full length when bent, so they do not shrink and the knuckle can still bend later.")}
${qa("Intern / MO", "Largest dose of plain lidocaine for a 50 kg adult, in mL of 2%?", "3 × 50 = 150 mg. 150 ÷ 20 = 7.5 mL. One finger needs only up to about 4 mL.")}
${qa("Intern / MO", "Closed, straight proximal phalanx fracture, 5° angle, no rotation. Plan?", "Buddy tape for 3–4 weeks, movement from the start, X-ray at 7–10 days.")}
${qa("Intern / MO", "Child, crushed tip, drooping, blood at the nail fold. What is it and what do you do today?", "A Seymour fracture until shown otherwise. Side X-ray, antibiotic within 24 hours, tetanus, wash, free the trapped nail bed, straighten, repair and splint.")}
${qa("Intern / MO", "How long do you splint a tuft fracture?", "About 2 weeks with a cap over the tip, leaving the middle joint free.")}
${qa("Specialist", "Which finger fractures need fixation?", "Uncorrected rotation, slipping slanting or spiral breaks, stepped or unstable joint fractures, shortening over 2 mm, many fractures, open fractures with tendon or vessel injury, and displaced neck, head or shaft fractures in children.")}
${qa("Specialist", "Do open adult fingertip fractures need antibiotics?", "A pooled analysis of 353 fractures showed no benefit when wounds were washed well. Give them for dirt, bites, late arrival, weak immunity and Seymour fractures. The Bhutan STG advises antibiotics for open fractures in general.")}
${qa("Specialist", "Is tape safe after reduction in a child?", "In a Swiss trial slipping was 7% with tape and 13% with a splint. Little fingers and breaks just beyond the growth plate slip most, so review those at 5 days.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: §13.2 Fractures.</li>
<li id="ref-2">Ministry of Health, Bhutan. National Antibiotic Guideline 2018: open fractures; bone infection in children.</li>
<li id="ref-3">Emergency Medical Services Division, Ministry of Health, Bhutan. Clinical Orientation Manual 2018: chapter 7 (fractures and splints) and chapter 19 (local anaesthesia and digital block).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">Christodoulou N, et al. Principles of management of hand fractures. J Perioper Pract 2023;33:342–9. <a href="https://doi.org/10.1177/17504589221119739" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Common finger fractures and dislocations. Am Fam Physician 2022;105:631–9. <a href="https://www.aafp.org/pubs/afp/issues/2022/0600/p631.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-7">Sinclair MK, et al. Management of pediatric hand injuries in the acute setting, part 2: fractures and dislocations. J Pediatr Soc North Am 2026;15:100364. <a href="https://doi.org/10.1016/j.jposna.2026.100364" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Ross SJ, et al. Seymour fractures revisited. J Pediatr Soc North Am 2026;16:100404. <a href="https://doi.org/10.1016/j.jposna.2026.100404" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Metcalfe D, et al. Prophylactic antibiotics in open distal phalanx fractures: systematic review and meta-analysis. J Hand Surg Eur 2016;41:423–30. <a href="https://doi.org/10.1177/1753193415601055" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">AO Surgery Reference. Proximal phalanx, simple transverse shaft fracture: nonoperative treatment. <a href="https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/hand-proximal-phalanges/diaphyseal-simple-transverse/nonoperative-treatment" target="_blank" rel="noopener">aofoundation.org</a> (read Jan 2027).</li>
<li id="ref-11">MSD Manual Professional. Fingertip fractures. msdmanuals.com (read Jan 2027).</li>
<li id="ref-12">US Food and Drug Administration. Xylocaine (lidocaine hydrochloride) injection, prescribing information, 2024: section on maximum dose.</li>
<li id="ref-13">Weber DM, et al. Buddy taping after reduction of displaced extra-articular phalangeal finger fractures in children: a randomized controlled trial. J Hand Surg Eur 2025;50:622–7. <a href="https://doi.org/10.1177/17531934241293338" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Weber DM, et al. Buddy taping versus splint immobilization for paediatric finger fractures: a randomized controlled trial. J Hand Surg Eur 2019;44:640–7. <a href="https://doi.org/10.1177/1753193418822692" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Sohail S, et al. Buddy taping for Salter-Harris II and juxta-physeal fractures of the proximal and middle phalanx: a systematic review. Hand (N Y) 2026. <a href="https://doi.org/10.1177/15589447251329576" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Rask DMG, et al. Seymour fractures: infection rates, treatment and timing of antibiotic administration. Pediatr Emerg Care 2021;37:e1299–302. <a href="https://doi.org/10.1097/PEC.0000000000002009" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">World Health Organization. The WHO AWaRe antibiotic book. Geneva, 2022 (paracetamol, ibuprofen, cefalexin, co-amoxiclav, clindamycin doses).</li>
<li id="ref-18">Yiğitbay A, et al. Evaluation of Seymour fractures in pediatric patients. Jt Dis Relat Surg 2025;36:320–7. <a href="https://doi.org/10.52312/jdrs.2025.2066" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Van Bockern, et al. Epinephrine is safe in digital anesthesia: debunking the myth of finger necrosis. S D Med 2025 (PMID 42485367).</li>
<li id="ref-20">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: lignocaine, gentamicin, metronidazole; and the 2016 edition: lignocaine.</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Status", "Note"], [
["Read in full or the needed section", "<span class='pass'>Yes</span>", "1–8, 10–13, 17, 20"],
["Read in part", "<span class='flag'>Part</span>", "15, 18"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "9, 14, 16, 19"],
["Lidocaine limit", "<span class='pass'>Checked</span>", "Bhutan formulary 2016 and 2022, Bhutan manual and US label; the lowest figure is used"],
["Child cefazolin", "<span class='pass'>Checked</span>", "Bhutan guideline and a Turkish series agree on 25 mg/kg"],
["One source only", "<span class='flag'>Caution</span>", "Adult cefazolin every 6 hours for 5 days (Bhutan); surgery within 7 days (UK review); heavy use at 8 weeks (AO)"],
["Calculator", "<span class='pass'>Tested</span>", "phalanxcalc"]], "qc")}
` }
]
});
})();
