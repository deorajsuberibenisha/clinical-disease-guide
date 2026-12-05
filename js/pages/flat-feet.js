/* Flat feet (pes planus) in children and adults — flexible vs rigid. NEW disease (batch N-40 part 2, 5 Dec 2026).
   Sources read directly: Halabchi et al., Iran J Pediatr 2013 (full text PMC3684468: flexible vs rigid; infant arch fat pad resolves
   between 2 and 5 years; arch develops in first 10 years; prevalence 37–59.7% at 2–6 years and 4–19.1% at 8–13 years; persists in
   about 3% of adults; risk — obesity, ligamentous laxity, family history, shoes worn before age 6; flexible arch reappears on toe stand
   or non-weight-bearing; rigid flat foot fixed, usually painful, osseous or inflammatory cause — tarsal coalition, vertical talus,
   accessory navicular; Achilles < 10° dorsiflexion = contracture; most flexible flat feet physiological, asymptomatic, need no
   treatment; symptomatic — activity modification, proper shoes, orthoses, stretching and strengthening exercises, NSAIDs in more
   severe cases; surgery when non-surgical options fail; weight-bearing AP and lateral X-rays, oblique views for rigid/painful).
   Dars et al., PLoS One 2018 (systematic review update, full text PMC5815602: uncertainty on effectiveness of foot orthoses for
   paediatric flexible flat foot; asymptomatic flat feet do not decrease motor ability or sports performance). Merck has no flat-foot
   chapter. Bhutan: STG 2024 no section. */
registerPage({
id: "flat-feet",
title: "Flat Feet (Pes Planus)",
subtitle: "A low or absent arch when standing. Most young children have flat feet and the arch forms during the first 10 years; flexible, painless flat feet are normal and need no treatment or special shoes. If the arch returns on tiptoe it is flexible. A stiff, painful flat foot, one-sided flat foot, or a tight Achilles tendon needs assessment for causes such as tarsal coalition",
age: "Children (mostly) and adults", specs: ["paeds", "ortho", "rehab"],
keywords: ["flat feet", "flat foot", "flatfoot", "pes planus", "fallen arches", "flexible flatfoot", "rigid flatfoot", "tarsal coalition", "accessory navicular", "foot arch child", "arch support", "insoles child", "foot orthoses", "overpronation", "tight Achilles"],
related: ["leg-pain-child", "clubfoot-child", "plantar-fasciitis", "achilles-ganglion", "knee-pain-adult", "obesity-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Flat feet are the commonest reason children are brought to clinic for their feet. Most are <b>flexible and physiological</b>: the arch develops during the first 10 years of life (Halabchi).${r(1)}</p>
<div class="glance">
<div><h4>How common</h4><p>37–60% of children aged 2–6; 4–19% at 8–13; about 3% of adults (Halabchi).</p></div>
<div><h4>Flexible</h4><p>Arch appears on tiptoe or sitting; usually painless — normal.</p></div>
<div><h4>Rigid</h4><p>Arch stays flat on tiptoe; often painful; needs X-ray and referral.</p></div>
<div><h4>No treatment</h4><p>Painless flexible flat feet: reassure; no insoles or special shoes.</p></div>
<div><h4>Painful</h4><p>Activity change, good shoes, stretching and strengthening, orthoses, short NSAID course.</p></div>
<div><h4>Refer</h4><p>Rigid, one-sided, painful despite treatment, tight Achilles, neurological signs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section. Parents often ask for special shoes or insoles; for a painless flexible flat foot these are not needed (Halabchi; Dars). Barefoot walking and ordinary well-fitting shoes are fine. Refer rigid or painful flat feet to an orthopaedic surgeon or physiotherapist at a referral hospital. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Features (Halabchi)"], [
["Flexible", "Arch normal when not weight-bearing and on tiptoe; flattens on standing; most physiological; may be symptomatic or not"],
["Rigid", "Arch flat both on and off weight-bearing; usually painful; due to bone or inflammatory disorders"]])}
${tbl(["Cause group", "Examples (Halabchi)"], [
["Flexible", "Normal variant, obesity, ligamentous laxity (e.g. Down, Marfan, Ehlers–Danlos syndromes), calcaneovalgus, tight Achilles (equinus)"],
["Rigid", "Tarsal coalition, congenital vertical talus, accessory navicular, peroneal spastic flat foot, trauma"],
["Risk factors", "Young age, obesity, joint laxity, family history, shoe wearing before age 6"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Arch development", [F.s("Infant: fat pad fills the arch; lax ligaments"), F.a, F.e("Fat pad resolves between 2 and 5 years"), F.a, F.e("Arch forms through the first 10 years"), F.a, F.d("Arch formed?"), F.a, F.b([["Yes (most)", F.ok("Normal foot")], ["No", F.e("Persistent flexible or rigid flat foot")]])])}
<p>A collapsed arch shifts load to the inner foot and may contribute to knee, hip and back pain in moderate to severe cases (Halabchi).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Halabchi 2013", "Dars 2018", "This guide"], [
["Foot orthoses", "Option for symptomatic flexible flat foot", "Effectiveness uncertain; evidence weak and inconsistent", "Only for painful feet; not for painless flat feet"],
["Asymptomatic flat feet", "No treatment", "Do not reduce motor ability or sports performance", "Reassure"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Usually parents notice the low arch or in-rolling ankles; most children have <b>no pain</b> (Halabchi).${r(1)}</li>
<li>Symptomatic feet ache after long walks or intense exercise; shoes wear unevenly on the inner side.</li>
<li>Examination: arch on standing vs tiptoe (or sitting); heel position; ankle dorsiflexion with knee straight and bent — <b>less than 10° dorsiflexion means a tight Achilles tendon</b>; subtalar movement; joint laxity; look at parents' feet.</li>
</ul>
${tbl(["Flexible", "Rigid (red flag)"], [
["Arch returns on tiptoe", "Arch stays flat on tiptoe"],
["Painless (usually)", "Painful"],
["Both feet", "Often one foot"],
["Normal foot movement", "Stiff subtalar joint, peroneal spasm"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Tarsal coalition", "Older child or teenager, stiff painful flat foot, recurrent ankle sprains"],
["Accessory navicular", "Tender bony lump on the inner midfoot"],
["Congenital vertical talus", "Rigid 'rocker-bottom' foot from birth"],
["Neuromuscular disease (cerebral palsy, muscular dystrophy)", "Abnormal tone, gait or reflexes"],
["Adult acquired flat foot (tibialis posterior dysfunction)", "New one-sided flat foot in an adult, medial ankle pain"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Painless flexible flat feet need <b>no X-ray</b> (Halabchi). For painful or rigid flat feet: <b>weight-bearing AP and lateral X-rays</b>, adding oblique and axial views to look for tarsal coalition or accessory navicular.${r(1)}</p>` },

{ id: "staging", title: "Flat foot check tool", html: `
<p>Tick the findings; the tool classifies the flat foot and suggests a plan (Halabchi; Dars).</p>
<div class="calc" data-calc="flatfoot"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Painless flexible flat foot</h4>
<p>Reassure: it is common, the arch usually develops with age, and it does not limit sport (Halabchi; Dars). No orthoses or special shoes. Manage obesity if present.${r(1)}${r(2)}</p>
<h4>Painful flexible flat foot (Halabchi)</h4>
<ol>
<li>Activity modification during painful periods.</li>
<li>Well-fitting supportive shoes.</li>
<li><b>Stretching</b> (especially the Achilles tendon if tight) and <b>strengthening</b> of foot and leg muscles, balance and proprioception work; barefoot walking.</li>
<li><b>Foot orthoses</b> (arch supports) may help symptoms, though trial evidence is uncertain (Dars).</li>
<li>NSAIDs (e.g. ibuprofen) for more severe pain.</li>
<li>Weight management if obese.</li>
</ol>
<h4>Rigid flat foot or failed treatment</h4>
<p>Refer to orthopaedics. Surgery is considered only when non-surgical treatment has failed (Halabchi).</p>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Short course for more severe pain (Halabchi)", "Dose by weight — drug card"],
[dr("paracetamol"), "Pain", "Drug card"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Toddlers", "Flat feet are expected (fat pad, lax ligaments)"],
["Children with joint laxity or syndromes", "Flat feet can be marked; manage the syndrome"],
["Overweight children", "Risk factor; weight management"],
["Adolescents with painful stiff foot", "Look for tarsal coalition"],
["Adults with new one-sided flat foot", "Tibialis posterior dysfunction — refer"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Grandmother wants special shoes for a 3-year-old with flat feet", "Show the arch on tiptoe; reassure; no special shoes"],
["13-year-old with painful stiff flat foot and repeated ankle sprains", "X-rays with oblique views for tarsal coalition; orthopaedics"],
["9-year-old with aching flat feet after football; tight calves", "Achilles stretching, strengthening, supportive shoes; orthoses if still painful"],
["Adult with new painful one-sided flat foot", "Tibialis posterior dysfunction — orthopaedic review"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Foot pain and fatigue on long walking</li><li>Uneven shoe wear</li><li>Knee and back pain in moderate to severe cases (Halabchi)</li><li>Missed tarsal coalition or neurological cause</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Painless flexible flat feet: no follow-up needed; return if pain or stiffness develops. Painful feet: review after the exercise and shoe programme; refer if no improvement.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Flat foot on standing", src: "images/flat-foot-adult.jpg", mod: "Clinical photograph", ctx: "Adult standing, inner side of the left foot", loc: "Medial longitudinal arch", find: "The inner arch is flat and the midfoot touches the floor", interp: "Pes planus on weight-bearing; ask the person to stand on tiptoe — if the arch returns it is flexible", by: "Gzzz", page: "https://commons.wikimedia.org/wiki/File:Flat_feet_(left).jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Flat feet", [F.d("Arch returns on tiptoe and foot moves freely?"), F.a, F.b([["No (rigid)", F.e("Weight-bearing X-rays incl. oblique; orthopaedics")], ["Yes (flexible)", F.d("Painful?")]]), F.a, F.b([["No", F.ok("Reassure; no insoles or special shoes")], ["Yes", F.e("Activity change, shoes, stretching and strengthening, orthoses, NSAID; refer if fails")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing insoles for every flat-footed toddler", "Cost, no proven benefit", "Treat only painful feet"],
["Missing a rigid flat foot", "Tarsal coalition untreated", "Tiptoe test"],
["Not checking the Achilles tendon", "Missed equinus", "Dorsiflexion < 10° = tight"],
["X-raying painless flexible feet", "Unnecessary radiation", "Clinical diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Simple test for a flexible flat foot?", "The arch reappears when the child stands on tiptoe.")}
${qa("Intern/MO", "Treatment of painless flexible flat feet?", "Reassurance only.")}
${qa("Intern/MO", "Ankle dorsiflexion indicating a tight Achilles tendon?", "Less than 10°.")}
${qa("Specialist", "Common cause of painful rigid flat foot in adolescents?", "Tarsal coalition.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Halabchi F, Mazaheri R, Mirshahi M, Abbasian L. Pediatric flexible flatfoot; clinical aspects and algorithmic approach. Iran J Pediatr 2013;23(3):247-260. <a href="https://europepmc.org/article/PMC/PMC3684468" target="_blank" rel="noopener">PMC3684468</a></li>
<li id="ref-2">Dars S, Uden H, Banwell HA, Kumar S. The effectiveness of non-surgical intervention (foot orthoses) for paediatric flexible pes planus: a systematic review: update. PLoS One 2018;13(2):e0193060. <a href="https://doi.org/10.1371/journal.pone.0193060" target="_blank" rel="noopener">doi:10.1371/journal.pone.0193060</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Halabchi 2013", "<span class='pass'>Read directly</span>", "Full text PMC3684468"],
["Dars 2018", "<span class='pass'>Read directly</span>", "Full text PMC5815602"],
["No treatment for painless flexible flat feet", "<span class='pass'>2 sources</span>", "Halabchi + Dars"],
["Prevalence figures and 10° Achilles cut-off", "<span class='unv'>Not read</span>", "Halabchi only"],
["Merck", "<span class='unv'>Not read</span>", "No flat-foot chapter"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref (Halabchi has no DOI; PMC link)"],
["Calculator", "<span class='pass'>Tested</span>", "flatfoot"]], "qc")}` }
]
});
