/* Slipping rib syndrome — NEW (batch N-273, 22 Dec 2026). Related: chest-wall-pain, abdominal-wall-pain, rib-fractures, chest-pain-child, functional-dyspepsia, thoracic-trauma, chronic-pain, neuropathic-pain, athletic-groin-pain, functional-biliary-disorders. Sources: no search run for this topic this batch — content recalled from Heinz GJ and Zavala DC. Slipping rib syndrome — hooking manoeuvre (JAMA 1977), Gould JL, et al. Slipping rib syndrome in children/adolescents (J Pediatr Surg 2020), McMahon LE. Slipping rib syndrome review (Semin Pediatr Surg 2018), marked. Calculator: slipribcalc. */
registerPage({
id: "slipping-rib-syndrome",
title: "Slipping rib syndrome",
subtitle: "Pain caused by hypermobility of the false ribs (8th, 9th and 10th). These attach to each other by fibrous tissue rather than directly to the sternum. When the fibrous attachments weaken or tear, the rib tip slips under the rib above and irritates the intercostal nerve. Under-recognised; patients often have extensive gastrointestinal, cardiac or gynaecological investigations. Occurs in adolescents (athletes) and adults; history of trauma, sport (swimming, rowing, twisting) or coughing in some; may follow pregnancy. Features: intermittent sharp, stabbing lower chest or upper abdominal pain at the costal margin, sometimes with a popping or clicking sensation; then a dull ache for hours or days. Triggered by bending, lifting, twisting, coughing, deep breathing or lying on the side. Usually unilateral. Hooking manoeuvre: the examiner hooks fingers under the lower costal margin and pulls anteriorly. Reproduction of the pain (with or without a click) is diagnostic. Point tenderness over the costal margin; Carnett's sign positive. Investigations: mainly clinical. Dynamic ultrasound can show the slipping rib during Valsalva or a crunch manoeuvre. Other imaging helps only to exclude other causes. Management: Explanation and reassurance (often a relief after years of investigations); activity modification, posture, physiotherapy (core and posture stabilisation), simple analgesia (paracetamol, NSAIDs), heat or ice, topical agents; Intercostal nerve block with local anaesthetic and steroid: diagnostic and therapeutic, but relief is often temporary; cryoablation of the intercostal nerve; Surgery for persistent disabling pain: excision of the slipping costal cartilage, or vertical rib plating or suture stabilisation (newer); good results in adolescent series;",
age: "Adolescents and adults", specs: ["ortho","surg","paeds"],
keywords: ["slipping rib syndrome","hooking manoeuvre","lower rib pain clicking","costal margin pain","rib tip syndrome","intercostal nerve block slipping rib","dynamic ultrasound slipping rib","costal cartilage excision","upper abdominal pain musculoskeletal","chest wall pain adolescents","Carnett sign rib","false rib hypermobility"],
related: ["chest-wall-pain","abdominal-wall-pain","rib-fractures","chest-pain-child","functional-dyspepsia","chronic-pain","neuropathic-pain","athletic-groin-pain","functional-biliary-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intermittent stabbing lower-chest/upper-abdominal pain at the costal margin with a click, triggered by bending or twisting, and reproduced by the hooking manoeuvre = slipping rib syndrome (ribs 8–10); diagnose clinically (dynamic ultrasound helps), reassure, physiotherapy and analgesia, intercostal nerve block; cartilage excision or stabilisation for refractory pain.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ribs</h4><p>8–10.</p></div>
<div><h4>Pain</h4><p>Stab + click.</p></div>
<div><h4>Test</h4><p>Hooking.</p></div>
<div><h4>Image</h4><p>Dynamic US.</p></div>
<div><h4>Treat</h4><p>Physio, block.</p></div>
<div><h4>Refractory</h4><p>Excision.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Archery and farm work involve twisting and lifting — consider slipping rib syndrome in Bhutanese patients with repeated negative tests for upper abdominal pain; the hooking manoeuvre takes seconds and physiotherapy is widely available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable cause of chronic pain ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fibrous interchondral laxity → rib tip subluxation → intercostal nerve irritation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Excision vs stabilisation surgery.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Costal margin pain, click, positional triggers.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gallbladder disease, peptic ulcer, pleurisy, costochondritis, rib fracture, cardiac pain, ACNES.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; dynamic ultrasound.</li></ul>
` },

{ id: "staging", title: "Slipping rib helper", html: `
<p>Tick features: the tool suggests likelihood and plan.</p>
<div class="calc" data-calc="slipribcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative, block, surgery.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}, ${dr("ibuprofen")}; local anaesthetic + steroid nerve block.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescent athletes: activity modification; surgery outcomes good.</li><li>Pregnancy: rib flare; conservative.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["16-year-old swimmer, normal scans, RUQ pain", "Hooking manoeuvre"],["Block helps only 2 weeks", "Surgical referral"],["Pain with fever, cough", "Exclude pneumonia/pleurisy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, unnecessary investigations/surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physiotherapy review; surgical if persistent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Costal margin pain", [F.s("Hooking manoeuvre"), F.a, F.d("Reproduces pain?"), F.b([["Yes", F.e("Reassure, physio, block")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining ribs", "Years of tests", "Hooking manoeuvre"],["Cholecystectomy for rib pain", "Unneeded surgery", "Check wall/rib signs"],["Static imaging only", "Missed slip", "Dynamic US"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Ribs involved?", "8, 9, 10.")}
${qa("Intern/MO", "Diagnostic test?", "Hooking manoeuvre.")}
${qa("Specialist", "Refractory treatment?", "Costal cartilage excision or rib stabilisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Heinz GJ, Zavala DC. Slipping rib syndrome (JAMA 1977) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=slipping+rib+syndrome+heinz+zavala" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">McMahon LE. Slipping rib syndrome: a review (2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29548358/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Gould JL, et al. Slipping rib syndrome in children (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=slipping+rib+syndrome+children+gould" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, test, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "slipribcalc"]], "qc")}
` }
]
});
