/* Haglund syndrome (Haglund deformity with retrocalcaneal bursitis) — NEW (batch N-344, 22 Dec 2026). Related: achilles-tendinopathy, achilles-tendon-rupture, plantar-fasciitis, calcaneal-apophysitis, bursitis, spondyloarthritis-adult, posterior-ankle-impingement, foot-pain-approach, hallux-sesamoiditis, turf-toe. Sources (search summaries): Haglund conservative care (heel-height change, orthoses, physio, NSAIDs, local steroid); 2024 narrative reviews (PMC11664718, PMID 38647216 — activity modification, PT, orthotics, NSAIDs; failure up to 40%; no consensus algorithm); 2022 systematic review of 20 studies (PMC9424834 — calcaneal osteotomy vs endoscopic calcaneoplasty); PMC10292067 (Zadek); PMC5101401; Cleveland Clinic (heel-counter shoes trigger); gastrocnemius recession adjunct; degenerative tendon predicts poorer endoscopic outcome. Signs, X-ray, bursa-only injection, SpA exclusion recalled, marked. Calculator: haglundcalc. */
registerPage({
id: "haglund-syndrome",
title: "Haglund syndrome (Haglund deformity with retrocalcaneal bursitis)",
subtitle: "A prominent posterosuperior calcaneus that irritates the retrocalcaneal bursa and Achilles insertion, made worse by rigid heel counters (\"pump bump\") (via search summary). Via search summary: First line: heel-height change, orthoses, physiotherapy, NSAIDs, sometimes a bursal injection; Non-operative failure is up to 40%; Surgery: calcaneoplasty (open or endoscopic), Zadek osteotomy, ± gastrocnemius recession; No consensus surgical algorithm; Recalled: Tender lump at the posterolateral heel; Lateral X-ray shows the prominence; Heel lift, open-back shoes, calf stretching; Inject the bursa only (never the tendon); Exclude spondyloarthritis;",
age: "Adolescents and adults (often women, rigid shoes; runners)", specs: ["ortho","rehab"],
keywords: ["Haglund syndrome","Haglund deformity","pump bump","retrocalcaneal bursitis","posterior heel lump","insertional Achilles tendinopathy","heel lift","open back shoes","calcaneoplasty","Zadek osteotomy","endoscopic calcaneoplasty","posterior heel pain"],
related: ["achilles-tendinopathy","achilles-tendon-rupture","plantar-fasciitis","calcaneal-apophysitis","bursitis","spondyloarthritis-adult","posterior-ankle-impingement","foot-pain-approach","hallux-sesamoiditis","turf-toe"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tender bony bump at the back of the heel with pain where the shoe rubs — and swelling between the tendon and bone — is Haglund syndrome: change to open-backed or soft-heeled shoes, add heel lifts and calf stretching, use NSAIDs or a bursal (not tendon) injection, treat any insertional Achilles tendinopathy, and refer for calcaneoplasty if pain persists after 6 months of conservative care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lump</h4><p>Posterior heel.</p></div>
<div><h4>Trigger</h4><p>Rigid heel counter.</p></div>
<div><h4>Shoes</h4><p>Open back.</p></div>
<div><h4>Lift</h4><p>Heel raise.</p></div>
<div><h4>Fails</h4><p>Up to 40%.</p></div>
<div><h4>Surgery</h4><p>Calcaneoplasty.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, stiff leather school or office shoes and gumboots rub the heel — softening or cutting the heel counter often helps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often coexists with insertional Achilles tendinopathy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bony prominence compresses bursa and tendon in dorsiflexion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Posterolateral heel bump, redness, pain with shoes and uphill.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Insertional Achilles tendinopathy, Sever (child), SpA enthesitis, calcaneal stress fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lateral weight-bearing X-ray; ultrasound/MRI tendon.</li></ul>
` },

{ id: "staging", title: "Haglund tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="haglundcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Footwear, heel lift, rehab; surgery if refractory.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or naproxen; bursal injection (never intratendinous).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young adult with back pain: SpA.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral + inflammatory back pain", "Rheumatology"],["Tendon degeneration on MRI", "Open surgery with tendon debridement"],["Child 8–14", "Consider Sever"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Achilles weakening; surgical wound problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Posterior heel bump pain", [F.s("X-ray; tendon status"), F.a, F.d("Better by 6 months?"), F.b([["Yes", F.e("Continue footwear/rehab")], ["No", F.e("Calcaneoplasty referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Injecting tendon", "Rupture", "Bursa only, image-guided"],["Ignoring shoes", "Persistence", "Change footwear"],["Missing SpA", "Delay", "Ask back pain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lay name?", "Pump bump.")}
${qa("Intern/MO", "First step?", "Footwear change.")}
${qa("Specialist", "Surgery?", "Calcaneoplasty.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Haglund systematic review 2022 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9424834/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Haglund narrative review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11664718/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Cleveland Clinic Haglund (via search summary). <a href="https://my.clevelandclinic.org/health/diseases/25134-haglunds-deformity" target="_blank" rel="noopener">Cleveland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, failure rate", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, injection", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "haglundcalc"]], "qc")}
` }
]
});
