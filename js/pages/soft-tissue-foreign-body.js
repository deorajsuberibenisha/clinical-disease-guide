/* Soft-tissue foreign body, batch N-466, 1 Jan 2027. Sources are listed in the references and the quality check section. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "soft-tissue-foreign-body",
title: "Foreign body in the skin and soft tissue",
subtitle: "Splinter, glass, thorn, metal and fish hook: finding it, taking it out or leaving it",
age: "All ages", specs: ["emerg", "surg", "ortho", "paeds"],
keywords: ["foreign body", "splinter", "sliver", "thorn", "glass in foot", "glass in hand", "needle in foot", "nail in foot", "stepped on a nail", "fish hook", "fishhook", "bamboo splinter", "wood splinter", "retained foreign body", "plantar puncture wound", "Pseudomonas", "puncture through shoe", "high-pressure injection", "grease gun injury", "paint gun injury", "lidocaine maximum dose", "digital block", "wound exploration"],
related: ["wounds","hand-injuries","high-pressure-injection-injury","tetanus-adult","tetanus-child","peripheral-nerve-injury","flexor-tendon-injury","ssti-adult","ssti-child","skin-abscess-adult","septic-arthritis-adult","emergency-nerve-blocks","local-anaesthetic-toxicity","animal-bite-wounds","gunshot-wounds","diabeticfoot-adult","compartment-syndrome-limb"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect something left inside every wound made by glass, wood, a thorn or a nail, and in any wound that will not heal. Up to 38% are missed at the first visit.${r(3)} Look, feel for what the patient feels, then image.</p>
<div class="glance">
<div><h4>Glass, metal, stone</h4><p>X-ray in two views. Nearly all glass shows, but pieces under 2 mm can be missed.${r(4)}</p></div>
<div><h4>Wood, thorn, plastic</h4><p>X-ray is usually blank. Use ultrasound.${r(3)}</p></div>
<div><h4>Take out</h4><p>All wood and thorns, and anything that hurts, is infected, is near a joint, nerve, vessel or tendon.${r(3, 4)}</p></div>
<div><h4>May leave</h4><p>Small, deep, clean metal or glass with no symptoms, if the patient is told.${r(3, 4)}</p></div>
<div><h4>Stop rule</h4><p>If not found in 15 to 30 minutes, stop and refer.${r(3)}</p></div>
<div><h4>Never miss</h4><p>A tiny hole from a grease or paint gun is a surgical emergency, even if it does not hurt.${r(16)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>Common objects here are bamboo and wood splinters, thorns, roofing nails, glass and sewing needles. The national guideline's advice for wounds is clean, X-ray, tetanus cover, antibiotics when dirty, and refer tendon, nerve or vessel injury; a large object that is sticking in must be held still, not pulled out.${r(1)} Plain lignocaine 2% is listed for district hospitals and above; the adrenaline mixture is listed for regional and national referral hospitals.${r(2)}</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Object", "How the body reacts", "Seen on X-ray?", "Usual decision"], [
["Wood, bamboo, thorn, plant spine", "Strong: swelling, pus, granuloma. Breaks up when wet", "Unreliable, mostly not" + r(3), "Always remove" + r(4)],
["Glass", "Little reaction", "Yes, if 2 mm or more" + r(4), "Remove if it hurts, is shallow, or is in hand, foot or face"],
["Metal (needle, nail, pellet)", "Little reaction if clean", "Yes", "Remove if easy or causing trouble; may stay if deep and quiet"],
["Gravel, stone, dirt", "Infection, tattooing of the skin", "Often", "Scrub and pick out on the first day"],
["Plastic, rubber, cloth, shoe sole", "Infection", "Usually no", "Remove. Shoe rubber is pushed in by a nail"],
["Fish hook", "Barb holds it in", "Yes", "Remove by one of four methods"],
["Spines of fish or cactus", "Pain, inflammation", "Variable", "Remove; ask about water exposure"]
])}
<p>Bites are on a separate page: ${P("animal-bite-wounds", "Animal bites")}. Swallowed or inhaled objects are also separate: ${P("swallowed-foreign-body", "Swallowed foreign body")}, ${P("foreign-body-aspiration", "Foreign body in the airway")}.</p>
` },

{ id: "patho", title: "What a retained object does", html: `
${F.chart("Object left in the tissue", [
F.s("Object enters with skin germs, soil, cloth or shoe rubber"), F.a,
F.d("Plant material or clean metal and glass?"), F.a,
F.b([["Plant", F.s("Strong reaction: swelling, pus, lump, pain that comes and goes")], ["Metal or glass", F.s("A scar capsule forms. Often quiet")]]), F.a,
F.d("Near a joint, tendon, nerve or bone?"), F.a,
F.b([["Yes", F.e("Joint or tendon inflammation, nerve pain, bone infection")], ["No", F.s("May stay, move, or work its way out")]]), F.a,
F.ok("Removal stops the reaction")])}
<p>An object shields germs from the blood and from antibiotics. So infection that returns each time a course of antibiotics ends is a classic sign of something left inside.${r(4)}</p>
<p>A nail through a shoe carries bits of sole and sock with it, and the damp sole carries Pseudomonas. In 44 children admitted after a puncture of the foot, 7 (16%) had bone infection, always in the front of the foot, and Pseudomonas was the commonest germ in bone. None of the children with bone infection had been barefoot.${r(9)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Question", "What sources say", "Use here"], [
["Highest dose of plain lidocaine", "US label: 4.5 mg/kg, at most 300 mg." + r(6) + " UK label: 4.5 mg/kg or 200 mg from 12 years; 3 mg/kg under 12 years, not again within 4 hours." + r(21) + " This app's " + P("local-anaesthetic-toxicity", "Local anaesthetic toxicity") + " page: 3 mg/kg, at most 200 mg", "Plan for 3 mg/kg and at most 200 mg at every age. Above that needs a senior decision"],
["Lidocaine with adrenaline in fingers", "Old teaching: never. A review of 7 trials in adults (442 finger and toe blocks) found no dead finger in the 2 trials that reported complications" + r(7), "Plain lidocaine is enough. The mixture is not forbidden in healthy adults; avoid it with poor circulation"],
["Antibiotics after a clean puncture of the foot", "One old British series had no infection when oral antibiotics were given within 24 hours." + r(10) + " But in 63 adults given cleaning alone only 12% had any problem" + r(11), "No routine course. Give for dirty wounds, late arrival, diabetes, poor immunity or a deep forefoot puncture through a shoe"],
["Nail through a shoe: which antibiotic?", "The 2020 American review says these wounds should have a fluoroquinolone, because of Pseudomonas." + r(3) + " No trial of this was found, and Staphylococcus is the commonest germ in the soft tissue" + r(9), "Clean, look for rubber and review at 48 hours first. If a preventive course is chosen for a high-risk forefoot puncture, discuss ciprofloxacin with a senior; in a child only a specialist should start it"],
["Glass: must all X-rays be done?", "A patient's feeling of glass inside is right only about 31% of the time; 57% of pieces left behind were missed when no film was taken" + r(4), "Film every glass wound that reaches below the skin surface"],
["Ultrasound", "Good overall: finds 50% to 90%." + r(4) + " But in the sole after a nail through a shoe it found only 43%" + r(8), "A clear scan does not end the search in the sole"],
["Tetanus booster gap", "5 years for dirty wounds, 10 for clean", "Use the table on " + P("tetanus-adult", "Tetanus")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>Ask</h3>
<ul><li>What was it, did it break, was all of it recovered, how long ago? Ask to see the rest of the object.</li>
<li>Barefoot, sandal or closed shoe? Soil, dung, river or pond water?</li>
<li>Does it feel as if something is inside? When the patient says no, glass is absent in about 89%.${r(4)}</li>
<li>Tetanus doses, diabetes, blood thinners, allergy to local anaesthetic.</li>
<li>Any pressure tool: grease gun, paint sprayer, pressure washer, diesel injector?</li></ul>
<h3>Look and test</h3>
<ul><li>Good light, dry field, magnifier. Press gently along the track with a blunt tip: a sharp point of pain marks the place.</li>
<li>Test nerve, tendon and circulation beyond the wound before any anaesthetic: ${P("peripheral-nerve-injury", "Peripheral nerve injury")}, ${P("flexor-tendon-injury", "Flexor tendon injury")}.</li>
<li>Do not put a gloved finger into a wound with possible glass or needle: you will be cut.${r(4)}</li></ul>
<h3>Late signs of a missed object</h3>
<ul><li>Wound open or leaking after weeks; lump under a scar; pain on one spot when pressed or walked on.</li>
<li>Infection that improves and returns.</li>
<li>Stiff swollen finger or one swollen joint after a thorn prick.</li></ul>
${box("red", "Red flags", `<ul><li>Pressure tool injury, however small</li><li>Object near the eye, in the neck, chest, belly or groin: leave it, hold it still, refer</li><li>Numbness, weak movement, cold part or strong bleeding</li><li>Finger held bent, swollen along its length, painful on straightening: tendon sheath infection, see ${P("hand-injuries", "Hand injuries")}</li><li>Pain in the sole that is worse after the first days, or a child who will not put weight on the foot</li><li>Fever, spreading redness, gas in the tissue, very severe pain</li></ul>`)}
<h3>The typical patient</h3>
<p>A farmer has had a sore lump at the base of the thumb for five weeks. Two courses of tablets helped for a few days each. He remembers a bamboo scratch. X-ray is normal. Ultrasound shows a bright line 9 mm long with a dark shadow: a bamboo splinter.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Looks like", "Points to it", "Next step"], [
["Simple cellulitis or boil", "No wound history, settles fully with treatment", P("ssti-adult", "Skin infection") + ", " + P("skin-abscess-adult", "Skin abscess")],
["Bone infection of the foot", "Front of the foot, pain after day 3, worse on walking", "X-ray, repeat in 2 weeks, MRI if possible; refer"],
["Joint infection", "One hot joint, all movement hurts", P("septic-arthritis-adult", "Septic arthritis")],
["Tendon sheath infection", "Whole finger swollen, held bent", "Same-day surgery: " + P("hand-injuries", "Hand injuries")],
["Cut nerve or neuroma", "Numb area or electric pain on tapping the scar", P("peripheral-nerve-injury", "Peripheral nerve injury")],
["Wart or corn on the sole", "Slow, no wound, black dots or hard centre", "Pare gently and look"],
["Gout", "Sudden, big toe or ankle, past attacks", "Joint fluid if unsure"],
["Fungal infection after a thorn", "Chain of lumps up the limb, or a warty plaque over months", "Biopsy and fungal culture; " + P("fungal-skin", "Fungal skin infection")],
["Skin TB or a deep germ from soil", "Slow sinus, no healing", "Biopsy, TB tests: " + P("tb-adult", "TB")],
["Compartment syndrome or pressure injection", "Pain far beyond the wound", P("compartment-syndrome-limb", "Compartment syndrome")]
])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Best for", "Limits and tips"], [
["X-ray, two views at right angles, soft-tissue setting", "Glass, metal, stone, bone, pencil lead", "Tape a paper clip on the skin at the wound to give a marker. All glass types show; under 2 mm may be missed" + r(4) + ". Wood and plastic usually do not show" + r(3)],
["Ultrasound, high-frequency probe", "Wood, thorn, plastic, and for guiding removal", "Finds 50% to 90% of objects and correctly clears 70% to 97% of wounds without one" + r(4) + ". In one report it found 19 of 21 objects not seen on X-ray" + r(4) + ". Use gel thickly or a water bath for fingers and toes"],
["CT", "Deep, near joint or spine, or strong suspicion with other tests normal", "Radiation, referral"],
["MRI", "Late plant material, bone or tendon infection", "Do not use if metal is possible" + r(3)],
["Blood tests", "Fever, spreading infection, diabetes", "A normal white count or ESR does not rule out bone infection of the foot" + r(9)],
["Pus, tissue and the object", "Infected or late cases", "Gram stain and culture. Ask for Pseudomonas in foot punctures; fungus and TB if slow"]
])}
<p>If the story and the spot tenderness are strong, a normal X-ray and a normal scan do not exclude an object. Explore or refer.</p>
` },

{ id: "staging", title: "Who can do it, and safe anaesthetic dose", html: `
<h3>Remove here or refer?</h3>
${tbl(["Remove now, here", "Refer"], [
["You can see or feel it, it is shallow, good light and tools, patient calm", "Face, neck, near the eye, deep hand or deep sole" + r(3)],
["Plant material under the skin", "In or near a joint, tendon sheath, nerve or large vessel" + r(3)],
["Single piece of glass seen on film and close to the surface", "Many glass pieces" + r(3) + "; numbness, weakness or poor blood flow" + r(3)],
["Fish hook away from the eye", "Hook in or near the eye: shield it, do not touch" + r(5)],
["A child who can be held still kindly or sedated safely", "A child who needs a full anaesthetic"],
["Less than 15 to 30 minutes of searching", "Not found in that time" + r(3)]
])}
<h3>Local anaesthetic limit</h3>
<div class="calc" data-calc="fblidocainecalc"></div>
<p><b>Worked sums for plain lidocaine.</b> 1% has 10 mg in 1 mL; 2% has 20 mg in 1 mL.</p>
${tbl(["Weight", "Working limit 3 mg/kg, at most 200 mg", "As 1%", "As 2%", "Label ceiling"], [
["10 kg", "30 mg", "3 mL", "1.5 mL", "Use the 3 mg/kg limit in children"],
["20 kg", "60 mg", "6 mL", "3 mL", "Use the 3 mg/kg limit in children"],
["50 kg adult", "150 mg", "15 mL", "7.5 mL", "225 mg US; 200 mg UK"],
["70 kg adult", "200 mg, the cap (3 × 70 = 210)", "20 mL", "10 mL", "300 mg US; 200 mg UK"]
])}
<p>To make 1% from the 2% that is supplied, mix equal parts of 2% lignocaine and 0.9% saline in the syringe.</p>
` },

{ id: "manage", title: "Management", html: `
<h3>A. Every patient</h3>
<ol><li>Stop bleeding by pressure. An object sticking out of the chest, neck, belly or groin stays in; pad around it and transfer.${r(1)}</li>
<li>Test nerve, tendon, pulse. Record.</li>
<li>Image before you dig, if it could be glass or metal, or if it is deep.</li>
<li>Decide: remove, leave or refer.</li></ol>
${tbl(["Remove", "May leave"], [
["Wood, thorn, other plant material" + r(4), "Small, inert (glass or metal), deep and far from important structures" + r(3, 4)],
["Pain, lasting inflammation, infection, trapped or pressed nerve or vessel" + r(3, 4), "No symptoms and no infection"],
["Close to joint, nerve, vessel, tendon; or hand, sole, face where it will hurt" + r(3), "Removal would harm more than the object" + r(3)],
["Dirty object or poison", "The patient understands and agrees"]
])}
<h3>B. Anaesthetic</h3>
<ul><li>Small, shallow splinter: often none needed.</li>
<li>Most others: lidocaine (lignocaine) 1% into the skin around the wound, slowly, drawing back first. Finger or toe: digital block, which keeps swelling away from the object. Children: 4% lidocaine cream on the wound or skin before the needle helps.${r(4)}</li>
<li>Stay inside the limit above. Tingling lips, ringing ears, confusion or a fit mean toxicity: stop and go to ${P("local-anaesthetic-toxicity", "Local anaesthetic toxicity")}.</li></ul>
<h3>C. Removal, step by step</h3>
<ol><li>Clean the skin. Good light. For a finger or toe a tourniquet may be used for up to 30 minutes;${r(3)} write the time and clip it where it can be seen, so it is not forgotten.</li>
<li><b>Splinter lying along the skin:</b> do not pull the end, it breaks. Open the skin along its full length with a blade, lift the whole splinter out.</li>
<li><b>Splinter going straight down:</b> a small oval cut around the entry, then grip and take out object and track together.${r(4)}</li>
<li><b>Under a nail:</b> after digital block, cut a V of nail over the splinter, or lift the nail edge, and take it out whole.</li>
<li><b>Glass or needle:</b> cut down where the film and markers show it. Open with a fine artery forceps, look, then grip. No blind grabbing.${r(4)} A needle moves with muscle: image again just before surgery.</li>
<li>Look at the piece. Is it whole? X-ray again if it was glass or metal in more than one piece.</li>
<li>Wash with plenty of clean tap water or saline.${r(3)} Do not force fluid under pressure into a narrow puncture and do not pour strong antiseptic into the wound.${r(4)}</li>
<li>Clean and fresh: close if needed. Dirty or late: leave open, close after 3 to 5 days.${r(3)}</li></ol>
<h3>D. Fish hook: four ways</h3>
<p>Count the barbs first. Cover other points with tape or cut them off. Everyone wears eye protection.</p>
${tbl(["Method", "Use for", "How"], [
["Back out", "No barb, or very shallow barb", "Press the shank down toward the skin to free the tip, then draw it back along its path. Stop if it catches" + r(5)],
["String pull", "Small to medium hook in a fixed part such as the back or arm", "Loop strong string round the bend. Press the eye end of the shank flat on the skin, then give one quick firm tug along the line of the shank. Keep people clear. Not for an ear lobe or other loose part" + r(5)],
["Needle cover", "Larger hook, barb near the surface", "Anaesthetise. Slide an 18-gauge needle along the hook, opening toward the barb, until the barb sits inside it. Draw both out together" + r(5)],
["Push through and cut", "Tip already near the skin, or others fail", "Anaesthetise. Push the point out through the skin. One barb: cut off the point and back the rest out. Barbs on the shank: cut off the eye and pull the hook forward" + r(5)]
])}
<p>Leave the small wounds open. Healthy people do not need antibiotics; consider them if the hook went into tendon, cartilage or bone, or if immunity or circulation is poor.${r(5)}</p>
<h3>E. Nail or thorn into the sole</h3>
<ol><li>Clean the surface, trim loose skin, look for shoe rubber. In 125 adults explored after a nail through a rubber sole, 30% had a piece of foreign material 1 to 4 mm long.${r(8)}</li>
<li>X-ray. Deep forefoot punctures through a shoe, or any object felt: refer for exploration.</li>
<li>Rest off the foot for 24 hours${r(11)} and review at 48 hours. Pain still present at 48 hours is the sign that best warned of trouble.${r(11)}</li>
<li>Infection 24 to 36 hours after the injury in a child: admit for IV antibiotics.${r(12)}</li>
<li>Pain, swelling and refusing to bear weight after the first days: think of Pseudomonas bone or joint infection. This needs surgery plus IV antibiotics that cover Pseudomonas, not repeated tablets.${r(13)}</li></ol>
<h3>F. High-pressure injection</h3>
${box("red", "Grease, paint, diesel, water or air under pressure", `<p>The hole is small and the finger may look normal at first. Inside, the material has spread along the tendon sheaths.${r(16)}</p><ul><li>Time zero is the injury. Surgery should start as soon as possible, ideally within 6 hours.${r(16)}</li><li>Remove rings, splint, raise. No digital block: it adds swelling in a tight finger.${r(16)} Do not squeeze the wound or use ice. More on ${P("high-pressure-injection-injury", "High-pressure injection injury")}.</li><li>X-ray shows how far the material or air has gone.${r(16)}</li><li>Nil by mouth, pain relief, tetanus cover, IV antibiotic as advised, and call the surgeon now. Ask the name of the product.</li><li>Older reports gave amputation in 30% to 48%;${r(16)} a 2024 series of 53 patients had about 2% (one amputation), with water-based paint doing best.${r(17)} Early surgery is worth it.</li></ul>`)}
<h3>G. If you leave it in</h3>
<p>Tell the patient plainly, write it in the notes and give a letter with what, where and the film date. Return for pain, lump, redness or discharge. Warn about MRI if it is metal.</p>
<h3>H. Who does what in Bhutan</h3>
${tbl(["Level", "Do", "Refer"], [
["PHC", "Shallow splinters, simple fish hooks, washing, tetanus cover", "Glass or metal needing X-ray, deep sole, hand or face, pressure injection"],
["10-bedded and district hospital", "X-ray, ultrasound if trained staff, removal under local block", "Near joint, nerve, tendon; not found in 30 minutes; bone infection"],
["Regional hospital, JDWNRH", "Theatre, imaging guidance, bone and hand surgery", "Local practice may differ; phone first for pressure injection"]
])}
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Adult", "Child", "Notes"], [
["Lidocaine (lignocaine) plain, into skin or digital block", "Working limit 3 mg/kg, at most 200 mg. Label ceiling 4.5 mg/kg: at most 200 mg in the UK" + r(21) + ", 300 mg in the US" + r(6), "Working limit 3 mg/kg, at most 200 mg. Under 12 years not again within 4 hours" + r(21) + ". The US label's own example: 5-year-old of 23 kg, at most 75 to 100 mg" + r(6) + " (3.3 to 4.4 mg/kg)", "Count all doses given together. Lower in liver disease, frailty, heart failure"],
["Lidocaine with adrenaline", "Ceiling 7 mg/kg, never over 500 mg" + r(6), "No separate child figure was found; keep to 3 mg/kg", "Not where the blood supply is poor"],
[dr("paracetamol"), "500 mg to 1 g every 6 hours, at most 4 g in 24 hours" + r(22), "15 mg/kg three times a day" + r(1) + ", at most 1 g a dose", "Give before the procedure"],
[dr("ibuprofen"), "400 mg every 8 hours" + r(1), "7.5 to 10 mg/kg three times a day" + r(1), "With food; avoid in kidney disease or ulcer"],
[dr("td_vaccine") + ", " + dr("tetanus_ig"), "Vaccine 0.5 mL IM. Immunoglobulin 250 IU IM, or 500 IU if over 24 hours old, when a dirty wound meets fewer than 3 past doses", "Same rule; see " + P("tetanus-child", "Tetanus in children"), "Full table: " + P("tetanus-adult", "Tetanus")]
])}
<h3>Antibiotics: when</h3>
<ul><li><b>Not routine</b> for a clean, fresh wound after removal.${r(3, 4)} Washing and removal prevent infection better.</li>
<li><b>Give</b> for infection already present; consider for heavy soil or dung, crush, delay, bite, deep puncture, tendon, joint or bone involvement, diabetes or poor immunity.</li></ul>
${tbl(["Problem", "Adult", "Child", "How long"], [
["Infected splinter or skin infection", dr("cefalexin") + " 500 mg every 8 hours, or " + dr("cloxacillin") + " 500 mg every 6 hours, as on " + P("ssti-adult", "Skin infection"), dr("cefalexin") + " 25 to 50 mg/kg a day in divided doses" + r(14) + ", 3 or 4 times a day, at most 500 mg a dose. Where cefalexin is not stocked: " + dr("cloxacillin") + " 15 mg/kg every 6 hours, at most 500 mg a dose, as on " + P("ssti-child", "Skin infection in children"), "5 days if settling; the label gives 7 to 14 days" + r(14)],
["Dirty puncture, bite or dung", dr("coamoxiclav") + " 500/125 mg every 8 hours, as on " + P("wounds", "Wounds"), "See " + P("animal-bite-wounds", "Animal bites"), "As on those pages"],
["Skin infection after a nail through a shoe with Pseudomonas suspected, not bone", dr("ciprofloxacin") + " 500 to 750 mg every 12 hours" + r(15), "Specialist choice. The label's child doses are for other infections: 10 to 20 mg/kg every 12 hours, at most 750 mg a dose" + r(15), "Label: 7 to 14 days for skin" + r(15)],
["Bone or joint infection of the foot", "Surgery first, then IV cover chosen by the specialist. Oral ciprofloxacin 500 to 750 mg every 12 hours is the label dose for bone" + r(15), "Admit, surgery, IV treatment" + r(13), "Label: 4 to 8 weeks in adults" + r(15)]
])}
<p><b>Worked sum.</b> Child 20 kg, cefalexin. 25 to 50 mg/kg a day is 500 to 1,000 mg a day. Giving 250 mg three times a day is 750 mg a day, inside the range.</p>
<p>${dr("ciprofloxacin")} is not the routine answer to a fresh puncture wound: it covers common skin germs poorly, can harm tendons and can cause seizures. Water wounds are different: fresh water may bring Aeromonas and salt water Vibrio,${r(3)} so ask advice early if they redden.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What is different"], [
["Children", "Often do not tell, or say \"nothing\". Suspect glass or thorn in a limping child. Use cream, play and a parent's lap first; one good attempt is better than three poor ones. Keep to the weight limit for lidocaine. In 147 children seen for foot punctures only 6% needed admission" + r(18)],
["Under 3 years", "The lidocaine label gives dose advice only for children over 3 years" + r(6) + ". Weigh the child, use the least, have a second person check, or refer"],
["Pregnancy", "X-ray of a hand or foot is acceptable with the belly out of the beam. Tetanus vaccine is safe. Avoid " + dr("ciprofloxacin") + " and " + dr("doxycycline") + " unless advised"],
["Older people and blood thinners", "Press longer, check again the next day"],
["Diabetes or numb feet", "They may not feel a nail. Inspect shoes and soles every day. In one series failures after a nail puncture were more often diabetic (40% against 10%)" + r(19) + ". See " + P("diabeticfoot-adult", "Diabetic foot")],
["Poor immunity", "Lower threshold for antibiotics, culture and referral"],
["Needle or blade that someone else used", "Also think of hepatitis B, hepatitis C and HIV exposure; get advice the same day"]
])}
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>A worked case: the limp after the school picnic</h3>
<p>A 9-year-old girl is brought with a limp. Eight days ago something went through her canvas shoe near a building site. The health worker cleaned the spot and gave a tetanus dose. It felt better, then from day 4 the ball of the foot began to ache. She has no fever. There is a tiny scab, slight swelling and deep pain on pressing the second toe joint. White count and ESR are normal.</p>
<p><b>Think:</b> the site (front of the foot), the shoe, and pain that returned after getting better all point to a deep infection or a piece of shoe left inside. Normal blood tests do not exclude it.${r(9)}</p>
<p><b>Do:</b> X-ray and ultrasound, no more tablets by guess, keep her off the foot, and refer the same day for exploration, culture and IV treatment that covers Pseudomonas.${r(13)} At operation a 3 mm piece of rubber and pus in the joint were found.</p>
<h3>Other hard moments</h3>
${tbl(["Situation", "What to do"], [
["X-ray shows glass but you cannot find it", "Stop at 15 to 30 minutes" + r(3) + ". Wash, cover, splint, refer with the film"],
["Swollen finger joint for weeks after a thorn", "Plant thorn inflammation or infection. Ultrasound, refer for washout and removal; culture and tissue"],
["Needle broken in the sole, no pain", "May stay if deep and quiet. Discuss, record. If it hurts, remove under imaging"],
["Patient wants a deep pellet out", "Explain that digging may harm more. See " + P("gunshot-wounds", "Gunshot wounds")],
["Mechanic with a pinhole in the index finger, no pain", "Ask about a grease gun. If yes, emergency transfer now"],
["Large branch in the thigh", "Do not pull. Cut it short outside the skin if needed for transport, pad, IV access, transfer" + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "When", "Act"], [
["Wound infection", "Days. Reported in 1.1% to 12% of wounds" + r(4), "Look again for an object, drain, then antibiotic"],
["Abscess or leaking sinus", "Weeks", "Ultrasound and exploration"],
["Bone infection of the forefoot", "From about day 3 to weeks", "Surgery and IV antibiotics"],
["Joint or tendon sheath infection", "Hours to days", "Theatre the same day"],
["Granuloma or lump", "Weeks to years", "Remove with the object"],
["Nerve, tendon or vessel damage", "At injury or from blind digging", "Test before and after"],
["Tetanus", "Days to weeks", "Prevent with cover on day 1. Antibiotics do not replace it"],
["Loss of a finger", "After pressure injection", "Early surgery"]
])}
<p>In one survey of 156 foot punctures 6% became infected; counting only those seen by a doctor it was 11%.${r(20)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li><b>48 hours:</b> all punctures of hand and foot, all dirty wounds.${r(11)}</li>
<li><b>3 to 5 days:</b> close wounds that were left open, if clean.${r(3)}</li>
<li><b>2 weeks:</b> still sore or open? Image again. A bone infection may show on X-ray only later.</li>
<li><b>Object left in:</b> review once at 4 to 6 weeks, then only if symptoms.</li></ul>
<h3>What to tell the patient</h3>
<ul><li>Keep it clean and dry; change the dressing daily.</li>
<li>Come back at once for more pain, redness, pus, fever, numbness or a stiff finger.</li>
<li>Something too small to see may still be inside. If it is not well in 2 weeks, return.</li>
<li>Complete the tetanus doses.</li>
<li>Wear closed shoes on building sites, gloves for bamboo and glass, and glasses when fishing.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Is something still inside?", [
F.s("Wound from glass, wood, thorn, nail or hook, or a wound that will not heal"), F.a,
F.d("Pressure tool, eye, chest, belly, neck, or limb in danger?"), F.a,
F.b([["Yes", F.e("Hold the object still. Urgent surgeon. Pressure injection: theatre ideally within 6 hours")], ["No", F.s("Test nerve, tendon, pulse. X-ray for glass and metal, ultrasound for plant")]]), F.a,
F.d("Object found or strongly suspected?"), F.a,
F.b([["No", F.ok("Wash, tetanus cover, review at 48 hours")], ["Yes", F.d("Shallow, visible, away from joint, nerve and tendon?")]]), F.a,
F.b([["Yes", F.s("Local anaesthetic within the limit. Remove whole. At most 15 to 30 minutes")], ["No", F.d("Inert, deep and quiet?")]]), F.a,
F.b([["Quiet metal or glass", F.ok("May stay. Tell, record, review")], ["Plant, painful or infected", F.e("Refer for removal in theatre")]])])}
` },

{ id: "pearls", title: "Pearls and mistakes", html: `
${tbl(["Mistake", "Why it harms", "Better"], [
["No X-ray because the patient feels nothing", "Glass is missed", "Film every deep glass wound"],
["Normal X-ray, so no wood inside", "Wood does not show", "Ultrasound"],
["Pulling a splinter by its tip", "It breaks and the rest stays", "Open the skin along its length"],
["Blind digging with a forceps", "Nerve and vessel injury", "See it, then grip it"],
["Third course of antibiotics for the same spot", "The object is still there", "Look for it"],
["Sending home a grease gun puncture", "The finger may be lost", "Theatre"],
["Guessing the lidocaine volume in a toddler", "Fits, heart block", "Weigh, work out mg, then mL"],
["Forgetting the finger tourniquet", "Dead finger", "Write the time, clip a large forceps on it"],
["Stitching a dirty puncture", "Traps germs", "Leave open"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which foreign bodies show on X-ray?", "Metal, stone, bone and nearly all glass of 2 mm or more. Wood, thorn and plastic usually do not.")}
${qa("Student", "Name four ways to take out a fish hook.", "Back out, string pull, needle cover, and push through and cut.")}
${qa("Student", "Which objects must always come out?", "Wood, thorns and other plant material, because they cause strong reaction and infection.")}
${qa("Intern/MO", "A child weighs 14 kg. What is the working limit of plain lidocaine, and how many mL of 1%?", "3 × 14 = 42 mg. 1% has 10 mg in 1 mL, so 4.2 mL. In practice stop at 4 mL.")}
${qa("Intern/MO", "You have searched for glass for 25 minutes. What now?", "Stop, wash, cover, splint and refer with the film. Longer digging does more harm.")}
${qa("Intern/MO", "Does a clean fresh splinter wound need antibiotics after removal?", "No. Wash it and give tetanus cover if due. Antibiotics are for infection or high-risk wounds.")}
${qa("Intern/MO", "A nail went through a sports shoe five days ago and the forefoot hurts more now. What germ and what action?", "Pseudomonas in bone or joint, with Staphylococcus also possible. Image and refer for surgery with culture and IV treatment.")}
${qa("Specialist", "How good is ultrasound for rubber pieces in the sole after a nail puncture?", "Poor at ruling out: sensitivity 43%, specificity 95% in 125 explored feet.")}
${qa("Specialist", "What predicts a bad result after a high-pressure injection?", "Delay, oil-based paint, solvent or grease, and injection into a finger. Water-based paint does better.")}
${qa("Specialist", "When is the string-pull method wrong?", "On loose parts such as the ear lobe, near the eye, and for hooks with more than one point still free.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. Section 13.3 Open soft tissue injuries; emergency care of penetrating objects; analgesic doses.</li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-3">Rupert J, Honeycutt JD, Odom MR. Foreign bodies in the skin: evaluation and management. Am Fam Physician 2020;101(12):740-747. <a href="https://www.aafp.org/pubs/afp/issues/2020/0615/p740.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-4">Halaas GW. Management of foreign bodies in the skin. Am Fam Physician 2007;76(5):683-690. <a href="https://www.aafp.org/pubs/afp/issues/2007/0901/p683.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-5">Gammons MG, Jackson E. Fishhook removal. Am Fam Physician 2001;63(11):2231-2236. <a href="https://www.aafp.org/pubs/afp/issues/2001/0601/p2231.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-6">Lidocaine hydrochloride injection and lidocaine with epinephrine injection. US prescribing information (two manufacturers). <a href="https://dailymed.nlm.nih.gov/dailymed/" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-7">Arp AS, Multani JK, Yen RW, et al. The anesthetic effects of lidocaine with epinephrine in digital nerve blocks: a systematic review. J Am Podiatr Med Assoc 2023;113(4):21-066. <a href="https://doi.org/10.7547/21-066" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Arveladze S, Schermann H, Maliarov A, Rubin G. Nail puncture wound through a rubber-soled shoe: should we take every patient to the operating room? J Foot Ankle Surg 2022;61(3):479-481. <a href="https://doi.org/10.1053/j.jfas.2021.09.021" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Laughlin TJ, Armstrong DG, Caporusso J, Lavery LA. Soft tissue and bone infections from puncture wounds in children. West J Med 1997;166(2):126-128. <a href="https://europepmc.org/article/PMC/PMC1304030" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-10">Pennycook A, Makower R, O'Donnell AM. Puncture wounds of the foot: can infective complications be avoided? J R Soc Med 1994;87(10):581-583. <a href="https://doi.org/10.1177/014107689408701004" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Schwab RA, Powers RD. Conservative therapy of plantar puncture wounds. J Emerg Med 1995;13(3):291-295. <a href="https://doi.org/10.1016/0736-4679(95)00005-U" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Eidelman M, Bialik V, Miller Y, Kassis I. Plantar puncture wounds in children: analysis of 80 hospitalized patients and late sequelae. Isr Med Assoc J 2003;5(4):268-271.</li>
<li id="ref-13">Inaba AS, Zukin DD, Perro M. An update on the evaluation and management of plantar puncture wounds and Pseudomonas osteomyelitis. Pediatr Emerg Care 1992;8(1):38-44. <a href="https://doi.org/10.1097/00006565-199202000-00012" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Cephalexin capsules. US prescribing information, section 2. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02b5cd6f-3df8-43c1-879d-217fcf55231a" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-15">Ciprofloxacin tablets. US prescribing information, section 2. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c355077-7361-41d0-9e82-eb31beaf5daa" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-16">Pertea M, Luca S, Benamor M, et al. High-pressure injection injury of the hand: a rare but true surgical emergency. J Clin Med 2024;14(1):72. <a href="https://doi.org/10.3390/jcm14010072" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Jakkaraju SK, Sager BW, Brady CI. Revisiting amputation rates in high-pressure injection injuries. J Hand Surg Glob Online 2024;6(4):540-544. <a href="https://doi.org/10.1016/j.jhsg.2024.04.007" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Volk A, Zebda M, Abdelgawad AA. Plantar and pedal puncture wounds in children: a case series study from a single level I trauma center. Pediatr Emerg Care 2017;33(11):724-729. <a href="https://doi.org/10.1097/PEC.0000000000000615" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Rubin G, Chezar A, Raz R, Rozen N. Nail puncture wound through a rubber-soled shoe: a retrospective study of 96 adult patients. J Foot Ankle Surg 2010;49(5):421-425. <a href="https://doi.org/10.1053/j.jfas.2010.06.017" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Weber EJ. Plantar puncture wounds: a survey to determine the incidence of infection. J Accid Emerg Med 1996;13(4):274-277. <a href="https://doi.org/10.1136/emj.13.4.274" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Lidocaine hydrochloride injection BP 1%. UK summary of product characteristics, section 4.2. <a href="https://www.medicines.org.uk/emc/product/6277/smpc" target="_blank" rel="noopener">medicines.org.uk</a></li>
<li id="ref-22">Paracetamol 500 mg tablets. UK summary of product characteristics, section 4.2. <a href="https://www.medicines.org.uk/emc/product/5164/smpc" target="_blank" rel="noopener">medicines.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Result", "Note"], [
["American Family Physician 2020 and 2007, and fish-hook article 2001", "<span class='pass'>Read in full</span>", "Core of the removal advice"],
["Lidocaine, cefalexin and ciprofloxacin labels", "<span class='pass'>Dose sections read</span>", "US and UK lidocaine limits differ (300 mg and 200 mg); the page uses the lower one"],
["High-pressure injection, Pertea 2024 and Jakkaraju 2024", "<span class='pass'>Read in full text</span>", "Small single-centre series"],
["Foot puncture studies, digital block review", "<span class='flag'>Abstract only</span>", "Most are old, small and without a control group"],
["Ciprofloxacin after a nail through a shoe", "<span class='flag'>Dose from the label for skin and bone infection</span>", "One review advises it, no trial found; no child dose found for this use"],
["Lidocaine with adrenaline in children", "<span class='flag'>No reliable figure found</span>", "Page keeps to the lower plain limit"],
["Bhutan", "<span class='flag'>No national section on this topic</span>", "Wound section and medicines list used; who does ultrasound locally was not confirmed"]
], "qc")}
` }
]
});
})();
