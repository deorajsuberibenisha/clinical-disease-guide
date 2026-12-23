/* Acromioclavicular (AC) joint injuries — NEW (batch N-212, 22 Dec 2026). Related: clavicle-fractures, shoulder-adult, shoulder-dislocation, rotator-cuff-disorders, humerus-fractures-adult, fracture-adult, sports-concussion, fracture-rehab, oa-adult, exercise-prescription. Sources (search summaries): AC joint reviews and meta-analyses (PMC10097529; PubMed 17179783 2007 systematic review; Smith et al. meta-analysis PMC3052422; Rockwood III–V meta-analysis PMC11785354 (Cureus 2024); 2023 multicentre RCT PMC10467399; Korsten review PMC3971277; AAFP 2021 Cochrane summary; PMC6788812; J Orthop Traumatol s10195-011-0127-1): Cochrane — low-quality consistent evidence of earlier recovery with conservative treatment; surgery better cosmesis but more time off work; no conclusive evidence for type III; young active may slightly benefit from surgery; 2024 meta-analysis of III–V favours operative; long-term RCT no difference at 18–20 years supports non-operative for type III; ISAKOS IIIA/IIIB subdivision. Rockwood types, mechanism, imaging, types IV–VI surgery, osteolysis recalled, marked. Calculator: accalc. */
registerPage({
id: "acromioclavicular-joint-injury",
title: "Acromioclavicular (AC) joint injuries",
subtitle: "Acromioclavicular joint injuries result from a fall onto the point of the shoulder with the arm adducted (sport, cycling, motorbike), usually in young men. Rockwood classification: Type I: sprain, normal X-ray; Type II: AC ligament tear, slight elevation; Type III: AC and coracoclavicular (CC) ligament tear, 25–100% displacement (ISAKOS suggests subdividing into IIIA stable and IIIB unstable); Type IV: posterior displacement through trapezius; Type V: 100–300% displacement; Type VI: inferior; Features: pain and a step deformity at the AC joint; the cross-body adduction test is positive. X-ray: AC joint view (Zanca) with comparison; weight-bearing views are no longer needed. Management: types I–II get a sling for comfort, analgesia, early range of motion and return to sport in 2–6 weeks. Type III is debated: a Cochrane review found earlier recovery with conservative treatment and no clear long-term benefit from surgery. Surgery gives a better cosmetic result but more time off work and implant complications, so manage most type III non-operatively first and consider surgery for overhead athletes, heavy labourers or persistent symptoms. Types IV–VI usually need surgical reconstruction. Chronic AC pain may follow, from osteoarthritis or distal clavicle osteolysis (weightlifters).",
age: "Young adults", specs: ["ortho","emerg"],
keywords: ["acromioclavicular joint injury","AC joint dislocation","AC separation","Rockwood classification","shoulder separation","type III AC injury","coracoclavicular ligament","step deformity shoulder","cross-body adduction test","Zanca view","distal clavicle osteolysis","AC joint arthritis"],
related: ["clavicle-fractures","shoulder-adult","shoulder-dislocation","rotator-cuff-disorders","humerus-fractures-adult","fracture-adult","sports-concussion","fracture-rehab","oa-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Type III: conservative care gives earlier recovery; surgery improves cosmesis but more time off work — individualise (athletes/labourers);${r(1,2)} types IV–VI usually surgery.</p>
<div class="glance">
<div><h4>Mechanism</h4><p>Fall on shoulder.</p></div>
<div><h4>Sign</h4><p>Step deformity.</p></div>
<div><h4>I–II</h4><p>Sling, early ROM.</p></div>
<div><h4>III</h4><p>Mostly non-op.</p></div>
<div><h4>IV–VI</h4><p>Surgery.</p></div>
<div><h4>Late</h4><p>AC arthritis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Archery, football and motorbike falls are common causes; most can be managed with a sling and physiotherapy at district level; refer types IV–VI ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Around half of shoulder girdle injuries in contact sports involve the AC joint ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acromion driven inferiorly; AC then CC ligaments tear sequentially; deltotrapezial fascia in higher grades.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Type III surgery vs conservative.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>AC tenderness, swelling, prominent clavicle, pain on cross-body adduction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Clavicle fracture, shoulder dislocation, rotator cuff injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray with Zanca view; compare sides (CC distance).</li><li>Axillary view for type IV.</li></ul>
` },

{ id: "staging", title: "AC tool", html: `
<p>Enter CC distance: the tool estimates grade and plan.</p>
<div class="calc" data-calc="accalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>I–II: sling 1–2 weeks, analgesia, physio.</li><li>III: initial non-operative; surgery if persistent pain/instability or high demand.${r(1,2)}</li><li>IV–VI: surgical reconstruction.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Overhead athletes: consider early surgical opinion for type III.</li><li>Weightlifters: distal clavicle osteolysis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Type III in labourer, pain at 3 months", "Surgical referral"],["Clavicle posterior on axillary view", "Type IV — surgery"],["Skin tenting", "Urgent orthopaedics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, AC arthritis, cosmetic deformity, scapular dyskinesis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physio review 2–6 weeks; return to sport when pain-free full ROM.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("AC joint injury", [F.s("X-ray grade"), F.a, F.d("Grade?"), F.b([["I–III", F.e("Sling, physio")], ["IV–VI", F.e("Surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing type IV", "Persistent pain", "Axillary view"],["Long immobilisation", "Stiffness", "Early ROM"],["Routine surgery for type III", "Complications", "Individualise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mechanism?", "Fall onto point of shoulder.")}
${qa("Intern/MO", "Type III ligaments torn?", "AC and CC.")}
${qa("Specialist", "Cochrane finding for type III?", "Earlier recovery with conservative care.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP. AC joint dislocation: surgical vs conservative (Cochrane summary 2021) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2021/0700/p28.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Smith TO, et al. Operative vs non-operative grade III AC separation meta-analysis (PMC3052422) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3052422/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Operative vs non-operative high-grade AC injuries meta-analysis (PMC11785354) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11785354/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Type III evidence, IIIA/IIIB", "<span class='warn'>Search summary</span>", "Cochrane/meta-analyses"],["Rockwood types, imaging, IV–VI surgery", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "accalc"]], "qc")}
` }
]
});
