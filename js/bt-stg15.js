/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 15 (Eye), pages 326 to 359. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "326–330", pdf: 349, t: "Examining the eye",
  one: ["**Vision first, each eye alone, before anything else** (except a chemical burn: wash first). Then lids, white, cornea, pupil, movements."],
  b: [
    ["s", "How the eye is built", ["Six muscles move it. The **sclera** is the strong white wall, the **cornea** the clear window in front", "Behind it the **iris** with the pupil, which controls the light, then the **lens**, then the jelly (vitreous)", "The **retina** receives the picture, the optic nerve carries it to the brain"]],
    ["do", "Movements", ["Head straight, both eyes open.", "Finger 60 cm away: up and down in the middle, then right up and down, then left up and down.", "Ask: do you see double?"]],
    ["do", "Pupils", ["The patient looks far away. Size, shape, equal?", "Light from the side: this pupil gets small (**direct**).", "The other one also gets small (**consensual**).", "Do both eyes."]],
    ["red", "Third nerve palsy: refer", ["Lid hangs, eye turned **down and out**, double vision, pupil may be wide"]]],
  cmp: [
    ["Vision", "Written under injuries and loss of vision", "Chart, then fingers, hand movement, light: write it for every eye patient", "It is the pulse of the eye, and your legal record", "adds", []],
    ["Third nerve palsy", "Refer", "**Wide pupil or headache: aneurysm until excluded**, CT angiography today", "Small vessel disease (diabetes) mostly spares the pupil", "adds", []]],
  flag: ["The flowchart on page 329 is headed “Examination of eye of newborn”, but it also covers opacity and cataract at any age. “With plus / no plus” there means **with pus / no pus**."],
  rel: [["redeye-adult", "Red eye"], ["visual-field-defects", "Visual field defects"]] },
{ id: "newborn", pg: "330–332", pdf: 353, t: "Pus in the eyes of a newborn (ophthalmia neonatorum)",
  one: ["Pus in a baby **under 1 month** = gonococcus until proven otherwise. It can blind within days. **Injection, not only ointment**; treat both parents."],
  b: [
    ["s", "Causes", ["Gonococcus (dangerous), chlamydia, viruses. The baby gets it from the mother during birth"]],
    ["s", "Signs", ["Pus, sticky swollen lids, redness, pain, light hurts", "Untreated: ulcer, hole in the cornea, blindness"]],
    ["dose", "Treatment", [["Ceftriaxone IM", [["Dose", "25–50 mg/kg once, at most 125 mg"]]], ["or cefotaxime IV or IM", [["Dose", "100 mg/kg once"]]], ["Eye ointment", [["Which", "Erythromycin, or tetracycline, or chloramphenicol"]]], ["Ciprofloxacin eye drops", [["How often", "Every 1–2 hours for 5–7 days"]]]]],
    ["s", "Also", ["Wash the eyes with saline again and again until the pus stops", "**Ceftriaxone injection for both parents**", "**Refer if not better within 48 hours**"]],
    ["s", "Prevention", ["Find and treat sexual infections in pregnancy", "Clean the eyes as soon as the head is born, before they open", "One dose of ointment: erythromycin 0.5% or tetracycline 1%, otherwise chloramphenicol", "Wash hands, no shared towels"]]],
  cmp: [
    ["Ceftriaxone, highest dose", "125 mg", "MSF: 50 mg/kg, at most 125 mg. CDC: 25–50 mg/kg, now at most **250 mg**", "At birth weight around 3 kg, 125 mg is about 40 mg/kg", "same", ["msfnc", "cdcgcneo"]],
    ["Jaundiced or premature baby, or calcium in the drip", "Not mentioned", "Ceftriaxone can push up bilirubin and falls out with calcium: use **cefotaxime**", "", "adds", ["cdcgcneo"]],
    ["Chlamydia", "Named, no separate treatment", "Test at the same time; azithromycin by mouth when it goes on 48 hours after the injection", "Ointment alone does not clear it. Cough later: chlamydia pneumonia", "adds", ["msfnc", "cdcgcneo"]],
    ["Is the baby ill elsewhere?", "Not mentioned", "Look for sepsis, joints, meningitis; **admit** gonococcal eyes", "", "adds", ["cdcgcneo"]]],
  rel: [["neonatal-conjunctivitis", "Conjunctivitis in the newborn"]] },
{ id: "conj", pg: "332–335", pdf: 355, t: "Conjunctivitis: bacterial and viral",
  one: ["Irritated, **sees normally**, cornea clear. Pus: bacteria. Water, both eyes, an outbreak: virus. **Real pain, light hurts or poor vision is not conjunctivitis.**"],
  b: [
    ["tb", "Compare", ["", "Bacterial", "Viral"], [
      ["Cause", "Staphylococcus aureus, pneumococcus, Haemophilus, Moraxella; less often chlamydia, gonococcus", "Adenovirus, measles, rubella, herpes, coxsackie A24, enterovirus 70"],
      ["Signs", "**Pus**, irritation, mild discomfort", "Red, **watery, no pus**; epidemics in schools and colleges"],
      ["Treatment", "Wash with water first. Chloramphenicol 0.5% **or** ciprofloxacin 0.3% drops every 2–3 hours, and chloramphenicol ointment at night, **7 days**", "Look for a **membrane** or white spots on the cornea. Chloramphenicol against a second infection"],
      ["Refer", "Vision falls, not better", "**Membrane or cloudy cornea**"]]],
    ["s", "Tell the family", ["Own cloth for each person, wash hands, stay away from others", "Smokeless stove (chula)"]]],
  cmp: [
    ["Antibiotic for virus", "Yes, to prevent a second infection", "Not needed; cold compress, artificial tears", "Heals in 1 to 3 weeks", "diff", ["optconj"]],
    ["Antibiotic for bacteria", "All, 7 days", "Mild forms often heal alone within a week; drops shorten it a little", "Contact lens wearer: always treat and look at the cornea", "diff", ["optconj"]],
    ["Pus pours out within hours", "Gonococcus named as a cause", "Gonococcus in an adult: **ceftriaxone injection**, wash, refer the same day", "", "adds", ["whosti21"]],
    ["Steroid drops", "Not mentioned", "**Never without an eye specialist**: herpes ulcer gets worse, pressure rises", "", "adds", ["optconj"]]],
  rel: [["redeye-adult", "Red eye"], ["redeye-child", "Red eye, children"], ["allergic-conjunctivitis", "Allergic conjunctivitis"], ["trachoma", "Trachoma"]] },
{ id: "cornea", pg: "335–338, 356–357", pdf: 358, t: "Cornea: abrasion, ulcer, scar",
  one: ["Scratch: heals in days. **White spot + pain + red ring around the cornea = ulcer**: drops every 1–2 hours and refer the same day. **Never pad an infected eye, never steroid.**"],
  b: [
    ["tb", "Compare", ["", "Abrasion (scratch)", "Ulcer", "Opacity (scar)"], [
      ["Why", "Injury, contact lens, foreign body", "Bacteria, virus, fungus; **field work**, lids that do not close (Bell palsy), dry eye, lens, thyroid eye disease", "After an ulcer or injury"],
      ["Signs", "Pain, water, light hurts, sees less", "**Pain, red ring around the cornea, white spot**, sees less, light hurts", "White mark, **no pain**; blind if over the pupil"],
      ["Treatment", "Take out any foreign body. Chloramphenicol ointment, pad 24 hours, look next day; healed: ointment 3 times a day some days, or ciprofloxacin drops 4 times a day for 5 days", "Flush or wipe out a visible object. Chloramphenicol 0.5% or ciprofloxacin 0.3% drops 4–6 times a day or **every 1–2 hours**, chloramphenicol ointment at night", "Small, sees well: leave it"],
      ["Refer", "Not healed", "**All**", "Blurred or lost vision: transplant, new pupil opening, coloured lens or tattoo"]]],
    ["red", "Do not pad", ["When it is infected or an ulcer"]],
    ["s", "Prevention", ["Goggles at work, clean hands, smokeless stove, **vitamin A on time**"]]],
  cmp: [
    ["Pad for a scratch", "24 hours", "**No pad**: Cochrane found no benefit, and perhaps slower healing on day 1", "Only small simple scratches were studied", "diff", ["cochpatch"]],
    ["See the defect", "Not mentioned", "**Fluorescein strip and blue light**: a scratch shines green; a branch pattern is herpes", "Cheap, use it for every painful eye", "adds", ["optconj"]],
    ["Numbing drops to take home", "Not mentioned", "No: repeated use damages the cornea", "Only for examination", "adds", ["optconj"]],
    ["Ulcer after a plant or soil", "Fungus named, no treatment", "Scraping for Gram and fungus **before** drops when possible; natamycin 5%", "Antibacterial drops alone fail", "adds", ["whokerat"]]],
  rel: [["keratitis", "Keratitis"], ["vitamin-a-eye", "Vitamin A and the eye"], ["eyelid-malposition", "Lids that turn in or do not close"]] },
{ id: "iritis", pg: "338–340", pdf: 361, t: "Iritis and acute glaucoma",
  one: ["Both: painful red eye, sees badly, **refer the same day**. Small pupil: iritis. **Wide fixed pupil, stone-hard eye, vomiting, halos: glaucoma, hours count.**"],
  b: [
    ["tb", "Compare", ["", "Iritis (anterior uveitis)", "Acute glaucoma"], [
      ["Signs", "Pain, light hurts, red around the cornea, sees less", "**Suddenly blurred**, severe pain, red, headache, **nausea, vomiting, rainbow rings** around lights"],
      ["Finding", "", "Eye feels **stony hard** through the lid"],
      ["Why", "Iris inflamed", "The fluid cannot drain, pressure rises, the optic nerve dies"],
      ["Do", "**Refer urgently**", "Pain relief, **refer**"]]],
    ["red", "Rule of the book", ["**Every painful red eye and every loss of vision is referred immediately**"]]],
  cmp: [
    ["First treatment of acute glaucoma", "Pain relief, refer", "Start before the journey: **acetazolamide 500 mg**, timolol drop, pilocarpine 2% drop, anti-vomiting; lie flat. Then laser", "No acetazolamide with sulfa allergy or bad kidneys; no timolol in asthma or heart block", "adds", ["optglau"]],
    ["Slow (open-angle) glaucoma", "Only the sudden form", "**No signs until late**: check pressure and nerve over 40 and in families", "Lowering pressure saves what is left, it does not bring vision back", "adds", ["optglau"]],
    ["Iritis", "Refer", "Steroid drops and a drop that widens the pupil, by the specialist; repeated: look for spine disease, TB, syphilis", "", "adds", ["optuve"]]],
  flag: ["Section 15.6 is headed “Iritis and glaucoma” but describes only iritis; glaucoma follows as 15.7."],
  rel: [["glaucoma", "Glaucoma"], ["uveitis", "Uveitis"], ["eye-pain-approach", "Painful eye"]] },
{ id: "cataract", pg: "340–341", pdf: 363, t: "Cataract",
  one: ["**Slow, painless, white pupil.** The commonest blindness that can be healed. Refer when daily life suffers. **A white pupil in a child: refer now.**"],
  b: [
    ["s", "Why", ["Age (nearly everyone), diabetes, **steroids**, injury"]],
    ["s", "Signs", ["Vision fades slowly without pain; later the lens is white in the pupil"]],
    ["s", "Do", ["Refer when it disturbs. A simple operation gives the sight back: nobody has to stay blind"]]],
  cmp: [
    ["When to operate", "When it disturbs", "The same: by daily life, **not by a fixed vision number**", "No drops or tablets dissolve it", "same", ["ng77"]],
    ["Child", "All ages named", "**White pupil: cataract or retinoblastoma**, within days; the brain unlearns to see", "Test the red reflex in every newborn", "adds", []],
    ["Before the operation", "Not mentioned", "Does the eye see light, and does the pupil react? If not, look for glaucoma or a dead nerve", "", "adds", ["ng77"]]],
  rel: [["cataract", "Cataract"], ["retinoblastoma", "Retinoblastoma"]] },
{ id: "open", pg: "341–345", pdf: 364, t: "Open eye: cut cornea, burst globe",
  one: ["**Pear-shaped pupil, flat front chamber, brown tissue in the wound: open eye. Stop examining.** Hard shield, nothing on the eye, nil by mouth, tetanus, antibiotic IV, refer now."],
  b: [
    ["tb", "Compare", ["", "Cut cornea", "Burst globe"], [
      ["How", "Wood, metal grinding, grass, stone; arrow, dart", "Sharp object, or a **blunt blow**: the wall bursts where muscles are fixed"],
      ["Signs", "Pain, sees less, light hurts. Part of the thickness: front chamber normal. **Full: flat chamber, irregular pupil, iris in the wound**", "Much blood under the conjunctiva, chamber too deep or flat, **peaked pupil**, lens or iris outside, eye does not move well"],
      ["Do", "Tetanus vaccine, ciprofloxacin 0.3% drops 4–6 times a day, pain relief; **no ointment**, shield. Gaping: refer. Shallow: look every day until closed", "Tetanus vaccine, metoclopramide 10 mg IM every 8 hours against vomiting; adult: ampicillin 500 mg IV every 6 hours **within 6 hours**, ciprofloxacin drops every 2–3 hours, pain relief IM or IV; X-ray of the orbit"]]],
    ["do", "Burst globe: the way to the operating room", ["Diagnosis with a torch only, then **no more examination**: pressure pushes the contents out.", "**Shield at all times.**", "Bed rest, nothing to eat or drink; write down the last meal.", "No bending, no straining, no rubbing.", "Refer to the nearest eye surgeon at once."]]],
  cmp: [
    ["Cover", "“Shield at all times”, but also “apply eye bandage”", "**Hard shield resting on bone, no pad, no pressure**", "No shield: the bottom of a paper cup", "diff", ["openglobe", "eyetrauma"]],
    ["Drops and ointment on an open eye", "Ciprofloxacin drops", "Nothing on the open eye unless the eye surgeon asks", "Certainly no ointment", "diff", ["openglobe"]],
    ["Antibiotic IV", "Ampicillin", "**Vancomycin + ceftazidime** for 48 hours (or a fluoroquinolone by allergy)", "Ampicillin misses most Staphylococci, Bacillus from soil and Pseudomonas", "diff", ["eyetrauma"]],
    ["Time to repair", "As soon as possible", "**Within 24 hours**", "Later: more infection inside the eye", "adds", ["openglobe", "eyetrauma"]],
    ["Picture", "X-ray", "**CT**; never MRI if metal is possible", "", "diff", ["eyetrauma"]]],
  flag: ["For the burst eye the book writes both “eye bandage” and “shield at all times”. **Only the shield is safe**: a bandage presses."],
  rel: [["eye-injury", "Eye injury"]] },
{ id: "foreign", pg: "345–347", pdf: 368, t: "Something in the eye (foreign body)",
  one: ["Vision, numb the eye, **turn the upper lid**, wipe out gently. **Hammer on metal: think of a splinter inside**, even if the eye looks good."],
  b: [
    ["s", "Ask and look", ["Feels grit, water runs; rust ring?", "How big, how fast, what material? **Metal on metal: inside the eye?**", "Write the vision before you touch it. Torch: where, how deep", "No hole: turn the lids and look in the folds"]],
    ["do", "Take out", ["Lidocaine 4% drops.", "Many or loose: rinse with saline.", "Wet cotton tip; on the conjunctiva also a fine forceps.", "**It does not come easily: stop and refer.**", "Then as for a scratch: chloramphenicol ointment twice a day or ciprofloxacin drops 4 times a day."]],
    ["ref", "Refer", ["Suspected splinter inside", "Cut in the conjunctiva **over 1.5 cm**"]]],
  cmp: [
    ["Splinter inside", "Refer", "CT; **no MRI**. Iron poisons the retina within weeks", "", "adds", ["eyetrauma"]],
    ["Lines on the cornea from top to bottom", "Turn the lids", "Something sits **under the upper lid**", "", "same", ["optconj"]]],
  rel: [["eye-injury", "Eye injury"]] },
{ id: "blunt", pg: "347–351, 357–358", pdf: 370, t: "Blow to the eye: iritis, blood inside, broken orbit, red patch",
  one: ["Fist or ball: first exclude a **burst eye**. Blood level in front of the iris = **hyphema**. Double sight looking up = **broken floor of the orbit**. Red patch, no pain, sees well = harmless."],
  b: [
    ["tb", "Compare", ["", "Signs", "Do"], [
      ["**Iritis after a blow**", "Dull ache, light hurts, waters, sees less, pupils unequal, red around the cornea", "Vision, refer"],
      ["**Hyphema** (blood in the front chamber)", "Pain, blurred; blood or clot in front of the iris; completely black = “8-ball”. Also without a blow: diabetes, blocked vessel, herpes, blood thinner, rarely cancer", "Burst eye excluded? **Rest, head high, shield**, homatropine; paracetamol; **no aspirin, no NSAID, no sedative**; refer"],
      ["**Blow-out fracture**", "Pain on moving, **double sight, cannot look up or outwards**, air under the skin after blowing the nose, numb cheek and lip, eye sunk (hidden by swelling at first)", "**Do not blow the nose.** Ice 24–48 hours, saline nose drops 3 days, amoxicillin 250–500 mg 3 times a day or ciprofloxacin 500 mg twice a day for 7 days, refer"],
      ["**Blood under the conjunctiva**", "Bright red patch, no pain. High pressure, injury, bleeding disease, cough, straining", "Look for the cause; cold compress; paracetamol, no aspirin or ibuprofen; no rubbing. Gone in some weeks"]]]],
  cmp: [
    ["Hyphema: danger", "Refer", "**Second bleeding on day 2 to 5** and high pressure: check every day. Sickle cell: worse", "", "adds", ["eyehyph"]],
    ["Child with a blow, vomits, slow pulse, cannot look up", "Not mentioned", "**Muscle trapped: operation within 24 to 48 hours**, even if the eye looks white", "Often mistaken for a head injury", "adds", ["eyeblow"]],
    ["Antibiotic for a blow-out fracture", "Recommended with sinusitis, diabetes, weak immunity", "The same: not for everyone", "", "same", ["eyeblow"]],
    ["Red patch after an injury", "Harmless", "You do not see where it ends, or it goes all round: **think of a burst eye or skull base**", "", "adds", ["eyetrauma"]]],
  flag: ["Under “blood under the conjunctiva” (page 358) stands a box “Severe burns, refer urgently”. It belongs to the chemical injuries."],
  rel: [["eye-injury", "Eye injury"], ["maxillofacial-fractures", "Fractures of the face"]] },
{ id: "lids", pg: "351–355", pdf: 374, t: "Lids and pterygium",
  one: ["**Painful bump = stye, painless = chalazion**: both warm compress. Cut through the lid edge: refer. **Lid swollen and the eye bulges or does not move: hospital.**"],
  b: [
    ["tb", "Compare", ["", "What", "Do"], [
      ["**Stye**", "Infected root of a lash: pain, swelling, pus", "Warm compress, chloramphenicol ointment once a day for 5 days; severe: amoxicillin 500 mg 3 times a day for 5 days; clean lids"],
      ["**Chalazion**", "Blocked oil gland: **no pain**, swelling, may disturb vision", "Warm compress and **massage**, chloramphenicol ointment once a day for 5 days; stays: refer"],
      ["**Pterygium**", "Fleshy wing growing onto the cornea; red, gritty, waters", "Vision; artificial tears 4 times a day; sunglasses against UV, less wind and dust"],
      ["**Cut lid**", "The edges must meet exactly, otherwise the lid deforms and the eye dries", "Antibiotic ointment, tetanus vaccine, antibiotic by mouth, gentle pad, **refer**"]]]],
  cmp: [
    ["Stye: antibiotic by mouth", "When severe", "Only when the redness spreads over the lid", "Do not squeeze", "same", ["optstye"]],
    ["Chalazion again and again at the same place, old person", "Refer if it stays", "**Take a sample: gland cancer**", "", "adds", ["optstye"]],
    ["Pterygium", "Tears, sunglasses", "Operation when it reaches the pupil or bends the picture; with a **graft**, otherwise it grows back", "", "adds", ["optpter"]],
    ["Cut near the nose", "Refer", "The **tear canal** may be cut; under any lid cut look for a burst eye", "", "adds", ["eyetrauma"]]],
  rel: [["eyelid-disorders", "Lid disorders"], ["pterygium", "Pterygium"], ["orbital-cellulitis", "Orbital cellulitis"], ["blepharitis", "Blepharitis"]] },
{ id: "chem", pg: "355–356", pdf: 378, t: "Chemical burn of the eye",
  one: ["**Wash now, ask later.** Tap water at once, then litres of saline. **Lime and ammonia go deepest.** Turn the lids and take out every grain."],
  b: [
    ["s", "What", ["Acid: car battery. Alkali: **lime (whitewash)**, ammonia (fertiliser)", "Pain, sees less, red, swollen conjunctiva, ulcer; **white rim around the cornea** = vessels dead"]],
    ["do", "Do", ["Lay down, eyes to the ceiling; lidocaine 4% drops.", "**Tap water at once**, then saline or Ringer’s lactate.", "**P**rompt, **P**rofuse, **P**rolonged: at least **2–3 bottles**, from the nose outwards.", "**Turn the lids**, sweep the folds with a glass rod or cotton, take out all grains.", "Then ciprofloxacin drops every 2–3 hours, chloramphenicol ointment 4–6 times a day, a drop that widens the pupil, artificial tears, strong pain relief.", "**Refer urgently.**"]],
    ["s", "The whole person", ["Swallowed, breathed in, skin?"]]],
  cmp: [
    ["When to stop washing", "2–3 bottles", "**When the pH is 7 to 7.4**; wait 5 minutes and test again. Often 30 minutes or more", "No pH paper: the strip for urine has a pH field; compare with the healthy eye", "adds", ["eyechem", "nhshigh"]],
    ["Water", "Tap water, saline, Ringer’s", "The same: any clean water at once", "Never neutralise acid with alkali", "same", ["eyechem"]],
    ["White rim, cloudy cornea", "Refer", "The whiter and cloudier, the worse: looks **less red and is more serious**", "", "adds", ["eyechem"]]],
  rel: [["chemical-eye-injury", "Chemical eye injury"]] },
{ id: "loss", pg: "358–359", pdf: 381, t: "Sudden loss of vision",
  one: ["Minutes to days = **emergency, refer immediately**. One eye: eye or its nerve. **Same half in both eyes: brain, so stroke.** Then pupil, then the back of the eye."],
  b: [
    ["s", "Meaning", ["Acute: a few minutes to a couple of days; one or both eyes, whole or part of the field"]],
    ["tb", "The way of the book", ["Finding", "Think of"], [
      ["Comes and goes", "Migraine of the eye, **TIA**"],
      ["Stays; pupil reacts **badly**; back of the eye well seen; retina ill", "Disease of the retina"],
      ["The same, retina normal or only the nerve head ill", "Disease of the **optic nerve**"],
      ["Back of the eye **not** well seen; pain and redness", "Ulcer, bad uveitis, acute glaucoma, infection inside the eye"],
      ["Pupil reacts **normally**, both eyes, following stripes does not work", "Back of the brain"],
      ["Pupil normal, eye follows moving stripes", "Functional loss of vision"],
      ["Same half missing in both eyes", "**Behind the crossing of the nerves**: stroke, tumour"]]]],
  cmp: [
    ["Artery of the retina blocked", "Disease of the retina", "**A stroke of the eye: stroke unit at once**, sugar, ECG, carotids", "", "adds", ["craoaha"]],
    ["Over 50, headache, jaw hurts when chewing", "Not mentioned", "**Giant cell arteritis: steroid today**, before the biopsy; ESR, CRP", "Otherwise the second eye goes within days", "adds", ["bsrgca"]],
    ["Flashes, floating dots, curtain", "Not mentioned", "**Retina coming off**: surgeon within a day", "", "adds", ["optconj"]],
    ["Methanol, home-made alcohol", "Drugs named", "Both eyes, “snow”, acid blood: ethanol or fomepizole, dialysis", "", "adds", []]],
  rel: [["sudden-vision-loss", "Sudden loss of vision"], ["retinal-artery-occlusion", "Blocked retinal artery"], ["retinal-detachment", "Retinal detachment"], ["optic-neuritis", "Optic neuritis"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg15", title: "Eye: STG 2024, chapter 15", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Red eye, newborn eyes, ulcer, glaucoma, cataract, injuries, chemical burns and sudden loss of vision, compared with international guidance",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["redeye-adult", "eye-injury", "glaucoma", "sudden-vision-loss", "cataract"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Chemical in the eye</h4><p>Wash at once, then ask.</p></div>
<div><h4>Peaked pupil after an injury</h4><p>Burst eye: shield, no pressure, refer.</p></div>
<div><h4>Baby under 1 month, pus</h4><p>Ceftriaxone injection, wash, parents too.</p></div>
<div><h4>Stony hard eye, vomiting</h4><p>Acute glaucoma: lower the pressure now.</p></div>
<div><h4>White spot on the cornea, pain</h4><p>Ulcer: drops every 1–2 hours, refer.</p></div>
<div><h4>Vision gone suddenly</h4><p>Refer immediately; stroke? arteritis?</p></div>
<div><h4>White pupil in a child</h4><p>Cataract or cancer: refer now.</p></div>
<div><h4>Red, sticky, sees well</h4><p>Conjunctivitis: drops, hygiene.</p></div>
</div>
${chart("Red eye", [d("Chemical? Injury?"), a, b([
 ["Chemical", e("Wash now")],
 ["Injury", s("See the chart of injuries")],
 ["Neither", d("Real pain, light hurts, or sees badly?"), b([
   ["Yes: refer today", d("What do you see?"), b([["White spot on the cornea", e("Ulcer")], ["Hard eye, wide pupil, vomiting", e("Acute glaucoma")], ["Small pupil, red ring around the cornea", e("Iritis")], ["Lid swollen, eye bulges, moves badly", e("Orbital cellulitis: IV antibiotic")]])],
   ["No", d("Discharge?"), b([["Pus, under 1 month old", e("Newborn infection: ceftriaxone")], ["Pus", s("Bacterial: drops 7 days")], ["Water, others ill too", s("Viral: hygiene")], ["Itching, both eyes", s("Allergy")], ["None, bright red patch", ok("Blood under the conjunctiva: pressure, wait")]])]])]])])}` },
top("exam"),
top("newborn", "", drugs(["ceftriaxone", "ceftriaxone"], ["cefotaxime", "cefotaxime"], ["azithromycin", "azithromycin"])),
top("conj", "", calc("redeye", "Calculator: red eye")),
top("cornea"),
top("iritis", "", drugs(["acetazolamide", "acetazolamide"], ["timolol", "timolol"], ["pilocarpine", "pilocarpine"], ["mannitol", "mannitol"]) + calc("eyepainwork", "Tool: painful eye")),
top("cataract", "", calc("cataractref", "Tool: cataract, when to refer")),
top("open", chart("Injured eye", [d("Chemical?"), a, b([["Yes", e("Wash first, everything else later")], ["No", s("Life first: head, neck. Then vision of each eye"), a, d("Peaked pupil, flat chamber, brown tissue, soft eye, or something sticking in it?"), b([
 ["One of these", e("Open eye. Do not pull anything out. Shield, nil by mouth, antibiotic IV, tetanus, no vomiting, refer")],
 ["None", d("What do you see?"), b([["Blood level in front of the iris", e("Hyphema: head high, shield, refer")], ["Double sight, cannot look up", e("Broken orbit: CT, no nose blowing")], ["Something on the cornea", s("Numb, wipe out, turn the lid")], ["Shines green with fluorescein", s("Scratch: ointment, no pad")], ["Dull ache, light hurts", s("Iritis: refer")], ["Red patch, sees well", ok("Harmless, look at the pressure")]])]])]])]), drugs(["ampicillin", "ampicillin"], ["metoclopramide", "metoclopramide"])),
top("foreign"),
top("blunt", "", drugs(["paracetamol", "paracetamol"], ["amoxicillin", "amoxicillin"])),
top("lids", "", calc("eyelump", "Calculator: lump of the lid")),
top("chem", chart("Chemical in the eye", [e("At the place: head under the tap, lids open, at once, at least 20 minutes"), a, s("Health centre: numbing drops, saline through a drip line, 2–3 bottles or more"), a, s("Turn both lids, take out every grain (lime!)"), a, d("pH 5 minutes after stopping"), a, b([["7 to 7.4", s("Vision, cornea, white rim? Antibiotic, drop that widens the pupil, pain relief")], ["Not yet", e("Wash on, look for grains again")]]), a, e("Refer urgently")]), calc("chemeyecalc", "Calculator: chemical eye burn")),
top("loss", chart("Vision suddenly gone", [d("One eye or both?"), a, b([
 ["One eye", d("Painful?"), b([["Red and painful", e("Glaucoma, ulcer, uveitis, infection inside")], ["Hurts on moving, young", s("Optic neuritis")], ["No pain", d("Back of the eye"), b([["Pale, red spot", e("Artery blocked: stroke unit")], ["Many bleedings", s("Vein blocked: pressure, sugar")], ["Curtain, flashes", e("Retina coming off")], ["Over 50, headache", e("Arteritis: steroid today")], ["Dark, not seen, diabetes", s("Bleeding inside")]])]])],
 ["Both eyes", d("Same half missing?"), b([["Same half", e("Stroke: CT now")], ["All", s("Methanol, very high pressure, pressure in the head, back of the brain")]])]])]), calc("visionloss", "Calculator: loss of vision")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Most of the sources were read as summaries or not at all for this page; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Red eye: which three questions separate harmless from dangerous?", "Pain? Does light hurt? Sees less? One yes: same-day referral.")}
${qa("Student", "Where is the redness in conjunctivitis and in iritis?", "Conjunctivitis: all over, stronger away from the cornea. Iritis, ulcer, glaucoma: a ring around the cornea.")}
${qa("Student", "Direct and consensual light reaction?", "The lit pupil gets small (direct) and so does the other (consensual).")}
${qa("Student", "Stye or chalazion?", "Stye hurts, chalazion does not.")}
${qa("Student", "Acid or alkali: which is worse?", "Alkali (lime, ammonia): it melts its way in. Acid makes a crust that slows it.")}
${qa("Intern", "Can you give numbing drops for home after a scratch?", "No, only for the examination.")}
${qa("Intern", "Hammering, small splash of pain, vision normal, tiny mark on the white?", "A splinter may be inside. CT, no MRI, refer.")}
${qa("Intern", "Can you pad the scratch?", "The book says 24 hours. Today it is not advised: no benefit. Never with a contact lens, plant injury or infection.")}
${qa("Intern", "Red patch in the eye, no pain, blood thinner?", "Blood pressure, INR, reassure; gone in 2 to 3 weeks.")}
${qa("Doctor", "Newborn with pus, jaundice, calcium drip?", "Cefotaxime instead of ceftriaxone.")}
${qa("Doctor", "Third nerve palsy with a wide pupil and new headache?", "Aneurysm. CT angiography now.")}
${qa("Doctor", "Acute glaucoma, 3 hours to the eye surgeon?", "Acetazolamide 500 mg, timolol, pilocarpine, something against vomiting, lie flat, phone ahead. Mannitol if it does not fall.")}
${qa("Doctor", "Blood in the front chamber, warfarin, ibuprofen for pain?", "Stop ibuprofen, paracetamol only; INR; talk about the warfarin with whoever prescribed it. Check the pressure daily.")}
${qa("Case", "Painter of 28, wet lime in the right eye 10 minutes ago.", O(["Tap now, lids open; do not wait for a history.", "Numbing drop, saline through a drip line.", "Turn the lids, take out all lime.", "pH, wait 5 minutes, again, until 7 to 7.4.", "Vision, cornea, white rim.", "Ciprofloxacin drops, chloramphenicol ointment, pain relief, refer urgently."]))}
${qa("Case", "Baby of 3 days, 3.2 kg, both lids swollen, pus runs out.", O(["Gonococcus until excluded: swab, admit.", "Ceftriaxone 125 mg IM once (jaundice or calcium: cefotaxime 100 mg/kg).", "Wash with saline every hour.", "Cornea clear? Refer if cloudy or not better in 48 hours.", "Look for sepsis.", "Both parents: ceftriaxone, test for chlamydia, syphilis, HIV."]))}
${qa("Case", "Boy of 9, arrow in play, eye soft, pupil like a pear.", O(["Burst eye: stop examining.", "Do not pull out anything that sticks.", "Paper cup as a shield, no pad, no drops.", "Nil by mouth, last meal, tetanus.", "Against vomiting and pain; antibiotic IV by weight.", "Phone the eye surgeon: repair within 24 hours."]))}
${qa("Case", "Woman of 66, evening, headache, vomits 4 times, right eye red, sees rings around the lamp.", O(["Not migraine, not the stomach: look at the eye.", "Pupil wide and fixed, cornea cloudy, stony hard.", "Acetazolamide 500 mg (sulfa allergy? kidney?), timolol (asthma?), pilocarpine.", "Pain relief, against vomiting, flat on the back.", "Refer tonight; the other eye needs a laser too."]))}
${qa("Case", "Farmer of 45, rice leaf in the eye 5 days ago, now a grey spot, vision fingers only.", O(["Ulcer, fungus likely.", "Scrape for Gram and fungus if possible, before the drops.", "Drops every 1 to 2 hours, day and night.", "No steroid, no pad.", "Refer today."]))}` },
refs("stg15", ["msfnc", "cdcgcneo", "whosti21", "optconj", "cochpatch", "whokerat", "optglau", "optuve", "ng77", "openglobe", "eyetrauma", "eyehyph", "eyeblow", "optstye", "optpter", "eyechem", "nhshigh", "craoaha", "bsrgca"])
]});
})();
