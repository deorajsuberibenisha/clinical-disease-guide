/* Kashin–Beck disease (endemic osteoarthropathy) — NEW (batch N-166, 22 Dec 2026). Related: iodine-deficiency-disorders, goitre, oa-adult, short-stature, rickets-child, jia-child, growth-monitoring. Sources (search summaries): Liu et al. Effects of selenium and iodine on KBD: updated review, Front Nutr 2024 (PMC11096467): endochondral disorder; Se and iodine deficiency main factors; supplementation helps prevention/treatment; Se reverses chondrocyte oxidative damage; iodine deficiency/thyroid hormone imbalance damages bone homeostasis. Moreno-Reyes 1998 Tibet (PubMed 9770558; 575 children near Lhasa): low urinary iodine, high TSH linked to KBD, not low Se. Suetens 2001 Int Orthop Tibet; barley fungal contamination (mycotoxin T-2) and humic acids in water as competing hypotheses; genetics. Grading, X-ray changes, diet diversification recalled, marked. Calculator: kbdcheck. */
registerPage({
id: "kashin-beck-disease",
title: "Kashin–Beck disease (endemic osteoarthropathy)",
subtitle: "Kashin-Beck disease is an endemic disorder of growing cartilage in children on the Tibetan plateau and in parts of China, Russia and North Korea. It causes enlarged, stiff and painful joints, short fingers and short stature. It is linked to selenium and iodine deficiency, mouldy stored grain (mycotoxins) and contaminated water. Prevent it with selenium and iodine supplementation, a varied diet and safe grain storage.",
age: "Children 3–15 years (onset), adults (sequelae)", specs: ["ortho","paeds","ph","rheum"],
keywords: ["Kashin-Beck disease","Kashin Beck","KBD","endemic osteoarthritis","big bone disease","Urov disease","selenium deficiency","Tibet joint disease","short fingers children","endemic osteoarthropathy"],
related: ["iodine-deficiency-disorders","goitre","oa-adult","short-stature","rickets-child","jia-child","growth-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Endochondral cartilage disorder with selenium and iodine deficiency as main factors;${r(1)} in Tibet iodine deficiency was a key risk factor;${r(2)} mycotoxins in stored grain also implicated.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children, plateau areas.</p></div>
<div><h4>Joints</h4><p>Thick fingers, elbows, knees.</p></div>
<div><h4>Growth</h4><p>Short limbs.</p></div>
<div><h4>Causes</h4><p>Low Se/iodine, mould.</p></div>
<div><h4>Prevent</h4><p>Iodised salt, Se, varied diet.</p></div>
<div><h4>Later</h4><p>Early osteoarthritis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>KBD is documented in Tibet just north of Bhutan; it has not been formally reported in Bhutan, but children in remote high valleys eating mostly stored local grain with enlarged finger joints and short stature should be assessed and reported ${LB.loc()}. Universal iodised salt has largely eliminated iodine deficiency in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence has fallen markedly in China and Tibet with supplementation, diet change and grain imports ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Chondrocyte necrosis in growth plate and articular cartilage → premature growth-plate closure and secondary osteoarthritis.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The relative role of selenium, iodine, mycotoxins and water humic acids is debated; Tibetan data emphasise iodine.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Early: joint stiffness and pain, morning stiffness, enlarged interphalangeal joints (first fingers).</li><li>Later: shortened fingers and limbs, flexion deformities of elbows and knees, waddling gait, short stature.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Juvenile idiopathic arthritis, rickets, skeletal dysplasias, hypothyroidism, mucopolysaccharidoses, fluorosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hand X-ray: metaphyseal irregularities, growth-plate sclerosis, epiphyseal deformity.</li><li>Urinary iodine, TSH/T4; serum selenium where available; ESR/CRP normal (vs JIA).</li></ul>
` },

{ id: "staging", title: "Screening checklist", html: `
<p>Tick findings: the tool assesses likelihood and prevention steps.</p>
<div class="calc" data-calc="kbdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Selenium and iodine supplementation in endemic areas (school-based or salt).${r(1)}</li><li>Diet diversification; dry storage of grain; avoid mouldy barley; safe water.</li><li>Physiotherapy, analgesia (paracetamol, NSAIDs short-term), orthopaedic surgery for deformity in adults.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")} short courses; selenium and iodine supplements (plain text; public health programmes).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>School-age children in endemic areas: annual screening.</li><li>Adults: secondary osteoarthritis, disability support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child from high valley with thick fingers, normal CRP", "Hand X-ray, iodine/TSH, report"],["Family relies on stored barley only", "Diet diversity, dry storage advice"],["Adult with severe knee deformity", "Orthopaedic referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Short stature, deformity, early osteoarthritis, disability, poverty.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth monitoring; public health surveillance in suspected areas.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with enlarged stiff joints", [F.s("Inflammation markers, X-ray, iodine/TSH"), F.a, F.d("Endemic area, normal CRP, metaphyseal change?"), F.b([["Yes", F.e("KBD: Se/iodine, diet, physio; report")], ["No", F.e("Consider JIA, rickets, dysplasia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as JIA and giving steroids", "Harm, no benefit", "Check CRP, X-ray, geography"],["Ignoring community", "More cases", "Public health action"],["Supplementing without iodised salt check", "Missed iodine deficiency", "Check salt iodisation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two micronutrients linked to KBD?", "Selenium and iodine.")}
${qa("Intern/MO", "Typical age of onset?", "Childhood (about 3–15 years).")}
${qa("Specialist", "Environmental toxin implicated?", "Mycotoxins (T-2) in mouldy stored grain.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Liu H, et al. Effects of selenium and iodine on Kashin-Beck disease: updated review. Front Nutr 2024 (PMC11096467) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11096467/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Moreno-Reyes R, et al. KBD and iodine/selenium status in Tibet. 1998 (PubMed 9770558) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/9770558/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Suetens C, et al. Kashin-Beck disease in Tibet. Int Orthop 2001 (via search summary). <a href="https://orbi.uliege.be/bitstream/2268/217846/1/Suetens_C_2001_Intorthopedics_25_180.pdf" target="_blank" rel="noopener">ORBi</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Aetiology, Tibet data, supplementation", "<span class='warn'>Search summary</span>", "Front Nutr/PubMed"],["X-ray features, management detail", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "kbdcheck"]], "qc")}
` }
]
});
