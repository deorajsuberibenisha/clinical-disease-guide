/* Hip pain in adults: approach — NEW (batch N-146, 22 Dec 2026). Related: oa-adult, hipfx-adult, osteonecrosis, bursitis, lbp-adult, stress-fractures, spondyloarthritis-adult, bone-tumours, lumbar-spinal-stenosis, sciatica-radiculopathy. Sources (search summaries): AAFP Hip pain in adults: evaluation and differential diagnosis (2021): lateral pain most often GTPS (gluteus medius tendinopathy/tear, bursitis, ITB) — middle-aged women, pain lying on side; FAI — young athletic, gradual, FADIR/FABER positive, history of SCFE/DDH; posterior — lumbar referred, deep gluteal syndrome, ischiofemoral impingement, hamstring tendinopathy; standing AP pelvis X-ray first; MRI for labral tear, femoral neck stress fracture, early AVN; ultrasound-guided anaesthetic injection diagnostic, steroid therapeutic. AAFP 2014 (anterior/groin pain intra-articular: OA, labral tear). Red flags recalled, marked. Calculator: hipwork. */
registerPage({
id: "hip-pain-adult-approach",
title: "Hip pain in adults: approach",
subtitle: "Where the pain is points to the cause: groin (inside the joint — osteoarthritis, labral tear, impingement, stress fracture, avascular necrosis), side (greater trochanteric pain syndrome) or buttock (referred from the lumbar spine, deep gluteal problems). Exclude fracture, infection and malignancy first.",
age: "Adults", specs: ["ortho","rehab","medicine"],
keywords: ["hip pain","groin pain","greater trochanteric pain syndrome","trochanteric bursitis","femoroacetabular impingement","labral tear","hip osteoarthritis","lateral hip pain"],
related:["oa-adult","hipfx-adult","osteonecrosis","bursitis","lbp-adult","stress-fractures","spondyloarthritis-adult","bone-tumours","lumbar-spinal-stenosis","sciatica-radiculopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Groin = intra-articular; lateral = greater trochanteric pain syndrome (commonest lateral cause); posterior = lumbar spine or deep gluteal.${r(1,2)} Standing AP pelvis X-ray first; MRI for suspected stress fracture, labral tear or early AVN.${r(1)}</p>
<div class="glance">
<div><h4>Groin</h4><p>Joint.</p></div>
<div><h4>Lateral</h4><p>GTPS.</p></div>
<div><h4>Buttock</h4><p>Spine.</p></div>
<div><h4>X-ray</h4><p>AP pelvis.</p></div>
<div><h4>MRI</h4><p>Stress #, AVN.</p></div>
<div><h4>Red flags</h4><p>Fever, cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Avascular necrosis is seen with steroid use (including traditional preparations containing steroids) and alcohol; TB of the hip should be considered in chronic pain with systemic symptoms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Pain location and causes", html: `
${tbl(["Location", "Causes"], [["Anterior/groin", "Osteoarthritis, labral tear, femoroacetabular impingement, femoral neck stress fracture, AVN, inguinal/sports hernia, iliopsoas"],["Lateral", "Greater trochanteric pain syndrome (gluteal tendinopathy, bursitis, ITB), meralgia paraesthetica"],["Posterior/buttock", "Lumbar spine referral, sacroiliac joint, deep gluteal syndrome, hamstring tendinopathy, ischiofemoral impingement"],["Any", "Septic arthritis, malignancy (metastasis, myeloma), inflammatory arthritis, fracture"]])}
<p>Grouping from AAFP 2021.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Intra-articular pain refers to the groin and sometimes knee; lumbar roots refer to the buttock and thigh.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of hip arthroscopy for FAI versus physiotherapy remains debated ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Examination", html: `
<ul><li>Gait (Trendelenburg), range of motion (painful reduced internal rotation = intra-articular), FADIR, FABER, tenderness over greater trochanter, single-leg stance test, lumbar spine and neurology.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Red flag", "Consider"], [["Fall, cannot bear weight, older adult", "Hip fracture"],["Runner/military, groin pain with activity", "Femoral neck stress fracture — MRI"],["Fever, hot joint", "Septic arthritis"],["Cancer history, night pain, weight loss", "Metastasis"],["Steroids, alcohol, sickle cell", "Avascular necrosis"]])}
<p>List ${LB.exp("COMPILED")}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Standing AP pelvis ± lateral hip X-ray.${r(1)}</li><li>MRI: labral tear (MR arthrogram), stress fracture, early AVN, occult fracture.${r(1)}</li><li>Bloods if infection/inflammation suspected.</li><li>Ultrasound-guided anaesthetic injection to confirm intra-articular source.${r(1)}</li></ul>
` },

{ id: "staging", title: "Differential tool", html: `
<p>Enter location and features: the tool lists likely causes and the next test.</p>
<div class="calc" data-calc="hipwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>OA: exercise, weight loss, analgesia; arthroplasty for severe disease (see oa-adult).</li><li>GTPS: education, avoid side-lying and crossing legs, gluteal loading exercise; steroid injection short-term ${LB.exp()}.</li><li>FAI/labral: physiotherapy; arthroscopy for selected patients.</li><li>Femoral neck stress fracture: non-weight-bearing; tension-side fracture needs urgent orthopaedics.</li><li>AVN: early orthopaedic referral.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")}, ${dr("ibuprofen")} (short-term, caution in elderly); intra-articular steroid for OA flares ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: fracture and OA dominate; occult fracture needs MRI.</li><li>Young athletes: FAI, labral tears, stress fracture, sports hernia.</li><li>Pregnancy: transient osteoporosis of the hip, pelvic girdle pain.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["55-year-old woman, lateral hip pain, can't lie on that side", "GTPS — education, exercise"],["Marathon runner, groin pain worsening with running", "MRI for stress fracture"],["Lupus on steroids, groin pain, normal X-ray", "MRI for AVN"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Displacement of missed stress fracture, femoral head collapse in AVN, joint destruction in septic arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 6–12 weeks; refer if night pain, progressive or disabling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult hip pain", [F.s("Red flags?"), F.a, F.d("Where is the pain?"), F.b([["Groin", F.e("X-ray → MRI (OA, FAI, labral, stress #, AVN)")], ["Lateral/buttock", F.e("GTPS or lumbar/deep gluteal — exercise; spine assessment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling all lateral pain bursitis", "Wrong treatment", "Gluteal tendinopathy — loading"],["Normal X-ray = no fracture", "Displaced fracture", "MRI if suspicion"],["Ignoring the spine", "Missed radiculopathy", "Examine back and neurology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of lateral hip pain?", "Greater trochanteric pain syndrome.")}
${qa("Intern/MO", "First imaging for chronic hip pain?", "Standing AP pelvis X-ray.")}
${qa("Specialist", "Test to confirm intra-articular source?", "Ultrasound-guided anaesthetic injection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hip pain in adults: evaluation and differential diagnosis. Am Fam Physician 2021;103:81 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2021/0115/p81.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Wilson JJ, Furukawa M. Evaluation of the patient with hip pain. Am Fam Physician 2014 (via search summary). <a href="https://www.aafp.org/afp/2014/0101/p27.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP 2021", "<span class='warn'>Search summary</span>", "Locations, imaging"],["Red flags", "<span class='warn'>Compiled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hipwork"]], "qc")}
` }
]
});
