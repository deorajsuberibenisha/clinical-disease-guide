/* Acute hot swollen joint (acute monoarthritis): approach — NEW (batch N-241, 22 Dec 2026). Related: septic-arthritis-adult, gout-adult, cppd-pseudogout, synovial-fluid-analysis, reactive-arthritis, psoriatic-arthritis, ra-adult, oa-adult, spondyloarthritis-adult, sti-adult. Sources (search summaries): Patient.info Acute monoarthritis; AFP 2016;94(10):810 Acute monoarthritis: diagnosis in adults; CMAJ Rheumatology 4 (acute monoarthritis); Medicine Today 2004: acute monoarthritis considered septic until proven otherwise; septic arthritis risk factors include prosthetic joint, skin infection, joint surgery, RA, age &gt; 80, diabetes, renal disease; joint aspiration for leukocyte count, Gram stain, culture and crystals; pitfalls include failure to aspirate and giving antibiotics before aspiration; aspirin not a contraindication; urate crystals needle-shaped, strongly negatively birefringent; gout may be diagnosed by clinical rule; viral arthritis rarely monoarticular; gonococcal commonest non-traumatic monoarthritis in young sexually active people. WCC thresholds, CPPD features, antibiotic choices, treatment recalled, marked. Calculator: monoarthcalc. */
registerPage({
id: "acute-monoarthritis-approach",
title: "Acute hot swollen joint (acute monoarthritis): approach",
subtitle: "An acute hot, swollen single joint is SEPTIC ARTHRITIS until proven otherwise. Septic arthritis risk factors: prosthetic joint, recent joint surgery or injection, skin infection, RA, age over 80, diabetes, CKD, immunosuppression, injecting drug use. Key step: aspirate the joint BEFORE antibiotics, unless the patient is septic: then take blood cultures and give antibiotics immediately. Send fluid for: White cell count: over 50,000/µL suggests septic, but a lower count does not exclude it; Gram stain and culture; Crystal microscopy: needle-shaped, negatively birefringent urate crystals mean gout; rhomboid, weakly positive CPPD crystals mean pseudogout; Crystals do not exclude co-existing infection. Also: blood cultures, FBC, CRP, urate (may be normal during a gout attack), U&E, X-ray (chondrocalcinosis, erosions, fracture). Ultrasound helps aspirate the hip. Other causes: Gout (first MTP joint, recurrent self-limiting attacks); CPPD (knee or wrist, older people); Gonococcal arthritis (young and sexually active, tenosynovitis, pustular rash); Reactive arthritis (after GI or GU infection); Trauma or haemarthrosis (anticoagulants, haemophilia); First presentation of inflammatory arthritis (psoriatic, spondyloarthritis); Lyme disease, TB (chronic monoarthritis); OA flare; Treatment: Septic: IV antibiotics. Flucloxacillin or cefazolin for staph (vancomycin if MRSA risk). Ceftriaxone if gonococcal risk or age over 60 with Gram-negative risk. Joint washout or arthroscopic lavage. Orthopaedics urgently for a prosthetic joint; Gout: NSAID, colchicine (low dose) or prednisolone. Don't stop allopurinol if already on it; CPPD: NSAID, colchicine, or intra-articular steroid once infection is excluded;",
age: "Adults", specs: ["ortho","rheum","emerg"],
keywords: ["acute monoarthritis","hot swollen joint","septic arthritis until proven otherwise","joint aspiration before antibiotics","synovial fluid white cell count","gout crystals negative birefringence","CPPD pseudogout","gonococcal arthritis","prosthetic joint infection","crystal and septic coexist","gout first MTP","haemarthrosis"],
related: ["septic-arthritis-adult","gout-adult","cppd-pseudogout","synovial-fluid-analysis","reactive-arthritis","psoriatic-arthritis","ra-adult","oa-adult","spondyloarthritis-adult","sti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hot swollen joint = septic until proven otherwise: aspirate before antibiotics (unless septic) for cell count, Gram stain, culture and crystals; crystals do not exclude infection; treat septic arthritis with IV antibiotics and washout; gout and CPPD with NSAID, colchicine or steroid once infection is excluded.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Assume</h4><p>Septic.</p></div>
<div><h4>Aspirate</h4><p>Before antibiotics.</p></div>
<div><h4>Needles</h4><p>Gout.</p></div>
<div><h4>Rhomboids</h4><p>CPPD.</p></div>
<div><h4>Young</h4><p>Gonococcal.</p></div>
<div><h4>Prosthesis</h4><p>Orthopaedics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Joint aspiration can be done at district hospitals; Gram stain and culture are available at regional laboratories, polarised microscopy mainly at JDWNRH — if crystals cannot be examined, treat as septic until culture results return ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Missing septic arthritis destroys joints within days ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Infection, crystal deposition, trauma or inflammatory disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Clinical gout diagnosis without aspiration.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, warmth, restricted movement, fever.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Septic, gout, CPPD, gonococcal, reactive, haemarthrosis, cellulitis/bursitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Synovial fluid: cells, Gram, culture, crystals.</li><li>Blood cultures, CRP, urate, X-ray.</li></ul>
` },

{ id: "staging", title: "Hot joint tool", html: `
<p>Enter values: the tool estimates septic risk and next steps.</p>
<div class="calc" data-calc="monoarthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Septic: antibiotics + washout.${r(1,3)}</li><li>Crystal: anti-inflammatory.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")}; ${dr("vancomycin")}; ${dr("ceftriaxone")}; ${dr("colchicine")}; ${dr("ibuprofen")}; ${dr("prednisolone")}; ${dr("allopurinol")} (continue).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Prosthetic joint: orthopaedic aspiration.</li><li>Anticoagulated: consider haemarthrosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gout crystals, WCC 80,000, fever", "Treat as septic too"],["Age 22, knee + pustules + tenosynovitis", "Gonococcal — ceftriaxone, STI screen"],["Septic shock with hot knee", "Cultures, antibiotics immediately, then aspirate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Joint destruction, osteomyelitis, sepsis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physiotherapy; urate-lowering after gout.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hot swollen joint", [F.s("Aspirate (cultures first)"), F.a, F.d("Organisms/high WCC?"), F.b([["Yes", F.e("Septic: IV antibiotics, washout")], ["No", F.e("Crystals → gout/CPPD treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics before aspiration", "Culture negative", "Aspirate first"],["Crystals = not septic", "Missed infection", "Culture all"],["Steroid injection before excluding infection", "Worsens sepsis", "Exclude first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gout crystal?", "Needle, negatively birefringent.")}
${qa("Intern/MO", "Key test?", "Joint aspiration.")}
${qa("Specialist", "Young sexually active?", "Gonococcal arthritis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Patient.info. Acute monoarthritis (via search summary). <a href="https://patient.info/doctor/acute-monoarthritis" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-2">AFP 2016. Acute monoarthritis: diagnosis in adults (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2016/1115/p810.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">CMAJ. Acute monoarthritis (via search summary). <a href="https://www.cmaj.ca/custom-print/159094" target="_blank" rel="noopener">CMAJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Septic first, aspiration, crystals, gonococcal", "<span class='warn'>Search summary</span>", "AFP/CMAJ"],["WCC thresholds, antibiotics, CPPD", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "monoarthcalc"]], "qc")}
` }
]
});
