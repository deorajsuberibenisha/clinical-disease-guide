/* Patellofemoral pain — NEW (batch N-146, 22 Dec 2026). Related: knee-pain-adult, patellar-dislocation, osgood-schlatter, oa-adult, stress-fractures, hip-pain-adult-approach, chronic-pain. Sources (search summaries): Neal BS et al. Patellofemoral pain best practice guide (Br J Sports Med 2024; bjsports-2024-108110): exercise therapy and education as primary intervention; knee- ± hip-targeted exercise; adjuncts (prefabricated foot orthoses, manual therapy, movement/running retraining, taping) tailored. 2018 International Patellofemoral Research Retreat consensus (combined hip and knee exercise; foot orthoses). 2024 scoping review — consensus methods weak. Clinical diagnosis features recalled, marked. Calculator: pfpcheck. */
registerPage({
id: "patellofemoral-pain",
title: "Patellofemoral pain",
subtitle: "Diffuse pain around or behind the kneecap made worse by squatting, stairs, running and prolonged sitting, common in young active people. Education plus knee- and hip-targeted exercise therapy is the main treatment; taping, foot orthoses and running retraining are short-term add-ons.",
age: "Adolescents and adults", specs: ["ortho","rehab"],
keywords: ["patellofemoral pain","anterior knee pain","runner's knee","chondromalacia patellae","kneecap pain","moviegoer sign"],
related:["knee-pain-adult","patellar-dislocation","osgood-schlatter","oa-adult","stress-fractures","hip-pain-adult-approach","chronic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exercise therapy and education are the primary treatment;${r(1)} combined hip- and knee-focused exercise is supported.${r(2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Around kneecap.</p></div>
<div><h4>Worse</h4><p>Squat, stairs, sit.</p></div>
<div><h4>Educate</h4><p>Load, prognosis.</p></div>
<div><h4>Exercise</h4><p>Hip + knee.</p></div>
<div><h4>Add-ons</h4><p>Tape, orthoses.</p></div>
<div><h4>No</h4><p>Imaging routinely.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prolonged squatting, steep stairs and hill walking load the patellofemoral joint; physiotherapy-led home exercise is suitable for district settings ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Anterior knee pain around or behind the patella provoked by loading in flexion (squatting, stairs, running, jumping, prolonged sitting), with other causes excluded ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Load exceeding tissue capacity; contributors include training errors, weak hip abductors/quadriceps, and foot mechanics; pain sensitivity plays a part.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Published consensus statements have used weak methods;${r(3)} the 2024 guide combines evidence, patient interviews and expert reasoning.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Gradual diffuse anterior knee pain; pain on squatting is the most useful sign ${LB.exp()}.</li><li>No effusion, locking or instability; normal ligament tests.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Tender tibial tuberosity, adolescent", "Osgood-Schlatter"],["Tender patellar tendon, jumping", "Patellar tendinopathy"],["Effusion, locking", "Meniscal/chondral injury"],["Giving way, kneecap shifts", "Patellar instability"],["Older, stiffness, crepitus", "Patellofemoral osteoarthritis"],["Hip pain/limited rotation, adolescent", "SUFE (referred)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; imaging not needed routinely ${LB.exp()}.</li><li>X-ray if trauma, effusion, older age, or no response to 3 months of rehab.</li></ul>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Enter features: the tool checks the pattern and suggests a programme.</p>
<div class="calc" data-calc="pfpcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education: favourable outlook, load management, pain-monitoring (≤ 3–4/10 acceptable during exercise ${LB.exp()}).</li><li>Knee-targeted (quadriceps) ± hip-targeted (abductors, external rotators) strengthening, 6–12 weeks.${r(1,2)}</li><li>Adjuncts for short-term relief: taping, prefabricated foot orthoses, manual therapy, running retraining.${r(1)}</li><li>Weight loss if overweight.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Short courses of ${dr("paracetamol")} or ${dr("ibuprofen")} only; no injections for PFP ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: often persistent — explain, involve parents and coaches.</li><li>Runners: reduce volume, increase cadence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["16-year-old girl, pain with stairs and sitting in class", "Education, hip/knee exercises, review 6 weeks"],["Runner after mileage increase", "Load reduction, cadence, strengthening"],["Knee locks and swells", "Not PFP — assess for internal derangement"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pain (many still symptomatic years later ${LB.exp()}), reduced activity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6 weeks and 3 months; refer if no progress.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anterior knee pain", [F.s("Exclude effusion, instability, tuberosity/tendon pain"), F.a, F.d("PFP pattern?"), F.b([["Yes", F.e("Education + hip/knee exercise ± tape/orthoses")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["MRI for every case", "Incidental findings", "Clinical diagnosis"],["Passive treatment only", "Poor long-term outcome", "Exercise + education"],["Missing hip cause", "Missed SUFE", "Examine hip"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic provoking activities?", "Squatting, stairs, running, prolonged sitting.")}
${qa("Intern/MO", "Primary treatment?", "Education and exercise therapy (knee ± hip).")}
${qa("Specialist", "Role of foot orthoses?", "Short-term adjunct in selected patients.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neal BS et al. Patellofemoral pain best practice guide. Br J Sports Med 2024 (via search summary). <a href="https://repository.essex.ac.uk/39411/" target="_blank" rel="noopener">link</a></li>
<li id="ref-2">2018 consensus statement on exercise therapy and physical interventions for patellofemoral pain (International Patellofemoral Research Retreat) (via search summary). <a href="https://e-space.mmu.ac.uk/628871/1/bjsm%20REPORT-PF%20proofs-2020.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">Scoping review of patellofemoral pain consensus statements (PMC11228197) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11228197" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2024 best practice guide", "<span class='warn'>Search summary</span>", "Exercise, education"],["Clinical features", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pfpcheck"]], "qc")}
` }
]
});
