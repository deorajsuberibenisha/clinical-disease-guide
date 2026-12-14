/* Hand injuries and infections: flexor tenosynovitis, felon, bite/fight-bite wounds, mallet finger, finger dislocation, fingertip injury,
   metacarpal neck (boxer's) fracture — NEW (batch N-102, 14 Dec 2026).
   Related: wounds, fracture-adult, rabies-adult, tetanus-adult, hand-elbow-tendinopathy, carpal-tunnel-adult, wrist-fractures, trauma-adult,
   fungal-skin, viral-skin, cellulitis (see wounds), assault-medicolegal.
   Sources read: Bhutan STG 2024 — 13.2 Fractures and dislocations (signs, X-ray; management text partly unreadable in the PDF), chronic
   paronychia advice in 16.2 (keep hands warm and dry); no hand-specific section. Merck Manual Professional: Infectious flexor tenosynovitis
   (Kanavel signs, X-ray for foreign body, surgical drainage/irrigation + antibiotics starting with a cephalosporin, MRSA alternatives);
   Felon (pulp abscess, midlateral incision dividing septa, oral cephalosporin, MRSA alternatives); Infected bite wounds of the hand
   (clenched-fist injury, Eikenella, Pasteurella in cat bites, X-ray, cultures, debridement, wound left open, amoxicillin-clavulanate
   500 mg three times daily or penicillin + cephalosporin, clindamycin if allergic, splint in functional position, prophylaxis for
   non-infected wounds); Mallet finger (dorsal splint 6–8 weeks, DIP never allowed to flex, surgery if ≥ 1/3 joint or subluxation);
   Fingertip fractures (splint ~2 weeks, trephination of subungual haematoma); Finger dislocations (PIP most common, dorsal/lateral/volar
   reduction techniques, stress testing, volar → central slip); Metacarpal neck fractures (boxer's, rotational deformity, reduction
   thresholds 4th < 35°, 5th < 45°, 2nd/3rd reduce, ulnar gutter splint, fight bite antibiotics); Palm abscess; Herpetic whitlow.
   Marked: antibiotic durations, follow-up timing, 2nd/3rd angulation limit, nail-bed repair, Bhutan points (expert/local). No image used. */
registerPage({
id: "hand-injuries",
title: "Hand injuries and hand infections",
subtitle: "Common injuries and infections of the fingers and hand seen in casualty and OPD: flexor sheath infection, pulp abscess (felon), bite and fight-bite wounds, mallet finger, finger dislocations, crushed fingertips and boxer's fractures. Small wounds can hide deep damage; a missed tendon-sheath or joint infection can cost a finger.",
age: "All ages", specs: ["ortho", "emerg", "surg"],
keywords: ["hand injury", "finger injury", "flexor tenosynovitis", "Kanavel signs", "felon", "pulp abscess", "whitlow", "paronychia", "fight bite", "clenched fist injury", "human bite", "dog bite hand", "cat bite", "mallet finger", "finger dislocation", "PIP dislocation", "boxer's fracture", "metacarpal fracture", "fingertip injury", "subungual haematoma", "nail bed injury", "trephination", "jersey finger", "gamekeeper thumb"],
related: ["wounds", "fracture-adult", "rabies-adult", "tetanus-adult", "hand-elbow-tendinopathy", "carpal-tunnel-adult", "wrist-fractures", "trauma-adult", "assault-medicolegal", "viral-skin"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A finger held bent, swollen like a sausage, tender along the flexor sheath and very painful to straighten (<b>Kanavel signs</b>) is flexor tenosynovitis — a surgical emergency (Merck).${r(1)} A small wound over a knuckle after a punch is a <b>fight bite</b>: X-ray, explore, leave open, give ${dr("coamoxiclav")} (Merck).${r(1)} Splint a mallet finger straight for 6–8 weeks without a single bend (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Kanavel</h4><p>Bent, sausage, sheath tender, pain on extension.</p></div>
<div><h4>Fight bite</h4><p>Never suture; antibiotics.</p></div>
<div><h4>Felon</h4><p>Incise + drain + oral antibiotic.</p></div>
<div><h4>Mallet</h4><p>DIP splint 6–8 weeks.</p></div>
<div><h4>Boxer's (5th)</h4><p>&lt; 45° — splint only.</p></div>
<div><h4>Rotation</h4><p>Any rotation → reduce.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers fractures and dislocations in general (13.2: X-ray if available, splint, refer) and chronic paronychia (keep hands warm and dry) but has no hand-specific section ${r(3)}. Hand injuries from farm tools, chaff cutters, wood-cutting, dog bites and alcohol-related fights are common in Bhutan ${LB.loc()}. Hand surgery is available at JDWNRH and regional referral hospitals; refer early when tendon, nerve or joint involvement is possible ${LB.loc()}. Every dog, cat or monkey bite needs rabies post-exposure prophylaxis assessment (see rabies-adult).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Condition", "Key feature", "Source"], [
["Infectious flexor tenosynovitis", "Infection inside the flexor tendon sheath after a puncture; Kanavel signs", "Merck"],
["Felon", "Abscess of the fingertip pulp (staph/strep); intense throbbing pain", "Merck"],
["Paronychia", "Infection of the nail fold; acute (bacterial) or chronic (wet work, candida)", "Bhutan STG; " + LB.exp("acute care")],
["Herpetic whitlow", "Painful vesicles on the fingertip (HSV) — do not incise", "Merck"],
["Bite / fight bite", "Human (Eikenella, anaerobes) or cat (Pasteurella) punctures reach joints and tendons", "Merck"],
["Mallet finger", "Extensor tendon avulsion at the DIP joint ± bone fragment", "Merck"],
["Finger dislocation", "Mostly PIP, dorsal (hyperextension)", "Merck"],
["Fingertip (tuft) fracture", "Crush; subungual haematoma, nail-bed laceration", "Merck"],
["Metacarpal neck (boxer's) fracture", "Punch; 5th most common; watch rotation", "Merck"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Why small hand wounds become serious (Merck)", [F.e("Puncture over tendon sheath, joint or pulp"), F.a, F.b([["Closed spaces (sheath, pulp septa)", F.e("Pus under pressure → tendon necrosis, spread to palm")], ["Knuckle punch on a tooth", F.e("Tooth enters MCP joint; tendon slides back over the wound when fingers straighten")]]), F.a, F.e("Septic arthritis, osteomyelitis, stiff or lost finger")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Suturing bite wounds of the hand", "Leave open", "Sutured for appearance", "Leave open; delayed closure if needed"],
["Prophylaxis for clean bites", "Prophylactic antibiotics for non-infected hand bites", "Often omitted", "Always for hand bites (3–5 days) " + LB.exp("duration")],
["Dorsal PIP dislocation after reduction", "Assess stability", "Long immobilisation", "Buddy-strap, early movement " + LB.exp()],
["Mallet splint", "6–8 weeks continuous", "Removed often", "Continuous; restart the count if it bends"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Ask: hand dominance, occupation, mechanism (crush, punch — ask directly whether they hit someone in the mouth), time since injury, bite source, tetanus status (Merck) ${r(1)}.</li>
<li>Look: posture of the fingers (normal cascade), swelling, wounds over joints, rotation when making a fist (fingers should point to the scaphoid).</li>
<li>Feel: tenderness along the flexor sheath, pulp tension, snuffbox (see wrist-fractures).</li>
<li>Test each finger: FDP (bend the tip with the middle joint held), FDS (bend the middle joint with other fingers held), extension at each joint, two-point sensation on both sides of each finger, capillary refill.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Cellulitis", "Diffuse redness without sheath tenderness (see wounds)"],
["Gout / pseudogout", "Older, known gout, crystals (see gout-adult, cppd-pseudogout)"],
["Herpetic whitlow", "Vesicles, healthcare workers/children — do not incise (Merck)"],
["Trigger finger, de Quervain", "Locking, no infection (see hand-elbow-tendinopathy)"],
["Jersey finger (FDP avulsion)", "Cannot bend fingertip — urgent surgical repair " + LB.exp()],
["Gamekeeper's thumb (UCL tear)", "Thumb MCP laxity to sideways stress — thumb spica, refer " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["X-ray (AP, lateral, oblique; isolate the finger on the lateral)", "Fractures, dislocations, tooth fragments, foreign bodies (Merck)"],
["Wound/pus culture", "Infected bites, abscesses (Merck)"],
["FBC, CRP, glucose", "Systemic infection, diabetes"],
["Ultrasound", "Foreign body, collection " + LB.exp()]])}
` },

{ id: "staging", title: "Hand problem tool", html: `
<p>Choose the problem and fill in the relevant fields (angulation, fragment size, hours since injury, Kanavel signs): the tool gives the plan (Merck). Durations and some thresholds are expert practice ${LB.exp()}.</p>
<div class="calc" data-calc="handinj"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Infections (Merck)</h4>
<ul>
<li><b>Flexor tenosynovitis:</b> elevate, splint, IV ${dr("cefazolin")} or ${dr("cloxacillin")} (MRSA risk: ${dr("cotrimoxazole")}, ${dr("doxycycline")} or clindamycin), same-day surgical drainage/irrigation ${r(1)}.</li>
<li><b>Felon:</b> incision and drainage through a midlateral incision dividing the septa, oral cephalosporin/cloxacillin.</li>
<li><b>Acute paronychia:</b> warm soaks; drain pus by lifting the nail fold; antibiotic if cellulitis ${LB.exp()}. <b>Chronic paronychia:</b> keep hands dry and warm, gloves for wet work, topical antifungal/steroid (Bhutan STG) ${r(3)}.</li>
<li><b>Bites:</b> X-ray, explore through the range of movement, irrigate, leave open; infected → debridement, IV antibiotics, splint in the functional position (wrist 20° extension, MCP 60° flexion), elevate; non-infected → prophylactic ${dr("coamoxiclav")} (Merck). Allergy → clindamycin, or ${dr("doxycycline")} + ${dr("metronidazole")} ${LB.exp()}. Tetanus (${dr("tetanus_ig")} if indicated) and rabies (${dr("rabies_vaccine")}) assessment.</li>
</ul>
<h4>Injuries (Merck)</h4>
<ul>
<li><b>Mallet finger:</b> dorsal/stack splint, DIP straight continuously 6–8 weeks; refer if fragment ≥ one-third of the joint or subluxed ${r(2)}.</li>
<li><b>PIP dislocation:</b> digital block, reduce (dorsal: traction + volar pressure), test lateral stability, X-ray after; volar dislocations → splint in extension and refer (central slip).</li>
<li><b>Fingertip:</b> splint ~2 weeks; trephine a painful subungual haematoma; repair significant nail-bed lacerations ${LB.exp()}.</li>
<li><b>Metacarpal neck:</b> ulnar gutter splint; reduce if rotated, 4th ≥ 35°, 5th ≥ 45° or any significant 2nd/3rd angulation; fight-bite wounds need antibiotics and exploration.</li>
</ul>
<h4>All</h4>
<ul><li>Elevation, early movement of uninjured joints; hand therapy for stiffness; follow up within 1 week ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose (adult)", "Use"], [
[dr("coamoxiclav"), "625 mg three times daily (Merck 500 mg amoxicillin component)", "Bites — treatment and prophylaxis"],
[dr("cefazolin"), "1–2 g IV every 8 h", "Tenosynovitis, severe infection"],
[dr("cloxacillin"), "500 mg–1 g every 6 h", "Staph infections (felon, paronychia)"],
[dr("cotrimoxazole") + " / " + dr("doxycycline"), "960 mg twice daily / 100 mg twice daily", "MRSA risk (Merck)"],
[dr("bupivacaine") + " / lidocaine", "Digital block (no adrenaline needed; plain is safe)", "Reductions, drainage " + LB.exp()],
[dr("rabies_vaccine") + ", " + dr("tetanus_ig"), "Per rabies-adult / tetanus-adult", "Bites, dirty wounds"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Crush fingertip injuries in doors; nail-bed repair; growth-plate fractures " + LB.exp()],
["Diabetes / immunocompromise", "Faster spread; lower threshold for admission"],
["Farmers, manual workers", "Contaminated wounds — tetanus; early return to work risks"],
["Intoxicated patients", "Under-report fight bites — ask again when sober"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3 mm cut over the 4th knuckle, 'hit a wall', 2 days ago, swollen", "Fight bite — X-ray, admit, debridement, IV antibiotics"],
["Rose-thorn prick 2 days ago, finger bent and sausage-shaped", "Flexor tenosynovitis — IV antibiotics, same-day drainage"],
["Cricket ball hit, fingertip droops", "Mallet — splint 6–8 weeks; X-ray for fragment"],
["Boxer's fracture 30°, little finger crosses over when fist made", "Rotation — needs reduction; refer"],
["Thumb crushed in door, black nail, throbbing", "Trephine; X-ray tuft; splint"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Tendon necrosis, spread to palm (tenosynovitis)", "Merck"],
["Septic arthritis, osteomyelitis (bites)", "Merck"],
["Stiffness, loss of function", "Merck"],
["Swan-neck/boutonnière deformity (untreated mallet, central slip)", "Merck"],
["Nail deformity, fingertip hypersensitivity", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Infections: review in 24–48 h; mark the edge of redness.</li>
<li>Fractures/dislocations: fracture clinic within 1 week with X-ray ${LB.exp()}.</li>
<li>Mallet: review at 2, 6 and 8 weeks; wean the splint at night after 6–8 weeks ${LB.exp()}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful swollen finger", [F.d("Wound from a bite or punch?"), F.a, F.b([["Yes", F.e("X-ray, explore, leave open, co-amoxiclav; rabies/tetanus")], ["No", F.d("Kanavel signs?")]]), F.a, F.b([["Yes", F.e("Flexor tenosynovitis: IV antibiotics + drainage")], ["Pulp only", F.e("Felon: incise and drain")], ["Nail fold", F.e("Paronychia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Suturing a fight bite", "Closed-space infection", "Leave open"],
["Not asking about punching", "Missed joint penetration", "Ask directly"],
["Missing rotation in a boxer's fracture", "Permanent overlap of fingers", "Check finger cascade in a fist"],
["Removing the mallet splint to wash", "Tendon re-ruptures", "Slide-on technique keeping DIP straight"],
["Incising herpetic whitlow", "Spread, superinfection", "Recognise vesicles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the 4 Kanavel signs.", "Flexed posture, fusiform swelling, tenderness along the sheath, pain on passive extension (Merck).")}
${qa("Student", "Organism typical of cat bites?", "Pasteurella multocida (Merck).")}
${qa("Intern/MO", "How long is a mallet finger splinted?", "6–8 weeks continuously in extension (Merck).")}
${qa("Intern/MO", "Accepted angulation for a 5th metacarpal neck fracture?", "Less than 45° (4th: less than 35°) (Merck).")}
${qa("Specialist", "Why are fight bites more dangerous than they look?", "The tooth penetrates the MCP joint with the fist clenched; the extensor tendon slides over the hole when the hand opens, hiding the depth (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Hand disorders: Infectious flexor tenosynovitis; Felon; Infected bite wounds of the hand; Herpetic whitlow; Palm abscess. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/infectious-flexor-tenosynovitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Mallet finger; Fingertip fractures; Finger dislocations; Metacarpal neck fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/mallet-finger" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2 Fractures and dislocations; 16.2 (chronic paronychia).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "General fracture and paronychia advice only"],
["Merck hand infection and hand injury pages (8 pages)", "<span class='pass'>Read directly</span>", "Signs, thresholds, antibiotics, splints"],
["Antibiotic durations, follow-up timing, jersey/gamekeeper, nail-bed repair, Bhutan points", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "handinj"]], "qc")}` }
]
});
