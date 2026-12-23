/* Cutaneous drug eruptions (morbilliform drug rash and when it is dangerous) — NEW (batch N-263, 22 Dec 2026). Related: dress-syndrome, sjs-adult, sjs-child, pr-papular-fde, adverse-drug-reactions, penicillin-allergy, urticaria, erythema-multiforme, rash-approach, serum-sickness. Sources: no search run for this topic this batch — content recalled from BAD guidelines on SJS/TEN (2016), RegiSCAR criteria for DRESS and AGEP, EAACI/ENDA position papers on drug hypersensitivity, CPIC guidelines on HLA-B*15:02 (carbamazepine) and HLA-B*58:01 (allopurinol), NICE CG183 drug allergy (2014), marked. Calculator: drugrashcalc. */
registerPage({
id: "drug-eruptions",
title: "Cutaneous drug eruptions (morbilliform drug rash and when it is dangerous)",
subtitle: "Skin reactions affect 2–3% of hospital patients. Most (about 90%) are benign morbilliform (maculopapular, exanthematous) eruptions starting 4–14 days after a new drug and fading within 1–2 weeks of stopping it. Common culprits: aminopenicillins (amoxicillin rash in EBV infection), cephalosporins, co-trimoxazole and other sulfonamides, antiseizure drugs (carbamazepine, phenytoin, lamotrigine), allopurinol, NSAIDs, nevirapine, anti-TB drugs, contrast. Patterns: Morbilliform exanthem: symmetrical pink macules and papules on the trunk and limbs; itchy; low-grade fever possible; Urticaria or angioedema (minutes to hours; IgE): risk of anaphylaxis; Fixed drug eruption: recurs at the same site; Photosensitivity, lichenoid, acneiform (steroids, EGFR inhibitors), pigmentation; Severe cutaneous adverse reactions (SCAR), which are emergencies: SJS/TEN: painful dusky skin, blisters, Nikolsky sign, mucosal erosions (2 or more sites), 4–28 days after the drug; DRESS: rash with facial oedema, fever, lymphadenopathy, eosinophilia, atypical lymphocytes and organ involvement (liver, kidney), 2–8 weeks after the drug; AGEP: many small sterile pustules on erythema, fever, neutrophilia, within 1–5 days; Others: generalised bullous fixed drug eruption, vasculitis, serum sickness-like reaction; Red flags: skin pain, blisters or skin detachment, mucosal involvement, facial swelling, fever over 38.5°C, lymphadenopathy, eosinophilia, abnormal LFT or creatinine, widespread erythroderma. Management: Identify and stop the likely culprit (drug timeline chart; ALDEN or Naranjo scoring); Benign exanthem: emollients, topical steroids, oral antihistamine; can sometimes \"treat through\" if the drug is essential and there are no red flags (specialist); SCAR: admit; dermatology, burns or ICU care; check FBC (eosinophils), LFT, U&E; Document the allergy clearly (drug, reaction, date); avoid related drugs; consider HLA screening before high-risk drugs (HLA-B*15:02 for carbamazepine in South-East Asians; HLA-B*58:01 for allopurinol); Amoxicillin rash during EBV infection is usually not true allergy: consider de-labelling later;",
age: "All ages", specs: ["derm","medicine"],
keywords: ["drug eruption","morbilliform drug rash","exanthematous drug eruption","maculopapular drug rash","amoxicillin rash EBV","severe cutaneous adverse reactions SCAR","DRESS SJS TEN AGEP","drug timeline chart","ALDEN Naranjo","HLA-B*15:02 carbamazepine","HLA-B*58:01 allopurinol","treat through drug rash"],
related: ["dress-syndrome","sjs-adult","sjs-child","pr-papular-fde","adverse-drug-reactions","penicillin-allergy","urticaria","erythema-multiforme","rash-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">New rash 4–14 days after starting a drug is usually a benign morbilliform eruption — stop the culprit and treat symptoms; but skin pain, blisters, mucosal erosions, facial swelling, high fever, lymphadenopathy, eosinophilia or abnormal liver/kidney tests mean SJS/TEN, DRESS or AGEP — admit urgently; document the allergy precisely.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Timing</h4><p>4–14 days.</p></div>
<div><h4>Commonest</h4><p>Morbilliform.</p></div>
<div><h4>Culprits</h4><p>Antibiotics, AEDs.</p></div>
<div><h4>Red flags</h4><p>Pain, mucosa.</p></div>
<div><h4>Bloods</h4><p>Eos, LFT, U&amp;E.</p></div>
<div><h4>Document</h4><p>Allergy record.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carbamazepine, allopurinol, co-trimoxazole and anti-TB drugs are the leading causes of severe drug rashes in Bhutan; HLA-B*15:02 is common in South/South-East Asian populations — prefer alternatives such as levetiracetam where testing is unavailable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common; recognise the dangerous minority ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mostly T-cell mediated (type IV) delayed hypersensitivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treating through benign eruptions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>See patterns and red flags.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral exanthem, GVHD, Kawasaki, scarlet fever, staphylococcal scalded skin.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC with eosinophils, LFT, U&amp;E; biopsy if severe.</li></ul>
` },

{ id: "staging", title: "Drug rash tool", html: `
<p>Enter timing and tick features: the tool flags severe reactions.</p>
<div class="calc" data-calc="drugrashcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop culprit; symptomatic care; admit SCAR.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Emollients, topical steroids, ${dr("cetirizine")}; systemic steroids for DRESS (specialist). Culprits: ${dr("amoxicillin")}, ${dr("carbamazepine")}, ${dr("allopurinol")}, ${dr("cotrimoxazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: higher risk (co-trimoxazole, nevirapine).</li><li>Children: viral exanthems mimic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rash day 9 on amoxicillin, well", "Stop, antihistamine, document"],["Carbamazepine 3 weeks, fever, facial oedema, ALT 400", "DRESS — admit, steroids"],["Mouth ulcers + blisters after co-trimoxazole", "SJS/TEN — emergency"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin failure, organ failure, death (SCAR); unnecessary lifelong allergy labels.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Allergy documentation; de-labelling review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash after new drug", [F.s("Timeline, stop culprit"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("SCAR — admit")], ["No", F.e("Benign exanthem — symptomatic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not stopping drug", "Progression", "Stop early"],["Missing mucosal lesions", "Missed SJS", "Examine mouth/eyes"],["Vague allergy label", "Future harm", "Record reaction details"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest drug rash?", "Morbilliform.")}
${qa("Intern/MO", "DRESS timing?", "2–8 weeks.")}
${qa("Specialist", "Carbamazepine HLA?", "HLA-B*15:02.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG183. Drug allergy (recalled, not searched). <a href="https://www.nice.org.uk/guidance/cg183" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Creamer D, et al. BAD SJS/TEN guideline (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27317286/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">CPIC guideline HLA genotype and carbamazepine (recalled). <a href="https://cpicpgx.org/guidelines/guideline-for-carbamazepine-and-hla-b/" target="_blank" rel="noopener">CPIC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns, SCAR features, HLA", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "drugrashcalc"]], "qc")}
` }
]
});
