/* Septic arthritis in adults — NEW (batch N-195, 22 Dec 2026). Related: bonejoint-adult, gout-adult, cppd-pseudogout, ra-adult, reactive-arthritis, sepsis-adult, diabeticfoot-adult, sti-adult, bursitis, rotator-cuff-disorders. Sources (search summaries): Coakley G, et al. BSR/BHPR/BOA/RCGP/BSAC guidelines for management of the hot swollen joint in adults (Rheumatology 2006; typeset/Ovid); BSR 2025 news: new guideline scope — septic arthritis in adults with hot swollen joint, replacement expected first half of 2026 incl. duration and follow-up: aspirate before antibiotics, culture before starting; UCLH audit only 42% aspirated before empirical antibiotics; aspirate to dryness as often as required (needle or arthroscopic); possibly infected prosthetic joint always to orthopaedics. Review (PMC6303448): aspiration before antibiotics except when acutely septic and aspiration delayed; empirical choice per local guidance. UK Defence CGO 2024: all need joint drainage (serial aspiration or surgical); aspiration must not delay antibiotics in septic patient. NHS Scotland non-traumatic painful joint; BMJ Best Practice 486. Mortality, risk factors, organisms, synovial WCC &gt; 50 000 (not definitive), crystals do not exclude sepsis, flucloxacillin ± gentamicin/ceftriaxone/vancomycin (MRSA), 2 weeks IV then oral to total 4–6 weeks, gonococcal ceftriaxone, PJI DAIR/revision recalled, marked. Calculator: sacalc. */
registerPage({
id: "septic-arthritis-adult",
title: "Septic arthritis in adults",
subtitle: "Septic arthritis is an orthopaedic and medical emergency: joint destruction can begin within hours and mortality is 5–15%. Assume an acute hot swollen joint is septic until proven otherwise, even if gout, fever or raised inflammatory markers are present or absent. Risk factors are age > 80, diabetes, rheumatoid arthritis, prosthetic joint, recent joint surgery or injection, skin infection, IV drug use and immunosuppression. Staphylococcus aureus is commonest, followed by streptococci, gonococcus in young sexually active adults, and Gram-negatives in older or immunocompromised patients. The BSR guideline advises aspirating the joint before antibiotics (Gram stain, culture, crystals, cell count) unless the patient is septic, plus blood cultures. Start empirical IV antibiotics per local policy. Drain by repeated aspiration, arthroscopic or open washout. Refer suspected prosthetic joint infection to orthopaedics immediately.",
age: "Adults, especially > 60", specs: ["ortho","medicine","emerg","rheum","id"],
keywords: ["septic arthritis","hot swollen joint","infected joint","joint aspiration","synovial fluid analysis","Staphylococcus aureus joint","gonococcal arthritis","prosthetic joint infection","joint washout","Kocher","monoarthritis acute","crystal vs septic"],
related: ["bonejoint-adult","gout-adult","cppd-pseudogout","ra-adult","reactive-arthritis","sepsis-adult","diabeticfoot-adult","sti-adult","bursitis","rotator-cuff-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Aspirate and culture before antibiotics — unless septic;${r(1,2)} aspirate to dryness repeatedly or wash out; suspected prosthetic joint infection → orthopaedics;${r(1)} aspiration must never delay antibiotics in sepsis.${r(3)}</p>
<div class="glance">
<div><h4>Assume</h4><p>Septic until proven.</p></div>
<div><h4>Aspirate</h4><p>Before antibiotics.</p></div>
<div><h4>Send</h4><p>Gram, culture, crystals.</p></div>
<div><h4>Blood</h4><p>Cultures.</p></div>
<div><h4>Drain</h4><p>Aspirate/washout.</p></div>
<div><h4>Prosthesis</h4><p>Orthopaedics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Aspirate the hot swollen knee in the emergency department and send fluid for Gram stain, culture and cell count before giving antibiotics, unless the patient is septic ${LB.loc()}. Use the national antibiotic guideline for empirical therapy; refer to orthopaedics for washout ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence 4–10 per 100 000/year; higher in RA and prosthetic joints; permanent joint damage in up to 1/3 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haematogenous seeding (most), direct inoculation or contiguous spread; bacterial toxins and neutrophil enzymes destroy cartilage rapidly.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotic duration; arthroscopic vs needle drainage (2026 BSR update pending).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Acute painful hot swollen joint (knee &gt; hip &gt; shoulder &gt; ankle), restricted movement, fever (may be absent); polyarticular in RA; skin pustules/tenosynovitis in gonococcal disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gout, CPPD, reactive arthritis, RA flare, haemarthrosis, cellulitis/bursitis, Lyme disease, trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Joint aspiration (US-guided for hip): Gram stain, culture, WCC, crystals.${r(1)}</li><li>Blood cultures, FBC, CRP, ESR, renal function, urate (unreliable).</li><li>Urethral/cervical/throat NAAT if gonococcal suspected; X-ray baseline.</li></ul>
` },

{ id: "staging", title: "Septic arthritis tool", html: `
<p>Enter values and tick features: the tool supports risk assessment.</p>
<div class="calc" data-calc="sacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aspirate first, then empirical IV antibiotics (e.g. flucloxacillin; ceftriaxone if gonococcal/Gram-negative risk; vancomycin if MRSA risk) per local policy.${r(2)}</li><li>Drainage: repeated aspiration to dryness or arthroscopic/open washout.${r(1,3)}</li><li>Tailor to culture; typical 2 weeks IV then oral to 4–6 weeks total.</li><li>Prosthetic joint: orthopaedic referral; avoid antibiotics before samples if stable.${r(1)}</li><li>Analgesia, early physiotherapy once settling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")}; ${dr("ceftriaxone")}; ${dr("vancomycin")}; ${dr("paracetamol")}; ${dr("ibuprofen")}; flucloxacillin, clindamycin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>RA on biologics: atypical presentation; hold biologic.</li><li>IV drug users: unusual joints (sternoclavicular, sacroiliac), Pseudomonas.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Knee effusion, urate crystals, fever", "Crystals do not exclude sepsis — culture, treat if Gram positive"],["Septic shock with hot knee", "Antibiotics now, aspirate soon after"],["Painful hip replacement, raised CRP", "Orthopaedics; no blind antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cartilage destruction, osteomyelitis, sepsis, death, ankylosis, secondary OA.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CRP trend, joint function; outpatient review after antibiotics.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute hot swollen joint", [F.s("Septic? blood cultures"), F.a, F.d("Patient septic?"), F.b([["Yes", F.e("Antibiotics immediately; aspirate soon")], ["No", F.e("Aspirate → antibiotics")]]), F.e("Drain; tailor; prosthesis → orthopaedics")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics before aspiration", "Culture-negative", "Aspirate first"],["Assuming gout excludes sepsis", "Missed infection", "Culture"],["Normal temperature reassurance", "Delay", "Fever often absent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism?", "Staphylococcus aureus.")}
${qa("Intern/MO", "First step before antibiotics?", "Joint aspiration (unless septic).")}
${qa("Specialist", "Suspected prosthetic joint infection?", "Urgent orthopaedic referral.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BSR/BHPR/BOA/RCGP/BSAC guideline for management of the hot swollen joint (2006) (via search summary). <a href="https://typeset.io/pdf/bsr-bhpr-boa-rcgp-and-bsac-guidelines-for-management-of-the-48icqkcoim.pdf" target="_blank" rel="noopener">Typeset</a></li>
<li id="ref-2">Septic arthritis review (PMC6303448) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6303448" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UK Defence Clinical Guidelines for Operations: septic arthritis (via search summary). <a href="https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/musculoskeletal/septic-arthritis/" target="_blank" rel="noopener">CGO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Aspirate first, drainage, prosthetic referral, sepsis exception", "<span class='warn'>Search summary</span>", "BSR 2006/reviews"],["Antibiotic choice and duration, organisms", "<span class='warn'>Recalled</span>", "Marked; BSR 2026 update pending"],["Calculator", "<span class='pass'>Tested</span>", "sacalc"]], "qc")}
` }
]
});
