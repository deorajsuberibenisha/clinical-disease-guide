/* Urinalysis and urine dipstick interpretation — NEW (batch N-165, 22 Dec 2026). Related: uti-adult, uti-child, uti-preg, haematuria-adult, haematuria-child, proteinuria-approach, glomerular-adult, dka-adult, stones-adult, rhabdomyolysis, nephrotic-child. Sources (search summaries): AAFP 2006 (FPIN): nitrite/LE sensitivity highest in primary care, lowest in pregnancy. AAFP 2013 FPIN: positive nitrite more informative; negative nitrite and LE lowers UTI odds ~40–60%. AAFP letter 2005 meta-analysis: nitrite sensitivity ~50%, specificity ~95%. AAFP POEM 2025 febrile infants 2–6 months: nitrite or LE ≥ 1+ sensitivity 90.2%, specificity 92.6%. Dipstick blood/myoglobin, casts, specific gravity meanings, timing (read at stated times) recalled, marked. Calculator: uacalc. */
registerPage({
id: "urinalysis-interpretation",
title: "Urinalysis and urine dipstick interpretation",
subtitle: "The urine dipstick is cheap and quick but easy to misread. Nitrite is specific but insensitive for UTI, and a negative nitrite plus leukocyte esterase helps rule out UTI in low-risk patients. Blood on the dipstick needs microscopy, and protein needs quantification. Glucose, ketones and specific gravity give clues to diabetes, DKA and hydration. Interpret every result with symptoms.",
age: "All ages", specs: ["medicine","paeds","neph","uro"],
keywords: ["urinalysis","urine dipstick","urine test strip","nitrite","leukocyte esterase","urine microscopy","pyuria","haematuria dipstick","proteinuria dipstick","ketonuria","glycosuria","specific gravity","urine casts"],
related: ["uti-adult","uti-child","uti-preg","haematuria-adult","haematuria-child","proteinuria-approach","glomerular-adult","dka-adult","stones-adult","rhabdomyolysis","nephrotic-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nitrite: specificity ~95%, sensitivity ~50%;${r(3)} negative nitrite and LE lowers UTI odds but symptomatic patients may still need culture;${r(1,2)} in febrile infants nitrite or LE ≥ 1+ is ~90% sensitive.${r(4)}</p>
<div class="glance">
<div><h4>Nitrite +</h4><p>Likely UTI.</p></div>
<div><h4>LE +</h4><p>Pyuria.</p></div>
<div><h4>Blood +</h4><p>Microscopy.</p></div>
<div><h4>Protein +</h4><p>Quantify (ACR/PCR).</p></div>
<div><h4>Ketones</h4><p>Fasting, DKA.</p></div>
<div><h4>Glucose</h4><p>Check blood sugar.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dipsticks are available at BHUs; culture is available at district and referral hospitals ${LB.loc()}. Strips spoil with heat and humidity — keep lids closed and check expiry ${LB.loc()}. Treat asymptomatic bacteriuria only in pregnancy and before urological procedures ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Use a fresh midstream clean-catch sample; read each pad at the stated time ${LB.exp()}.</p>
` },

{ id: "patho", title: "How the pads work", html: `
${tbl(["Pad", "Detects", "False positive", "False negative"], [["Nitrite", "Gram-negative bacteria reducing nitrate", "Contamination, stale sample", "Frequent voiding, Enterococcus, Staph saprophyticus"],["Leukocyte esterase", "White cells", "Contamination, vaginal discharge", "High glucose/protein, antibiotics"],["Blood", "Haemoglobin, myoglobin", "Menstruation, myoglobin (rhabdo)", "Vitamin C"],["Protein", "Albumin", "Alkaline urine, concentrated", "Light chains (not detected)"],["Glucose", "Glycosuria", "—", "Vitamin C"],["Ketones", "Acetoacetate", "Some drugs", "β-hydroxybutyrate not detected"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dipstick accuracy varies with population (pregnancy, older adults, children).${r(1,4)}</p>
` },

{ id: "presentation", title: "When to send culture", html: `
<ul><li>Children with suspected UTI, pregnancy, men, recurrent/complicated UTI, catheterised patients with sepsis, treatment failure.</li><li>Not routinely in older adults without urinary symptoms (asymptomatic bacteriuria common).</li></ul>
` },

{ id: "ddx", title: "Differential patterns", html: `
<p>Blood + protein + red cell casts → glomerulonephritis; blood without red cells → myoglobin/haemoglobin; glucose + ketones → DKA; ketones alone → starvation/vomiting; pyuria without bacteria → TB, chlamydia, stones (sterile pyuria).</p>
` },

{ id: "invest", title: "Microscopy", html: `
<ul><li>RBC &gt; 3/hpf = microscopic haematuria; dysmorphic RBCs/casts → glomerular.</li><li>WBC casts → pyelonephritis/interstitial nephritis; granular "muddy brown" casts → ATN.</li></ul>
` },

{ id: "staging", title: "Dipstick interpreter", html: `
<p>Enter dipstick results and context: the tool interprets the pattern.</p>
<div class="calc" data-calc="uacalc"></div>
` },

{ id: "manage", title: "Management by result", html: `
<ul><li>UTI symptoms + nitrite/LE: treat per UTI guideline; culture if indicated.</li><li>Isolated microscopic haematuria: repeat, microscopy; refer per haematuria pathway (age, smoking).</li><li>Proteinuria ≥ 1+: ACR/PCR, renal function, BP.</li><li>Glycosuria: blood glucose/HbA1c; ketones with high glucose → check for DKA.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("nitrofurantoin")} for uncomplicated cystitis; ${dr("ceftriaxone")} for pyelonephritis/sepsis per guideline.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: catheter or suprapubic sample if bag sample positive.</li><li>Pregnancy: screen for asymptomatic bacteriuria with culture.</li><li>Elderly: do not dipstick to diagnose UTI in confusion without urinary symptoms.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Confused nursing-home patient, dipstick positive, no urinary symptoms", "Look for other causes; avoid treating bacteriuria alone"],["Blood 3+, no RBC on microscopy, CK high", "Rhabdomyolysis"],["Sterile pyuria repeatedly", "TB, chlamydia, stones"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Over-treatment of asymptomatic bacteriuria (resistance, C. difficile); missed glomerular disease or malignancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat urinalysis after treatment of haematuria-associated UTI to confirm clearance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dipstick result", [F.s("Symptoms? Clean sample?"), F.a, F.d("Nitrite/LE + with urinary symptoms?"), F.b([["Yes", F.e("UTI — treat; culture if indicated")], ["No", F.e("Interpret blood/protein/glucose/ketones by pattern")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating positive dipstick in asymptomatic elderly", "Resistance, harm", "Symptoms first"],["Negative nitrite = no UTI", "Misses ~half", "Consider LE, symptoms, culture"],["Blood on dipstick = haematuria", "Myoglobin missed", "Microscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which pad is most specific for UTI?", "Nitrite.")}
${qa("Intern/MO", "Dipstick blood with no RBC on microscopy?", "Myoglobinuria or haemoglobinuria.")}
${qa("Specialist", "Red cell casts indicate?", "Glomerular bleeding (glomerulonephritis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FPIN Clinical Inquiries. Urine dipstick for UTI. Am Fam Physician 2006 (via search summary). <a href="https://www.aafp.org/afp/2006/0101/p129" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">FPIN Clinical Inquiries. Am Fam Physician 2013 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2013/0515/od2.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Letters: dipstick meta-analysis. Am Fam Physician 2005 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2005/1201/p2180.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-4">POEMs: UTI in febrile infants. Am Fam Physician 2025 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2025/1000/poems-uti-febrile-infants.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Nitrite/LE accuracy", "<span class='warn'>Search summary</span>", "AAFP"],["Pad interferences, casts", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "uacalc"]], "qc")}
` }
]
});
