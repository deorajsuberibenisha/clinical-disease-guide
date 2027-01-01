/* Hidrocystoma (eccrine and apocrine) — NEW (batch N-425, 22 Dec 2026). Related: eyelid-disorders, benign-skin-growths, skin-cancer, melanocytic-naevi, miliaria, sebaceous-hyperplasia, lumps-lipoma-cyst, hyperhidrosis, naevus-of-ota, lentigo-maligna. Sources (search summaries): EyeWiki Eccrine hidrocystoma (complete excision treatment of choice, puncture discouraged, electrocautery for recurrence); EyeWiki Apocrine hidrocystoma (narrow-margin excision, puncture recurrence, TCA + botulinum under investigation); PMC1781304 (topical anticholinergics, Schöpf–Schulz–Passarge); Consultant360 hidrocystoma (treatment menu); AAFP 2012 cystic lesion near lateral lower eyelid (puncture or simple excision); PMC9102149; IJOOO 2020 case; Prague Med Rep 126:39. Lesion sizes/sites, heat relationship, demographics, transillumination, differential including BCC, indications to treat recalled, marked. Calculator: hidrocalc. */
registerPage({
id: "hidrocystoma",
title: "Hidrocystoma (eccrine and apocrine)",
subtitle: "Reviews (via search summary): EyeWiki — for eccrine hidrocystoma, complete excision with an intact cyst is the treatment of choice, with routine needle puncture discouraged (recurrence and infection risk); electrocautery of the cyst wall reported for recurrent eccrine cysts; for apocrine hidrocystoma, surgical excision with narrow margins most common, needle puncture recurs more often than complete excision of the cyst wall; trichloroacetic acid with botulinum toxin A under investigation; needle puncture described as first-line in some reviews, puncture or simple excision as initial options in an AAFP source; topical anticholinergics (atropine, scopolamine) have helped multiple lesions but side effects limit use; other options — electrodesiccation, CO2 or pulsed dye laser, topical/intralesional trichloroacetic acid, perilesional botulinum toxin A, chosen by lesion number, size, site and preference; Schöpf–Schulz–Passarge syndrome — autosomal recessive, multiple eyelid apocrine hidrocystomas with palmoplantar hyperkeratosis, hypodontia and hypotrichosis; evidence mostly case reports. Recalled: benign sweat gland cystic lesions; eccrine — multiple small (1–3 mm) translucent bluish papules on face/periorbital, worse in heat/humidity (sweating), often summer; apocrine — usually solitary, larger (3–15 mm), translucent blue-black dome on eyelid margin (inner canthus), not heat-related; middle-aged adults; diagnosis clinical, transillumination; differential — basal cell carcinoma (pearly, telangiectasia, ulcer — biopsy if any doubt), blue naevus, melanoma, chalazion, epidermoid cyst, milia, cystic adnexal tumours; treat if cosmetically troubling or blocking vision; histology confirms; lesions may recur after puncture.",
age: "Middle-aged adults", specs: ["derm","eye"],
keywords: ["hidrocystoma","sudoriferous cyst","translucent eyelid cyst","blue cyst on eyelid","sweat gland cyst face","clear blister face summer","apocrine hidrocystoma","eccrine hidrocystoma"],
related: ["eyelid-disorders","benign-skin-growths","skin-cancer","melanocytic-naevi","miliaria","sebaceous-hyperplasia","lumps-lipoma-cyst","hyperhidrosis","naevus-of-ota","lentigo-maligna"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small translucent bluish papules on the face that swell in hot weather are eccrine hidrocystomas, while a single larger blue-black translucent cyst on the eyelid margin is usually an apocrine hidrocystoma; both are benign sweat-gland cysts, but anything pearly, ulcerated or with surface vessels needs biopsy to exclude basal cell carcinoma; treat only for cosmetic or visual reasons — complete excision of the intact cyst is best, since simple needle puncture often recurs.${r(1,2)}</p>
<div class="glance">
<div><h4>Eccrine</h4><p>Multiple, small.</p></div>
<div><h4>Apocrine</h4><p>Single, eyelid.</p></div>
<div><h4>Heat</h4><p>Eccrine worse.</p></div>
<div><h4>Exclude</h4><p>BCC.</p></div>
<div><h4>Best</h4><p>Full excision.</p></div>
<div><h4>Puncture</h4><p>Recurs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, translucent eyelid cysts can be excised under local anaesthesia by ophthalmology or surgery at district or referral hospitals; send tissue for histology and biopsy any lesion with pearly edges, ulceration or lash loss to exclude skin cancer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Benign and common; often cosmetic concern only (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obstruction or cystic dilatation of a sweat duct (eccrine) or apocrine secretory coil traps fluid; eccrine lesions enlarge with sweating in heat.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Needle puncture as first-line vs excision; role of TCA/botulinum toxin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Eccrine: multiple 1–3 mm translucent papules, periorbital/cheeks, worse in heat.</li><li>Apocrine: solitary 3–15 mm blue-black translucent cyst on lid margin.</li><li>Asymptomatic; transilluminates.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Basal cell carcinoma", "Pearly, telangiectasia, ulcer, lash loss — biopsy"],["Blue naevus", "Solid, non-transilluminating"],["Chalazion", "Firm, tarsal, inflamed"],["Epidermoid cyst/milia", "White keratin content"],["Melanoma", "Irregular pigment, growth"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical and transillumination.</li><li>Histology after excision; biopsy if malignancy suspected.</li></ul>
` },

{ id: "staging", title: "Hidrocystoma tool", html: `
<p>Enter lesion number and size: the tool suggests treatment.</p>
<div class="calc" data-calc="hidrocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No treatment needed if asymptomatic.${r(1,2)}</li><li>Complete excision of the intact cyst (best for single lesions).</li><li>Multiple eccrine lesions: avoid heat, consider topical anticholinergic, laser/electrodesiccation, botulinum toxin (specialist).</li><li>Recurrence after puncture: excision or cyst-wall cautery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical atropine/scopolamine off-label; watch anticholinergic effects.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple lesions with nail/hair/teeth changes: consider Schöpf–Schulz–Passarge syndrome.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lesion obstructing vision", "Excision"],["Recurs repeatedly after puncture", "Complete excision with wall"],["Atypical pigmented lesion", "Biopsy — exclude melanoma/BCC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, infection, scarring, lid notching after excision.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; review excision site.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Translucent facial/eyelid cyst", [F.s("Transilluminate; look for malignant features"), F.a, F.d("Pearly/ulcerated/lash loss?"), F.b([["Yes", F.e("Biopsy — exclude BCC")], ["No", F.e("Reassure; excise if troublesome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming all eyelid lumps benign", "Missed BCC", "Check for pearly edges, biopsy"],["Simple puncture only", "Recurrence", "Excise the cyst wall"],["Aggressive surgery on lid margin", "Notching, watering", "Careful technique"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What are they?", "Benign sweat gland cysts.")}
${qa("Intern/MO", "Which type worsens in heat?", "Eccrine.")}
${qa("Specialist", "Best treatment for a single lesion?", "Complete excision of the intact cyst.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Eccrine hidrocystoma (via search summary). <a href="https://eyewiki.aao.org/Eccrine_Hidrocystoma" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">EyeWiki. Apocrine hidrocystoma (via search summary). <a href="https://eyewiki.aao.org/Apocrine_Hidrocystoma" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Excision vs puncture, other options, syndrome", "<span class='warn'>Search summary</span>", "EyeWiki/reviews"],["Lesion features, differential, indications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hidrocalc"]], "qc")}
` }
]
});
