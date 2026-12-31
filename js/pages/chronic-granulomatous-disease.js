/* Chronic granulomatous disease (CGD) — NEW (batch N-389, 22 Dec 2026). Related: primary-immunodeficiency, bcg-complications, liverabscess-adult, lung-abscess-adult, neutropenia-approach, chronic-pulmonary-aspergillosis, lymphadenopathy-child, ibd-child, septic-arthritis-adult, skin-abscess-adult. Sources (search summaries): GeneReviews NBK99496 (DHR standard test, lifelong prophylaxis, IFN-γ); Slack & Thomsen review PMC5946879 (itraconazole registry, doses table, resistance); Bennett et al. PMC5985728 (IFN-γ and liver abscess); "How I treat CGD", J Hematol Immunol 2025 (prophylaxis and survival); Immune Deficiency Foundation (co-trimoxazole first line, IFN-γ three times weekly). Genetics, organisms, granulomatous complications, BCG, HSCT recalled, marked. Calculator: cgdcalc. */
registerPage({
id: "chronic-granulomatous-disease",
title: "Chronic granulomatous disease (CGD)",
subtitle: "GeneReviews, Slack & Thomsen review, \"How I treat\" 2025 and IPOPI/Immune Deficiency Foundation (via search summary): inherited NADPH oxidase defect; DHR-123 flow cytometry is the standard diagnostic test; lifelong daily co-trimoxazole (5 mg/kg/day trimethoprim, max 320 mg, in 2 doses) and itraconazole (5 mg/kg, max 200 mg daily) prophylaxis; itraconazole lowered invasive fungal infection in a French registry; interferon-gamma three times weekly at many centres, but trial did not reduce liver abscess; prophylaxis and IFN-γ improve survival; infections remain leading cause of death; antifungal resistance emerging. Recalled: X-linked (CYBB, about two-thirds, boys) or autosomal recessive; recurrent deep bacterial and fungal infections — S. aureus, Serratia, Burkholderia cepacia, Nocardia, Aspergillus; abscesses of liver, lung, nodes, osteomyelitis; granulomas causing gastric outlet or urinary obstruction; IBD-like colitis; BCG-itis; catalase-positive organisms; haematopoietic stem cell transplant is curative; gene therapy trials; avoid live BCG; X-linked carriers — lupus-like symptoms.",
age: "Usually diagnosed in infancy or early childhood; milder forms in adults", specs: ["paeds","id","medicine"],
keywords: ["chronic granulomatous disease","cgd","nadph oxidase deficiency","dhr test","dihydrorhodamine","nitroblue tetrazolium","recurrent abscesses child","phagocyte defect","aspergillus child immunodeficiency"],
related: ["primary-immunodeficiency","bcg-complications","liverabscess-adult","lung-abscess-adult","neutropenia-approach","chronic-pulmonary-aspergillosis","lymphadenopathy-child","ibd-child","septic-arthritis-adult","skin-abscess-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with repeated deep abscesses (liver, lungs, lymph nodes, bone), unusual organisms such as Staphylococcus aureus, Serratia, Burkholderia, Nocardia or Aspergillus, or a severe BCG reaction may have chronic granulomatous disease — neutrophils cannot kill ingested microbes; confirm with a DHR (or NBT) test, give lifelong daily co-trimoxazole and itraconazole prophylaxis, treat infections early and aggressively, and refer for stem cell transplant, which can cure it.${r(1,2)}</p>
<div class="glance">
<div><h4>Defect</h4><p>NADPH oxidase.</p></div>
<div><h4>Infections</h4><p>Staph, Aspergillus.</p></div>
<div><h4>Test</h4><p>DHR flow.</p></div>
<div><h4>Prophylaxis</h4><p>Co-trimoxazole + itra.</p></div>
<div><h4>Cure</h4><p>Stem cell transplant.</p></div>
<div><h4>Avoid</h4><p>BCG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, BCG is given at birth, so a severe or spreading BCG reaction may be the first clue; children with recurrent abscesses should be referred to the paediatricians at JDWNRH; DHR testing and transplant need referral abroad (India) through the government referral system; ${dr("cotrimoxazole")} prophylaxis can start once the diagnosis is likely ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 200,000–250,000 births; about two-thirds X-linked in boys; consanguinity raises autosomal recessive forms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutations in NADPH oxidase subunits (gp91phox/CYBB, p47phox, p22phox, p67phox, p40phox) stop the respiratory burst; catalase-positive organisms survive inside phagocytes; persistent antigen drives granuloma formation and inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Interferon-gamma prophylaxis is routine in some centres but not others; its effect on liver abscess is unproven.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Recurrent pneumonia, lymphadenitis, skin and liver abscesses, osteomyelitis (often small bones).</li><li>Invasive aspergillosis — leading cause of death.</li><li>Granulomas: gastric outlet obstruction, ureteric/bladder obstruction; IBD-like colitis, perianal fistulae.</li><li>Severe BCG adenitis or disseminated BCG.</li><li>Growth failure, anaemia of chronic disease; female carriers may have discoid lupus-like rashes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Leukocyte adhesion deficiency", "Delayed cord separation, very high neutrophils, no pus"],["Hyper-IgE syndrome", "Eczema, cold abscesses, very high IgE, retained teeth"],["Severe congenital neutropenia", "Low neutrophil count"],["Crohn disease", "No unusual infections; normal DHR"],["Mendelian susceptibility to mycobacterial disease", "BCG/NTM disease without other infections"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DHR-123 flow cytometry (standard) or nitroblue tetrazolium slide test.</li><li>Genetic testing; family screening of mothers and siblings.</li><li>Cultures and biopsy of abscesses (fungal and bacterial); imaging (ultrasound liver, CT chest).</li><li>Blood count, CRP/ESR, immunoglobulins to exclude other defects.</li></ul>
` },

{ id: "staging", title: "CGD tool", html: `
<p>Enter weight and features: the tool estimates prophylaxis doses and flags actions.</p>
<div class="calc" data-calc="cgdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifelong ${dr("cotrimoxazole")} (trimethoprim 5 mg/kg/day in 2 doses, max 320 mg/day) and itraconazole 5 mg/kg once daily (max 200 mg).${r(1,2)}</li><li>Interferon-gamma subcutaneously three times weekly where used.</li><li>Infections: early cultures/biopsy, prolonged IV antibiotics or antifungals (voriconazole for Aspergillus); abscess drainage; steroids for liver abscess in specialist care.</li><li>Haematopoietic stem cell transplant: curative, best before organ damage.</li><li>Granulomatous complications: steroids; IBD-like disease — specialist therapy (avoid anti-TNF where possible due to infection risk).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Itraconazole needs food/acidic drink for absorption and interacts with many drugs; voriconazole for treatment of aspergillosis; avoid live vaccines BCG and oral typhoid (others such as MMR and varicella are generally allowed).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: severe BCG reaction — refer.</li><li>X-linked carrier mothers: lupus-like skin and mouth ulcers; some infections if skewed X-inactivation.</li><li>Adolescents: adherence to lifelong prophylaxis is a common problem.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever and lung nodules in a known CGD child", "Assume Aspergillus — CT, bronchoscopy, voriconazole"],["Liver abscess not responding to drainage", "Specialist: steroids plus antibiotics"],["Family cannot afford transplant abroad", "Optimise prophylaxis; government referral support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Invasive fungal infection, liver abscess and portal hypertension, lung fibrosis, colitis, obstruction from granulomas, growth failure, early death without treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist review every 3–6 months: growth, blood count, liver tests, drug levels, chest imaging as indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent deep abscesses or severe BCG", [F.s("Blood count, cultures, immunoglobulins"), F.a, F.d("DHR abnormal?"), F.b([["Yes", F.e("CGD: prophylaxis, specialist, HSCT")], ["No", F.e("Other immunodeficiency work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating each abscess without asking why", "Late diagnosis", "Recurrent deep infection = immunology work-up"],["Short antibiotic courses", "Relapse", "Prolonged therapy, drain"],["Stopping itraconazole", "Fatal aspergillosis", "Lifelong prophylaxis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme is defective?", "NADPH oxidase.")}
${qa("Intern/MO", "Diagnostic test?", "DHR-123 flow cytometry.")}
${qa("Specialist", "Curative treatment?", "Haematopoietic stem cell transplant.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Chronic granulomatous disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK99496/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Slack MA, Thomsen IP. Prevention of infectious complications in CGD (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5946879" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DHR, prophylaxis doses, IFN-γ", "<span class='warn'>Search summary</span>", "GeneReviews/review"],["Genetics, organisms, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cgdcalc"]], "qc")}
` }
]
});
