/* Body dysmorphic disorder — NEW (batch N-256, 22 Dec 2026). Related: ocd-adult, depression-adult, suicide-self-harm, eating-disorders, anxiety-adult, anabolic-steroid-misuse, acne-rosacea, delusional-disorder, gender-incongruence, hoarding-disorder. Sources: no search run for this topic this batch — content recalled from NICE CG31 (OCD and BDD, 2005), DSM-5 and ICD-11 criteria, Phillips KA reviews (prevalence in cosmetic settings, suicidality), BDDQ screening tool, marked. Calculator: bddcalc. */
registerPage({
id: "body-dysmorphic-disorder",
title: "Body dysmorphic disorder",
subtitle: "Body dysmorphic disorder (BDD) is an obsessive–compulsive related disorder (DSM-5, ICD-11). There is preoccupation with perceived defects in appearance that are not observable or appear slight to others, with repetitive behaviours (mirror checking, grooming, skin picking, comparing, reassurance seeking, camouflaging) causing distress or impairment. Muscle dysmorphia (\"not muscular enough\") is a subtype, often in men, and linked to anabolic steroid use. Insight varies (good, poor, absent or delusional). Prevalence about 2%. It is much higher in dermatology (about 10%) and cosmetic surgery (10–15%) clinics. Onset in adolescence. High risk: suicidal ideation (about 80%) and attempts (about 25%). Always assess suicide risk. Screening: the BDDQ (Body Dysmorphic Disorder Questionnaire), or the Dysmorphic Concern Questionnaire. Ask: \"Do you worry a lot about how you look? How much time do you spend thinking about it?\" Management (NICE CG31): CBT with exposure and response prevention, specific to BDD; SSRI (often higher doses, for 12 weeks or more: fluoxetine, sertraline, escitalopram) or clomipramine. Combine for moderate to severe BDD; Delusional BDD also responds to SSRIs (augment with an antipsychotic if needed); Cosmetic procedures rarely help and often worsen symptoms or lead to dissatisfaction and litigation; screen before aesthetic treatments; Treat comorbid depression, OCD, social anxiety and eating disorders;",
age: "Adolescents and adults", specs: ["psych","derm"],
keywords: ["body dysmorphic disorder","BDD","appearance preoccupation","mirror checking","muscle dysmorphia","BDDQ screening","cosmetic surgery body dysmorphic","skin picking appearance","CBT exposure response prevention","SSRI high dose BDD","suicide risk BDD","delusional BDD"],
related: ["ocd-adult","depression-adult","suicide-self-harm","eating-disorders","anxiety-adult","anabolic-steroid-misuse","acne-rosacea","delusional-disorder","gender-incongruence","hoarding-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Distressing preoccupation with a slight or invisible appearance flaw, with checking, camouflaging or reassurance seeking: body dysmorphic disorder — common in dermatology and cosmetic clinics; screen (BDDQ), assess suicide risk; treat with BDD-specific CBT and high-dose SSRI; cosmetic procedures rarely help.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Appearance preoccupation.</p></div>
<div><h4>Screen</h4><p>BDDQ.</p></div>
<div><h4>Risk</h4><p>Suicide.</p></div>
<div><h4>Therapy</h4><p>CBT-ERP.</p></div>
<div><h4>Drug</h4><p>SSRI high dose.</p></div>
<div><h4>Cosmetic</h4><p>Avoid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>BDD is under-recognised in Bhutan; young people seeking repeated dermatology treatment for minor acne or skin tone concerns should be screened — fluoxetine is available and psychiatry services are at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, hidden, high-risk disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Visual processing bias, OCD-spectrum neurobiology, sociocultural factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antipsychotic augmentation in delusional BDD.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Checking, camouflaging, avoidance, distress, social withdrawal.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Eating disorder, OCD, social anxiety, depression, true deformity, psychosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; BDDQ; suicide risk assessment.</li></ul>
` },

{ id: "staging", title: "BDD tool", html: `
<p>Tick screening answers: the tool estimates likelihood and urgency.</p>
<div class="calc" data-calc="bddcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CBT + SSRI.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; sertraline; clomipramine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: family involvement.</li><li>Men with muscle dysmorphia: ask about steroids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Requests fifth rhinoplasty, normal nose", "Screen for BDD; refer psychiatry"],["Bodybuilder injecting steroids, feels small", "Muscle dysmorphia — CBT, steroid harm reduction"],["BDD with suicidal ideation", "Urgent risk management"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, depression, isolation, unnecessary procedures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular; SSRI trial ≥ 12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Appearance concern out of proportion", [F.s("BDDQ"), F.a, F.d("Positive + distress?"), F.b([["Yes", F.e("Suicide risk; CBT + SSRI")], ["No", F.e("Reassure; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Performing cosmetic procedure", "Worse BDD", "Screen"],["Missing suicide risk", "Death", "Always ask"],["Low-dose SSRI", "No response", "Higher doses"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "BDD classification?", "OCD-related disorder.")}
${qa("Intern/MO", "First-line therapy?", "CBT with ERP.")}
${qa("Specialist", "SSRI duration before judging?", "≥ 12 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG31. OCD and body dysmorphic disorder (recalled, not searched). <a href="https://www.nice.org.uk/guidance/cg31" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Phillips KA. Body dysmorphic disorder review (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=body+dysmorphic+disorder+Phillips" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">BDDQ screening questionnaire (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/11003182/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, risk, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "bddcalc"]], "qc")}
` }
]
});
