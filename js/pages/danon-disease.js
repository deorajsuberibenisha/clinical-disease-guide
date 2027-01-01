/* Danon disease — NEW (batch N-435, 22 Dec 2026). Related: hypertrophic-cardiomyopathy, dilated-cardiomyopathy, cardiomyopathy-adult, wpw-syndrome, arrhythmia-adult, muscle-weakness-approach, retinitis-pigmentosa, lysosomal-storage-disorders, acute-heart-failure, genetic-counselling. Sources (search summaries): Danon disease JACC state-of-the-art review 2023 (UCL discovery copy; PubMed 37821174) and Danon disease: two case reports and literature review (PMC12826154 — X-linked LAMP2, absence of protein, cardiac involvement in both sexes, hypertrophic and dilated disease with pre-excitation and arrhythmia, retinal involvement); A nationwide survey on Danon disease in Japan (PMC6274850 — triad in males, mainly cardiomyopathy in females); heart transplantation cohort (PubMed 34775111 and related — acceptable outcomes, five-year graft survival, stable cognition); PMC4169002; Genet Med gim9201190. LAMP2 autophagy biology, the electrocardiographic and creatine kinase clues and their use against sarcomeric hypertrophic cardiomyopathy, the rapid male course and the argument for early transplant assessment, later female presentation, biopsy findings and family screening recalled, marked. Calculator: danoncalc. */
registerPage({
id: "danon-disease",
title: "Danon disease",
subtitle: "Reviews and cohort studies (via search summary): an X-linked condition caused by LAMP2 variants, most of which lead to absence of LAMP2 protein expression; cardiac involvement, especially hypertrophic cardiomyopathy, is the most prominent manifestation in both sexes, and it appears that all men and many women with LAMP2 variants will develop cardiac disease including hypertrophic and dilated cardiomyopathy, cardiac pre-excitation and a propensity to arrhythmias; the original description involved cardiomyopathy, skeletal myopathy and intellectual disability in affected boys, and a Japanese nationwide survey found this triad in males but mainly cardiomyopathy in females; retinal involvement occurs in some cases; males generally present earlier than women and die of heart failure or arrhythmia, or receive a heart transplant, by the third decade of life; a large cohort study concluded that heart transplantation outcomes are acceptable with high probabilities of five-year graft survival for both males and females, short-term survival resembles that of other non-ischaemic cardiomyopathies, and cognition usually stays stable after transplant. Recalled: LAMP2 is a lysosomal membrane protein needed for autophagosome–lysosome fusion, so this is an autophagic vacuolar myopathy rather than a sarcomeric cardiomyopathy; the electrocardiogram is the clue — very high QRS voltages, often with a short PR interval and a delta wave (Wolff–Parkinson–White pattern), in a teenage boy with massive concentric left ventricular hypertrophy, much more marked than in sarcomeric hypertrophic cardiomyopathy and frequently exceeding 30 mm; creatine kinase is usually raised, which rarely happens in sarcomeric disease, and is a cheap and useful discriminator; skeletal myopathy is usually mild and proximal, learning difficulty is mild in most, and a pigmentary retinopathy with peripheral field loss develops over time; the disease course in males is fast — hypertrophy in the teens, then progressive systolic failure and ventricular arrhythmia in the late teens and twenties, so early referral for transplantation assessment and consideration of a defibrillator is the central decision, and waiting for conventional heart failure thresholds loses patients; female carriers present later, often in the thirties or forties, with dilated rather than hypertrophic disease; diagnosis — LAMP2 sequencing, with muscle or myocardial biopsy showing autophagic vacuoles if genetics is unavailable; family screening is essential and should include electrocardiography, echocardiography and creatine kinase in all first-degree relatives; gene therapy trials are under way.",
age: "Children, adolescents and adults", specs: ["cardio","neuro"],
keywords: ["danon disease","lamp2","autophagic vacuolar myopathy","very high qrs voltage boy","wolff parkinson white with hypertrophy","massive lvh teenager","raised ck cardiomyopathy","x-linked cardiomyopathy"],
related: ["hypertrophic-cardiomyopathy","dilated-cardiomyopathy","cardiomyopathy-adult","wpw-syndrome","arrhythmia-adult","muscle-weakness-approach","retinitis-pigmentosa","lysosomal-storage-disorders","acute-heart-failure","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenage boy with massive concentric left ventricular hypertrophy, strikingly high QRS voltages and a short PR interval with a delta wave, whose creatine kinase is raised, has Danon disease rather than sarcomeric hypertrophic cardiomyopathy; the course in males is fast — systolic failure and ventricular arrhythmia by the twenties — so the central decision is early referral for transplantation assessment and a defibrillator, not waiting for conventional heart failure thresholds.${r(1,2)}</p>
<div class="glance">
<div><h4>Gene</h4><p>LAMP2, X-linked.</p></div>
<div><h4>ECG</h4><p>Huge voltages, WPW.</p></div>
<div><h4>CK</h4><p>Raised.</p></div>
<div><h4>Males</h4><p>Fast decline.</p></div>
<div><h4>Females</h4><p>Later, dilated.</p></div>
<div><h4>Act</h4><p>Transplant early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check creatine kinase in any young person with unexplained severe left ventricular hypertrophy — it is cheap and a raised result points away from sarcomeric disease. An ECG with very high voltages and pre-excitation in a teenage boy should trigger cardiology referral and family screening with ECG, echocardiogram and creatine kinase in all first-degree relatives ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; X-linked; males affected early and severely, females later ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of LAMP2 blocks autophagosome–lysosome fusion, so autophagic vacuoles accumulate in heart and muscle — an autophagic vacuolar myopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of defibrillator implantation and transplant listing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Massive concentric left ventricular hypertrophy; later systolic failure.</li><li>Pre-excitation (Wolff–Parkinson–White pattern), arrhythmias.</li><li>Mild proximal myopathy, mild learning difficulty, pigmentary retinopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sarcomeric hypertrophic cardiomyopathy", "Normal creatine kinase, no pre-excitation"],["Fabry disease", "Low alpha-galactosidase A, neuropathic pain, angiokeratoma"],["Pompe disease", "Acid alpha-glucosidase deficiency, respiratory weakness"],["PRKAG2 cardiomyopathy", "Pre-excitation with hypertrophy, different gene"],["Athlete's heart", "Normal ECG voltages for build, reversible"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, echocardiography and cardiac MRI; creatine kinase.</li><li>LAMP2 sequencing; biopsy showing autophagic vacuoles if genetics is unavailable.</li><li>Ophthalmology; family screening of first-degree relatives.</li></ul>
` },

{ id: "staging", title: "Danon disease tool", html: `
<p>Enter age, wall thickness and ejection fraction: the tool frames arrhythmia and transplant decisions.</p>
<div class="calc" data-calc="danoncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early referral for transplantation assessment in males.${r(1,2)}</li><li>Consider an implantable defibrillator for arrhythmic risk.</li><li>Heart failure treatment as tolerated; ablation for symptomatic pre-excitation.</li><li>Family screening and genetic counselling; ophthalmology review.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying drug; gene therapy is in trials.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Female carriers: later onset, often dilated cardiomyopathy — still need surveillance.</li><li>Children: annual ECG and echocardiography from diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Syncope or ventricular arrhythmia", "Urgent device assessment and transplant discussion"],["Hypertrophy with a normal creatine kinase", "Reconsider sarcomeric disease, but still test LAMP2 if ECG fits"],["Learning difficulty raised against transplant", "Cognition usually remains stable after transplant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden cardiac death, heart failure, visual loss, myopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly cardiology with device and transplant review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person with marked left ventricular hypertrophy", [F.s("ECG, creatine kinase, echocardiogram"), F.a, F.d("Very high voltages with pre-excitation and raised CK?"), F.b([["Yes", F.e("Test LAMP2; early transplant and device assessment; screen family")], ["No", F.e("Sarcomeric or other causes of hypertrophy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking creatine kinase", "Diagnosis missed", "It is raised in Danon, normal in sarcomeric disease"],["Waiting for usual transplant thresholds", "Death before listing", "Refer early in males"],["Not screening relatives", "Missed female carriers", "ECG, echo and CK in first-degree relatives"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "X-linked.")}
${qa("Intern/MO", "Which ECG pattern?", "Very high QRS voltages with pre-excitation.")}
${qa("Specialist", "What does the biopsy show?", "Autophagic vacuoles in cardiac and skeletal muscle.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Danon disease: two case reports and literature review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12826154/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">A nationwide survey on Danon disease in Japan (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6274850/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["LAMP2 genetics, cardiac phenotype by sex, transplant outcomes", "<span class='warn'>Search summary</span>", "Reviews/cohorts"],["ECG and creatine kinase discriminators, course and timing of transplant, biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "danoncalc"]], "qc")}
` }
]
});
