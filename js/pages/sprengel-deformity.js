/* Sprengel deformity (congenital high scapula) — NEW (batch N-418, 22 Dec 2026). Related: klippel-feil-syndrome, scoliosis, congenital-hand-differences, poland-syndrome, plagiocephaly-torticollis, shoulder-adult, neural-tube-defects, congenital-kidney-anomalies, fractures-child, neckpain-adult. Sources (search summaries): Systematic review and meta-analysis (PMC8700527 — Green/Woodward, adverse events, Cavendish limits); PMC5822809, PMC8670538 (age and functional impairment); PMC2908338 (Woodward lowering 2.1 levels, earlier surgery); PMC3425699 (endoscopic-assisted Woodward); PMC7188265 (modified Green long-term); PMC11918566 (modified Woodward series, omovertebral bone 16–55%); PubMed 2303505; PMC3109767. Embryology, epidemiology, appearance, associations, Cavendish grades detail, Rigault grading, imaging, observation, age window, clavicle osteotomy, complications recalled, marked. Calculator: sprcalc. */
registerPage({
id: "sprengel-deformity",
title: "Sprengel deformity (congenital high scapula)",
subtitle: "Systematic review and series (via search summary): Green's and Woodward's procedures most common — both relocate the scapula more anatomically; 168 adverse events (18 major) across reviewed studies; Woodward considered most physiological (moves muscle origins down); Cavendish classification (1972) based on cosmetic deformity, not function; treatment largely based on age and functional impairment; earlier surgery optimises function (Woodward series); Woodward mean lowering 2.1 vertebral levels; endoscopic-assisted Woodward effective; modified Green — safe, reliable, good long-term cosmesis in Cavendish III–IV; omovertebral bone in 16–55%. Recalled: commonest congenital shoulder anomaly; failure of scapular descent (normally weeks 9–12); left more, girls 3:1, bilateral 10–30%; small, high, medially rotated scapula with prominent superior angle in neck; limited shoulder abduction (scapulothoracic motion), neck webbing; associations — Klippel–Feil, scoliosis, rib anomalies, spina bifida, renal anomalies; Cavendish grades 1 (very mild, level shoulders) to 4 (superior angle near occiput, webbing); Rigault radiographic grading (relation of superomedial angle to vertebrae); X-ray, CT (omovertebral bone); mild — observation and physiotherapy; surgery usually age 3–8 for cosmetic/functional grade 3–4 (brachial plexus injury risk with older children — clavicle osteotomy), excise omovertebral bone and superior angle; complications — brachial plexus palsy, keloid/widened scar, winging, recurrence.",
age: "Children (diagnosed infancy–early childhood)", specs: ["ortho","paeds"],
keywords: ["sprengel deformity","sprengel shoulder","congenital high scapula","undescended scapula","omovertebral bone","raised shoulder blade child","scapula elevation congenital","woodward procedure"],
related: ["klippel-feil-syndrome","scoliosis","congenital-hand-differences","poland-syndrome","plagiocephaly-torticollis","shoulder-adult","neural-tube-defects","congenital-kidney-anomalies","fractures-child","neckpain-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with one shoulder blade sitting higher, smaller and rotated, a fullness at the base of the neck and limited ability to lift the arm sideways has Sprengel deformity; check the neck and spine (Klippel–Feil, scoliosis) and kidneys, look for an omovertebral bone on imaging, observe mild cases with physiotherapy, and refer moderate–severe cosmetic or functional cases for surgery (Woodward or Green), ideally in early childhood (around 3–8 years).${r(1,2)}</p>
<div class="glance">
<div><h4>Scapula</h4><p>High, small.</p></div>
<div><h4>Movement</h4><p>Abduction limited.</p></div>
<div><h4>Bone</h4><p>Omovertebral.</p></div>
<div><h4>Grade</h4><p>Cavendish.</p></div>
<div><h4>Surgery</h4><p>Woodward/Green.</p></div>
<div><h4>Check</h4><p>Spine, kidneys.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with a high scapula should be seen by orthopaedics at JDWNRH; screen for Klippel–Feil and scoliosis; scapular surgery may need referral and is best done in early childhood ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but the commonest congenital shoulder anomaly (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The scapula forms in the neck and normally descends by week 12; arrested descent leaves it high, hypoplastic and sometimes tethered to the spine by fibrous or bony (omovertebral) tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best procedure and age; Cavendish ignores function.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Asymmetric shoulders, palpable superior angle in neck.</li><li>Limited abduction/flexion.</li><li>Neck webbing, short neck (Klippel–Feil).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Scoliosis", "Rib hump, spine curve"],["Brachial plexus palsy", "Weakness since birth"],["Torticollis", "SCM tightness"],["Scapular winging", "Serratus weakness"],["Klippel–Feil alone", "Cervical fusion, scapula normal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest/scapula X-ray; CT (3D) for omovertebral bone.</li><li>Cervical and whole-spine X-ray; renal ultrasound.</li></ul>
` },

{ id: "staging", title: "Sprengel tool", html: `
<p>Enter age and Cavendish grade: the tool suggests management.</p>
<div class="calc" data-calc="sprcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Grade 1–2: observation, physiotherapy.${r(1,2)}</li><li>Grade 3–4 or functional limit: Woodward or Green procedure, excise omovertebral bone.</li><li>Older children: consider clavicle osteotomy to protect brachial plexus.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Perioperative analgesia only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilateral: function more affected.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 10 with severe deformity", "Superior angle excision; plexus precautions"],["Arm weakness after surgery", "Brachial plexus injury — urgent review"],["Mild, parents want surgery", "Discuss risks vs cosmetic benefit"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Brachial plexus palsy, scar problems, winging, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly until growth complete.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High scapula in child", [F.s("X-ray/CT; spine, kidneys"), F.a, F.d("Cavendish 3–4 or function limited?"), F.b([["Yes", F.e("Surgery age 3–8")], ["No", F.e("Physio, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Klippel–Feil", "Missed instability", "Neck X-ray"],["Late surgery", "Plexus risk, less gain", "Early referral"],["Ignoring omovertebral bone", "Recurrence", "CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is Sprengel deformity?", "Congenital high scapula.")}
${qa("Intern/MO", "Bony bar to spine?", "Omovertebral bone.")}
${qa("Specialist", "Common procedures?", "Woodward and Green.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Surgical treatment of Sprengel deformity: systematic review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8700527/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Modified Woodward approach case series and review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11918566/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Procedures, outcomes, Cavendish, omovertebral rate", "<span class='warn'>Search summary</span>", "Systematic review/series"],["Epidemiology, associations, age window", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sprcalc"]], "qc")}
` }
]
});
