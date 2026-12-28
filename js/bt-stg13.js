/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 13 (Bones, joints, muscles), pages 285 to 312. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "sprain", pg: "285–286, 292", pdf: 308, t: "Sprains and strains",
  one: ["Twisted, swollen, blue, but not broken. **Rest, ice, compress, raise.** Not sure about the bone: do not pull, X-ray first."],
  b: [["s", "Signs", ["Swelling, warmth, colour, pain on moving, less movement"]], ["do", "Do", ["X-ray when you can.", "**R**est, **I**ce, **C**ompression, **E**levation.", "Pain relief, splint or plaster, crutches.", "Pain goes on or the joint gives way: refer."]]],
  cmp: [["X-ray", "Affected part", "**Ottawa rules**: only with pain on the bone behind the ankle, on the foot, or no 4 steps", "Saves many X-rays", "adds", ["ottawa"]], ["Rest", "Rest", "Short rest, then **move early**", "", "diff", ["ottawa"]]],
  rel: [["sprain-adult", "Sprains"], ["ankle-fractures", "Broken ankle"]] },
{ id: "fracture", pg: "287–289, 292", pdf: 310, t: "Broken bones and dislocations",
  one: ["**Pulse, feeling, movement beyond the break: before and after the splint.** Open: antibiotic within the hour, tetanus, wash, cover, refer."],
  b: [
    ["s", "Signs", ["Pain at one point, swelling, bent, grating, no movement", "**A wound near it = open fracture**"]],
    ["s", "Tests", ["X-ray; CT, MRI"]],
    ["red", "Do not pull before the X-ray", ["Except when the limb is bent and has **no blood flow**"]],
    ["do", "Open", ["Shock: 20 mL/kg fluid.", "Tetanus vaccine 0.5 mL IM (over 5 years).", "Pain relief.", "Stop bleeding, wash the wound.", "**Antibiotic.**", "Straighten, splint, refer."]],
    ["do", "Closed or dislocated", ["Pain relief.", "Straighten.", "Splint.", "Refer."]],
    ["s", "What can go wrong", ["Organs hurt, much bleeding (**pelvis, thigh**, open)", "Artery or nerve torn, infected bone"]]],
  cmp: [
    ["Antibiotic, open", "Given, no drug, no time", "NICE: **within 1 hour**. Often cefazolin; add gentamicin when large or dirty", "First dose before the transfer", "adds", ["ng37"]],
    ["Washing", "Washing", "Take off large dirt, **wet dressing and film**; proper cleaning in the operating room", "Do not go on washing on the ward", "diff", ["ng37"]],
    ["Pain out of proportion, tight limb", "Not mentioned", "**Compartment syndrome**: open the plaster completely, surgeon within the hour", "A pulse does not exclude it", "adds", ["ng37"]],
    ["Pelvis", "Bleeding named", "Binder at the height of the hips, tranexamic acid, blood", "", "adds", ["nice39"]]],
  rel: [["fracture-adult", "Fractures"], ["fractures-child", "Fractures, children"], ["compartment-adult", "Compartment syndrome"]] },
{ id: "wound", pg: "290–292", pdf: 313, t: "Open wounds of soft tissue",
  one: ["Stop the bleeding, **test tendons, nerves and pulse**, wash well, tetanus, splint. The book: do not sew, refer."],
  b: [["s", "Signs", ["Cut, graze, torn; bleeding; cannot move; no feeling"]], ["do", "Do", ["Pain relief.", "Tetanus vaccine 0.5 mL IM.", "Wash, stop the bleeding.", "Antibiotic, splint.", "**Do not sew. Refer.**"]]],
  cmp: [["Sewing", "Never", "Clean, fresh, simple wounds can be closed after washing; bites, dirty, old wounds stay open", "The rule of the book fits deep or dirty wounds", "diff", []], ["Antibiotic", "All", "Not for clean simple cuts", "Bites, dirt, deep in the hand: yes", "diff", ["aware22"]]] },
{ id: "spine", pg: "293–297", pdf: 316, t: "Broken spine, injured spinal cord",
  one: ["**Neck held still from the first moment.** Airway, breathing. Low pressure with slow pulse: nerve shock, but **look for bleeding first**. Roll as one piece."],
  b: [
    ["s", "Signs", ["Pain in neck or back, tender, worse on moving", "Tingling, weak, paralysed, no feeling; weak reflexes; bladder and bowel"]],
    ["tb", "Three shocks", ["", "Spinal", "Neurogenic", "Bleeding"], [["Pressure", "Low", "Low", "Low"], ["Pulse", "Slow", "**Slow**", "**Fast**"], ["Reflexes", "**None**", "Different", "Different"], ["Movement", "**Floppy**", "Different", "Different"]]],
    ["tb", "ASIA scale", ["Grade", "Movement below", "Feeling below"], [["A complete", "None", "None"], ["B", "None", "Some"], ["C", "Some; more than half of the muscles **under 3**", "Some"], ["D", "Some; at least half of the muscles **3 or more**", "Some"], ["E", "Normal", "Normal"]]],
    ["do", "Roll and board", ["Safe place; ABC.", "One person **holds head and neck** in line all the time.", "Collar.", "Roll on the count of three: head, neck, back together; look at the back.", "Board beside, move over, pad.", "Straps: chest, pelvis, then legs, arms; **head last**.", "Look again at ABC, pulse, feeling."]],
    ["s", "Then", ["X-ray after making stable, pain relief", "Catheter, bowel, **turn against bed sores**", "Refer, first of all with weakness"]]],
  cmp: [
    ["How many to roll", "2 persons", "**At least 4**: one for the head, who gives the order", "2 only when the spine is surely healthy", "diff", ["ng41"]],
    ["Lying on the board", "For transport", "Only for lifting; take off **early**: bed sores", "", "diff", ["ng41"]],
    ["Test", "X-ray", "**CT**, MRI with weakness", "A normal X-ray does not exclude it", "diff", ["ng41"]],
    ["High-dose steroid", "Not mentioned", "**No**", "", "same", ["ng41"]]],
  flag: ["ASIA grade D is printed with muscles “less than 3”, the same as C. Correct is **3 or more**; corrected here.", "The first steps of the log roll are written for people **without** a spine injury; do not use them here.", "A row about dislocation has slipped into the table of shocks."],
  rel: [["spinal-injury-adult", "Spine injury"]] },
{ id: "bone", pg: "298–300", pdf: 321, t: "Infection of bone, joint, muscle",
  one: ["**One hot joint with fever = septic until tapped.** A child that does not walk: look at hip and bone. Culture, antibiotic against **Staphylococcus**, operation."],
  b: [
    ["tb", "Compare", ["", "Bone", "Joint", "Muscle"], [
      ["How", "Open fracture, or through the blood", "Germs in the joint: knee, hip, shoulder", "Mostly Staphylococcus aureus, abscess"],
      ["Signs", "Pain, fever, swelling, red; long illness: **pus from a hole**", "**Strong pain**, swollen, red, does not move, fever", "Fever, deep pain, tight and warm, cannot move the limb"],
      ["Tests", "Blood count, X-ray", "Blood count, X-ray", "Blood count, X-ray"],
      ["Antibiotic by the book (adult)", "**Ceftriaxone 1 g IV every 12 hours** (better), or benzylpenicillin 600,000 units IM every 6 hours", "Ampicillin 500 mg IV every 6 hours; splint", "Procaine penicillin or ceftriaxone"],
      ["Then", "Refer urgently to drain", "Refer urgently", "Refer urgently"]]]],
  cmp: [
    ["Antibiotic", "Penicillin, ampicillin, ceftriaxone", "WHO: **cloxacillin 2 g IV every 6 hours** (or cefazolin)", "Penicillin and ampicillin mostly fail against Staphylococcus", "diff", ["aware22"]],
    ["Proof", "Not mentioned", "**Blood culture and needle into the joint before the antibiotic**", "In shock do not wait", "adds", ["aware22"]],
    ["X-ray", "Yes", "Normal in the first 10 to 14 days; **MRI**; ultrasound for hip and muscle", "", "diff", ["aware22"]],
    ["How long", "Not mentioned", "Child: bone about 3 weeks, joint 2 to 3; adult: bone about 6, joint 4 to 6 weeks", "", "adds", ["aware22"]]],
  rel: [["bonejoint-adult", "Bone and joint infection"], ["septic-arthritis-adult", "Septic arthritis"], ["pyomyositis", "Pyomyositis"], ["bonejoint-child", "Children"]] },
{ id: "gout", pg: "301", pdf: 324, t: "Gout",
  one: ["**Big toe, at night, red hot.** Treat the attack with ibuprofen, colchicine or prednisolone. Allopurinol is for prevention, start low."],
  b: [["s", "Signs", ["Sudden; big toe first, also ankle, knee, hand, elbow; shining skin; sometimes fever"]], ["s", "Tests", ["Blood count, ESR, uric acid"]], ["s", "Do", ["Rest, pain relief, water, healthy weight", "Less alcohol, red meat, dairy (book)", "No hydrochlorothiazide", "**Allopurinol**"]]],
  cmp: [
    ["Attack", "“Pain relief”", "**Colchicine** 1 mg then 0.5 mg after 1 hour, or an NSAID, or prednisolone 30 to 35 mg for 5 days", "Weak kidney: prednisolone", "adds", ["acrgout20"]],
    ["Allopurinol", "No dose", "Start **100 mg or less**, slowly up until uric acid is **under 6 mg/dL**; colchicine beside it for 3 to 6 months", "Fever and rash: stop at once", "adds", ["acrgout20"]],
    ["Uric acid in the attack", "Test", "Can be **normal**. Test again after 2 to 4 weeks", "", "adds", ["acrgout20"]],
    ["Milk", "Less", "Low-fat milk is good", "", "diff", ["acrgout20"]]],
  rel: [["gout-adult", "Gout"]] },
{ id: "ra", pg: "302–303", pdf: 325, t: "Rheumatoid arthritis",
  one: ["Small joints, **both sides, stiff over 30 minutes in the morning, over 6 weeks**. Refer early: methotrexate saves the joints."],
  b: [["s", "Signs", ["Wrists, hands, feet; several joints; tired, light fever; later bent. More women"]], ["s", "Do", ["X-ray of the hands", "Ibuprofen 400 mg 3 times a day, movement and rest in balance, heat and cold, physiotherapy", "**Refer**"]]],
  cmp: [["Main medicine", "Ibuprofen, refer", "**Methotrexate once a WEEK** as soon as the diagnosis is made, folic acid; short steroid at first", "Every day by mistake kills. Not in pregnancy", "adds", ["eularra22"]], ["Tests", "X-ray", "Rheumatoid factor, **anti-CCP**, CRP; hepatitis B and C, TB before treatment", "", "adds", ["eularra22"]]],
  rel: [["polyarthritis-approach", "Many painful joints"]] },
{ id: "oa", pg: "303–304", pdf: 326, t: "Osteoarthritis",
  one: ["Old or heavy, pain on use, **short** morning stiffness, grating. **Exercise and less weight are the treatment.**"],
  b: [["s", "Risk", ["Age, weight, injury, much knee bending, women"]], ["s", "Do", ["X-ray, pain relief", "**Train the thigh muscle**, lose weight; refer"]]],
  cmp: [["Pain", "“Pain relief”", "**NSAID gel** on knee or hand first, then tablets for a short time; no strong opioids", "Stomach, kidney, heart!", "adds", ["ng226"]], ["X-ray", "All", "Not needed from 45 years with typical signs", "", "diff", ["ng226"]]],
  rel: [["hand-osteoarthritis", "Osteoarthritis of the hand"]] },
{ id: "back", pg: "304–307", pdf: 327, t: "Low back pain and slipped disc",
  one: ["Most heals in weeks: **keep moving**. Urine stops, numb between the legs, weak legs: **surgeon today**. Fever, TB, cancer?"],
  b: [
    ["tb", "Which one", ["Simple back pain", "Slipped disc"], [["Sudden, stiff, cramp beside the spine, no clear finding on X-ray", "Pain **down one leg**, raising the straight leg hurts, weak toes; **bladder**"]]],
    ["s", "Why", ["Lifting with a bent back, posture, sitting, weight, smoking, age, injury"]],
    ["s", "Exclude", ["Urine or kidney infection, **TB of the spine**"]],
    ["s", "Do", ["NSAID and physiotherapy; bed rest, ice (book)", "Simple pain: no referral. **Bladder or bowel: refer**", "Lift with bent knees, straight back, load close to the body"]]],
  cmp: [
    ["Bed rest", "Yes", "**No.** Stay active, work soon", "Lying in bed makes it longer", "diff", ["whoback23"]],
    ["Medicine", "NSAID", "WHO (long pain): NSAID; **no opioid, steroid, muscle relaxant, belt** as routine", "Paracetamol alone does little", "same", ["whoback23"]],
    ["Bladder, numb saddle, both legs", "Refer", "**MRI and operation as an emergency**", "Hours count", "adds", ["whoback23"]]],
  flag: ["“No referrals should be made” is only for simple pain. Over 6 weeks, fever, weight loss, cancer, weakness: refer."],
  rel: [["sciatica-radiculopathy", "Sciatica"], ["cauda-equina-syndrome", "Cauda equina"], ["spondylodiscitis", "Infected spine"]] },
{ id: "soft", pg: "307–310", pdf: 330, t: "Rickets, soft bones, thin bones",
  one: ["Child with bow legs and thick wrists: **rickets**. Adult with bone pain and weak thighs: **soft bones**. Older woman, small fall, broken wrist: **osteoporosis**."],
  b: [
    ["tb", "Compare", ["", "Rickets", "Osteomalacia", "Osteoporosis"], [
      ["What", "Bone not hard, child", "Bone not hard, adult", "**Too little** bone, but hard"],
      ["Why", "Too little vitamin D or calcium; genes", "Mostly vitamin D", "Age, menopause, food, no movement; men over 70 too"],
      ["Signs", "Baby: cramps, weak, no growth. Later **bow legs, thick wrists, beads on the ribs**, waddles", "Pain everywhere, **weak muscles**, tender bones, bent", "Back pain, **smaller, round back**, broken wrist from a small fall"],
      ["Do", "Refer", "Refer", "Pain relief, refer"]]],
    ["tb", "Two types of osteoporosis", ["Type I", "Type II"], [["50 to 70 years, after the menopause", "Over 70"], ["**Wrist, spine**", "**Hip, pelvis**"], ["Calcium balance negative", "Takes up calcium badly"]]],
    ["s", "Vitamin D", ["Sun, oily fish, eggs, tablets"]]],
  cmp: [
    ["Rickets: dose", "Refer", "Vitamin D **2,000 units a day** (from 12 months 3,000 to 6,000) for 12 weeks **with calcium 500 mg**", "Then 400 to 600 units a day", "adds", ["rick16"]],
    ["Osteoporosis", "Pain relief", "**Alendronate 70 mg once a week** after a hip or spine fracture; falls, calcium, vitamin D", "Swallow upright with water, wait 30 minutes", "adds", ["nogg"]]],
  rel: [["rickets-child", "Rickets"], ["osteomalacia-adult", "Osteomalacia"], ["osteoporosis-adult", "Osteoporosis"], ["vitamin-d-deficiency", "Vitamin D"]] },
{ id: "tumour", pg: "311–312", pdf: 334, t: "Bone tumours",
  one: ["**Bone pain at night, lump that grows, young person: X-ray now.** Suspicious: no cutting, refer to a bone tumour centre."],
  b: [
    ["tb", "Good or bad", ["Good", "Bad"], [["Slow, firm, no pain, one place", "**Grows, hurts**, tender, warm, veins"], ["Watch, reassure; refer if unsure or it grows", "Pain relief, **refer at once**"]]],
    ["s", "Risk and signs", ["Radiation, Paget’s disease, genes", "Pain at night, less movement, breaks easily, weight loss"]],
    ["s", "Do", ["X-ray, pain relief, splint when broken"]]],
  cmp: [["Sample", "Not mentioned", "Only **where it will be operated**", "A wrong cut can cost the leg", "adds", ["nicelung"]], ["Over 40 years", "Not mentioned", "Think of spread cancer and myeloma: calcium, protein test, breast, prostate, lung", "", "adds", ["nicelung"]]],
  rel: [["bone-tumours", "Bone tumours"], ["bone-metastases", "Spread to bone"], ["myeloma-adult", "Myeloma"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg13", title: "Bones, joints and muscles: STG 2024, chapter 13", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Fractures, spine, bone infection, gout, arthritis, back pain, rickets, osteoporosis and tumours, compared with NICE, WHO and ACR",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["fracture-adult", "spinal-injury-adult", "septic-arthritis-adult", "gout-adult", "osteoporosis-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Wound over a break</h4><p>Antibiotic within 1 hour, cover, splint.</p></div>
<div><h4>Pain far too strong, tight</h4><p>Compartment syndrome: open all.</p></div>
<div><h4>Hot joint and fever</h4><p>Needle, culture, cloxacillin.</p></div>
<div><h4>Cannot pass urine, back pain</h4><p>Surgeon today.</p></div>
<div><h4>Neck pain after a fall</h4><p>Hold still, 4 persons to roll.</p></div>
<div><h4>Big toe at night</h4><p>Gout.</p></div>
<div><h4>Stiff hands each morning</h4><p>Rheumatoid: refer early.</p></div>
<div><h4>Bone pain at night</h4><p>X-ray: tumour?</p></div>
</div>
${chart("Painful swollen joint", [d("One joint or many?"), a, b([
 ["One", d("Fever, or very hot, cannot move?"), b([["Yes", e("Septic: needle first, blood culture, cloxacillin, surgeon")], ["No", d("What before?"), b([["Injury", s("X-ray: fracture, blood in the joint")], ["Big toe, attacks", s("Gout")], ["Use, age", s("Osteoarthritis")], ["Weeks, thin", e("TB: X-ray, needle")]])]])],
 ["Many", d("Morning stiffness over 30 minutes?"), b([["Yes, 6 weeks or more", s("Rheumatoid: tests, refer")], ["Moves from joint to joint, child", e("Rheumatic fever: heart")], ["Days, fever, rash", s("Virus, hepatitis B, gonorrhoea")], ["Short stiffness", s("Osteoarthritis")]])]])])}` },
top("sprain", "", calc("ottawa", "Calculator: Ottawa rules")),
top("fracture", chart("Injured limb", [e("Life first: airway, breathing, bleeding"), a, d("Pulse and feeling beyond the injury?"), a, b([["Missing", e("Pull straight now, look again, call the surgeon")], ["Good", d("Wound near the break?"), b([["Open", e("Antibiotic within the hour, tetanus, photo, wet dressing, splint, refer")], ["Closed", s("Pain relief, X-ray in 2 directions with both joints, straighten, splint")]])]]), a, s("Pulse and feeling again after the splint"), a, e("Later pain grows, worse on stretching: compartment syndrome")]), drugs(["cefazolin", "cefazolin"], ["gentamicin", "gentamicin"], ["morphine", "morphine"], ["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"]) + calc("openfx", "Calculator: open fracture")),
top("wound", "", calc("tetanuswound", "Calculator: tetanus after a wound")),
top("spine", chart("Could the neck be injured?", [e("Hold head and neck still. Airway, breathing"), a, d("Not fully awake, neck pain in the middle, weak or numb, drunk, or other strong pain?"), a, b([["One of these", e("Stay still, CT; weakness: MRI, surgeon")], ["None", s("65 years or more, or a dangerous fall: picture too. Otherwise let the patient turn the head 45 degrees"), a, ok("Turns freely: no picture")]]), a, d("Low pressure?"), a, b([["Fast pulse", e("Bleeding: find it")], ["Slow pulse, warm skin", s("Nerve shock: a little fluid, noradrenaline")], ["Normal", s("Warm, catheter, turn every 2 hours")]])]), calc("cspine", "Calculator: neck injury rules") + calc("spinalcalc", "Tool: spinal cord injury")),
top("bone", "", drugs(["cloxacillin", "cloxacillin"], ["ceftriaxone", "ceftriaxone"], ["benzylpenicillin", "benzylpenicillin"], ["cefazolin", "cefazolin"]) + calc("kocher", "Calculator: painful hip in a child (Kocher)")),
top("gout", "", drugs(["colchicine", "colchicine"], ["ibuprofen", "ibuprofen"], ["prednisolone", "prednisolone"], ["allopurinol", "allopurinol"]) + calc("goutplan", "Calculator: gout")),
top("ra", "", drugs(["methotrexate", "methotrexate"], ["hydroxychloroquine", "hydroxychloroquine"], ["sulfasalazine", "sulfasalazine"], ["ibuprofen", "ibuprofen"])),
top("oa"),
top("back", chart("Low back pain", [d("Cannot pass urine, numb between the legs, both legs weak?"), a, b([
 ["One of these", e("Cauda equina: MRI, surgeon today")],
 ["None", d("Fever, TB, cancer, weight loss, big injury, steroid, under 18 or over 50 for the first time?"), b([["One of these", s("Blood count, ESR, X-ray or MRI, urine")], ["None", d("Pain below the knee?"), b([["Below the knee", s("Sciatica: move, NSAID; weak foot or 6 weeks: refer")], ["Only the back", ok("Explain, move, NSAID a few days, heat. No X-ray")]])]])]])]), drugs(["ibuprofen", "ibuprofen"], ["diclofenac", "diclofenac"])),
top("soft", "", drugs(["calcium_carbonate", "calcium"], ["alendronate", "alendronate"]) + calc("osteorisk", "Calculator: danger of osteoporosis")),
top("tumour"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Several international guidelines were read as summaries or not at all for this page; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Sprain or strain?", "Sprain: ligament. Strain: muscle or tendon.")}
${qa("Student", "Osteoporosis or osteomalacia?", "Osteoporosis: too little, but hard bone. Osteomalacia: soft bone.")}
${qa("Student", "Morning stiffness: how long in rheumatoid and in osteoarthritis?", "Over 30 minutes; under 30 minutes.")}
${qa("Student", "ASIA C or D?", "C: more than half of the muscles under 3. D: at least half 3 or more.")}
${qa("Student", "Bleeding or neurogenic shock?", "Bleeding: fast pulse, cold. Neurogenic: slow pulse, warm.")}
${qa("Intern", "Pulse is good, pain terrible, toes stretched hurt more?", "Compartment syndrome. Open plaster and bandage to the skin, limb at heart height, surgeon.")}
${qa("Intern", "Knee red and hot, 38.8 °C. Antibiotic first?", "Needle first, it takes minutes. Then at once.")}
${qa("Intern", "Gout, uric acid normal?", "Still possible in the attack.")}
${qa("Intern", "On allopurinol, new attack. Stop it?", "No, go on. Treat the attack.")}
${qa("Doctor", "Methotrexate: what do you write?", "Name the day: “10 mg every MONDAY”, once a week. Folic acid another day.")}
${qa("Doctor", "Woman of 68, broken wrist from a small fall. Only plaster?", "No. Treat the bones: risk, vitamin D, alendronate, falls.")}
${qa("Doctor", "Back pain for 3 months, 37.8 °C at night, thin?", "TB of the spine: ESR, X-ray, MRI, sample.")}
${qa("Case", "Man of 30, motorbike, shin broken, wound of 6 cm with soil.", O(["ABC, other injuries.", "Pulse and feeling.", "Cefazolin + gentamicin within the hour; tetanus.", "Take off large dirt, photo, wet dressing.", "Straighten, splint, pulse again.", "Refer; watch for compartment syndrome."]))}
${qa("Case", "Boy of 6, does not walk since yesterday, 39 °C, hip bent, CRP 80.", O(["Septic hip until excluded.", "Blood culture, ultrasound, needle.", "Cloxacillin IV after the samples.", "Washing in the operating room today.", "X-ray normal means nothing."]))}
${qa("Case", "Woman of 52, fell from a tree, 80/50, pulse 52, legs do not move.", O(["Hold the spine; airway, breathing.", "Look for bleeding: chest, belly, pelvis.", "Slow and warm: neurogenic; a little fluid, then noradrenaline.", "Catheter, warm.", "Level and ASIA written with the time.", "CT, refer; no high-dose steroid."]))}
${qa("Case", "Man of 40, lifting, pain down the left leg, since today no urine, numb between the legs.", O(["Cauda equina.", "Feel between the legs, anus tone, bladder by ultrasound.", "Catheter.", "MRI and operation today: phone and refer now."]))}` },
refs("stg13", ["ottawa", "ng37", "nice39", "aware22", "ng41", "acrgout20", "eularra22", "ng226", "whoback23", "rick16", "nogg", "nicelung"])
]});
})();
