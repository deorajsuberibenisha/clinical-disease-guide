/* Chronic exertional compartment syndrome (CECS) — NEW (batch N-273, 22 Dec 2026). Related: shin-splints, stress-fractures, calf-pain-approach, compartment-adult, pad-adult, exercise-prescription, athletic-groin-pain, sciatica-radiculopathy, radial-peroneal-nerve-palsy, sports-concussion. Sources: no search run for this topic this batch — content recalled from Pedowitz RA, et al. Modified criteria for objective diagnosis of CECS (Am J Sports Med 1990), Buerba RA, et al. CECS review (2019), Helmhout PH, et al. gait retraining (Am J Sports Med 2015), Vogels S, et al. CECS fasciotomy outcomes systematic review (2020), marked. Calculator: cecscalc. */
registerPage({
id: "chronic-exertional-compartment-syndrome",
title: "Chronic exertional compartment syndrome (CECS)",
subtitle: "Reversible rise in pressure in a muscle compartment during exercise, causing ischaemic pain that settles with rest. Most often in the lower leg, especially the anterior and lateral compartments. Typically young runners, military recruits, and athletes in football, hockey and other running sports; often bilateral (70–80%). Also forearm (rowers, motorcyclists). Features: predictable pain, tightness or burning starting at a consistent time or distance into exercise, increasing if exercise continues, and resolving within about 10–30 minutes of rest; numbness or weakness (foot drop with anterior compartment, peroneal nerve paraesthesia); examination usually normal at rest; muscle herniation through fascial defects in some. Differential: medial tibial stress syndrome (shin splints; tender bone, pain on and after activity), tibial stress fracture (focal bony tenderness, night pain), popliteal artery entrapment (young athletes; claudication; pulses change with plantarflexion), peripheral arterial disease (older), nerve entrapment (superficial peroneal), lumbar radiculopathy, venous disease. Diagnosis: intracompartmental pressure measurement before and after exercise. Pedowitz criteria (any of): pre-exercise pressure 15 mmHg or more; 1 minute after exercise 30 mmHg or more; 5 minutes after exercise 20 mmHg or more. MRI and imaging help exclude stress fractures. Management: Conservative: activity modification (reduce running, cross-train with cycling or swimming), gait retraining (forefoot strike can reduce anterior compartment pressure), footwear, massage or physiotherapy. Symptoms usually return when activity resumes; Botulinum toxin injection (emerging evidence); Fasciotomy (open or minimally invasive) of the affected compartments: definitive for athletes wanting to continue sport. Good results for anterior compartment (about 80–90%), less for deep posterior. Complications: nerve injury, haematoma, recurrence; Distinguish from acute compartment syndrome (a surgical emergency: pain out of proportion, pain on passive stretch, after trauma or crush);",
age: "Adolescents and young adults (athletes, military)", specs: ["ortho","rehab","surg"],
keywords: ["chronic exertional compartment syndrome","CECS","exercise induced leg pain runners","compartment pressure measurement","Pedowitz criteria","fasciotomy athletes","anterior compartment foot drop running","shin splints differential","popliteal artery entrapment syndrome","gait retraining forefoot strike","military recruits leg pain","forearm exertional compartment syndrome"],
related: ["shin-splints","stress-fractures","calf-pain-approach","compartment-adult","pad-adult","athletic-groin-pain","sciatica-radiculopathy","radial-peroneal-nerve-palsy","sports-concussion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Predictable leg pain/tightness at a set time into running that resolves within minutes of rest (often bilateral, anterior compartment, ± foot numbness) in a young athlete = CECS; confirm with exercise compartment pressures (Pedowitz: pre ≥ 15, 1 min ≥ 30 or 5 min ≥ 20 mmHg) after excluding stress fracture and popliteal artery entrapment; modify activity and gait, fasciotomy if sport is to continue.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Predictable.</p></div>
<div><h4>Relief</h4><p>Rest minutes.</p></div>
<div><h4>Test</h4><p>Pressures.</p></div>
<div><h4>Cut-offs</h4><p>15/30/20.</p></div>
<div><h4>Conservative</h4><p>Gait, activity.</p></div>
<div><h4>Definitive</h4><p>Fasciotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Consider CECS in Bhutanese army/police recruits, footballers and runners with exercise-induced leg pain; compartment pressure testing may need referral, but careful history, exclusion of stress fractures and activity/gait changes can be done locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common cause of exercise leg pain in athletes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-compliant fascia + exercise muscle swelling → raised pressure → ischaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pressure criteria validity; botulinum toxin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional pain, tightness, paraesthesia; normal at rest.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shin splints, stress fracture, popliteal entrapment, PAD, nerve entrapment.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Compartment pressures; MRI; ABPI/duplex if vascular suspected.</li></ul>
` },

{ id: "staging", title: "CECS pressure tool", html: `
<p>Enter pressures: the tool applies Pedowitz criteria.</p>
<div class="calc" data-calc="cecscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activity/gait modification; fasciotomy.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}, ${dr("ibuprofen")} (limited role); botulinum toxin (emerging).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Military: gait retraining programmes.</li><li>Adolescents: same approach; avoid premature surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Runner, bilateral shin tightness at 2 km", "Pressure testing; gait retraining"],["Pain persisting at rest, night pain", "Stress fracture — MRI"],["Young athlete, calf claudication, pulse loss on plantarflexion", "Popliteal artery entrapment — vascular imaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sport cessation; fasciotomy complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Graduated return to run after surgery (6–12 weeks).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exertional leg pain, young athlete", [F.s("Exclude stress fracture, vascular"), F.a, F.d("Pressures meet criteria?"), F.b([["Yes", F.e("Modify activity/gait → fasciotomy")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling all shin pain 'shin splints'", "Missed CECS", "Ask about rest relief"],["Missing popliteal entrapment", "Arterial damage", "Pulses with plantarflexion"],["Confusing with acute compartment syndrome", "Delay in emergency", "Trauma + pain on stretch = emergency"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest compartment?", "Anterior.")}
${qa("Intern/MO", "1-minute post-exercise cut-off?", "≥ 30 mmHg.")}
${qa("Specialist", "Definitive treatment?", "Fasciotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pedowitz RA, et al. Modified criteria for CECS diagnosis (1990) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/2343978/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Buerba RA, et al. Chronic exertional compartment syndrome: current management (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=chronic+exertional+compartment+syndrome+current+management" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Helmhout PH, et al. Gait retraining for CECS (Am J Sports Med 2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=helmhout+compartment+syndrome+running" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cecscalc"]], "qc")}
` }
]
});
