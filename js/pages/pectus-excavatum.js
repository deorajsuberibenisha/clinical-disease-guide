/* Pectus excavatum and pectus carinatum (chest wall deformities) — NEW (batch N-271, 22 Dec 2026). Related: marfan-ehlers-danlos, scoliosis, mitral-valve-prolapse, tall-stature, chest-wall-pain, adolescent-health, osteogenesis-imperfecta, cardiac-stress-testing, spirometry-interpretation, body-dysmorphic-disorder. Sources: no search run for this topic this batch — content recalled from APSA (American Pediatric Surgical Association) pectus excavatum and carinatum guidance (2012/2016), Kelly RE, et al. multicentre study of pectus excavatum (2010), Haller index (Haller 1987), Nuss procedure literature, Chest Wall International Group consensus, marked. Calculator: pectuscalc. */
registerPage({
id: "pectus-excavatum",
title: "Pectus excavatum and pectus carinatum (chest wall deformities)",
subtitle: "Pectus excavatum (\"funnel chest\"): a depression of the sternum and lower costal cartilages. The commonest chest wall deformity (about 1 in 300–1000), three to five times more common in males. It often becomes more prominent during the adolescent growth spurt. Pectus carinatum (\"pigeon chest\"): sternal protrusion; less common; also worsens in adolescence. Associations: Marfan syndrome, Ehlers–Danlos and other connective tissue disorders, scoliosis, Noonan syndrome, Poland syndrome, mitral valve prolapse, family history. Symptoms: often cosmetic and psychosocial (body image, avoiding swimming or sport, low self-esteem), but some have exercise intolerance, breathlessness, chest pain or palpitations. Severe excavatum can compress the right heart and reduce stroke volume during exercise, with a mild restrictive lung defect. Assessment: Examination: depth, symmetry, flexibility, posture, scoliosis; screen for Marfan features (tall stature, arm span, lens dislocation, high-arched palate, joint laxity, aortic root); Severity: Haller index on CT or MRI (transverse diameter / anteroposterior distance; over 3.25 is significant), or correction index; ECG and echo (cardiac compression, MVP, aortic root in suspected Marfan); spirometry and possibly cardiopulmonary exercise testing if symptomatic; Management: Mild or asymptomatic: reassurance, posture and exercise (chest expansion, breathing exercises, swimming), psychological support; Pectus carinatum: dynamic compression bracing (best results in flexible chests during growth, worn many hours a day for months) is first line; surgery (modified Ravitch) is rarely needed; Pectus excavatum: vacuum bell therapy (suction cup) for mild to moderate cases in some centres; Surgery for significant excavatum (Haller index over 3.25 plus symptoms, cardiac or lung compression, progression, or significant psychological impact): minimally invasive repair (Nuss procedure: curved steel bars placed under the sternum for 2–3 years; best age about 12–18 years) or open modified Ravitch. Expect significant postoperative pain (cryoablation of intercostal nerves, epidural); bar displacement, pneumothorax, infection, and rarely cardiac injury;",
age: "Children and adolescents (also adults)", specs: ["paeds","surg","ortho"],
keywords: ["pectus excavatum","funnel chest","pectus carinatum","pigeon chest","chest wall deformity adolescents","Haller index","Nuss procedure","Ravitch procedure","dynamic compression brace pectus","vacuum bell therapy","pectus Marfan syndrome","pectus exercise intolerance cardiac compression"],
related: ["marfan-ehlers-danlos","scoliosis","mitral-valve-prolapse","tall-stature","chest-wall-pain","adolescent-health","osteogenesis-imperfecta","cardiac-stress-testing","spirometry-interpretation","body-dysmorphic-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pectus excavatum (sunken sternum) and carinatum (protruding) worsen in adolescence; screen for Marfan/connective tissue disease and scoliosis; assess with Haller index (&gt; 3.25 significant), echo and lung function if symptomatic; carinatum → bracing during growth; excavatum → reassurance/exercise or vacuum bell for mild, Nuss or Ravitch surgery for significant physiological or psychological impact.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Excavatum.</p></div>
<div><h4>Screen</h4><p>Marfan.</p></div>
<div><h4>Severity</h4><p>Haller &gt; 3.25.</p></div>
<div><h4>Carinatum</h4><p>Brace.</p></div>
<div><h4>Excavatum</h4><p>Nuss.</p></div>
<div><h4>Mind</h4><p>Body image.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chest wall deformity surgery is not routinely available in Bhutan; refer significant cases abroad through the referral system, offer bracing information for carinatum, and check for Marfan features (echo) in tall adolescents with pectus ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often cosmetic, sometimes physiological ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal costal cartilage growth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for surgery; role of exercise testing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Visible deformity, exercise intolerance, chest pain, psychosocial impact.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Poland syndrome, rickets (rachitic rosary), chest wall tumours.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT/MRI Haller index, echo, ECG, spirometry, CPET.</li></ul>
` },

{ id: "staging", title: "Pectus assessment tool", html: `
<p>Enter Haller index and features: the tool suggests management.</p>
<div class="calc" data-calc="pectuscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative, bracing, vacuum bell, surgery.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Perioperative analgesia (epidural, cryoablation, ${dr("paracetamol")}, ${dr("ibuprofen")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Marfan: aortic root surveillance, repair timing with cardiology.</li><li>Adults: Nuss possible but more pain/complications.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old boy, avoids swimming, Haller 3.8, breathless", "Echo/PFT, refer for Nuss"],["12-year-old with flexible carinatum", "Dynamic compression brace"],["Tall teen, pectus, lens issues", "Marfan workup — echo, ophthalmology, genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Psychosocial distress; surgical complications (bar displacement, pneumothorax).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Through growth spurt; post-Nuss bar removal at 2–3 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest wall deformity", [F.s("Excavatum or carinatum?"), F.a, F.d("Carinatum?"), F.b([["Yes", F.e("Bracing (flexible, growing)")], ["No", F.e("Haller, echo, PFT → conservative or Nuss")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing as cosmetic", "Missed psychological/physiological impact", "Ask about function and mood"],["Missing Marfan", "Aortic risk", "Screen features, echo"],["Bracing after growth ends", "Less effective", "Start in adolescence"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Funnel chest name?", "Pectus excavatum.")}
${qa("Intern/MO", "Significant Haller index?", "&gt; 3.25.")}
${qa("Specialist", "Minimally invasive repair?", "Nuss procedure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">APSA. Pectus excavatum guidance (recalled, not searched). <a href="https://eapsa.org/" target="_blank" rel="noopener">APSA</a></li>
<li id="ref-2">Kelly RE, et al. Prospective multicenter study of surgical correction of pectus excavatum (2010) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/20223322/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Haller JA, et al. Use of CT to predict severity of pectus excavatum (1987) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/3668964/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Assessment, bracing, surgery", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pectuscalc"]], "qc")}
` }
]
});
