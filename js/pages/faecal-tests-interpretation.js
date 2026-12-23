/* Faecal tests: calprotectin, FIT and stool microscopy — NEW (batch N-233, 22 Dec 2026). Related: ibs-adult, crohns-adult, uc-adult, colorectal-cancer-adult, chronic-diarrhoea-adult, coeliac-malabsorption, giardiasis, amoebiasis, worms-child, lgib-adult. Sources (search summaries): NICE DG11 (and successor HTG320) Faecal calprotectin diagnostic tests (recommendations, consultation comments, adoption resource, consensus paper): FC for IBD vs IBS; review PMC10904130 — NICE originally 50 µg/g; UK pathways favour 100 µg/g for specificity; two results &lt; 250 low risk; initial &gt; 250 consider immediate referral; York FC care pathway 100–250 routine, &gt; 250 urgent colonoscopy; age cut-offs BSG 40, YFCCP 60; FC does not separate IBS/IBD perfectly; normal FC does not exclude medication effects, bile salt malabsorption, collagenous colitis. FIT thresholds (DG30, BSG/ACPGBI 2022), screening thresholds, stool microscopy/culture, C. difficile, faecal elastase recalled (search did not return FIT text), marked. Calculator: faecalcalc. */
registerPage({
id: "faecal-tests-interpretation",
title: "Faecal tests: calprotectin, FIT and stool microscopy",
subtitle: "Faecal calprotectin (FC) is a neutrophil protein marking intestinal inflammation. It distinguishes IBD from IBS in adults under 40–60 with lower GI symptoms when cancer is not suspected (NICE DG11). Cut-offs: under 50 µg/g normal. Many UK pathways use 100 (better specificity). 100–250: repeat in 2–6 weeks (off NSAIDs) and refer if it remains raised. Over 250: refer to gastroenterology or for colonoscopy; False positives: NSAIDs, PPIs, infection, polyps or cancer, diverticulitis, microscopic colitis, older age; A normal FC does not exclude bile acid diarrhoea, microscopic colitis or coeliac disease; Faecal immunochemical test (FIT) detects human haemoglobin. Symptomatic patients (NICE DG30 and BSG/ACPGBI 2022): FIT ≥ 10 µg Hb/g means urgent referral for suspected colorectal cancer. Under 10 means a low risk, but refer if there is an abdominal or rectal mass, iron-deficiency anaemia, or persistent concern (safety-netting); Screening uses higher thresholds (e.g. 80–120 µg/g in UK programmes). No dietary restriction is needed; FIT has replaced guaiac FOBT; Stool microscopy and culture: ova, cysts and parasites (Giardia, Entamoeba, helminths; often need 3 samples), culture for Salmonella, Shigella, Campylobacter and Vibrio in bloody, febrile or prolonged diarrhoea, outbreaks or travel. C. difficile toxin in antibiotic-associated diarrhoea. Multiplex PCR panels where available. Faecal elastase for pancreatic insufficiency (under 200 µg/g). Stool pH and reducing substances in infants (carbohydrate malabsorption). Occult blood tests are not used to investigate anaemia in inpatients. In LMIC settings, stool microscopy for parasites and FIT where available are most useful; interpret with clinical red flags (weight loss, rectal bleeding over 50, anaemia, family history).",
age: "Adults and children", specs: ["gi","medicine"],
keywords: ["faecal calprotectin","calprotectin cut-off 100 250","IBS vs IBD","FIT test","faecal immunochemical test 10 µg","NICE DG11","NICE DG30","colorectal cancer referral FIT","stool microscopy ova cysts parasites","stool culture","C difficile toxin","faecal elastase"],
related: ["ibs-adult","crohns-adult","uc-adult","colorectal-cancer-adult","chronic-diarrhoea-adult","coeliac-malabsorption","giardiasis","amoebiasis","worms-child","lgib-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Calprotectin separates IBD from IBS in younger adults (&lt; 100 normal, 100–250 repeat, &gt; 250 refer); FIT ≥ 10 µg Hb/g in symptomatic patients means urgent colorectal cancer referral; stool microscopy/culture for infective and parasitic causes; red flags override tests.${r(1,2,3)}</p>
<div class="glance">
<div><h4>FC normal</h4><p>&lt; 50–100.</p></div>
<div><h4>FC refer</h4><p>&gt; 250.</p></div>
<div><h4>FIT</h4><p>≥ 10 → 2-week.</p></div>
<div><h4>Parasites</h4><p>3 samples.</p></div>
<div><h4>C. diff</h4><p>After antibiotics.</p></div>
<div><h4>Elastase</h4><p>&lt; 200.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stool microscopy is widely available in Bhutan and parasites (Giardia, amoeba, helminths) are common; calprotectin and FIT are limited to referral laboratories — use red flags to prioritise colonoscopy referral at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Non-invasive tests to target endoscopy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calprotectin from neutrophils in mucosa; FIT detects globin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>FC cut-off 50 vs 100; age limits.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Diarrhoea, pain, bleeding, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IBS, IBD, infection, cancer, coeliac, microscopic colitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FC, FIT, stool microscopy/culture, C. diff.</li><li>FBC, ferritin, CRP, coeliac serology.</li></ul>
` },

{ id: "staging", title: "Faecal test tool", html: `
<p>Enter results and tick features: the tool suggests next steps.</p>
<div class="calc" data-calc="faecalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>FC pathway.${r(1,2)}</li><li>FIT pathway; treat infections.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metronidazole")} for giardiasis/amoebiasis; ${dr("albendazole")} for helminths (per result).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: FC higher normal in infants.</li><li>Older adults: FC less useful; colonoscopy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 28, FC 180 on NSAIDs", "Stop NSAID, repeat FC"],["Age 62, FIT 25", "Urgent colonoscopy"],["Bloody diarrhoea, fever", "Stool culture, C. diff if antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed cancer if FIT used without safety-netting.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat FC 2–6 weeks if borderline.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lower GI symptoms", [F.s("Red flags?"), F.a, F.d("Cancer suspected?"), F.b([["Yes", F.e("FIT → urgent colonoscopy")], ["No", F.e("FC: IBS vs IBD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FC on NSAIDs", "False positive", "Stop first"],["FIT negative = no cancer", "Missed mass/IDA", "Safety-net"],["Single stool for parasites", "Missed giardia", "3 samples"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "FC marks?", "Intestinal inflammation.")}
${qa("Intern/MO", "FIT threshold for referral?", "≥ 10 µg Hb/g.")}
${qa("Specialist", "Normal FC doesn't exclude?", "Microscopic colitis, bile acid diarrhoea.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE DG11. Faecal calprotectin diagnostic tests (via search summary). <a href="https://nice.org.uk/guidance/dg11/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Review: faecal calprotectin pathways (PMC10904130) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10904130" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NICE HTG320. Faecal calprotectin recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/HTG320/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FC cut-offs, pathways, limitations", "<span class='warn'>Search summary</span>", "NICE/reviews"],["FIT thresholds, stool tests, elastase", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "faecalcalc"]], "qc")}
` }
]
});
