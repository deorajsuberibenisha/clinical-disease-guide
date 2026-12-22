/* Blood culture — taking and interpreting — NEW (batch N-165, 22 Dec 2026). Related: sepsis-adult, fever-approach, endocarditis-adult, central-line-infection, enteric-adult, amr-stewardship, invasive-candidiasis, postoperative-fever, isolation-precautions. Sources (search summaries): CDC blood culture contamination primary measure: skin commensal in one set of a multi-set collection = probable contamination (clinical correlation). PMC156489: two sets with same organism — chance both are contaminants very low. TTP: contaminants longer (~24.6 vs ~14 h, PMC8774077); 20-h cut-off proposed (Okayama); TTP &gt; 20 h linked to low colony counts (PMC2756952). One S. aureus bottle usually clinically significant (PMC8774077). CDC core elements blood culture fact sheet. Volume 20 mL per set (10 mL per bottle), two sets before antibiotics, repeat cultures for S. aureus, echo, 14 days therapy recalled, marked. Calculator: bccalc. */
registerPage({
id: "blood-culture-interpretation",
title: "Blood culture — taking and interpreting",
subtitle: "Blood cultures guide antibiotic choice in sepsis, but contamination is common and leads to unnecessary antibiotics. Take two sets from separate sites, well filled and with aseptic technique, before antibiotics. A skin organism such as coagulase-negative staphylococci in one of two sets is usually a contaminant. Staphylococcus aureus, Gram-negative rods, Streptococcus pneumoniae and Candida are almost always real and need full treatment.",
age: "All ages", specs: ["id","medicine","emerg"],
keywords: ["blood culture","blood culture interpretation","bacteraemia","contaminant","coagulase-negative staphylococci","CoNS","time to positivity","Staphylococcus aureus bacteraemia","positive blood culture","blood culture contamination","candidaemia"],
related: ["sepsis-adult","fever-approach","endocarditis-adult","central-line-infection","enteric-adult","amr-stewardship","invasive-candidiasis","postoperative-fever"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Skin organism in one of several sets = probable contaminant;${r(1)} same organism in two sets rarely contamination;${r(2)} shorter time to positivity favours true infection;${r(3,4)} S. aureus in one bottle is significant.${r(3)}</p>
<div class="glance">
<div><h4>Take</h4><p>2 sets, 2 sites.</p></div>
<div><h4>Volume</h4><p>~20 mL per set.</p></div>
<div><h4>When</h4><p>Before antibiotics.</p></div>
<div><h4>CoNS 1/2</h4><p>Usually contaminant.</p></div>
<div><h4>S. aureus</h4><p>Always real.</p></div>
<div><h4>Fast TTP</h4><p>True infection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Automated blood culture systems are available at JDWNRH and regional referral hospitals; district hospitals send samples — label time collected and keep at room temperature (do not refrigerate) ${LB.loc()}. Salmonella Typhi is a common true isolate in febrile patients ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Contamination rates above ~3% suggest technique problems ${LB.exp()}. A single set misses many bacteraemias.</p>
` },

{ id: "patho", title: "Technique", html: `
<ul><li>Hand hygiene, gloves; clean skin with 2% chlorhexidine in 70% alcohol and let it dry; disinfect bottle tops.</li><li>Avoid drawing from existing lines unless line infection suspected (then paired line + peripheral).</li><li>Fill adequately (adults ~8–10 mL per bottle); children by weight ${LB.exp()}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TTP cut-offs for contamination vary between studies.${r(3,4)}</p>
` },

{ id: "presentation", title: "Usually true pathogens", html: `
<p>S. aureus, Streptococcus pneumoniae, β-haemolytic streptococci, Enterobacterales (E. coli, Klebsiella, Salmonella), Pseudomonas, Candida, Brucella, Listeria.</p>
` },

{ id: "ddx", title: "Usually contaminants (if one set)", html: `
<p>Coagulase-negative staphylococci, Corynebacterium, Bacillus (non-anthracis), Cutibacterium, Micrococcus, viridans streptococci (context) — unless prosthetic material, line or repeat positives.</p>
` },

{ id: "invest", title: "Investigations after a positive", html: `
<ul><li>Gram stain report guides empirical change; await identification and susceptibility.</li><li>S. aureus: repeat cultures at 48–72 h, echocardiography, look for source ${LB.exp()}.</li><li>Candida: ophthalmology review, remove lines.</li></ul>
` },

{ id: "staging", title: "Positive culture interpreter", html: `
<p>Enter organism, sets and context: the tool estimates significance.</p>
<div class="calc" data-calc="bccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>True bacteraemia: targeted antibiotics; source control (drain abscess, remove line).</li><li>Probable contaminant: review patient; repeat cultures if uncertain; avoid automatic vancomycin.</li><li>S. aureus bacteraemia: IV cloxacillin (MSSA) or vancomycin (MRSA), at least 14 days, longer if complicated ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("cloxacillin")}; ${dr("vancomycin")}; ${dr("ceftriaxone")}; ${dr("meropenem")} for resistant Gram-negatives per microbiology; ${dr("fluconazole")} for candidaemia (step-down).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: one adequate-volume culture (≥ 1 mL); CoNS significant in preterm with lines.</li><li>Prosthetic valves/devices: CoNS may be true pathogens.</li><li>Neutropenic fever: cultures from each lumen plus peripheral.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CoNS 1 of 2 sets at 30 h, patient well", "Probable contaminant — no treatment, review"],["CoNS 2 of 2, central line, fever", "Line infection — treat, consider removal"],["S. aureus 1 of 2 sets", "Treat as true bacteraemia; repeat cultures, echo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unnecessary antibiotics and prolonged stay from contaminants; endocarditis, metastatic infection from undertreated S. aureus.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor clearance (repeat cultures for S. aureus and Candida); audit contamination rates.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Positive blood culture", [F.s("Organism, number of sets, TTP, patient state"), F.a, F.d("Skin commensal in 1 set, well patient?"), F.b([["Yes", F.e("Probable contaminant — review, repeat if unsure")], ["No", F.e("True bacteraemia — targeted therapy, source control")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single set", "Can't judge contamination", "Two sets"],["Drawing after antibiotics", "False negative", "Before first dose"],["Dismissing S. aureus as contaminant", "Endocarditis, death", "Always treat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common blood culture contaminant?", "Coagulase-negative staphylococci.")}
${qa("Intern/MO", "Organism never treated as contaminant?", "Staphylococcus aureus.")}
${qa("Specialist", "What does short time to positivity suggest?", "True bacteraemia (higher inoculum).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Blood culture contamination rate — primary measure (via search summary). <a href="https://www.cdc.gov/lab-quality/php/prevent-adult-blood-culture-contamination/primary-measure.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Weinstein MP. Blood culture contamination: persisting problems (PMC156489) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC156489" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CoNS bacteraemia vs contamination and time to positivity (PMC8774077) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8774077" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Quantitative blood culture and time to positivity (PMC2756952) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2756952" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-5">CDC Core Elements. Blood culture fact sheet (via search summary). <a href="https://cdc.gov/antibiotic-use/core-elements/pdfs/fs-bloodculture-508.pdf" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Contaminant rules, TTP, S. aureus", "<span class='warn'>Search summary</span>", "CDC/PMC"],["Volumes, SAB management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bccalc"]], "qc")}
` }
]
});
