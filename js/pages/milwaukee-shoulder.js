/* Milwaukee shoulder syndrome (basic calcium phosphate arthropathy) — NEW (batch N-423, 22 Dec 2026). Related: rotator-cuff-disorders, shoulder-adult, cppd-pseudogout, gout-adult, septic-arthritis-adult, joint-aspiration-injection, charcot-neuroarthropathy, oa-adult, syringomyelia-chiari, haemophilia-vwd. Sources (search summaries): Benazzo et al. Reumatismo 2011 (DOAJ — analgesics, repeated arthrocentesis + IA steroid, tidal irrigation, arthroplasty; describes CPPD); Ersoy & Pomeranz 2017 (PubMed 28459425 — cuff tear, crystal effusion, destruction); NEJM Clinician (BCP, haemorrhagic minimally inflammatory effusions); Wikiwand (Alizarin Red); Radiopaedia revisions; Curr Rev Musculoskelet Med 2008 (S12178-008-9031-6); AAFP 2008 chronic shoulder pain. Demographics, risk factors, presentation, fluid findings, X-ray, differential, prognosis recalled, marked. Calculator: milcalc. */
registerPage({
id: "milwaukee-shoulder",
title: "Milwaukee shoulder syndrome (basic calcium phosphate arthropathy)",
subtitle: "Reviews (via search summary): basic calcium phosphate (hydroxyapatite) crystal arthropathy with large, often haemorrhagic, minimally inflammatory effusions (NEJM summary; one review describes CPPD); combination of rotator cuff tear, non-inflammatory crystal-containing effusion and cartilage/subchondral bone destruction; diagnosis by arthrocentesis with Alizarin Red staining plus clinical and imaging findings; treatment — analgesics, repeated arthrocentesis followed by intra-articular corticosteroid, closed-needle tidal irrigation, NSAIDs, physiotherapy; reverse/total shoulder arthroplasty for end-stage functional loss. Recalled: elderly women (70+), dominant side often, may be bilateral; knees can be involved (Milwaukee knee); risk — trauma, overuse, CPPD coexisting, dialysis, neuropathic joint; presentation — shoulder swelling (large painless or mildly painful effusion), reduced active movement with crepitus, night pain, instability; synovial fluid — blood-stained, low WCC (< 1,000–2,000/mm³), BCP crystals not birefringent under polarised light (need Alizarin Red), exclude infection (Gram stain/culture) and CPPD; X-ray — superior humeral head migration (cuff loss), glenohumeral destruction, soft-tissue calcification; differential — septic arthritis, rotator cuff arthropathy, neuropathic (Charcot) shoulder (syringomyelia), haemarthrosis (anticoagulation, haemophilia), OA, rheumatoid arthritis, amyloid; prognosis — progressive, often stabilises.",
age: "Older adults (mostly women over 70)", specs: ["rheum","ortho"],
keywords: ["milwaukee shoulder","basic calcium phosphate arthropathy","hydroxyapatite shoulder destruction","blood stained shoulder effusion elderly","rotator cuff arthropathy effusion","large shoulder effusion old woman","apatite associated destructive arthritis","cuff tear arthropathy"],
related: ["rotator-cuff-disorders","shoulder-adult","cppd-pseudogout","gout-adult","septic-arthritis-adult","joint-aspiration-injection","charcot-neuroarthropathy","oa-adult","syringomyelia-chiari","haemophilia-vwd"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An elderly woman with a swollen, stiff, crackling shoulder that contains a large blood-stained, non-inflammatory effusion and an X-ray showing a high-riding humeral head with joint destruction has Milwaukee shoulder (basic calcium phosphate crystal arthropathy with rotator cuff destruction); aspirate to exclude infection (Gram stain, culture), look for crystals (Alizarin Red — they are not seen under polarised light), and treat with analgesia, repeated aspiration and intra-articular steroid, physiotherapy, and reverse shoulder arthroplasty when function is lost.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women &gt; 70.</p></div>
<div><h4>Fluid</h4><p>Bloody, low WCC.</p></div>
<div><h4>Crystal</h4><p>BCP (Alizarin).</p></div>
<div><h4>X-ray</h4><p>High humeral head.</p></div>
<div><h4>Treat</h4><p>Aspirate + steroid.</p></div>
<div><h4>End-stage</h4><p>Arthroplasty.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, aspirate large shoulder effusions in older adults under aseptic technique and send for Gram stain/culture to exclude septic arthritis; Alizarin Red staining may not be available — diagnose clinically with X-ray; arthroplasty needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon destructive arthropathy of the elderly (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BCP crystals released from synovium/cartilage are phagocytosed by synovial cells, which release proteases and collagenases, destroying rotator cuff, cartilage and bone; the cuff-deficient joint then degenerates further.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Crystal type (BCP vs CPPD); value of tidal irrigation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Large shoulder effusion, often painless or mildly painful.</li><li>Reduced active movement, crepitus, instability.</li><li>Night pain; sometimes bilateral or knee involvement.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Septic arthritis", "Fever, purulent fluid, organisms"],["CPPD", "Rhomboid positively birefringent crystals"],["Charcot shoulder", "Syringomyelia, sensory loss"],["Haemarthrosis", "Anticoagulation, haemophilia"],["Rheumatoid arthritis", "Polyarthritis, RF/CCP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Aspiration: appearance, WCC, Gram stain, culture, crystals (Alizarin Red).</li><li>X-ray: superior migration, destruction, calcification.</li><li>Ultrasound/MRI: cuff tear, effusion.</li></ul>
` },

{ id: "staging", title: "Milwaukee shoulder tool", html: `
<p>Enter synovial WCC: the tool interprets the aspirate.</p>
<div class="calc" data-calc="milcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Analgesia, ${dr("paracetamol")}, short ${dr("ibuprofen")} if safe.${r(1,2)}</li><li>Repeated aspiration + intra-articular ${dr("methylprednisolone")}.</li><li>Physiotherapy for function.</li><li>End-stage: reverse total shoulder arthroplasty.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid long-term NSAIDs in elderly (renal, GI).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anticoagulated: haemarthrosis differential.</li><li>Frail: aspiration/steroid over surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapid reaccumulation", "Repeat aspiration, steroid, consider irrigation"],["Fever with effusion", "Treat as septic until cultures negative"],["Complete loss of function", "Reverse arthroplasty referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Joint destruction, instability, chronic pain, functional loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months; aspiration as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Elderly with large shoulder effusion", [F.s("Aspirate: Gram, culture, crystals"), F.a, F.d("Infection excluded?"), F.b([["Yes", F.e("Milwaukee: aspiration + steroid, physio")], ["No", F.e("Septic arthritis treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Injecting steroid without culture", "Missed sepsis", "Gram stain first"],["Expecting crystals on polarised light", "Missed BCP", "Alizarin Red"],["Missing cuff destruction", "Wrong surgery", "X-ray/US"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Crystal type?", "Basic calcium phosphate (hydroxyapatite).")}
${qa("Intern/MO", "Effusion character?", "Large, blood-stained, low WCC.")}
${qa("Specialist", "Stain to show crystals?", "Alizarin Red.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Milwaukee shoulder syndrome review (Reumatismo, via search summary). <a href="https://doaj.org/article/362cd44514624abc9d01ea625999cf30" target="_blank" rel="noopener">DOAJ</a></li>
<li id="ref-2">NEJM Clinician. Milwaukee shoulder syndrome (via search summary). <a href="https://clinician.nejm.org/milwaukee-shoulder-syndrome-CLINicmNA60512" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Crystal, effusion, treatment, Alizarin Red", "<span class='warn'>Search summary</span>", "Reviews"],["Demographics, fluid values, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "milcalc"]], "qc")}
` }
]
});
