/* Binge eating disorder (BED) — NEW (batch N-275, 22 Dec 2026). Related: eating-disorders, obesity-adult, depression-adult, dm-adult, adhd, anxiety-adult, bariatric-surgery-aftercare, weight-gain-approach, masld-adult, behaviour-change-counselling. Sources: no search run for this topic this batch — content recalled from DSM-5-TR binge eating disorder criteria, NICE NG69 Eating disorders (2017/2020: BED-focused guided self-help first, then group/individual CBT-ED; do not offer medication alone), McElroy SL, et al. lisdexamfetamine RCTs (JAMA Psychiatry 2015), Hudson JI, et al. NCS-R prevalence (2007), APA eating disorders guideline (2023), marked. Calculator: bedcalc. */
registerPage({
id: "binge-eating-disorder",
title: "Binge eating disorder (BED)",
subtitle: "The commonest eating disorder (lifetime prevalence about 1–3%; more evenly spread between sexes than other eating disorders). Recurrent episodes of eating an objectively large amount of food in a discrete period with a sense of loss of control, without regular compensatory behaviours (unlike bulimia nervosa). DSM-5 criteria: binges at least once a week for 3 months, with three or more of: eating much more rapidly than normal, eating until uncomfortably full, eating large amounts when not hungry, eating alone because of embarrassment, and feeling disgusted, depressed or guilty afterwards. Marked distress about bingeing. Severity by binges per week: mild 1–3; moderate 4–7; severe 8–13; extreme 14 or more. Associations: obesity (many with BED have obesity, but most people with obesity do not have BED), type 2 diabetes, hypertension, depression, anxiety, ADHD, substance use, history of dieting and weight stigma, trauma. Screening: ask about loss-of-control eating in people with obesity, diabetes or weight cycling (SCOFF is weaker for BED; the BEDS-7 tool can be used). Assessment: physical health (BMI, BP, glucose and HbA1c, lipids, liver function for NAFLD), mood and suicide risk, other eating disorder behaviours (vomiting, laxatives point to bulimia), and medicines that drive appetite. Management (NICE NG69, recalled): First-line: binge-eating-disorder-focused guided self-help programme (CBT-based, with brief supportive sessions); If that is unacceptable or ineffective: group or individual eating-disorder-focused CBT (CBT-ED); Explain that psychological treatment targets bingeing, not weight loss, though stopping binges prevents further weight gain. Avoid weight-stigmatising language. Regular eating pattern (3 meals plus snacks) rather than restrictive dieting; Medication should not be offered as the sole treatment (NICE). Lisdexamfetamine is licensed for moderate to severe BED in adults in the US and some other countries (not by NICE). SSRIs reduce binges short-term. Topiramate has some evidence but more side effects; Manage physical comorbidities; weight management after binge eating is controlled; bariatric surgery requires BED to be treated first;",
age: "Adolescents and adults", specs: ["psych","endo"],
keywords: ["binge eating disorder","BED loss of control eating","binge eating obesity","DSM-5 binge eating criteria","guided self-help CBT binge eating","CBT-E eating disorder","lisdexamfetamine binge eating","binge eating diabetes","weight stigma","bulimia nervosa difference","BEDS-7 screening","regular eating pattern"],
related: ["eating-disorders","obesity-adult","depression-adult","dm-adult","adhd","anxiety-adult","bariatric-surgery-aftercare","weight-gain-approach","masld-adult","behaviour-change-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent loss-of-control eating of large amounts without compensatory behaviours (≥ weekly for 3 months, with distress) = binge eating disorder; ask about it in obesity and diabetes, avoid weight stigma, start BED-focused guided self-help then CBT-ED, encourage regular eating rather than dieting, treat physical and mental comorbidities; lisdexamfetamine is licensed in some countries but medication alone is not recommended by NICE.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Eating disorder.</p></div>
<div><h4>Key</h4><p>Loss of control.</p></div>
<div><h4>No</h4><p>Purging.</p></div>
<div><h4>First</h4><p>Guided self-help.</p></div>
<div><h4>Then</h4><p>CBT-ED.</p></div>
<div><h4>Avoid</h4><p>Strict dieting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With rising obesity and diabetes in Bhutan, asking "do you sometimes feel you cannot stop eating?" at NCD clinics can identify BED; counselling services and psychiatry at JDWNRH can provide CBT-based support — avoid shaming language about weight ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, hidden, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Restraint–binge cycle, reward circuitry, emotion regulation difficulties.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of medication (lisdexamfetamine).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Binge episodes, shame, secrecy, weight cycling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bulimia nervosa, night eating syndrome, hyperphagia (Prader-Willi, hypothalamic lesions), drug-induced appetite.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BMI, BP, HbA1c, lipids, LFTs; mood screen.</li></ul>
` },

{ id: "staging", title: "BED severity tool", html: `
<p>Enter binge frequency and features: the tool checks criteria and severity.</p>
<div class="calc" data-calc="bedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Guided self-help, CBT-ED, comorbidity care.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lisdexamfetamine (where licensed); ${dr("fluoxetine")} (short-term binge reduction); ${dr("metformin")} for diabetes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: family involvement.</li><li>Before bariatric surgery: treat BED first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient with obesity binges 5 times/week", "Moderate BED — guided self-help → CBT-ED"],["Binges + vomiting", "Bulimia nervosa pathway"],["Wants weight-loss medicine only", "Explain BED treatment first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obesity, diabetes, depression, suicidality.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Binge frequency, mood, metabolic markers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Loss-of-control eating", [F.s("Compensatory behaviours?"), F.a, F.d("No purging?"), F.b([["Yes", F.e("BED: guided self-help → CBT-ED")], ["No", F.e("Bulimia nervosa pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing strict diet", "More binges", "Regular eating"],["Not asking", "Missed diagnosis", "Screen in obesity/diabetes"],["Weight stigma", "Disengagement", "Neutral language"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Differs from bulimia how?", "No regular compensatory behaviours.")}
${qa("Intern/MO", "First-line treatment (NICE)?", "BED-focused guided self-help.")}
${qa("Specialist", "Licensed drug (US)?", "Lisdexamfetamine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hudson JI, et al. Prevalence of eating disorders (NCS-R 2007) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/16815322/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NICE NG69. Eating disorders: recognition and treatment (recalled). <a href="https://www.nice.org.uk/guidance/ng69" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">McElroy SL, et al. Lisdexamfetamine for BED RCT (2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/25587645/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, NICE pathway, medication", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "bedcalc"]], "qc")}
` }
]
});
