/* Prosthetic joint infection (PJI) — NEW (batch N-213, 22 Dec 2026). Related: joint-replacement-aftercare, septic-arthritis-adult, bonejoint-adult, surgical-site-infection, sepsis-adult, perioperative-care, amr-stewardship, oa-adult, endocarditis-adult, fracture-nonunion. Sources (search summaries): PJI reviews (PMC6667982; PubMed 34723789 diagnosis and management of infected arthroplasty; J Bone Jt Infect 2018 jbji-3-108-2018; Orthop Res Rev ORR.S567611; EBJIS 2025 DAIR position paper jbji 10/101/2025; PMC8559719; PMC7608567; PMC6043472; PMC10929323): ICM 2018 added alpha-defensin and D-dimer; criteria miss low-grade chronic PJI; EBJIS working criteria, EBJIS 2021 definition an improvement; options DAIR, one-stage, two-stage exchange; DAIR recommended for early/acute PJI; two-stage gold standard; ICM: DAIR within 3 months of index surgery or within 3 weeks of haematogenous symptom onset; 2013 ICM &lt; 4 weeks; DAIR success 41–92%. Incidence, organisms, aspiration before antibiotics, rifampicin, duration, suppression recalled, marked. Calculator: pjicalc. */
registerPage({
id: "prosthetic-joint-infection",
title: "Prosthetic joint infection (PJI)",
subtitle: "Prosthetic joint infection complicates about 1–2% of primary hip and knee replacements and is the leading cause of early revision. Main organisms: Staphylococcus aureus (including MRSA), coagulase-negative staphylococci, streptococci, enterococci, Gram-negative bacilli and Cutibacterium (shoulder). They form biofilm on the implant, which antibiotics alone cannot eradicate. Timing: early postoperative (< 4 weeks to 3 months; wound drainage, erythema, fever); delayed or chronic low-grade (3–24 months; persistent pain, early loosening, sinus tract); late haematogenous (acute onset in a previously well-functioning joint after bacteraemia). Diagnosis (ICM 2018 / EBJIS 2021 definitions): a sinus tract communicating with the prosthesis, or two positive cultures of the same organism, confirms infection. Minor criteria are raised CRP and D-dimer, synovial WCC and neutrophil percentage, leukocyte esterase, alpha-defensin, histology and multiple positive intraoperative tissue samples (send 3–5). Aspirate the joint before any antibiotics, and stop antibiotics 2 weeks before aspiration if stable. Management needs orthopaedic, microbiology and ID team care. DAIR (debridement, antibiotics, implant retention, with exchange of modular parts) is for acute infections (early postoperative or < 3 weeks of haematogenous symptoms) with a stable, well-fixed implant; success is 41–92%. One-stage or two-stage exchange is for chronic infection; two-stage remains the gold standard for difficult organisms or poor soft tissue. Give rifampicin-containing regimens for staphylococcal infection with retained hardware, usually for 12 weeks in total. Long-term suppressive antibiotics are for patients unfit for surgery. Never give empirical antibiotics to a painful prosthesis before aspiration unless the patient is septic.",
age: "Adults", specs: ["ortho","id"],
keywords: ["prosthetic joint infection","PJI","infected joint replacement","infected hip replacement","infected knee replacement","DAIR","two-stage revision","biofilm infection","ICM 2018 criteria","EBJIS definition","rifampicin biofilm","alpha-defensin"],
related: ["joint-replacement-aftercare","septic-arthritis-adult","bonejoint-adult","surgical-site-infection","sepsis-adult","perioperative-care","amr-stewardship","oa-adult","endocarditis-adult","fracture-nonunion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ICM 2018 adds alpha-defensin and D-dimer; DAIR for acute PJI (early postop or &lt; 3 weeks of haematogenous symptoms), success 41–92%; two-stage exchange remains gold standard for chronic PJI.${r(1,2)}</p>
<div class="glance">
<div><h4>Incidence</h4><p>1–2%.</p></div>
<div><h4>Key</h4><p>Biofilm.</p></div>
<div><h4>First</h4><p>Aspirate before antibiotics.</p></div>
<div><h4>Acute</h4><p>DAIR.</p></div>
<div><h4>Chronic</h4><p>Exchange.</p></div>
<div><h4>Staph</h4><p>Add rifampicin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Joint replacements are done at JDWNRH — refer any painful, red or discharging prosthetic joint back to the operating team before starting antibiotics, unless septic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PJI causes major morbidity and repeated surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Perioperative inoculation or haematogenous seeding; biofilm protects bacteria from antibiotics and immunity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DAIR window (4 weeks vs 3 months); definitions (ICM vs EBJIS).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wound drainage, erythema, fever (early); persistent pain, stiffness, sinus (chronic); sudden pain and swelling (haematogenous).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Aseptic loosening, haematoma, gout, periprosthetic fracture, superficial SSI.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP, ESR, D-dimer, blood cultures.</li><li>Joint aspiration: WCC, neutrophil %, culture, ± alpha-defensin.</li><li>Intraoperative 3–5 tissue samples, sonication of implant.</li></ul>
` },

{ id: "staging", title: "PJI tool", html: `
<p>Enter findings: the tool applies a simplified ICM-style score and suggests strategy.</p>
<div class="calc" data-calc="pjicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT (orthopaedics, microbiology, ID).</li><li>Acute, stable implant: DAIR + modular exchange.${r(1,2)}</li><li>Chronic: one- or two-stage exchange.${r(1)}</li><li>Antibiotics IV then oral (rifampicin for staph with retained metal); ~12 weeks.</li><li>Suppression if unfit for surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vancomycin")}; ${dr("rifampicin")}; ${dr("cefazolin")}; ${dr("ciprofloxacin")}; ${dr("doxycycline")}; flucloxacillin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Shoulder: Cutibacterium — prolonged culture (14 days).</li><li>Frail: suppression strategy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful knee 1 year post-op, CRP 30", "Stop antibiotics, aspirate"],["Septic shock with infected hip", "Cultures, empirical antibiotics, urgent washout"],["MRSA with retained implant", "Vancomycin + rifampicin; MDT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, bone loss, amputation, arthrodesis, recurrent infection, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CRP monitoring; long-term review for relapse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected PJI", [F.s("CRP/D-dimer, aspirate before antibiotics"), F.a, F.d("Acute, implant stable?"), F.b([["Yes", F.e("DAIR")], ["No", F.e("One/two-stage exchange")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics before aspiration", "Culture-negative PJI", "Aspirate first"],["DAIR for chronic infection", "Failure", "Respect timing"],["Rifampicin monotherapy", "Resistance", "Always combine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why antibiotics alone fail?", "Biofilm.")}
${qa("Intern/MO", "First step for painful prosthesis?", "Aspirate before antibiotics.")}
${qa("Specialist", "DAIR indication?", "Acute infection, stable implant.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Diagnosis and management of infected arthroplasty (PubMed 34723789) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34723789/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PJI management review (J Bone Jt Infect 2018) (via search summary). <a href="https://jbji.copernicus.org/articles/3/108/2018/jbji-3-108-2018.pdf" target="_blank" rel="noopener">JBJI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICM 2018, DAIR windows/success, two-stage gold standard", "<span class='warn'>Search summary</span>", "Reviews"],["Organisms, rifampicin, duration", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pjicalc"]], "qc")}
` }
]
});
