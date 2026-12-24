/* Posterior ankle impingement (os trigonum syndrome) — NEW (batch N-343, 22 Dec 2026). Related: achilles-tendinopathy, peroneal-tendon-disorders, sinus-tarsi-syndrome, sprain-adult, ankle-fractures, foot-pain-approach, stress-fractures, relative-energy-deficiency-sport, calcaneal-apophysitis, foot-fractures. Sources (search summaries): Zwiers R et al. Management of posterior ankle impingement syndrome in sport (BJSM 2015; PubMed 25682399 — dance 62%; no prospective natural history/conservative outcome studies; 47 papers, 905 procedures; 81% bony excision; complications 3.9/12.7/4.8%; soccer return faster); Ankle impingement review (PubMed 27608626); PMC5016963 (os trigonum commonest bony cause; posteromedial/lateral soft tissue); PubMed 23520307; Cleveland Clinic (63–85% dancers); StatPearls; endoscopic 81 recreational athletes. Test, conservative regimen, differentials recalled, marked. Calculator: paiscalc. */
registerPage({
id: "posterior-ankle-impingement",
title: "Posterior ankle impingement (os trigonum syndrome)",
subtitle: "Posterior ankle pain on forced plantarflexion, often from an os trigonum or prominent trigonal process; 62% of reported cases are dancers, also footballers (via search summary). Via search summary: Often confused with Achilles or peroneal problems; Imaging: X-ray, CT, MRI; Surgery: 81% needed bony excision; complications 3.9% (open medial), 12.7% (open lateral), 4.8% (arthroscopic/endoscopic); Footballers return faster than dancers; Evidence for conservative care is lacking; Recalled: Pain on forced plantarflexion; positive plantarflexion test; Conservative care: activity modification, physiotherapy, ultrasound-guided steroid injection; Exclude FHL tenosynovitis and talar fracture;",
age: "Adolescents and young adults; dancers, footballers", specs: ["ortho","rehab"],
keywords: ["posterior ankle impingement","os trigonum syndrome","ballet dancer ankle pain","forced plantarflexion pain","trigonal process","FHL tenosynovitis","footballer posterior ankle","plantarflexion test","ultrasound guided injection ankle","arthroscopic os trigonum excision","posterior ankle pain","en pointe pain"],
related: ["achilles-tendinopathy","peroneal-tendon-disorders","sinus-tarsi-syndrome","sprain-adult","ankle-fractures","foot-pain-approach","stress-fractures","relative-energy-deficiency-sport","calcaneal-apophysitis","foot-fractures"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Deep pain at the back of the ankle when pointing the foot fully — in a ballet dancer en pointe or a footballer kicking — suggests posterior ankle impingement, often from an os trigonum: confirm with the forced plantarflexion test and X-ray/MRI, try load modification, physiotherapy and an image-guided steroid injection, and refer for arthroscopic excision if symptoms persist.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Back of ankle.</p></div>
<div><h4>Trigger</h4><p>Full plantarflexion.</p></div>
<div><h4>Who</h4><p>Dancers, footballers.</p></div>
<div><h4>Cause</h4><p>Os trigonum.</p></div>
<div><h4>Try</h4><p>Injection.</p></div>
<div><h4>Then</h4><p>Arthroscopy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, traditional and mask dancers with repeated deep plantarflexion may develop this — a lateral ankle X-ray identifies an os trigonum ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Os trigonum present in ~7–14% of people (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bony or soft tissue compressed between tibia and calcaneus in plantarflexion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Open vs endoscopic surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Posterior pain, swelling, pain on push-off; FHL triggering.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Achilles tendinopathy, peroneal disorders, FHL tenosynovitis, talar fracture, retrocalcaneal bursitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lateral X-ray in plantarflexion; MRI/CT.</li></ul>
` },

{ id: "staging", title: "Posterior impingement tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="paiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative then arthroscopic excision.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Image-guided corticosteroid injection; ${dr("ibuprofen")} short course.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young dancers: assess technique and load.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute pain after forced plantarflexion", "Exclude fracture (CT)"],["Big toe triggering", "FHL tenosynovitis"],["Professional dancer, failed injection", "Endoscopic excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain; surgical nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6 weeks after injection.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Posterior ankle pain on pointing", [F.s("Plantarflexion test; X-ray"), F.a, F.d("Conservative fails?"), F.b([["No", F.e("Load modify, physio, injection")], ["Yes", F.e("Arthroscopic excision")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled Achilles", "Wrong treatment", "Test plantarflexion"],["Missing fracture", "Non-union", "CT if acute"],["Ignoring FHL", "Persistent pain", "Check big toe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bony cause?", "Os trigonum.")}
${qa("Intern/MO", "Who?", "Dancers.")}
${qa("Specialist", "Surgery route with low complications?", "Endoscopic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Posterior ankle impingement in sport review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25682399/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Ankle impingement review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27608626/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Os trigonum review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5016963/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery outcomes", "<span class='warn'>Search summary</span>", "BJSM"],["Conservative care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "paiscalc"]], "qc")}
` }
]
});
