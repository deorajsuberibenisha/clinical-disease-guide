/* Central line (catheter-related) bloodstream infection — NEW (batch N-147, 22 Dec 2026). Related: sepsis-adult, sepsis-child, invasive-candidiasis, endocarditis-adult, febrile-neutropenia, dialysis-adult, nutrition-adult, urinary-catheter-care. Sources (search summaries): IDSA 2009 CRBSI guideline (Mermel et al., CID) via tables: catheter cultures only when removed for suspected CRBSI; differential time to positivity ≥ 2 h (catheter before peripheral, same organism); quantitative ratio &gt; 3:1 (some 5:1); DTP sensitivity 96%, specificity 90%; examine tunnel/exit site; Candida and gram-negatives common. Removal indications and treatment durations not in search — recalled from IDSA 2009, marked. Calculator: crbsiplan. */
registerPage({
id: "central-line-infection",
title: "Central line (catheter-related) bloodstream infection",
subtitle: "Fever or sepsis in a patient with a central venous catheter, PICC or dialysis line. Take paired blood cultures from the line and a vein, start empirical antibiotics, and remove the line for Staphylococcus aureus, Pseudomonas, Candida, tunnel infection or septic shock. Prevent with an insertion and maintenance bundle.",
age: "Adults and children", specs: ["id","medicine","picu","nicu","onc","neph"],
keywords: ["CRBSI","CLABSI","central line infection","catheter-related bloodstream infection","line sepsis","PICC infection","dialysis catheter infection","tunnel infection","line lock"],
related:["sepsis-adult","sepsis-child","invasive-candidiasis","endocarditis-adult","febrile-neutropenia","dialysis-adult","nutrition-adult","urinary-catheter-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Paired cultures: line culture positive ≥ <b>2 h</b> before the peripheral one (same organism) supports the line as the source.${r(1)} Remove the line for S. aureus, Pseudomonas, Candida, tunnel infection or shock ${LB.exp()}.</p>
<div class="glance">
<div><h4>Paired</h4><p>Line + vein.</p></div>
<div><h4>DTP</h4><p>≥ 2 h.</p></div>
<div><h4>Empirical</h4><p>Vancomycin ± GN.</p></div>
<div><h4>Remove</h4><p>SA, Candida, shock.</p></div>
<div><h4>S. aureus</h4><p>≥ 14 days + echo.</p></div>
<div><h4>Prevent</h4><p>Bundle.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Central lines are used in ICUs, dialysis units and oncology at JDWNRH and regional hospitals; blood culture capacity is available at referral laboratories ${LB.loc()}. Track CLABSI rates as part of infection control ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definitions", html: `
<ul><li><b>CLABSI</b> (surveillance): bloodstream infection in a patient with a central line in place &gt; 2 days, not related to another site ${LB.exp()}.</li><li><b>CRBSI</b> (clinical): microbiological proof that the catheter is the source (DTP, quantitative cultures, or catheter tip and blood with same organism).${r(1)}</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Skin organisms migrate along the outside of short-term catheters; hub contamination spreads inside long-term lines; biofilm protects organisms from antibiotics.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Quantitative ratio thresholds differ (&gt; 3:1 vs ≥ 5:1).${r(1,2)} DTP is more sensitive; quantitative cultures more specific.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Fever, rigors (especially on flushing the line), hypotension, confusion.</li><li>Exit-site redness or pus; tenderness along the tunnel.${r(2)}</li><li>Often no local signs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Enteric gram-negatives, viridans strep", "Other source (gut, mouth)"],["Neutropenic patient", "Febrile neutropenia — other sources"],["New murmur, persistent bacteraemia", "Endocarditis"],["Swollen arm", "Line-associated thrombosis ± septic thrombophlebitis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Paired blood cultures (line lumen and peripheral) before antibiotics, same volume.${r(1)}</li><li>Catheter tip culture only when removed for suspected CRBSI.${r(1)}</li><li>Swab exit-site pus.</li><li>Echocardiography for S. aureus or persistent bacteraemia; Doppler if limb swelling.</li></ul>
` },

{ id: "staging", title: "Management tool", html: `
<p>Enter organism and features: the tool advises line removal and duration (IDSA 2009 recalled).</p>
<div class="calc" data-calc="crbsiplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Empirical: vancomycin; add gram-negative cover (e.g. piperacillin-tazobactam/cefepime) if neutropenic, septic or femoral line; add antifungal if TPN, femoral line, prolonged broad-spectrum antibiotics or Candida colonisation ${LB.exp()}.</li><li>Remove line: S. aureus, Pseudomonas, Candida, mycobacteria, tunnel/port-pocket infection, septic shock, endocarditis, suppurative thrombophlebitis, or bacteraemia &gt; 72 h on therapy ${LB.exp()}.</li><li>Durations: uncomplicated S. aureus ≥ 14 days from first negative culture (complicated 4–6 weeks); coagulase-negative staph 5–7 days if removed; gram-negative 7–14 days; Candida 14 days after first negative culture ${LB.exp()}.</li><li>Salvage of long-term line (coagulase-negative staph, some gram-negatives): systemic therapy + antibiotic lock.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("vancomycin")}; ${dr("piptazo")} or ${dr("meropenem")} for gram-negatives; ${dr("cloxacillin")}/${dr("cefazolin")} for MSSA; echinocandin or ${dr("fluconazole")} for Candida (see invasive-candidiasis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Haemodialysis: line often needed — exchange over guidewire in selected cases; dose by dialysis.</li><li>Neonates/children: umbilical and PICC lines; weight-based dosing.</li><li>Neutropenic: treat as febrile neutropenia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rigors when TPN line flushed, S. aureus in both cultures", "Remove line, IV cloxacillin, echo, ≥ 14 days"],["CoNS in one of two sets, well", "Possible contaminant — repeat cultures"],["Candida from dialysis line", "Remove, echinocandin, eye exam, 14 days after clearance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Septic shock, endocarditis, septic thrombophlebitis, osteomyelitis, metastatic abscesses, endophthalmitis (Candida).</p>
` },

{ id: "followup", title: "Prevention bundle", html: `
<ul><li>Hand hygiene, maximal sterile barrier, chlorhexidine-alcohol skin prep, avoid femoral site, ultrasound guidance.</li><li>Daily review of need; remove unnecessary lines; scrub the hub; chlorhexidine dressings ${LB.exp()}.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever with central line", [F.s("Paired cultures, examine site"), F.a, F.s("Empirical vancomycin ± GN/antifungal"), F.a, F.d("SA, Pseudomonas, Candida, tunnel, shock?"), F.b([["Yes", F.e("Remove line; full course; echo for SA")], ["No", F.e("Consider salvage with lock; reassess at 72 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Culturing only from the line", "Can't confirm source", "Paired cultures"],["Keeping line with S. aureus", "Relapse, endocarditis", "Remove"],["Short course for S. aureus", "Metastatic infection", "≥ 14 days, echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "DTP threshold?", "Line culture positive ≥ 2 h before peripheral.")}
${qa("Intern/MO", "Organisms mandating removal?", "S. aureus, Pseudomonas, Candida, mycobacteria.")}
${qa("Specialist", "Uncomplicated S. aureus CRBSI duration?", "≥ 14 days from first negative culture, after echo.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mermel LA et al. IDSA guidelines for the diagnosis and management of intravascular catheter-related infection (2009), via tables (PMC4039170) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4039170" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">UNMC clinical pathway: management of CRBSI (2009) (via search summary). <a href="https://www.unmc.edu/intmed/_documents/id/asp/clinicpath-management-crbsi-2009.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">Comparison of CRBSI diagnostic methods (PMC5332080) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5332080/table/table2-2054358116669129" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IDSA diagnosis", "<span class='warn'>Search summary</span>", "DTP, ratios"],["Removal, durations", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "crbsiplan"]], "qc")}
` }
]
});
