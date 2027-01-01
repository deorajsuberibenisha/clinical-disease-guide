/* DPD deficiency and fluoropyrimidine toxicity — NEW (batch N-462, 22 Dec 2026). Related: palmar-plantar-erythrodysaesthesia, colorectal-cancer-adult, breast-cancer-adult, oral-mucositis, chemo-symptoms, neutropenia-approach, immune-checkpoint-colitis, methotrexate-toxicity, drug-induced-liver-injury, cisplatin-nephrotoxicity. Sources (search summaries): European Medicines Agency article 31 referral assessment reports on fluorouracil and related substances and on capecitabine (testing recommended before any fluoropyrimidine treatment since April 2020, by uracil measurement or DPYD genotyping covering star 2A, star 13, p.D949V and HapB3; reduced first-cycle dose by status with later increase; reduced doses for partial and avoidance for complete deficiency); Clinical Pharmacogenetics Implementation Consortium guidance (50% reduction for intermediate metabolisers with titration; 50% or avoidance for poor metabolisers, with no reports of successful low-dose administration in poor metabolisers); Danish cohort study (no population-level reduction in grade 3 or worse toxicity, but hospitalisation in variant carriers falling from 19% to 0%); a review judging the evidence for pre-treatment testing poor; a source noting two major United States bodies did not support testing at that time; Spanish pharmacogenetics consensus. Uridine triacetate was not addressed; its role is stated from general knowledge and is unverified. The stakes of the first cycle and its unmistakable early presentation, the reduced first-cycle dose with day 7 to 10 review where testing is unavailable, the warning card and same-day contact instruction, the incomplete explanatory power of the four-variant panel, and the need for early uridine triacetate recalled, marked. Calculator: dpdcalc. */
registerPage({
id: "capecitabine-dpd-deficiency",
title: "DPD deficiency and fluoropyrimidine toxicity",
subtitle: "Regulatory and consensus guidance (via search summary): since April 2020 the European Medicines Agency recommends dihydropyrimidine dehydrogenase testing before any fluoropyrimidine-based treatment, carried out by measuring levels of uracil, a phenotype test, or by DPYD genotyping, with the genotype panel covering the DPYD variants star 2A, star 13, p.D949V and HapB3; the agency's assessment report calls for reducing the first-cycle fluorouracil dose according to status where needed and considering dose increases afterwards, with reduced doses for partial deficiency and avoidance of treatment for complete deficiency; the Clinical Pharmacogenetics Implementation Consortium advises that all intermediate metabolisers should receive a 50% dose reduction from the full standard starting dose with titration afterwards, and for poor metabolisers recommends starting with 50% of the standard dose or avoiding fluorouracil and capecitabine, one source noting that no reports of the successful administration of low-dose 5-fluorouracil in poor metabolisers are available to date; the evidence is mixed, a Danish cohort study finding no population-level benefit when comparing the risk of grade 3 or worse toxicity before and after clinical implementation although in variant carriers genotyping reduced fluoropyrimidine-related hospitalisation from 19% to 0%, while a review reported that the evidence supporting either genotyping or phenotyping as pre-treatment tests to reduce toxicity is poor, and in the United States two major bodies did not support testing before fluoropyrimidine chemotherapy at the time of that source; uridine triacetate was not addressed in the results, though it is an approved rescue agent for early-onset severe or life-threatening toxicity including after overdose, which is unverified here. Recalled: the clinical reason this deserves a chapter is that fluoropyrimidines are among the most widely used cancer drugs in the world and a small minority of patients have no effective way of clearing them, so the FIRST CYCLE can kill a patient who would otherwise have been cured — and the presentation is unmistakable once seen, with severe mucositis, profuse diarrhoea, profound neutropenia and a hand-foot reaction appearing together within the first one to two weeks rather than the gradual cumulative toxicity expected later; the operational point that matters most where testing is unavailable is that the absence of a genotype result is not a reason to proceed blindly, because a reduced first-cycle dose with early review, typically at day 7 to 10, achieves much of the same protection at no cost, and a patient who tolerates that cycle can be escalated; the other essential habit is a WRITTEN WARNING CARD and a clear instruction that mouth ulcers or diarrhoea in the first two weeks means stopping the tablets and telephoning the same day rather than waiting for the next appointment, since capecitabine is taken at home and patients continue swallowing tablets while becoming neutropenic; the testing caveat worth knowing is that the four-variant genotype panel explains only part of the deficiency, so a normal result does not exclude it and clinical vigilance still applies, which is the commonest misunderstanding among prescribers; and severe early toxicity should prompt stopping the drug, full supportive care with antibiotics and growth factor support, and consideration of uridine triacetate where available, since it is effective only if given within days of the exposure.",
age: "Adults", specs: ["onc","gi"],
keywords: ["DPD deficiency","DPYD genotyping before fluoropyrimidines","first cycle can kill","severe mucositis diarrhoea and neutropenia together","reduce the first dose if untested","a normal panel does not exclude it","warning card and same-day contact","uridine triacetate early"],
related: ["palmar-plantar-erythrodysaesthesia","colorectal-cancer-adult","breast-cancer-adult","oral-mucositis","chemo-symptoms","neutropenia-approach","immune-checkpoint-colitis","methotrexate-toxicity","drug-induced-liver-injury","cisplatin-nephrotoxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small minority cannot clear these drugs, so the FIRST CYCLE can kill a patient who would otherwise be cured. The picture is unmistakable: severe mucositis, profuse diarrhoea, profound neutropenia and a hand-foot reaction TOGETHER within one to two weeks. Where testing is unavailable, reduce the first cycle and review at day 7 to 10 — and note that a normal four-variant panel does NOT exclude deficiency.${r(1,2)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Cycle one.</p></div>
<div><h4>Picture</h4><p>All at once.</p></div>
<div><h4>Test</h4><p>Uracil or DPYD.</p></div>
<div><h4>Untested</h4><p>Start lower.</p></div>
<div><h4>Normal</h4><p>Not excluded.</p></div>
<div><h4>Tell them</h4><p>Ring same day.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where genotyping may be unavailable, reduce the first cycle and review at day 7 to 10 rather than proceeding at full dose and waiting three weeks. Give every patient a written card saying that mouth ulcers or diarrhoea in the first two weeks means STOP the tablets and telephone the same day — capecitabine is taken at home, and patients keep swallowing tablets while becoming neutropenic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Impaired clearance of fluoropyrimidines from reduced enzyme activity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dihydropyrimidine dehydrogenase catabolises about 80% of administered fluorouracil; reduced activity, partial or complete, leads to accumulation of active metabolite and severe early toxicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>European and United States bodies have differed on pre-treatment testing and the evidence is judged poor by some reviews.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe mucositis, profuse diarrhoea, profound neutropenia and palmar-plantar reaction appearing TOGETHER within one to two weeks of the first cycle.</li><li>Neurological toxicity and cardiotoxicity in severe cases.</li><li>Partial deficiency gives severe but survivable toxicity; complete deficiency is life-threatening.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Expected cumulative chemotherapy toxicity", "Gradual, later cycles, less severe"],["Neutropenic sepsis from another cause", "Source identified; no mucositis cluster"],["Clostridioides difficile infection", "Toxin positive"],["Checkpoint inhibitor colitis", "Immunotherapy rather than fluoropyrimidine"],["Overdose or dosing error", "Prescription review"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pre-treatment uracil measurement or DPYD genotyping covering star 2A, star 13, p.D949V and HapB3 where available.</li><li>Urgent full blood count, renal function and electrolytes in anyone with early severe toxicity.</li><li>Stool testing and cultures in diarrhoea with fever.</li></ul>
` },

{ id: "staging", title: "Fluoropyrimidine toxicity tool", html: `
<p>Enter day of cycle, neutrophil count and toxicity grades, and note the genotype: the tool sets dose and rescue.</p>
<div class="calc" data-calc="dpdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reduce the first-cycle dose according to status: a 50% reduction for intermediate metabolisers with later titration, and 50% or avoidance for poor metabolisers.${r(1,2)}</li><li>Where testing is unavailable, reduce the first cycle and review at day 7 to 10 rather than proceeding blindly.</li><li>For severe early toxicity, STOP the drug and give full supportive care with antibiotics and growth factor support; consider uridine triacetate, which works only if given within days.</li><li>Issue a written warning card: mouth ulcers or diarrhoea in the first two weeks means stop the tablets and telephone the same day.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("loperamide")} may be used for uncomplicated diarrhoea but never in place of stopping the drug and seeking review.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Complete deficiency: avoid fluoropyrimidines; no successful low-dose administration has been reported.</li><li>Patients with a normal panel: remain vigilant, since the four variants explain only part of the deficiency.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["No genotyping available", "Reduce cycle one and review at day 7 to 10"],["Normal genotype but severe toxicity", "Believe the patient — the panel is incomplete"],["Severe toxicity at day 5", "Stop, admit, support, consider uridine triacetate now"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neutropenic sepsis, gastrointestinal failure, cardiotoxicity, neurotoxicity, death in the first cycle.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Document the deficiency and the reaction; dose subsequent cycles from tolerance; counsel the family about inherited risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe toxicity early in fluoropyrimidine treatment", [F.s("Stop the tablets; urgent full blood count, renal function and cultures; assess mucositis, diarrhoea and skin; review genotype or uracil result"), F.a, F.d("Severe toxicity within the first two weeks?"), F.b([["Yes", F.e("Suspect DPD deficiency: full supportive care, growth factor, consider uridine triacetate; reduce or avoid future doses")], ["No", F.e("Manage as expected toxicity and grade it for the next cycle")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Full dose while untested", "The first cycle can kill", "Reduce and review early"],["Trusting a normal panel", "It explains only part of deficiency", "Stay vigilant clinically"],["No written instruction", "Patients keep taking tablets", "Give a warning card"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does the toxicity appear?", "Within the first one to two weeks of the first cycle.")}
${qa("Intern/MO", "What dose reduction do intermediate metabolisers need?", "Fifty per cent, with later titration.")}
${qa("Specialist", "Does a normal four-variant panel exclude deficiency?", "No — it explains only part of it.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fluorouracil and related substances: article 31 referral assessment report (via search summary). <a href="https://www.ema.europa.eu/en/documents/referral/fluorouracil-and-fluorouracil-related-substances-article-31-referral-assessment-report_en.pdf" target="_blank" rel="noopener">EMA</a></li>
<li id="ref-2">Consensus on DPYD genotyping in patients receiving fluoropyrimidines (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8885558/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing recommendation since April 2020 and the methods and variant panel, first-cycle dose reduction and later increase, consortium dosing for intermediate and poor metabolisers, Danish cohort and hospitalisation data, divergent United States position", "<span class='warn'>Search summary</span>", "EMA/CPIC/cohort"],["Stakes of the first cycle and the simultaneous early presentation, reduced first cycle with day 7 to 10 review where untested, warning card and same-day contact, incomplete panel coverage, need for early uridine triacetate", "<span class='warn'>Recalled</span>", "Review; uridine triacetate unverified"],["Calculator", "<span class='pass'>Tested</span>", "dpdcalc"]], "qc")}
` }
]
});
