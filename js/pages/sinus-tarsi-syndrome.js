/* Sinus tarsi syndrome — NEW (batch N-343, 22 Dec 2026). Related: sprain-adult, peroneal-tendon-disorders, posterior-ankle-impingement, foot-pain-approach, ankle-fractures, posterior-tibial-tendon-dysfunction, spondyloarthritis-adult, ra-adult, foot-fractures, achilles-tendinopathy. Sources (search summaries): The evolution of sinus tarsi syndrome — critical review (J Clin Med 2023; PMC10650822/PubMed 37959343 — catch-all; some doubt entity; after sprain(s) with interosseous/cervical ligament injury; injection relief strongly supports; eversion + palpation impingement; injections to denervation/debridement; subtalar arthroscopy diagnostic/therapeutic); subtalar instability review (PMC8381447 — overlaps lateral instability; neglect → failure); OJSM 2021. Symptoms, MRI, rehab, inflammatory exclusion recalled, marked. Calculator: stscalc. */
registerPage({
id: "sinus-tarsi-syndrome",
title: "Sinus tarsi syndrome",
subtitle: "Persistent lateral hindfoot pain over the sinus tarsi, usually after one or more inversion sprains (via search summary). Via search summary: Possibly a catch-all label linked to subtalar instability and synovitis; Pain on eversion while pressing the sinus tarsi; Relief after local anaesthetic/steroid injection strongly supports the diagnosis; Treatment: injection, then debridement or subtalar arthroscopy; Missed subtalar instability causes treatment failure; Recalled: Worse on uneven ground; feeling of instability; MRI can show fibrosis or oedema; Rehab: proprioception and peroneal strengthening, lateral wedge or orthosis; Exclude inflammatory arthritis;",
age: "Adolescents and adults after ankle sprains", specs: ["ortho","rehab"],
keywords: ["sinus tarsi syndrome","lateral hindfoot pain","chronic pain after ankle sprain","subtalar instability","sinus tarsi injection","uneven ground ankle pain","eversion impingement","subtalar arthroscopy","interosseous ligament injury","proprioception rehab","orthosis lateral foot","ankle instability"],
related: ["sprain-adult","peroneal-tendon-disorders","posterior-ankle-impingement","foot-pain-approach","ankle-fractures","posterior-tibial-tendon-dysfunction","spondyloarthritis-adult","ra-adult","foot-fractures","achilles-tendinopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ongoing pain in the soft hollow in front of the outer ankle bone after one or more ankle sprains — worse on uneven ground, often with a feeling of giving way — suggests sinus tarsi syndrome: confirm with tenderness and pain on eversion, treat with proprioceptive and peroneal rehab plus supportive footwear or orthosis, use a sinus tarsi injection to confirm and treat, and look for subtalar instability if it fails.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Sinus tarsi.</p></div>
<div><h4>After</h4><p>Sprains.</p></div>
<div><h4>Worse</h4><p>Uneven ground.</p></div>
<div><h4>Confirm</h4><p>Injection relief.</p></div>
<div><h4>Rehab</h4><p>Proprioception.</p></div>
<div><h4>Fails</h4><p>Arthroscopy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic lateral foot pain after sprains on rocky terrain is common; balance board training and supportive boots help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 70% follow inversion injury (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Interosseous/cervical ligament injury → synovitis, scar, subtalar instability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether it is a true entity.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lateral hindfoot pain, instability, worse in morning/uneven ground.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Peroneal tendon disorder, ATFL instability, tarsal coalition, inflammatory arthritis, talus OCD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray; MRI; diagnostic injection.</li></ul>
` },

{ id: "staging", title: "Sinus tarsi tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="stscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rehab; injection; arthroscopy if refractory.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Local anaesthetic ± corticosteroid injection into sinus tarsi; ${dr("ibuprofen")} short course.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents with stiff flat foot: tarsal coalition.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rigid flatfoot, teen", "CT for coalition"],["Morning stiffness, multiple joints", "Inflammatory arthritis"],["No relief from injection", "Reconsider diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic instability, pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lateral hindfoot pain after sprain", [F.s("Sinus tarsi tenderness"), F.a, F.d("Rehab 6 weeks helps?"), F.b([["Yes", F.e("Continue")], ["No", F.e("Injection; then arthroscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No rehab after sprain", "Chronic pain", "Proprioception"],["Missing subtalar instability", "Failure", "Assess"],["Missing coalition", "Wrong treatment", "Check flexibility"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preceding event?", "Ankle sprain.")}
${qa("Intern/MO", "Diagnostic test?", "Sinus tarsi injection.")}
${qa("Specialist", "Hidden cause of failure?", "Subtalar instability.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sinus tarsi syndrome review 2023 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10650822/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Subtalar instability review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8381447/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Sinus tarsi treatment summary (via search summary). <a href="https://www.physiotutors.com/research/sinus-tarsi-syndrome-treatment/" target="_blank" rel="noopener">Physiotutors</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Rehab, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "stscalc"]], "qc")}
` }
]
});
