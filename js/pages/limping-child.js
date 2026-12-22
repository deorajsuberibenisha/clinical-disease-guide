/* The limping child — NEW (batch N-145, 22 Dec 2026). Related: hip-child, bonejoint-child, jia-child, leg-pain-child, fractures-child, child-abuse, bone-tumours, leukaemia-lymphoma, reactive-arthritis. Sources (search summaries): AAFP Evaluating the child with a limp (2023) and systematic approach (2015): Kocher criteria (fever, non-weight-bearing, ESR &gt; 40, WBC &gt; 12); CRP &gt; 20 mg/L adds; transient synovitis ~80–85% of atraumatic limp; age groups (1–3 septic hip, DDH, toddler's fracture; 4–10 Perthes, transient synovitis; 11–16 SCFE); Perthes 5× boys, weeks–months; suspected SCFE immediate referral; limp &gt; 6 weeks chronic. RCH Melbourne Child with limp: fever &gt; 38.5 °C; normal X-ray does not exclude septic arthritis; urgent ultrasound-guided aspiration; orthopaedic consult if &gt; 7 days or cannot weight-bear after analgesia; trauma, septic arthritis or NAI to ED. Kocher probabilities recalled from the 1999 paper, marked. Calculator: kocher. */
registerPage({
id: "limping-child",
title: "The limping child",
subtitle: "A child who limps or will not walk needs septic arthritis, osteomyelitis, fracture (including abuse) and malignancy excluded. Age guides the likely cause: toddler's fracture and septic hip in under-3s, transient synovitis and Perthes at 4–10, slipped upper femoral epiphysis in adolescents. Kocher criteria help separate septic arthritis from transient synovitis.",
age: "Children 1–16 years", specs: ["paeds","ortho","emerg"],
keywords: ["limping child","limp","child not weight bearing","transient synovitis","irritable hip","septic arthritis hip","Kocher criteria","Perthes","SUFE","SCFE","toddler's fracture"],
related:["hip-child","bonejoint-child","jia-child","leg-pain-child","fractures-child","child-abuse","bone-tumours","leukaemia-lymphoma","reactive-arthritis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Transient synovitis causes most atraumatic limps (~80–85%),${r(1)} but septic arthritis must be excluded: <b>fever, non-weight-bearing, ESR &gt; 40, WBC &gt; 12</b> (Kocher); CRP &gt; 20 adds risk.${r(1,2)}</p>
<div class="glance">
<div><h4>1–3 y</h4><p>Septic hip, fracture, DDH.</p></div>
<div><h4>4–10 y</h4><p>Synovitis, Perthes.</p></div>
<div><h4>11–16 y</h4><p>SUFE.</p></div>
<div><h4>Kocher</h4><p>4 criteria.</p></div>
<div><h4>Aspirate</h4><p>If septic.</p></div>
<div><h4>Red flags</h4><p>Night pain, pallor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ultrasound and X-ray are available at district hospitals; ultrasound-guided hip aspiration and paediatric orthopaedics at JDWNRH and regional referral hospitals ${LB.loc()}. Consider tuberculosis of the hip or spine in a child with a chronic limp ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes by age", html: `
${tbl(["Age", "Common", "Do not miss"], [["1–3 years", "Toddler's fracture, transient synovitis", "Septic arthritis, DDH, abuse"],["4–10 years", "Transient synovitis, Perthes", "Septic arthritis, osteomyelitis, leukaemia"],["11–16 years", "Overuse, sports injury", "SUFE, bone tumour"],["Any age", "Trauma, reactive arthritis", "Malignancy, JIA, TB, referred pain (appendicitis, testicular torsion)"]])}
<p>Age grouping from AAFP review.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Pain (joint, bone, soft tissue), weakness or structural problem changes gait; children may point to the knee when the hip is the source.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fever threshold: Kocher used &gt; 38.5 °C (RCH);${r(2)} some versions use any fever. Kocher criteria perform less well in validation cohorts than in the original study ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Onset, trauma, fever, night pain, weight loss, recent viral illness, duration (&gt; 6 weeks = chronic).${r(1)}</li><li>Examine gait, all joints, spine, abdomen, testes; hip rotation (internal rotation lost in SUFE/Perthes); skin for bruising/petechiae.</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Red flag", "Consider"], [["Fever, cannot bear weight, very painful movement", "Septic arthritis/osteomyelitis"],["Night pain, pallor, bruising, weight loss", "Leukaemia, bone tumour"],["Inconsistent history, multiple bruises", "Non-accidental injury"],["Adolescent, obese, knee pain, out-turned leg", "SUFE"],["Under 3, fever", "Septic hip"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ESR, CRP, blood culture if febrile.</li><li>X-ray: AP pelvis and frog-leg lateral of <b>both hips</b> (SUFE, Perthes); tibia for toddler's fracture.</li><li>Ultrasound for hip effusion; urgent ultrasound-guided aspiration if septic suspected.${r(2)} Normal X-ray does not exclude septic arthritis.${r(2)}</li><li>MRI for osteomyelitis/occult problems.</li></ul>
` },

{ id: "staging", title: "Kocher criteria tool", html: `
<p>Enter findings: the tool counts Kocher criteria and gives the probability band (recalled from Kocher 1999) and next step.</p>
<div class="calc" data-calc="kocher"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Septic arthritis: urgent aspiration/washout, IV antibiotics after cultures (see bonejoint-child).</li><li>Transient synovitis: NSAID, rest, review in 24–48 h; settles in 1–2 weeks ${LB.exp()}.</li><li>SUFE: non-weight-bearing, immediate orthopaedic referral for pinning.${r(1)}</li><li>Perthes: orthopaedic follow-up, activity modification.</li><li>Toddler's fracture: below-knee cast or boot for comfort ${LB.exp()}.</li><li>Orthopaedic consultation if &gt; 7 days or still not weight-bearing after analgesia.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ibuprofen")} and ${dr("paracetamol")} for transient synovitis; septic arthritis — ${dr("cefazolin")} or ${dr("cloxacillin")} (± ${dr("ceftriaxone")} under 4 years for Kingella) per local protocol ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Under 3 years: harder to examine; lower threshold for bloods and aspiration.</li><li>Sickle cell disease: osteomyelitis (Salmonella) and crises.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["5 y, limp after a cold, afebrile, walks, normal bloods", "Transient synovitis — NSAID, review 48 h"],["2 y, fever 39 °C, will not stand, CRP 80", "Septic hip until proven otherwise — ultrasound, aspirate"],["13 y, obese, knee pain 3 weeks, limps", "X-ray both hips (frog-leg) — SUFE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Destroyed joint from delayed septic arthritis, avascular necrosis (SUFE, Perthes), missed malignancy or abuse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Transient synovitis: review if not better in 1 week or fever develops; limp &gt; 6 weeks — investigate for chronic causes.${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with a limp", [F.s("History, examine all joints, spine, abdomen"), F.a, F.d("Fever / non-weight-bearing / red flags?"), F.b([["Yes", F.e("Bloods, X-ray, ultrasound; Kocher ≥ 2 → aspirate")], ["No", F.e("Likely transient synovitis or minor injury — NSAID, review 48 h; X-ray both hips if adolescent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Examining only the knee", "Missed SUFE", "Examine and X-ray hips"],["Calling fever + limp 'synovitis'", "Joint destruction", "Kocher, aspiration"],["Ignoring night pain", "Missed tumour/leukaemia", "FBC, film, X-ray"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "List the Kocher criteria.", "Fever, non-weight-bearing, ESR &gt; 40 mm/h, WBC &gt; 12 × 10⁹/L.")}
${qa("Intern/MO", "Which X-ray views for suspected SUFE?", "AP pelvis and frog-leg lateral of both hips.")}
${qa("Specialist", "Commonest cause of atraumatic limp?", "Transient synovitis (~80–85%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Evaluating the child with a limp. Am Fam Physician 2023 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2023/0500/evaluating-child-with-limp.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Royal Children's Hospital Melbourne. Clinical practice guideline: Child with limp (via search summary). <a href="https://rch.org.au/clinicalguide/guideline_index/Child_with_limp" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-3">A systematic approach to the evaluation of a limping child. Am Fam Physician 2015 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2015/1115/p908.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP/RCH", "<span class='warn'>Search summary</span>", "Criteria, ages"],["Kocher probabilities", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "kocher"]], "qc")}
` }
]
});
