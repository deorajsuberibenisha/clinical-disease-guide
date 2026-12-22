/* Joint aspiration and synovial fluid analysis — NEW (batch N-159, 22 Dec 2026). Related: gout-adult, cppd-pseudogout, bonejoint-adult, bonejoint-child, ra-adult, reactive-arthritis, spondyloarthritis-adult, limping-child, autoantibody-testing. Sources (search summaries): StatPearls synovial fluid analysis (NBK537114): non-inflammatory 200–2000, inflammatory 2000–50,000, infectious &gt; 50,000/mm³; 50–100k overlap; neutrophils &gt; 75% favour bacterial. UMEM pearl: neutrophils &gt; 75% septic, &lt; 50% inflammatory. Crystals: MSU needle-shaped negatively birefringent (gout); CPPD rhomboid weakly positive. ThinkRheum/VUMC: crystals do not exclude infection — culture. JBJI 2020 (365 aspirates): 3 concomitant crystal + septic, all WBC ≥ 85,000; crystal disease inflates counts. Technique and contraindications recalled, marked. Calculator: sfcalc. */
registerPage({
id: "synovial-fluid-analysis",
title: "Joint aspiration and synovial fluid analysis",
subtitle: "Aspirate any acutely hot, swollen joint. Send fluid for cell count, Gram stain, culture and crystal microscopy. Counts above about 50,000/µL with neutrophils over 75% suggest septic arthritis, but gout can push counts high and crystals can coexist with infection, so treat as septic until culture is back when in doubt.",
age: "Adults and children", specs: ["rheum","ortho","emerg"],
keywords: ["synovial fluid","joint aspiration","arthrocentesis","septic arthritis fluid","crystals","monosodium urate","CPPD","birefringence","joint fluid analysis","hot swollen joint"],
related: ["gout-adult","cppd-pseudogout","bonejoint-adult","bonejoint-child","ra-adult","reactive-arthritis","spondyloarthritis-adult","limping-child","autoantibody-testing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Non-inflammatory &lt; 2000; inflammatory 2000–50,000; septic &gt; 50,000/µL with neutrophils &gt; 75%;${r(1,2)} crystals do not exclude infection.${r(3,4)}</p>
<div class="glance">
<div><h4>Look</h4><p>Clear/cloudy/pus/blood.</p></div>
<div><h4>Count</h4><p>WBC + % PMN.</p></div>
<div><h4>Gram</h4><p>+ culture.</p></div>
<div><h4>Crystals</h4><p>Polarised light.</p></div>
<div><h4>Blood</h4><p>Cultures, CRP, urate.</p></div>
<div><h4>Doubt</h4><p>Treat as septic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Joint aspiration can be done in district hospitals; cell count and Gram stain are available, but polarised microscopy is limited to JDWNRH — label 'crystals?' and send if possible ${LB.loc()}. Do not delay antibiotics for a likely septic joint while waiting for crystals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Fluid categories", html: `
${tbl(["Category", "Appearance", "WBC/µL", "% neutrophils", "Examples"], [["Normal", "Clear, viscous", "&lt; 200", "&lt; 25", "—"],["Non-inflammatory", "Clear yellow", "200–2000", "&lt; 25", "OA, trauma"],["Inflammatory", "Cloudy", "2000–50,000", "&gt; 50", "RA, gout, CPPD, reactive"],["Septic", "Purulent", "&gt; 50,000 (often &gt; 100,000)", "&gt; 75", "Bacterial, gonococcal"],["Haemorrhagic", "Bloody", "Variable", "—", "Trauma, haemophilia, anticoagulants, PVNS"]])}
<p>Bands from StatPearls/UMEM;${r(1,2)} normal and haemorrhagic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Bacteria and crystals both recruit neutrophils; crystals are phagocytosed and seen intracellularly in acute attacks.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Septic cut-off: 50,000 commonly; crystal disease can exceed 75,000, and one series suggests septic risk mostly above 85,000 when crystals present.${r(3)} Early or partially treated infection can have lower counts.</p>
` },

{ id: "presentation", title: "When to aspirate", html: `
<ul><li>Any acute monoarthritis, suspected septic joint, first gout attack (diagnosis), effusion of unclear cause.</li><li>Avoid through infected skin/cellulitis; prosthetic joints → orthopaedics.</li></ul>
` },

{ id: "ddx", title: "Crystals", html: `
${tbl(["Crystal", "Shape", "Birefringence", "Disease"], [["Monosodium urate", "Needle", "Strongly negative (yellow parallel)", "Gout"],["Calcium pyrophosphate", "Rhomboid", "Weakly positive (blue parallel)", "CPPD (pseudogout)"]])}
<p>Per sources.${r(1,4)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fluid: cell count with differential, Gram, culture (blood culture bottles improve yield), crystals; gonococcal NAAT if sexually active.</li><li>Blood: cultures, FBC, CRP, urate (may be normal in acute gout), creatinine.</li><li>X-ray: chondrocalcinosis, erosions, fracture.</li></ul>
` },

{ id: "staging", title: "Fluid tool", html: `
<p>Enter results: the tool categorises the fluid and advises on septic risk.</p>
<div class="calc" data-calc="sfcalc"></div>
` },

{ id: "manage", title: "Management link", html: `
<ul><li>Septic likely: IV antibiotics after cultures, orthopaedic washout (see bonejoint-adult).</li><li>Crystals and low/moderate count: treat crystal arthritis, review culture at 48 h.</li><li>Inflammatory without crystals: consider RA, reactive, spondyloarthritis.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("cloxacillin")} or ${dr("cefazolin")} (septic, per local guide); ${dr("colchicine")}, ${dr("ibuprofen")} or ${dr("prednisolone")} for crystal arthritis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: septic hip — Kocher criteria, urgent aspiration (see limping-child).</li><li>Prosthetic joint: lower thresholds (WBC &gt; 3000) ${LB.exp()}; orthopaedic aspiration only.</li><li>Immunosuppressed: lower counts possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["WBC 90,000 with urate crystals", "Treat as septic until culture negative"],["WBC 30,000, Gram negative, fever, diabetic", "Septic still possible — antibiotics pending culture"],["Dry tap", "Ultrasound-guided aspiration"]])}
` },

{ id: "complications", title: "Complications of aspiration", html: `
<p>Infection (rare, &lt; 1 in 10,000), bleeding, pain ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review cultures at 48–72 h; re-aspirate if effusion recurs on antibiotics.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hot swollen joint", [F.s("Aspirate before antibiotics if possible"), F.a, F.d("WBC &gt; 50,000 or Gram-positive?"), F.b([["Yes", F.e("Septic: IV antibiotics, washout")], ["No", F.e("Crystals? → treat; culture still pending")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Crystals seen → infection excluded", "Missed septic joint", "Culture always"],["Antibiotics before aspiration", "Negative culture", "Aspirate first unless delay"],["Serum urate to diagnose acute gout", "Often normal in attack", "Crystal microscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gout crystal appearance?", "Needle-shaped, strongly negatively birefringent.")}
${qa("Intern/MO", "Septic fluid count?", "&gt; 50,000/µL, &gt; 75% neutrophils.")}
${qa("Specialist", "Do crystals exclude infection?", "No — both can coexist.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Synovial fluid analysis. StatPearls (NBK537114) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK537114/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">UMEM educational pearls. Synovial fluid (via search summary). <a href="https://www.medschool.umaryland.edu/em/cme/umem-educational-pearls/?id=451" target="_blank" rel="noopener">UMEM</a></li>
<li id="ref-3">Concomitant crystal and septic arthritis. J Bone Jt Infect 2020;5:118 (via search summary). <a href="https://jbji.copernicus.org/articles/5/118/2020/" target="_blank" rel="noopener">JBJI</a></li>
<li id="ref-4">ThinkRheum. Synovial fluid analysis (via search summary). <a href="https://uw.pressbooks.pub/thinkrheum/?p=26" target="_blank" rel="noopener">UW</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bands, crystals", "<span class='warn'>Search summary</span>", "StatPearls/UMEM/JBJI"],["Prosthetic, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sfcalc"]], "qc")}
` }
]
});
