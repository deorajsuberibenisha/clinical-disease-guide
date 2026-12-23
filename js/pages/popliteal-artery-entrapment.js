/* Popliteal artery entrapment syndrome (PAES) — NEW (batch N-279, 22 Dec 2026). Related: chronic-exertional-compartment-syndrome, pad-adult, calf-pain-approach, shin-splints, acute-limb-ischaemia, aortic-aneurysm-dissection, relative-energy-deficiency-sport, stress-fractures, vte-adult, compartment-adult. Sources (search summaries): Popliteal entrapment syndrome — the case for a new classification (Vascular 2022; PMID 33866882): Rich six-type (type 6 functional) captured 64% of limbs, seven-type proposal; Int J Sports Med 2021 (10.1055/a-1524-1703): duplex high false-positive rate (72%), up to 53% normal subjects compress, positive test + atypical claudication alone insufficient for fPAES; StatPearls NBK441965 and reviews (PMC8569273, PMC4501224): CTA/MRA characterise subtypes, dynamic MRA, DSA gold standard; release via posterior or medial approach ± vein bypass; fPAES outcomes less favourable. Epidemiology, bilaterality, complications, ABI provocation and contralateral management recalled, marked. Calculator: paescalc. */
registerPage({
id: "popliteal-artery-entrapment",
title: "Popliteal artery entrapment syndrome (PAES)",
subtitle: "Compression of the popliteal artery by surrounding muscle or tendon in the popliteal fossa, typically the medial head of gastrocnemius. A rare cause of exercise-induced calf pain, classically in young athletes and military recruits under 40 without atherosclerotic risk factors. Male predominance in anatomical forms; bilateral in about 25–60%. Classification: Rich (modified Love–Whelan) types 1–5 are anatomical variants of the artery's relationship to the medial gastrocnemius head and popliteus; type 6 is functional PAES (muscle hypertrophy compresses an anatomically normal artery). A 2022 study found the Rich system described only 64% of limbs and proposed a seven-type alternative. Features: atypical claudication (calf and foot pain, cramping, paraesthesia with exercise, especially uphill running or jumping; may occur with walking more than running), cold feet; pulses may diminish with active plantarflexion or passive dorsiflexion. Untreated repetitive trauma leads to arterial wall damage, stenosis, post-stenotic aneurysm, thrombosis and distal embolism (acute limb ischaemia). Diagnosis: Ankle–brachial index at rest and after provocation; loss of pulses or ABI drop with active plantarflexion or passive dorsiflexion and knee extension; Duplex ultrasound with provocative manoeuvres. Duplex has a high false-positive rate: up to about 53% of normal people show positional compression, so a positive entrapment test alone is not diagnostic of functional PAES; CTA or MRA (including dynamic stress MRA) to define the anatomy and subtype and guide surgery; digital subtraction angiography for definitive diagnosis or intervention; Differentials: chronic exertional compartment syndrome (pressures), medial tibial stress syndrome, stress fracture, cystic adventitial disease, early atherosclerosis, nerve entrapment; Management: surgical release (myotomy of the abnormal muscle slip, by posterior or medial approach) for symptomatic anatomical PAES; add interposition vein bypass if the artery is damaged (stenosis, occlusion, aneurysm). Outcomes of release for functional PAES are less favourable than for anatomical forms. Acute thrombosis needs urgent revascularisation (thrombolysis or thrombectomy, then release). Asymptomatic contralateral anatomical entrapment is often considered for release because of the risk of arterial damage (individualised).",
age: "Young adults, athletes and military recruits", specs: ["surg","cardio","ortho"],
keywords: ["popliteal artery entrapment syndrome","PAES","functional popliteal entrapment","young athlete claudication","medial head gastrocnemius","Rich classification","provocative plantarflexion ABI","duplex false positive positional compression","dynamic MRA","popliteal artery release myotomy","popliteal aneurysm thrombosis young","exertional calf pain differential"],
related: ["chronic-exertional-compartment-syndrome","pad-adult","calf-pain-approach","shin-splints","acute-limb-ischaemia","aortic-aneurysm-dissection","relative-energy-deficiency-sport","stress-fractures","vte-adult","compartment-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exercise-induced calf/foot pain in a young athlete without vascular risk factors may be popliteal artery entrapment — look for pulse or ABI loss with active plantarflexion, confirm with provocative duplex plus CTA/MRA (duplex alone over-calls because many normal people compress), exclude compartment syndrome, and refer for surgical release (plus vein bypass if the artery is damaged) before stenosis, aneurysm or thrombosis develops.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young athletes.</p></div>
<div><h4>Symptom</h4><p>Exertional calf pain.</p></div>
<div><h4>Sign</h4><p>Pulse loss on flexion.</p></div>
<div><h4>Imaging</h4><p>Duplex + CTA/MRA.</p></div>
<div><h4>Trap</h4><p>False positives.</p></div>
<div><h4>Treat</h4><p>Surgical release.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider PAES in young soldiers, athletes or archers' training groups with exertional calf pain and normal compartment examination — refer to JDWNRH surgery for duplex and CT angiography ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but limb-threatening if missed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embryological abnormal migration of gastrocnemius head or artery; repetitive compression → intimal damage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification; managing functional PAES and asymptomatic contralateral limbs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Atypical claudication, paraesthesia, cold foot.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CECS, MTSS, stress fracture, cystic adventitial disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Provocative ABI, duplex, CTA/MRA, DSA.</li></ul>
` },

{ id: "staging", title: "PAES suspicion tool", html: `
<p>Enter findings: the tool estimates likelihood and next steps.</p>
<div class="calc" data-calc="paescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical release ± bypass.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")} perioperatively per surgeon; anticoagulation for thrombosis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Functional PAES: less predictable surgical outcomes.</li><li>Bilateral: assess both legs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["22-year-old runner, calf pain, normal compartment pressures", "Provocative ABI/duplex, MRA"],["Positive duplex only, atypical symptoms", "Do not diagnose on duplex alone — anatomical imaging"],["Acute cold foot in young athlete", "Acute limb ischaemia pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stenosis, aneurysm, thrombosis, embolism, limb loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op duplex surveillance; graded return to sport.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exertional calf pain, young", [F.s("Provocative ABI/duplex"), F.a, F.d("Compression + symptoms?"), F.b([["Yes", F.e("CTA/MRA → surgical release")], ["No", F.e("Consider CECS, MTSS, stress fracture")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as shin splints", "Arterial damage", "Check pulses with provocation"],["Relying on duplex alone", "Overdiagnosis", "Anatomical imaging"],["Late referral", "Bypass needed", "Early surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Muscle usually involved?", "Medial head of gastrocnemius.")}
${qa("Intern/MO", "Provocative manoeuvre?", "Active plantarflexion/passive dorsiflexion.")}
${qa("Specialist", "Type 6?", "Functional PAES.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Popliteal entrapment syndrome — new classification (Vascular 2022) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33866882/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Functional PAES diagnosis (Int J Sports Med 2021) (via search summary). <a href="https://www.thieme-connect.com/products/ejournals/html/10.1055/a-1524-1703" target="_blank" rel="noopener">Thieme</a></li>
<li id="ref-3">StatPearls. Popliteal artery entrapment syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK441965/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, duplex pitfalls, imaging, surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Epidemiology, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "paescalc"]], "qc")}
` }
]
});
