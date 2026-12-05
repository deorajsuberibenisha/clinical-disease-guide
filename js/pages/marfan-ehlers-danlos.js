/* Heritable connective tissue disorders — Marfan syndrome and Ehlers-Danlos syndromes (incl. joint hypermobility screening) — children and adults.
   NEW page (batch N-45, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Marfan Syndrome (Meidan, Oct 2025, updated Nov 2026: autosomal dominant,
   highly penetrant FBN1 (fibrillin-1); ~25% de novo; prevalence ~1.5–6.8/100 000; neonatal Marfan (< 1 y) severe valve disease, heart
   failure, poor prognosis; aortic root dilation from the sinuses, sometimes before age 10, aortic regurgitation, dissection (main killer);
   mitral valve prolapse/regurgitation; endocarditis; tall, arm span > height, arachnodactyly, thumb sign, pectus carinatum/excavatum,
   joint laxity, reduced elbow extension, genu recurvatum, pes planus, hindfoot valgus, kyphoscoliosis, hernias, sparse fat; facial —
   dolichocephaly, enophthalmos, down-slanting fissures, retrognathia, malar hypoplasia; high palate; striae; ectopia lentis (upward),
   iridodonesis, high myopia, retinal detachment; cystic lung disease, pneumothorax; dural ectasia; revised Ghent diagnosis — aortic root
   dilation + FBN1 / ectopia lentis / systemic score ≥ 7; FBN1 + ectopia lentis; family history + ectopia lentis / root dilation / systemic
   score; aortic Z ≥ 2 (no family history; with family history ≥ 2 if > 20 y, ≥ 3 if younger); systemic score table (wrist AND thumb 3,
   either 1; pectus carinatum 2; excavatum/asymmetry 1; hindfoot valgus 2; pes planus 1; pneumothorax 2; dural ectasia 2; protrusio acetabuli
   2; scoliosis (Cobb ≥ 20°)/thoracolumbar kyphosis 1; reduced elbow extension 1; 3 of 5 facial features 1; striae 1; myopia > 3 D 1; MVP 1;
   reduced upper/lower segment + increased arm span/height 1; ≥ 7 positive); FBN1 found in 95% of children; DDx Loeys-Dietz, vascular EDS,
   hereditary thoracic aortic disease, congenital contractural arachnodactyly, homocystinuria (urine homocystine); treatment — annual
   cardiovascular, musculoskeletal and eye review; beta-blocker (atenolol, propranolol) and/or ARB (losartan, irbesartan) at maximum
   tolerated dose for all adults; children when root abnormal (Z ≥ 2); prophylactic root replacement > 5.0 cm (> 4.5 cm with high-risk
   features); PEARS; valve repair; scoliosis brace, surgery at 40–50°; lensectomy; avoid peak-intensity, heavy Valsalva lifting and collision
   sports; pregnancy counselling before conception, pre-pregnancy aortic repair; delivery — 4.0–4.5 cm consider regional/assisted/caesarean,
   > 4.5 cm caesarean; life span approaching normal).
   Merck — Ehlers-Danlos Syndromes (Meidan, Oct 2025, updated Nov 2026: 14 types, 20 genes (2017 classification); hypermobile, classical
   and vascular commonest; hypermobile has no known gene; classical — fragile velvety skin, atrophic scars, hypermobility (COL5A1/2);
   vascular — arterial/bowel/uterine rupture, bruising, pneumothorax (COL3A1); hyperextensible skin returns when released, papyraceous
   scars, molluscoid pseudotumours; dislocations, kyphoscoliosis, clubfoot, flat feet, DDH; hypermobile type with POTS and gut–brain
   disorders; gaping wounds with little bleeding, sutures tear; fragile sclera/cornea; hernias, diverticula, GI rupture; MVP, aortic
   dissection; pregnancy — prematurity, cervical incompetence, uterine rupture, bleeding; 5-question hypermobility screen (≥ 2 yes);
   Beighton score ≥ 6 prepubertal, ≥ 5 postpubertal to 50 y, ≥ 4 > 50 y; skin hyperextensible > 1.5 cm forearm/hand, > 3 cm neck/elbow/
   knee, > 1 cm palm; genetic testing for all but hypermobile; echo/vascular imaging; no specific treatment — minimise trauma, padding,
   strengthening physiotherapy, vascular surveillance, meticulous haemostasis and tension-free suturing, obstetric supervision, genetic
   counselling; life span usually normal (2% vascular deaths in non-vascular types); vascular type 5-year survival 72%, life expectancy ~50).
   Bhutan STG 2024: no Marfan/EDS section (grep 5 Dec 2026). NEML 2025: losartan 25/50 mg, propranolol 40 mg, bisoprolol 5 mg,
   metoprolol succinate; no atenolol or irbesartan. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "marfan-ehlers-danlos",
title: "Marfan Syndrome and Ehlers-Danlos Syndromes",
subtitle: "The tall, long-fingered teenager with a dislocated lens, or the young adult with stretchy skin, wide scars and joints that keep slipping out — screen the aorta and valves, protect against dissection and rupture, and counsel the family",
age: "Child + adult", specs: ["cardio", "paeds", "ortho", "eye", "rheum", "obg"],
keywords: ["Marfan syndrome", "FBN1", "fibrillin", "aortic root dilation", "aortic dissection young", "ectopia lentis", "dislocated lens", "arachnodactyly", "thumb sign", "wrist sign", "Ghent criteria", "systemic score", "pectus excavatum", "Ehlers-Danlos syndrome", "EDS", "hypermobile EDS", "vascular EDS", "classical EDS", "joint hypermobility", "Beighton score", "hyperextensible skin", "papyraceous scars", "Loeys-Dietz", "homocystinuria", "losartan Marfan", "beta-blocker aorta"],
related: ["aortic-aneurysm-dissection", "valvular-heart-disease", "pneumothorax-adult", "pneumothorax-child", "scoliosis", "refractive-error", "cataract", "hernia-adult", "syncope-adult", "mastocytosis", "osteogenesis-imperfecta", "antenatal-care"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Marfan</h4><p>Tall, arm span &gt; height, long fingers (thumb/wrist sign), chest deformity, scoliosis, flat feet, high myopia/<b>lens dislocation</b>, mitral prolapse, <b>aortic root dilation</b> ${r(1)}.</p></div>
<div><h4>EDS</h4><p>Hypermobile joints with dislocations, soft stretchy skin, wide thin scars, easy bruising; <b>vascular type</b>: arterial, bowel or uterine rupture ${r(2)}.</p></div>
<div><h4>Assess</h4><p>Echo (aortic root Z-score, valves); eye exam; Ghent systemic score (≥ 7); Beighton score; genetic testing (FBN1; EDS genes except hypermobile type) ${r(1)} ${r(2)}.</p></div>
<div><h4>Protect</h4><p>Marfan: beta-blocker and/or losartan; root surgery at &gt; 5.0 cm (&gt; 4.5 high-risk); avoid heavy lifting/contact sport; pre-pregnancy planning. EDS: physio, minimise trauma, careful surgery ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on Marfan or EDS ${r(3)}. NEML 2025 lists ${dr("losartan")} 25/50 mg, ${dr("propranolol")} 40 mg and bisoprolol; atenolol and irbesartan are not listed ${r(4)} ${LB.loc()}. Echocardiography is at referral hospitals ${LB.exp("BHUTAN ECHO ACCESS")}; genetic testing and aortic surgery require referral abroad ${LB.exp("BHUTAN CARDIAC SURGERY REFERRAL")}. A tall young person with sudden tearing chest or back pain must be treated as aortic dissection until proven otherwise ${P("aortic-aneurysm-dissection", "Aortic dissection")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Condition", "Gene / inheritance", "Key risks"], [
["Marfan syndrome", "FBN1, autosomal dominant; ~25% new mutations; ~1.5–6.8/100 000", "Aortic root dilation and dissection, lens dislocation, scoliosis, pneumothorax " + r(1)],
["Neonatal Marfan", "Specific FBN1 variants", "Severe valve disease and heart failure in infancy; poor prognosis " + r(1)],
["Hypermobile EDS", "No known gene", "Joint instability, chronic pain, POTS, gut symptoms " + r(2)],
["Classical EDS", "COL5A1/COL5A2 (COL1A1)", "Fragile velvety skin, atrophic scars, hypermobility " + r(2)],
["Vascular EDS", "COL3A1 (COL1A1)", "Arterial, bowel and uterine rupture, bruising, pneumothorax; life expectancy ~50 y " + r(2)],
["Other EDS types (11 more)", "Various genes", "Kyphoscoliotic, arthrochalasia (bilateral hip dislocation), periodontal, brittle cornea, etc. " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p><b>Marfan:</b> fibrillin-1 forms microfibrils that anchor cells to the extracellular matrix. Faulty fibrillin weakens the aortic media where haemodynamic stress is greatest — the aortic root dilates progressively, sometimes before age 10, and may dissect. The same defect loosens the lens zonules, valves and ligaments ${r(1)}.</p>
<p><b>EDS:</b> variants in fibrillar collagens (types I, III, V), collagen-processing enzymes, glycosaminoglycan synthesis or complement genes make skin, joints, vessels and hollow organs fragile ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Beta-blocker vs ARB in Marfan", "Either or both at maximum tolerated dose for all adults " + r(1)],
["Children with Marfan", "Start monotherapy once aortic root is abnormal (Z ≥ 2) " + r(1)],
["Surgery threshold", "Adults > 5.0 cm, > 4.5 cm with high-risk features; children individualised " + r(1)],
["Vascular surveillance in EDS", "Important in vascular-risk types; no standard protocol " + r(2)],
["Hypermobility in general population", "Common — hypermobility alone is not EDS " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Marfan</h4>
<ul>
<li><b>Heart/aorta:</b> aortic root dilation, aortic regurgitation (early diastolic murmur), dissection; mitral prolapse (mid-systolic click), regurgitation; endocarditis ${r(1)}.</li>
<li><b>Skeleton:</b> tall for family, arm span &gt; height, arachnodactyly, thumb sign, pectus carinatum/excavatum, joint laxity, reduced elbow extension, genu recurvatum, flat feet, hindfoot valgus, kyphoscoliosis, hernias ${r(1)} ${P("scoliosis", "Scoliosis")}.</li>
<li><b>Face:</b> long narrow head, deep-set eyes, down-slanting eyes, small jaw, flat cheekbones, high-arched palate ${r(1)}.</li>
<li><b>Eye:</b> ectopia lentis (usually upward), trembling iris, high myopia, retinal detachment ${r(1)} ${P("refractive-error", "Refractive error")}.</li>
<li><b>Lung:</b> cystic disease, recurrent spontaneous pneumothorax ${r(1)} ${P("pneumothorax-adult", "Pneumothorax")}.</li>
<li><b>Spine:</b> dural ectasia — headache, back pain, bladder/bowel weakness ${r(1)}.</li>
<li>Skin striae ${r(1)}.</li>
</ul>
<h4>Ehlers-Danlos</h4>
<ul>
<li><b>Joints:</b> hypermobility, sprains, recurrent dislocation, effusions; clubfoot, flat feet, hip dysplasia, kyphoscoliosis ${r(2)}.</li>
<li><b>Skin:</b> soft, stretches several cm and springs back; wide thin (papyraceous) scars over knees, elbows, shins; molluscoid pseudotumours; gaping wounds with little bleeding ${r(2)}.</li>
<li><b>Vessels and organs:</b> easy bruising; arterial rupture, aortic dissection, MVP; hernias, diverticula, bowel perforation; pneumothorax ${r(2)}.</li>
<li><b>Hypermobile type:</b> chronic pain, POTS, functional gut disorders ${r(2)} ${P("syncope-adult", "Syncope/POTS")}.</li>
<li>Eye: fragile sclera and cornea ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Loeys-Dietz syndrome", "Aortic aneurysm with other features; genetic testing " + r(1)],
["Vascular EDS", "Bruising, arterial/bowel/uterine rupture " + r(1) + " " + r(2)],
["Hereditary thoracic aortic disease", "Aortic disease without systemic features " + r(1)],
["Homocystinuria", "Marfan-like habitus; homocystine in urine " + r(1)],
["Congenital contractural arachnodactyly", "Contractures " + r(1)],
["Cutis laxa", "Loose skin that does not spring back " + r(2) + " " + LB.exp("CUTIS LAXA VS EDS")],
["Benign joint hypermobility", "Common; no skin fragility or other criteria " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Echocardiography</b> (or cardiac MRI): aortic root diameter indexed to body size (Z-score), valves ${r(1)} ${r(2)}.</li>
<li><b>Slit-lamp eye examination</b> for ectopia lentis; refraction for myopia ${r(1)}.</li>
<li>Spinal and pelvic X-rays (scoliosis, protrusio acetabuli); lumbar MRI for dural ectasia ${r(1)}.</li>
<li><b>Genetic testing</b>: FBN1 (positive in 95% of children with Marfan); EDS gene panels for all types except hypermobile ${r(1)} ${r(2)}.</li>
<li>Urine homocystine if Marfan-like ${r(1)}.</li>
<li>Vascular imaging in vascular-type EDS ${r(2)}.</li>
</ul>
<h4>Revised Ghent diagnosis of Marfan (any one)</h4>
<ul>
<li>Aortic root dilation (Z ≥ 2) <b>plus</b> FBN1 variant, ectopia lentis, or systemic score ≥ 7 ${r(1)}.</li>
<li>FBN1 variant <b>plus</b> ectopia lentis ${r(1)}.</li>
<li>Family history of Marfan <b>plus</b> ectopia lentis, aortic root dilation (Z ≥ 2 if &gt; 20 y, ≥ 3 if younger), or systemic score ≥ 7 ${r(1)}.</li>
</ul>
<h4>EDS screening</h4>
<ul>
<li>Five hypermobility questions — ≥ 2 "yes" strongly suggests hypermobility ${r(2)}.</li>
<li>Beighton score positive: ≥ 6 prepubertal, ≥ 5 postpubertal to 50 y, ≥ 4 over 50 ${r(2)}.</li>
<li>Skin hyperextensible if stretches &gt; 1.5 cm (forearm, back of hand), &gt; 3 cm (neck, elbow, knee), &gt; 1 cm (palm) ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Ghent systemic score and Beighton score", html: `<div class="calc" data-calc="ctdscore"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Marfan syndrome</h4>
<ul>
<li>Yearly cardiovascular, musculoskeletal and eye review ${r(1)}.</li>
<li><b>Medicines</b>: beta-blocker (e.g. ${dr("propranolol")}, atenolol) and/or ARB (${dr("losartan")}, irbesartan) at maximum tolerated dose for all adults; in children once the root is abnormal ${r(1)}.</li>
<li><b>Prophylactic aortic root replacement</b> when diameter &gt; 5.0 cm (&gt; 4.5 cm with high-risk features); PEARS external support is an option; repair severe valve regurgitation ${r(1)}.</li>
<li>Scoliosis: brace as long as possible; surgery at 40–50° ${r(1)}.</li>
<li>Eyes: glasses; lensectomy ± intraocular lens for dislocated lens; surgery for retinal detachment, glaucoma ${r(1)}.</li>
<li><b>Exercise</b>: avoid peak-intensity exertion, heavy weightlifting (Valsalva) and collision/contact sports, especially with aortic dilation; shared decisions ${r(1)}.</li>
<li>Genetic counselling ${r(1)}.</li>
</ul>
<h4>Ehlers-Danlos syndromes</h4>
<ul>
<li>No specific treatment; minimise trauma; protective clothing and padding ${r(2)}.</li>
<li>Physiotherapy with muscle strengthening to stabilise joints ${r(2)}.</li>
<li>Vascular surveillance in high-risk types ${r(2)}.</li>
<li>Surgery: meticulous haemostasis, careful tension-free suturing ${r(2)}.</li>
<li>Genetic counselling; obstetric supervision in pregnancy ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("losartan"), "Marfan — slow aortic root dilation " + r(1)],
[dr("propranolol") + " / atenolol", "Marfan — beta-blockade " + r(1)],
["Irbesartan", "Alternative ARB " + r(1)],
["Analgesia, physiotherapy", "EDS joint pain " + r(2) + " " + LB.exp("EDS PAIN MEDICINES")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy — Marfan:</b> high aortic risk; counsel before conception; consider pre-pregnancy root repair; delivery: aorta 4.0–4.5 cm consider regional anaesthesia, shortened second stage, assisted or caesarean delivery; &gt; 4.5 cm caesarean ${r(1)} ${P("antenatal-care", "Antenatal care")}.</li>
<li><b>Pregnancy — EDS:</b> preterm birth, cervical incompetence, possible uterine rupture, early membrane rupture, bleeding; fragile tissues at episiotomy/caesarean ${r(2)}.</li>
<li><b>Infants:</b> neonatal Marfan with valve disease and heart failure — in one study most died before 16 months and most survivors needed cardiac surgery ${r(1)}.</li>
<li><b>Athletes:</b> tall basketball/volleyball players with Marfan features need echo before contact or heavy-lift sport ${LB.exp("SPORTS PRE-PARTICIPATION MARFAN SCREEN")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Tall 15-year-old with lens dislocation, family history of sudden death", "Echo for aortic root, FBN1; beta-blocker/ARB if root Z ≥ 2 " + r(1)],
["Marfan patient, root 4.7 cm, wants pregnancy", "Pre-pregnancy aortic repair discussion " + r(1)],
["Young adult with bruising, thin skin, sudden abdominal pain", "Vascular EDS — arterial or bowel rupture; urgent imaging and surgery " + r(2)],
["Hypermobile teenager with fainting on standing and chronic pain", "Hypermobile EDS with POTS — physio, supportive care " + r(2)],
["Laceration in EDS gaping, sutures tearing", "Careful layered tension-free closure " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Marfan: aortic dissection (main cause of death), valve regurgitation, endocarditis, lens dislocation, retinal detachment, pneumothorax; with modern care life expectancy approaches normal but quality of life is reduced ${r(1)}.</li>
<li>EDS: usually normal life span (2% vascular deaths in non-vascular types); vascular type 5-year survival ~72%, life expectancy ~50 years; joint problems reduce quality of life ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Marfan: yearly echo, eye and skeletal review (more often if root enlarging) ${r(1)}.</li>
<li>EDS: echo/vascular imaging per type; physio ${r(2)}.</li>
<li>Screen first-degree relatives ${r(1)} ${LB.exp("FAMILY CASCADE SCREENING")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Tall habitus, lens dislocation, hypermobility or fragile skin", [F.s("Family history · systemic score · Beighton · skin stretch"), F.a, F.s("Echo (aortic root Z, valves) · slit lamp · genetics"), F.a, F.d("Which picture?"), F.a, F.b([["Marfan (Ghent met)", F.s("Beta-blocker/ARB · yearly echo · surgery > 5.0 cm · sport + pregnancy advice")], ["EDS", F.s("Type by genes/criteria · physio · vascular surveillance if vascular type")]]), F.a, F.e("Genetic counselling; screen relatives")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling every hypermobile person EDS", "Over-diagnosis", "Hypermobility is common; use criteria " + r(2)],
["Not imaging the aorta in a tall teen with lens dislocation", "Missed root dilation", "Echo + Z-score " + r(1)],
["Chest pain in Marfan treated as musculoskeletal", "Missed dissection", "Urgent imaging " + r(1)],
["Routine surgery in vascular EDS without planning", "Catastrophic bleeding, tissue tearing", "Meticulous haemostasis " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main cause of death in Marfan syndrome?", "Aortic dissection from aortic root dilation.")}
${qa("Intern/MO", "Direction of lens dislocation in Marfan?", "Usually upward.")}
${qa("Registrar", "Ghent systemic score threshold?", "≥ 7 points.")}
${qa("Registrar", "Beighton cut-off for an adult aged 30?", "≥ 5.")}
${qa("Specialist", "Adult aortic root size for prophylactic surgery in Marfan?", "> 5.0 cm (> 4.5 cm with high-risk features).")}
${qa("Specialist", "Gene for vascular EDS?", "COL3A1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Marfan Syndrome. Oct 2025, updated Nov 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/connective-tissue-disorders-in-children/marfan-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Ehlers-Danlos Syndromes. Oct 2025, updated Nov 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/connective-tissue-disorders-in-children/ehlers-danlos-syndromes" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no Marfan/EDS section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck Marfan", "<span class='pass'>Read</span>", "Nov 2026 update; revised Ghent table"],
["Merck EDS", "<span class='pass'>Read</span>", "Nov 2026 update; 2017 classification, Beighton"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; losartan, propranolol listed"],
["Merck text says 'systemic score > 7' in criteria but table says ≥ 7", "<span class='warn'>Noted</span>", "Page uses ≥ 7 (revised Ghent table)"],
["Beighton item angles (> 90°, > 10°) in calculator", "<span class='warn'>Not in source</span>", "Standard Beighton definitions; Merck gives joints and cut-offs only"],
["Sports screening, family cascade", "<span class='warn'>Open</span>", "Marked for review"]
])}` }
]
});
})();
