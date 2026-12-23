/* Athletic groin pain — NEW (batch N-250, 22 Dec 2026). Related: hip-pain-adult-approach, inguinal-hernia-adult, groin-lump-adult, stress-fractures, relative-energy-deficiency-sport, spondyloarthritis-adult, septic-arthritis-adult, exercise-prescription, hip-child, lbp-adult. Sources: no search run for this topic this batch — content recalled from the Doha agreement meeting on terminology and definitions in groin pain in athletes (Weir et al., BJSM 2015), Warwick agreement on FAI syndrome (BJSM 2016), Copenhagen adduction exercise RCT (Harøy, BJSM 2019), and standard sports medicine texts, marked. Calculator: groinpaincalc. */
registerPage({
id: "athletic-groin-pain",
title: "Athletic groin pain",
subtitle: "Athletic groin pain is common in kicking and twisting sports (football, hockey, rugby) and accounts for 5–18% of sports injuries. Doha agreement (2014) clinical entities: Adductor-related: commonest. Tenderness at the adductor longus origin, pain on resisted adduction or squeeze test; Iliopsoas-related: pain on resisted hip flexion or stretch; Inguinal-related (\"sportsman's hernia\", inguinal disruption): pain in the inguinal canal region, worse with resisted abdominal curl or cough, no palpable hernia; Pubic-related (osteitis pubis): pubic symphysis tenderness; Hip-related: femoroacetabular impingement (FAI) or labral tear. Positive FADIR, groin pain on hip flexion and rotation, clicking; Do not miss: Inguinal or femoral hernia; Stress fracture: femoral neck (an emergency if tension-side), pubic ramus. Common in female and endurance athletes, linked to RED-S; Avulsion fractures (adolescents: ASIS, AIIS); Slipped capital femoral epiphysis or Perthes in adolescents; Septic arthritis or osteomyelitis; Referred pain: lumbar spine, sacroiliac joint; Urological or gynaecological causes: testicular pathology, prostatitis, STI, endometriosis; Tumour; Investigations: X-ray of pelvis and hip; MRI for bone stress or labral pathology; ultrasound for hernia or tendons. Management: Exercise therapy: adductor strengthening (the Copenhagen adduction programme, which also prevents injury), core and hip strengthening, graded return to sport; Load management, NSAIDs short-term; Surgery for refractory inguinal-related pain (laparoscopic mesh repair or release) or FAI (arthroscopy) after 3 or more months of failed rehabilitation; Injection (guided) for selected cases;",
age: "Adolescents and adults", specs: ["ortho","rehab","surg"],
keywords: ["athletic groin pain","sportsman's hernia","inguinal disruption","adductor related groin pain","Doha agreement groin pain","osteitis pubis","femoroacetabular impingement FADIR","labral tear hip","Copenhagen adduction exercise","femoral neck stress fracture athlete","iliopsoas related groin pain","return to sport groin"],
related: ["hip-pain-adult-approach","inguinal-hernia-adult","groin-lump-adult","stress-fractures","relative-energy-deficiency-sport","spondyloarthritis-adult","septic-arthritis-adult","hip-child","lbp-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify by Doha: adductor- (commonest), iliopsoas-, inguinal-, pubic- and hip-related (FAI/labral); first exclude hernia, femoral neck stress fracture, avulsion or SCFE in adolescents, infection and referred pain; treat with structured adductor/core strengthening (Copenhagen programme) and load management; surgery only after failed rehabilitation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Adductor.</p></div>
<div><h4>FADIR +</h4><p>Hip-related.</p></div>
<div><h4>No lump</h4><p>Inguinal disruption.</p></div>
<div><h4>Don't miss</h4><p>Femoral neck stress #.</p></div>
<div><h4>Treat</h4><p>Copenhagen.</p></div>
<div><h4>Surgery</h4><p>After ≥ 3 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Football is the most popular sport among Bhutanese youth — physiotherapy-led adductor strengthening is available at JDWNRH and regional hospitals; MRI for suspected stress fractures at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Multifactorial; often more than one entity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive load at the pubic aponeurosis, adductor enthesis, hip joint.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery vs rehabilitation for inguinal-related pain.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Gradual or acute groin pain with kicking, sprinting, cutting.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hernia, stress fracture, avulsion, SCFE, infection, referred, urological.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pelvic/hip X-ray, MRI, ultrasound.</li></ul>
` },

{ id: "staging", title: "Groin pain tool", html: `
<p>Tick examination findings: the tool suggests the entity and red flags.</p>
<div class="calc" data-calc="groinpaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exercise therapy; graded return.${r(1,3)}</li><li>Surgery if refractory.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} (short-term); ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: apophyseal avulsion, SCFE.</li><li>Female athletes: stress fractures, RED-S.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Runner, groin pain worse with weight-bearing, night pain", "MRI — femoral neck stress fracture"],["Footballer, squeeze test painful", "Adductor-related — Copenhagen programme"],["Teenager, acute pain after kick", "X-ray — AIIS avulsion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronicity, displaced femoral neck fracture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Graded return to sport over 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Athlete with groin pain", [F.s("Red flags?"), F.a, F.d("Present?"), F.b([["Yes", F.e("Imaging — stress fracture, avulsion, SCFE")], ["No", F.e("Doha classification, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing femoral neck stress fracture", "Displacement, AVN", "MRI"],["Early surgery", "Unnecessary", "Rehab first"],["Ignoring hip joint", "Missed FAI", "FADIR test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest entity?", "Adductor-related.")}
${qa("Intern/MO", "Hip-related test?", "FADIR.")}
${qa("Specialist", "Prevention programme?", "Copenhagen adduction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Weir A, et al. Doha agreement on groin pain in athletes (BJSM 2015) (recalled, not searched). <a href="https://bjsm.bmj.com/content/49/12/768" target="_blank" rel="noopener">BJSM</a></li>
<li id="ref-2">Griffin DR, et al. Warwick agreement on FAI syndrome (BJSM 2016) (recalled). <a href="https://bjsm.bmj.com/content/50/19/1169" target="_blank" rel="noopener">BJSM</a></li>
<li id="ref-3">Harøy J, et al. Copenhagen adduction exercise RCT (BJSM 2019) (recalled). <a href="https://bjsm.bmj.com/content/53/3/150" target="_blank" rel="noopener">BJSM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Doha entities, red flags, rehab", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "groinpaincalc"]], "qc")}
` }
]
});
