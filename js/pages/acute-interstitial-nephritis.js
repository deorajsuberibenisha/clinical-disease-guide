/* Acute interstitial nephritis — NEW (batch N-221, 22 Dec 2026). Related: aki-adult, ckd-adult, urinalysis-interpretation, renal-function-tests, penicillin-allergy, igg4-related-disease, sarcoidosis, immune-checkpoint-inhibitor-toxicity, leptospirosis, stress-ulcer-prophylaxis. Sources (search summaries): AIN reviews (Nat Rev Nephrol 2010 doi 10.1038/nrneph.2010.71; PubMed 25324356; PubMed 25599729 drug-induced AIN pathology/pathogenesis/treatment; NDT 30(9):1472 gfu326; PMC5607987; PubMed 25079860 AIN reappraisal; Epocrates; PMC4326856; PubMed 20336051; BMJ Best Practice references): drug-induced AIN most common, antimicrobials and NSAIDs most frequent, PPIs emerging; classic triad rash/eosinophilia/fever (mostly antibiotics) largely replaced by oligosymptomatic presentations; eosinophilia insensitive; stopping drug is mainstay; steroids if no improvement within 3–5 days; less benefit after fibrosis; unproven in RCTs; urine eosinophils usefulness questioned (2013 paper, not verified). Proportion of AKI, other causes, biopsy, doses recalled, marked. Calculator: aincalc. */
registerPage({
id: "acute-interstitial-nephritis",
title: "Acute interstitial nephritis",
subtitle: "Acute interstitial nephritis (AIN) is immune-mediated inflammation of the renal interstitium and tubules. It accounts for about 15–20% of biopsied AKI. Drugs cause most cases (70%+): antibiotics (penicillins, cephalosporins, ciprofloxacin, rifampicin, sulfonamides), NSAIDs (often with nephrotic-range proteinuria), PPIs (increasingly common, often in older people), allopurinol, diuretics, 5-ASA and immune checkpoint inhibitors. Other causes: infections (leptospirosis, streptococcal, viral), sarcoidosis, Sjögren syndrome, TINU syndrome and IgG4-related disease. Onset is days to weeks after a new drug (sooner on re-exposure). The classic triad of fever, rash and eosinophilia occurs in < 10–15%; most cases present as an unexplained rise in creatinine. Urine shows sterile pyuria, white cell casts and low-grade proteinuria. Urine eosinophils are unreliable. Ultrasound shows normal or enlarged kidneys. Kidney biopsy is the gold standard (interstitial infiltrate with eosinophils, tubulitis). Management: Stop the culprit drug promptly; this is the mainstay. Record the allergy and avoid re-exposure; Supportive care for AKI; Corticosteroids if no improvement within 3–5 days of stopping the drug (prednisolone about 1 mg/kg, maximum 60 mg, tapered over 4–8 weeks; IV methylprednisolone pulses if severe), ideally after biopsy. Early treatment (within 7–14 days) gives better recovery, but RCT evidence is lacking; Delay leads to fibrosis and CKD.",
age: "Adults (all ages)", specs: ["neph","medicine"],
keywords: ["acute interstitial nephritis","AIN","drug-induced nephritis","PPI nephritis","NSAID kidney","tubulointerstitial nephritis","white cell casts","sterile pyuria","TINU","steroids interstitial nephritis","checkpoint inhibitor nephritis","AKI biopsy"],
related: ["aki-adult","ckd-adult","urinalysis-interpretation","renal-function-tests","penicillin-allergy","igg4-related-disease","sarcoidosis","immune-checkpoint-inhibitor-toxicity","leptospirosis","stress-ulcer-prophylaxis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mostly drug-induced (antibiotics, NSAIDs, PPIs); the classic triad is rare; stop the drug, and give steroids if no improvement within 3–5 days (benefit unproven in RCTs, less once fibrosis develops).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Drugs (PPI, NSAID, antibiotics).</p></div>
<div><h4>Triad</h4><p>Rare.</p></div>
<div><h4>Urine</h4><p>Pyuria, WBC casts.</p></div>
<div><h4>Confirm</h4><p>Biopsy.</p></div>
<div><h4>Do</h4><p>Stop drug.</p></div>
<div><h4>Steroids</h4><p>If no recovery 3–5 d.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Long-term PPIs and over-the-counter NSAIDs are common in Bhutan — review them in any unexplained rise in creatinine; biopsy is available only at referral level ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>An under-recognised, often reversible cause of AKI ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>T-cell mediated hypersensitivity to drug-hapten in the interstitium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid timing and benefit.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic creatinine rise; fever, rash, arthralgia in some.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ATN, pre-renal AKI, GN, obstruction, pyelonephritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&E, urinalysis/microscopy, urine protein.</li><li>FBC (eosinophils), ultrasound, biopsy.</li></ul>
` },

{ id: "staging", title: "AIN tool", html: `
<p>Tick features: the tool estimates likelihood and actions.</p>
<div class="calc" data-calc="aincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop culprit.${r(2)}</li><li>Steroids if no recovery.${r(1)}</li><li>Supportive AKI care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; culprit examples: ${dr("omeprazole")}, ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly on PPI: common.</li><li>Checkpoint inhibitor: oncology-guided steroids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Creatinine doubles 3 weeks after new PPI", "Stop PPI, urinalysis, refer"],["No recovery at 1 week", "Biopsy + steroids"],["Needs antibiotic again", "Choose unrelated class"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD, dialysis dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine until stable; allergy record.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained AKI", [F.s("Review drugs, urinalysis"), F.a, F.d("Likely AIN?"), F.b([["Yes", F.e("Stop drug; steroids if no recovery 3–5 d")], ["No", F.e("Other AKI causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for the triad", "Missed diagnosis", "Suspect in any AKI"],["Relying on urine eosinophils", "Poor accuracy", "Biopsy"],["Re-prescribing culprit", "Recurrence", "Allergy record"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Drugs.")}
${qa("Intern/MO", "Urine finding?", "Sterile pyuria, WBC casts.")}
${qa("Specialist", "When steroids?", "No improvement 3–5 days after stopping drug.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Drug-induced AIN: pathology, pathogenesis and treatment (PubMed 25599729) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25599729/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AIN — a reappraisal and update (PubMed 25079860) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25079860/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Nature Reviews Nephrology AIN review (via search summary). <a href="https://doi.org/10.1038/nrneph.2010.71" target="_blank" rel="noopener">Nat Rev Nephrol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, triad rarity, stop drug, steroid timing", "<span class='warn'>Search summary</span>", "Reviews"],["Proportion, doses, biopsy findings", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aincalc"]], "qc")}
` }
]
});
