/* Necrotising (malignant) otitis externa — NEW (batch N-384, 22 Dec 2026). Related: otitis-adult, ear-pain-approach, otomycosis, dm-adult, diabetes-older-adults, bells-palsy-adult, cerebral-venous-thrombosis, septic-arthritis-adult, facial-pain-approach, ct-head-interpretation. Sources (search summaries): multi-specialty evidence-based NOE guideline (Hopkins et al., J Laryngol Otol 2020, PubMed 32498757 — case definition, ceftazidime/ciprofloxacin 3+3 weeks); NHS Lothian antimicrobial guidance (reviewed 2026 — CT ± MRI, complicated features); Sydney Eye and Ear malignant otitis externa guideline (no firm criteria, beta-lactam then cipro); PMC10331632, PMC10335042, PMC9257435 reviews; MSD Manual. Night pain, granulation site, biopsy, fungal causes, monitoring and relapse recalled, marked. Calculator: noecalc. */
registerPage({
id: "necrotising-otitis-externa",
title: "Necrotising (malignant) otitis externa",
subtitle: "Guidance and reviews (via search summary): no firm diagnostic criteria — diagnosis rests on strong clinical suspicion plus microbiology and CT and/or MRI (UK working definition: otalgia or otorrhoea with consistent CT/MRI changes); MRI more sensitive for soft-tissue and skull-base marrow involvement; risk factors — diabetes, age ≥ 80, immunocompromise; Pseudomonas aeruginosa classic, rising fluoroquinolone resistance; NHS Lothian standard regimen — 3 weeks IV ceftazidime plus oral ciprofloxacin, then 3 weeks oral ciprofloxacin alone (median 6 weeks); reviews 6 weeks to 3 months; complicated disease — facial or lower cranial nerve palsy, venous sinus thrombosis, marrow oedema extending across skull base; Australian guideline — IV antipseudomonal beta-lactam then oral ciprofloxacin if sensitive. Recalled: severe night pain out of proportion, granulation tissue at bony-cartilaginous junction on canal floor, failure of topical therapy, raised CRP/ESR; biopsy to exclude carcinoma; fungal (Aspergillus) in some; glycaemic control; monitor CRP and imaging; relapse up to 1 year;",
age: "Older adults, especially with diabetes or immunosuppression", specs: ["ent","id","endo"],
keywords: ["necrotising otitis externa","malignant otitis externa","skull base osteomyelitis","necrotizing external otitis","severe ear pain diabetic","ear canal granulation","Pseudomonas ear infection","facial palsy ear infection","otitis externa not responding"],
related: ["otitis-adult","ear-pain-approach","otomycosis","dm-adult","diabetes-older-adults","bells-palsy-adult","cerebral-venous-thrombosis","septic-arthritis-adult","facial-pain-approach","ct-head-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An ear canal infection that spreads into the skull base bone, mainly in older people with diabetes or weak immunity, usually caused by Pseudomonas: suspect it when ear pain is severe (worse at night), discharge persists despite drops and there is granulation tissue in the canal floor; check CRP, swab, CT/MRI, biopsy to exclude cancer, and treat for at least 6 weeks with anti-pseudomonal antibiotics (IV ceftazidime plus oral ciprofloxacin, then ciprofloxacin) with tight glucose control — cranial nerve palsies mean complicated disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Elderly, diabetic.</p></div>
<div><h4>Sign</h4><p>Night pain, granulation.</p></div>
<div><h4>Bug</h4><p>Pseudomonas.</p></div>
<div><h4>Image</h4><p>CT ± MRI.</p></div>
<div><h4>Treat</h4><p>≥ 6 weeks.</p></div>
<div><h4>Complicated</h4><p>Nerve palsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any diabetic elder with ear pain and discharge not settling after 1–2 weeks of drops should be referred to ENT at JDWNRH or the regional referral hospital for CT and culture; ceftazidime and ciprofloxacin are on the essential list, and glucose control is part of treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mortality has fallen with prolonged antibiotics but remains significant with cranial nerve involvement (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Infection spreads through fissures of Santorini into the temporal bone and skull base, causing osteomyelitis and cranial neuropathies (VII, then IX–XII).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration (6 weeks to 3 months), IV vs oral, and imaging for monitoring.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe otalgia, worse at night; headache; otorrhoea.</li><li>Granulation tissue at canal floor.</li><li>Facial palsy, hoarseness, dysphagia (late).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Simple otitis externa, otomycosis, ear canal carcinoma, cholesteatoma, nasopharyngeal carcinoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP/ESR, glucose/HbA1c, culture (bacterial and fungal) before antibiotics.</li><li>CT temporal bone; MRI for extent.</li><li>Biopsy of granulation tissue.</li></ul>
` },

{ id: "staging", title: "NOE tool", html: `
<p>Enter features: the tool estimates likelihood and suggests treatment.</p>
<div class="calc" data-calc="noecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics guided by culture: IV ceftazidime + oral ciprofloxacin 3 weeks, then ciprofloxacin 3 weeks (longer if complicated).${r(1,2)}</li><li>Aural toilet, topical anti-pseudomonal drops.</li><li>Tight glucose control.</li><li>Monitor pain, CRP; repeat imaging if poor response.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ciprofloxacin")} 750 mg twice daily; ceftazidime 2 g every 8 hours IV; ${dr("insulin_soluble")} for glycaemic control; analgesia (${dr("paracetamol")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Fungal NOE: antifungals (voriconazole) per specialist.</li><li>Renal impairment: adjust doses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, otitis externa for 3 weeks, night pain", "CRP, CT, swab"],["New facial palsy", "Complicated — longer IV therapy"],["Cipro-resistant Pseudomonas", "IV therapy per microbiology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cranial nerve palsies, venous sinus thrombosis, meningitis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly CRP and symptoms; follow 1 year for relapse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent otitis externa", [F.s("Risk factors, night pain, granulation?"), F.a, F.d("Suspect NOE?"), F.b([["Yes", F.e("CT/MRI, culture, 6 weeks antibiotics")], ["No", F.e("Drops, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated drops for diabetic with severe pain", "Skull base spread", "Think NOE"],["No biopsy", "Missed carcinoma", "Biopsy granulation"],["Stopping at 2 weeks", "Relapse", "≥ 6 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual organism?", "Pseudomonas aeruginosa.")}
${qa("Intern/MO", "Key risk factor?", "Diabetes in older adults.")}
${qa("Specialist", "First cranial nerve affected?", "Facial nerve.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Multi-specialty guideline for NOE (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32498757/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NHS Lothian — Necrotising otitis externa (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/antimicrobial-prescribing-nhs-lothian/body-systems/ear-nose-throat-infections/necrotising-otitis-externa" target="_blank" rel="noopener">Right Decisions</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, regimen, complicated features", "<span class='warn'>Search summary</span>", "Guidelines"],["Clinical signs, monitoring", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "noecalc"]], "qc")}
` }
]
});
