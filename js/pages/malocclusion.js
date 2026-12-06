/* Malocclusion (crooked teeth, bad bite) — children and adults.
   NEW page (batch N-68, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Malocclusion (Hennessy; Full Review Mar 2026): abnormal contact of
   maxillary and mandibular teeth; normal arch — side-by-side contact, smooth curve, upper incisors overlying upper third of lower
   incisors; upper posterior buccal cusps external to lower; anterior buccal cusp of upper first molar fits the anterior buccal groove of
   lower first molar; keeps cheeks, lips and tongue from being bitten; masticatory forces > 150 lb (> 1000 kPa) in molar region and
   250 lb (> 1700 kPa) clenching in sleep — if on few teeth → mobility, abnormal wear; Universal Numbering System; causes — jaw/tooth size
   mismatch (commonest), habits (thumb sucking, tongue thrusting → protruding upper incisors), missing teeth (adjacent drift, opposing
   extrusion unless bridge, implant or partial denture), premature loss of deciduous teeth (molars drift forward, no space for
   permanent teeth), facial trauma (displacement, alveolar or jaw fracture), congenital (ectodermal dysplasia, cleft palate, Down
   syndrome — too few teeth); exam — retract each cheek with tongue depressor and ask patient to close on back teeth (asking to "bite"
   gives false malocclusion); can be identified from first dental visit at age 1; early identification eases treatment; treatment —
   mainly aesthetic and psychological; may improve caries resistance (cleaning), anterior fracture resistance, possibly periodontal
   disease, palatal gingival stripping, speech and chewing; selective grinding, crowns/onlays; early interceptive appliances in
   children may limit need for orthognathic surgery; braces — continuous mild force remodels alveolar bone; extraction of 1+ teeth
   (usually first premolar) may be needed; then fixed (bonded wire) or removable retainer — 24 h/day initially, then nights for 2–3
   years; aligners — clear plastic, up to 0.3 mm per aligner, each ~2 weeks, then retainer; orthognathic surgery when orthodontics
   alone insufficient.
   Bhutan STG 2024 ch 17: 17.9.1 jaw fracture — step deformity, change in symmetry, painful/restricted TMJ movement; radiograph; refer
   OMFS; 17.10 TMD causes include misalignment of jaw or teeth. No malocclusion section. NEML: not applicable. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "malocclusion",
title: "Malocclusion (Bad Bite, Crooked Teeth)",
subtitle: "Usually teeth too big for the jaw, thumb sucking or early loss of baby teeth — but a bite that changes suddenly after injury is a jaw fracture until proved otherwise",
age: "All ages", specs: ["dental", "paeds", "surg"],
keywords: ["malocclusion", "crooked teeth", "crowded teeth", "bad bite", "overbite", "overjet", "underbite", "crossbite", "open bite", "buck teeth", "protruding teeth", "orthodontics", "braces", "clear aligners", "retainer", "thumb sucking teeth", "tongue thrusting", "space maintainer", "orthognathic surgery", "jaw fracture bite"],
related: ["dental-trauma", "cleft-child", "tmj-disorders", "dental-caries", "gum-disease", "oral-health"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Normal bite</h4><p>Smooth arches; upper front teeth cover the upper third of the lower ones; upper back teeth sit outside the lower; all teeth touch to share chewing forces ${r(1)}.</p></div>
<div><h4>Causes</h4><p>Jaw–tooth size mismatch (commonest); thumb sucking, tongue thrusting; lost teeth not replaced; early loss of baby teeth; trauma; cleft palate, Down syndrome, ectodermal dysplasia ${r(1)}.</p></div>
<div><h4>Check</h4><p>Retract each cheek and ask the patient to close on the <b>back</b> teeth — "bite" makes them close on the incisors and looks falsely abnormal ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Braces or clear aligners, sometimes premolar extraction, then retainers (full-time, then nights for 2–3 years); interceptive appliances in children; jaw surgery if needed ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section on malocclusion. STG 17.9.1: after facial injury a step deformity, asymmetry or painful/restricted jaw movement means a jaw fracture — radiograph and refer to the oral-maxillofacial surgeon ${r(2)} ${P("dental-trauma", "Dental trauma")}. Orthodontic care is specialist; refer children early (Merck notes malocclusion can be spotted from the first dental visit at age 1) ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Definition", "Abnormal contact between upper and lower teeth " + r(1)],
["Why it matters", "Chewing forces (> 1000 kPa in molars, > 1700 kPa when clenching in sleep) concentrate on a few teeth → mobility and wear " + r(1)],
["Reasons to treat", "Mainly appearance and psychological; also easier cleaning (fewer caries), fewer front-tooth fractures, possibly less gum disease, better speech and chewing " + r(1)],
["Classification", "Angle class I–III and overjet/overbite/crossbite/open bite are used by orthodontists " + LB.exp("ANGLE CLASSIFICATION")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Teeth are held in a balance of forces from tongue, lips, cheeks and the opposing arch. When jaws are too small for the teeth, teeth crowd. Persistent thumb sucking or tongue thrusting pushes the upper incisors forward. A lost permanent tooth lets neighbours tip into the gap and the opposing tooth over-erupt unless a bridge, implant or partial denture holds the space. Early loss of baby teeth lets the back teeth (including the first permanent molars) drift forward and close the space needed for successors ${r(1)}. Orthodontic appliances apply continuous mild force that remodels the alveolar bone so teeth move ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Health benefit of orthodontics", "Mostly aesthetic/psychological; caries, fracture and periodontal benefits are possible, not certain " + r(1)],
["Early (interceptive) treatment", "Sometimes used in children to reduce later need for jaw surgery " + r(1)],
["Retainer duration", "Merck: removable retainer full time initially, then nightly for 2–3 years; some orthodontists advise longer " + r(1) + " " + LB.exp("LIFELONG RETAINER")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Crowded, rotated or spaced teeth; protruding upper incisors ${r(1)}.</li>
<li>Biting cheeks, lips or tongue; difficulty chewing; speech problems ${r(1)}.</li>
<li>Abnormal wear or mobility of the few teeth that contact ${r(1)}.</li>
<li>Food traps → caries, gum disease ${r(1)} ${P("dental-caries", "Caries")}.</li>
<li>Possible jaw pain/TMD (STG lists misalignment among TMD causes) ${r(2)} ${P("tmj-disorders", "TMD")}.</li>
<li><b>Sudden change in bite after trauma</b> → tooth displacement, alveolar or jaw fracture ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential and associated conditions", html: `
${tbl(["Condition", "Clue"], [
["Jaw / alveolar fracture", "Trauma, step deformity, bleeding, restricted opening " + r(2)],
["TMJ dislocation", "Mouth stuck open after yawn " + P("tmj-disorders", "TMJ")],
["Cleft lip/palate", "Missing/malpositioned teeth, palatal defect " + r(1) + " " + P("cleft-child", "Cleft")],
["Down syndrome, ectodermal dysplasia", "Too few teeth " + r(1)],
["Condylar hyperplasia / hypoplasia", "Progressive facial asymmetry " + LB.exp("CONDYLAR GROWTH DISORDERS")],
["Pseudo-malocclusion from asking patient to 'bite'", "Closing on incisors; re-examine with back teeth together " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical occlusion check on both sides with cheek retraction ${r(1)}.</li>
<li>Dental radiographs and orthodontic records (models, cephalometric films) by specialist ${LB.exp("ORTHO RECORDS")}.</li>
<li>After trauma: radiograph of the fracture site ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Bite problem triage", html: `<div class="calc" data-calc="malocplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Prevention in children</h4>
<ul>
<li>Address prolonged thumb sucking and tongue thrusting ${r(1)} ${LB.exp("AGE TO STOP THUMB SUCKING")}.</li>
<li>Keep baby teeth healthy — early loss lets molars drift; space maintainers ${r(1)} ${LB.exp("SPACE MAINTAINER")}.</li>
<li>Replace lost permanent teeth (bridge, implant, partial denture) to stop drift and over-eruption ${r(1)}.</li>
</ul>
<h4>Dental modification</h4>
<ul><li>Selective grinding of premature contacts; crowns or onlays to build up low teeth ${r(1)}.</li></ul>
<h4>Orthodontics</h4>
<ul>
<li><b>Braces:</b> continuous mild force; extraction of one or more teeth (usually first premolars) may be needed ${r(1)}.</li>
<li><b>Clear aligners:</b> series of plastic trays, each moving teeth up to 0.3 mm, worn about 2 weeks each ${r(1)}.</li>
<li><b>Retainers:</b> fixed bonded wire, or removable — full time at first, then at night for 2–3 years ${r(1)}.</li>
<li><b>Interceptive appliances</b> in children may avoid later surgery ${r(1)}.</li>
</ul>
<h4>Surgery</h4>
<ul><li>Orthognathic surgery when jaw discrepancy is too great for orthodontics alone ${r(1)}.</li></ul>
<h4>During orthodontic treatment</h4>
<ul><li>Extra hygiene: water flossers help; fluoride toothpaste ${P("dental-caries", "Caries")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicines treat malocclusion. Analgesia (${dr("paracetamol")} or ${dr("ibuprofen")}) for brace-adjustment soreness ${LB.exp("ORTHO PAIN ANALGESIA")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> first dental visit at 1 year can identify problems; early treatment easier ${r(1)}.</li>
<li><b>Cleft lip/palate, Down syndrome:</b> multidisciplinary orthodontic care ${r(1)} ${P("cleft-child", "Cleft")}.</li>
<li><b>Adults:</b> aligners or braces possible; gum health must be controlled first ${LB.exp("ADULT ORTHO PERIO")}.</li>
<li><b>Trauma patients:</b> new malocclusion = fracture until excluded ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Boy, 8, thumb sucker, upper incisors protruding", "Habit counselling; orthodontic assessment; protect protruding incisors from fracture " + r(1)],
["Child lost lower baby molar at 5 from caries", "Space maintainer to stop first molar drift " + r(1) + " " + LB.exp("SPACE MAINTAINER")],
["After a fall, 'my teeth don't meet anymore'", "Jaw fracture — radiograph, refer OMFS " + r(2)],
["Adult finished braces, stopped retainer; teeth moving back", "Retainer wear nightly for 2–3 years (longer often advised) " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Untreated: abnormal wear, mobility, caries and gum disease from hard-to-clean areas, front-tooth fractures, self-consciousness ${r(1)}.</li>
<li>Treatment: relapse without retainers; caries under appliances ${r(1)} ${LB.exp("WHITE SPOT LESIONS BRACES")}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Regular orthodontic adjustments; aligner change every ~2 weeks ${r(1)}.</li>
<li>Retainer review ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Bite does not look right", [F.s("Recent trauma?"), F.a, F.d("New malocclusion after injury?"), F.a, F.b([["Yes", F.s("Radiograph; jaw fracture → OMFS")], ["No", F.s("Check with back teeth closed, cheeks retracted")]]), F.a, F.d("True malocclusion?"), F.a, F.b([["Child", F.s("Habits, early tooth loss; interceptive orthodontics")], ["Adult", F.s("Replace missing teeth; braces/aligners; surgery if skeletal")]]), F.a, F.e("Retainer after treatment; hygiene support")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Asking the patient to 'bite'", "Closes on incisors — false malocclusion", "Ask to close on back teeth " + r(1)],
["Ignoring new bite change after injury", "Missed jaw fracture", "Radiograph " + r(2)],
["Leaving a gap after extraction", "Drift and over-eruption", "Bridge, implant, partial denture " + r(1)],
["Stopping retainer early", "Relapse", "Nightly for years " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of malocclusion?", "Mismatch between jaw size and tooth size.")}
${qa("Intern/MO", "How should occlusion be examined?", "Retract each cheek and ask the patient to close on the back teeth.")}
${qa("Registrar", "How far does each clear aligner move teeth?", "Up to 0.3 mm, worn about 2 weeks.")}
${qa("Specialist", "Which tooth is usually extracted for orthodontic space?", "A first premolar.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Malocclusion. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/malocclusion" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.9.1 Jaw fracture; 17.10 Temporomandibular disorders.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck malocclusion", "<span class='pass'>Read</span>", "Mar 2026"],
["Bhutan STG 17.9–17.10", "<span class='pass'>Read</span>", "No malocclusion section"],
["Angle classification, habit age, space maintainers", "<span class='warn'>Open</span>", "Not stated in sources read"]
])}` }
]
});
})();
