/* Degos disease (malignant atrophic papulosis) — NEW (batch N-426, 22 Dec 2026). Related: antiphospholipid-syndrome, livedoid-vasculopathy, cutaneous-small-vessel-vasculitis, sle-adult, juvenile-dermatomyositis, stroke-adult, acute-abdomen-adult, perforated-peptic-ulcer, vasculitis-adult, kidney-biopsy. Sources (search summaries): Sattler et al. 2022 narrative review, Orphanet J Rare Dis 10.1186/s13023-022-02322-9 (eculizumab plus treprostinil, prompt laparoscopy); Karger Dermatology 239:177 (complement rationale, pairing to reduce relapse); Shapiro et al. 2013 (treprostinil, Orphanet 1750-1172-8-52, PMC3636001); ACR 2017 abstract (four-patient series, survival); PMC9022239; gastrointestinal Kohlmeier–Degos narrative review. Endotheliopathy nature, lesion morphology, benign vs systemic forms, organ involvement, biopsy appearance, investigations, prognosis recalled, marked. Calculator: degoscalc. */
registerPage({
id: "malignant-atrophic-papulosis",
title: "Degos disease (malignant atrophic papulosis)",
subtitle: "Reviews (via search summary): eculizumab plus treprostinil is the leading approach for systemic disease; a 2022 narrative review (Sattler et al., Orphanet J Rare Dis) calls the combination the most effective option for gastrointestinal disease and recommends starting eculizumab promptly because it acts quickly; a Dermatology (Karger) review notes eculizumab is most effective with gastrointestinal involvement and should be paired with treprostinil to reduce relapse; eculizumab blocks membrane attack complex formation, the rationale given complement's role; Shapiro et al. 2013 reported complete resolution of skin lesions in a patient started on treprostinil for pulmonary hypertension, proposing it for disease still active despite eculizumab; a four-patient retrospective series of the combination reported prolonged survival and better quality of life, with most benefit when started before catastrophic complications; prompt laparoscopy recommended for any patient with abdominal symptoms; before these agents treatment was empirical (antiplatelets, anticoagulants, steroids, IVIG, immunosuppressants) and visceral disease was long considered almost universally fatal; evidence remains case-level. Recalled: a vaso-occlusive endotheliopathy, not a true vasculitis; classic skin lesion — small papules that evolve into atrophic porcelain-white centres with an erythematous telangiectatic rim, on trunk and limbs, sparing face, palms and soles; two forms — benign cutaneous (skin only, may last years) and systemic/malignant (bowel, brain, eye, heart); bowel involvement — abdominal pain, infarction, perforation, peritonitis (the usual cause of death); neurological — stroke, seizures, cranial nerve palsies, meningitis-like picture; eye — visual field loss, avascular patches on fluorescein angiography; diagnosis — skin biopsy (wedge-shaped dermal ischaemic necrosis with endothelial swelling and thrombosis), exclude lupus, antiphospholipid syndrome, dermatomyositis; investigations — antiphospholipid antibodies, ANA, complement, imaging, capsule endoscopy/laparoscopy, brain MRI, fundus angiography; prognosis — skin-only form good, systemic form poor (many die within 2–3 years); avoid delay — steroids may worsen.",
age: "Young and middle-aged adults", specs: ["derm","medicine","gi"],
keywords: ["degos disease","malignant atrophic papulosis","porcelain white papules","white scar like skin lesions with red rim","bowel perforation skin papules","kohlmeier degos","eculizumab skin papules","vaso-occlusive endotheliopathy"],
related: ["antiphospholipid-syndrome","livedoid-vasculopathy","cutaneous-small-vessel-vasculitis","sle-adult","juvenile-dermatomyositis","stroke-adult","acute-abdomen-adult","perforated-peptic-ulcer","vasculitis-adult","kidney-biopsy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Crops of small papules that heal into porcelain-white atrophic centres with a red telangiectatic rim, on the trunk and limbs, should raise Degos disease — a vaso-occlusive endotheliopathy that may stay in the skin for years or go on to block bowel, brain and eye vessels, when abdominal pain can mean impending infarction and perforation; biopsy shows wedge-shaped dermal ischaemic necrosis, lupus and antiphospholipid syndrome must be excluded, and systemic disease is treated early with eculizumab, usually with treprostinil added, since waiting for catastrophe carries a high death rate.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>White centre, red rim.</p></div>
<div><h4>Risk</h4><p>Bowel, brain.</p></div>
<div><h4>Vessels</h4><p>Occluded.</p></div>
<div><h4>Biopsy</h4><p>Wedge necrosis.</p></div>
<div><h4>Treat</h4><p>Eculizumab.</p></div>
<div><h4>Add</h4><p>Treprostinil.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Eculizumab and treprostinil are not available in Bhutan; a suspected systemic case needs urgent referral abroad. Locally, biopsy the skin lesion, exclude lupus and antiphospholipid syndrome, and treat abdominal pain as possible bowel infarction with urgent surgical assessment at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare; skin-only and systemic forms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endothelial injury with complement activation and intimal proliferation occludes small and medium arteries, producing wedge-shaped infarcts in skin, gut, brain and eye.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether the benign form is the same disease; evidence rests on case series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Papules becoming white atrophic scars with a red rim.</li><li>Abdominal pain, bleeding, perforation.</li><li>Stroke, seizures, visual field loss.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Antiphospholipid syndrome", "Antibodies, thrombosis, livedo"],["Livedoid vasculopathy", "Legs, atrophie blanche, ulcers"],["Lupus/dermatomyositis", "ANA, myositis, rash pattern"],["Cholesterol emboli", "Older, procedure, eosinophilia"],["Vasculitis", "Palpable purpura, ANCA"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (deep, wedge-shaped necrosis).</li><li>Antiphospholipid antibodies, ANA, complement, clotting.</li><li>Brain MRI, fundus fluorescein angiography, capsule endoscopy/laparoscopy if abdominal symptoms.</li></ul>
` },

{ id: "staging", title: "Degos disease tool", html: `
<p>Record organ involvement: the tool separates skin-limited from systemic disease.</p>
<div class="calc" data-calc="degoscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Systemic disease: eculizumab early, usually with treprostinil (specialist centre).${r(1,2)}</li><li>Abdominal symptoms: urgent imaging and laparoscopy.</li><li>Skin-limited: monitor; antiplatelet agents have been used.</li><li>Meningococcal vaccination and cover before eculizumab.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Steroids and immunosuppressants have not helped and may worsen outcomes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high risk — specialist care.</li><li>Children: rare, same approach.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Abdominal pain with typical skin lesions", "Treat as impending infarction — surgical review"],["Progressing despite eculizumab", "Add/continue treprostinil"],["Skin-only for years", "Continue surveillance for systemic spread"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel perforation and peritonitis, stroke, blindness, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review of skin, gut, brain and eye while active.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Porcelain-white papules", [F.s("Biopsy; exclude lupus/APS; screen organs"), F.a, F.d("Systemic involvement?"), F.b([["Yes", F.e("Urgent referral: eculizumab ± treprostinil")], ["No", F.e("Skin-limited: monitor closely")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing abdominal pain", "Perforation and death", "Urgent imaging/laparoscopy"],["Treating with steroids alone", "No benefit, delay", "Refer for complement blockade"],["Shallow biopsy", "Diagnosis missed", "Deep wedge biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic lesion?", "Porcelain-white atrophic centre with red rim.")}
${qa("Intern/MO", "Most dangerous organ?", "The bowel (infarction and perforation).")}
${qa("Specialist", "Main treatment?", "Eculizumab, usually with treprostinil.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sattler S et al. Kohlmeier–Degos disease narrative review (via search summary). <a href="https://link.springer.com/10.1186/s13023-022-02322-9" target="_blank" rel="noopener">Orphanet J Rare Dis</a></li>
<li id="ref-2">Shapiro LS et al. Treprostinil in Degos disease (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3636001" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Eculizumab/treprostinil, laparoscopy, prognosis", "<span class='warn'>Search summary</span>", "Reviews/series"],["Lesion morphology, organ features, biopsy, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "degoscalc"]], "qc")}
` }
]
});
