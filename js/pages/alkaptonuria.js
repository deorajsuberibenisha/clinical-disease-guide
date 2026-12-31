/* Alkaptonuria (ochronosis) — NEW (batch N-409, 22 Dec 2026). Related: oa-adult, aortic-stenosis, stones-adult, hyperpigmentation-approach, inborn-errors-metabolism, spondyloarthritis-adult, lbp-adult, genetic-counselling, hand-osteoarthritis, achilles-tendon-rupture. Sources (search summaries): SONIA 2 Lancet Diabetes Endocrinol 2020 (design, 138 patients, 10 mg); OJRD 2022 (s13023-022-02606-0 — joint replacement analysis); PMC6986890, PMC3980914 (DevelopAKUre design, earlier NIH trial); TACG 2020 (S186773 — mechanism); PMC11152741; ClinicalTrials NCT01916382. Urine/infant signs, ochronosis sites, arthropathy pattern, cardiac/stone involvement, nitisinone effects, diet, eye checks, vitamin C recalled, marked. Calculator: akucalc. */
registerPage({
id: "alkaptonuria",
title: "Alkaptonuria (ochronosis)",
subtitle: "Reviews and SONIA 2 trial (via search summary): rare autosomal recessive multisystem disease from homogentisate 1,2-dioxygenase (HGD) variants with accumulation of homogentisic acid (HGA); nitisinone blocks 4-hydroxyphenylpyruvate dioxygenase, reducing HGA production; SONIA 2 — 4-year open-label evaluator-blinded randomised trial, 138 patients ≥ 25 years, nitisinone 10 mg daily vs no treatment (Lancet Diabetes Endocrinol 2020); earlier NIH 2 mg trial biochemically effective but clinically inconclusive; joint replacement incidence ~6.5% vs 7.1% (NAC 2 mg data). Recalled: urine darkens on standing/alkalinisation (nappies stain black in infancy) — often only sign in childhood; ochronosis from 30s — blue-black pigmentation of ear cartilage, sclera (between cornea and canthus), skin of hands; arthropathy — early spine (disc calcification, ankylosis), large joints (knees, hips, shoulders), tendon ruptures; cardiac — aortic stenosis, valve calcification, coronary calcification; kidney and prostate stones; nitisinone approved (EU) for adults — slows progression; side effects raised tyrosine (keratopathy, corneal crystals) — low-protein/low-tyrosine/phenylalanine diet, eye checks; analgesia, physiotherapy, joint replacement, echocardiography surveillance; vitamin C not proven.",
age: "Lifelong (dark urine in infancy; symptoms from 30s)", specs: ["rheum","medicine","ortho"],
keywords: ["alkaptonuria","ochronosis","homogentisic acid","black urine","dark urine on standing","blue black ear cartilage","nitisinone","ochronotic arthropathy","black nappy","early spinal arthritis disc calcification"],
related: ["oa-adult","aortic-stenosis","stones-adult","hyperpigmentation-approach","inborn-errors-metabolism","spondyloarthritis-adult","lbp-adult","genetic-counselling","hand-osteoarthritis","achilles-tendon-rupture"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Urine that turns black on standing (or black-stained nappies), and in adulthood blue-black ear cartilage and eye pigment with early severe spine and large-joint arthritis, heart valve calcification and stones, is alkaptonuria; measure urine homogentisic acid, start nitisinone in adults (with a low-protein diet and eye checks for tyrosine crystals), and provide joint, cardiac and kidney surveillance.${r(1,2)}</p>
<div class="glance">
<div><h4>Urine</h4><p>Darkens.</p></div>
<div><h4>Pigment</h4><p>Ears, sclera.</p></div>
<div><h4>Joints</h4><p>Spine, knees.</p></div>
<div><h4>Heart</h4><p>Aortic stenosis.</p></div>
<div><h4>Drug</h4><p>Nitisinone.</p></div>
<div><h4>Watch</h4><p>Tyrosine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, black urine on standing or unusually early spinal arthritis with ear pigmentation should prompt urine HGA testing via referral labs; nitisinone is not locally available — refer; provide analgesia (${dr("paracetamol")}), physiotherapy and echocardiography ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 250,000–1,000,000; higher in Slovakia and Dominican Republic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Blocked tyrosine catabolism raises HGA, which oxidises to a pigmented polymer binding collagen in cartilage, tendons, valves and skin, making them brittle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Clinical benefit of nitisinone on joints is still being defined.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dark urine, black sweat staining.</li><li>Ochronosis: ear cartilage, sclera, nails, hands.</li><li>Spine pain/stiffness, large joint arthritis, tendon/ligament rupture.</li><li>Aortic stenosis, stones (kidney, prostate, salivary).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Osteoarthritis", "Older, no pigment, normal HGA"],["Ankylosing spondylitis", "Sacroiliitis, HLA-B27"],["Porphyria", "Urine porphyrins"],["Drug-induced ochronosis (hydroquinone)", "Face only, topical use"],["Myoglobinuria/haematuria", "Dipstick blood positive"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine HGA (gas chromatography–mass spectrometry); HGD genetics.</li><li>Spine and joint X-rays (disc calcification); echocardiography; renal ultrasound.</li><li>On nitisinone: plasma tyrosine, slit-lamp exam.</li></ul>
` },

{ id: "staging", title: "Alkaptonuria tool", html: `
<p>Enter values: the tool suggests surveillance and nitisinone monitoring.</p>
<div class="calc" data-calc="akucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nitisinone 10 mg daily in adults (specialist).${r(1,2)}</li><li>Low-protein diet when on nitisinone; monitor tyrosine.</li><li>Analgesia, physiotherapy, joint replacement.</li><li>Echocardiography, valve surgery when indicated; stone management.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Nitisinone: keratopathy, rash, low platelets/WBC — eye checks; tyrosine target below ~500 µmol/L (recalled).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: diagnosis from dark urine; nitisinone not routine.</li><li>Pregnancy: limited nitisinone data.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young adult with severe lumbar stiffness, black ear cartilage", "Urine HGA"],["Eye irritation on nitisinone", "Slit lamp, tyrosine, diet"],["Joint surgery finds black cartilage", "Diagnose alkaptonuria"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, fractures, tendon rupture, valve disease, renal failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly: joints, echo, renal, eye and tyrosine checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dark urine / early arthritis with pigment", [F.s("Urine HGA"), F.a, F.d("HGA raised?"), F.b([["Yes", F.e("Nitisinone (adult), surveillance")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring black nappies", "Delayed diagnosis", "Test HGA"],["Nitisinone without diet/eye checks", "Keratopathy", "Monitor tyrosine"],["Missing aortic stenosis", "Heart failure", "Echo surveillance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Accumulating metabolite?", "Homogentisic acid.")}
${qa("Intern/MO", "Classic urine sign?", "Darkens on standing.")}
${qa("Specialist", "Main side effect of nitisinone?", "Hypertyrosinaemia with keratopathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Efficacy and safety of once-daily nitisinone (SONIA 2) (via search summary). <a href="https://usiena-air.unisi.it/bitstream/11365/1115671/4/THELANCETDE-D-20-00224_R1.pdf" target="_blank" rel="noopener">Lancet D&amp;E</a></li>
<li id="ref-2">Nitisinone and joint replacement in alkaptonuria (via search summary). <a href="https://ojrd.biomedcentral.com/articles/10.1186/s13023-022-02606-0" target="_blank" rel="noopener">OJRD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene, HGA, nitisinone mechanism, SONIA 2 design", "<span class='warn'>Search summary</span>", "Trials/reviews"],["Clinical features, monitoring, diet", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "akucalc"]], "qc")}
` }
]
});
