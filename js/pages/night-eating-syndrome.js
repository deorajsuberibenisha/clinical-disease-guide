/* Night eating syndrome — NEW (batch N-284, 22 Dec 2026). Related: binge-eating-disorder, eating-disorders, obesity-adult, insomnia-adult, depression-adult, dm-adult, restless-legs, gerd-adult, weightloss-adult, hypoglycaemia-adult. Sources: no search run for this topic this batch — content recalled from Allison KC, et al. Proposed diagnostic criteria for night eating syndrome (Int J Eat Disord 2010), DSM-5 OSFED, O'Reardon JP, et al. Sertraline RCT for NES (Am J Psychiatry 2006), Night Eating Questionnaire validation (Allison 2008), marked. Calculator: nescalc. */
registerPage({
id: "night-eating-syndrome",
title: "Night eating syndrome",
subtitle: "A feeding and eating disorder (DSM-5 \"other specified feeding or eating disorder\") with recurrent night eating: eating after awakening from sleep, or excessive food intake after the evening meal, with awareness and recall of eating. About 1–2% of the general population; more common in obesity (up to about 10% of people seeking weight-loss treatment), type 2 diabetes, depression and insomnia. Proposed criteria (Allison 2010, recalled): At least 25% of daily food intake after the evening meal, and/or nocturnal awakenings with eating at least twice a week; Awareness of the eating episodes; At least 3 of: morning anorexia (lack of appetite) or skipping breakfast; a strong urge to eat between dinner and sleep or during the night; insomnia (sleep onset or maintenance); a belief that one must eat to get back to sleep; frequent depressed mood or mood worsening in the evening; Distress or impaired functioning, for at least 3 months, and not better explained by another condition or medication; Differentials: binge eating disorder (large binges with loss of control, not tied to the night); sleep-related eating disorder (a parasomnia with partial or absent awareness, often triggered by zolpidem and other hypnotics); bulimia nervosa; hypoglycaemia (insulin or sulfonylurea); GORD; restless legs. Assessment: Night Eating Questionnaire (NEQ; 25 or more suggests NES); food and sleep diary; screen for depression, anxiety and substance use; review medications (hypnotics, antipsychotics); metabolic assessment (weight, HbA1c, lipids). Management (limited evidence, recalled): Psychoeducation; regular daytime eating with a planned breakfast and lunch; reduce food availability at night; sleep hygiene; CBT adapted for NES (eating pattern regulation, sleep, mood); SSRIs (sertraline has the most supportive trial data) can reduce night eating and awakenings; Treat comorbid depression, insomnia and obesity; stop or change triggering hypnotics if sleep-related eating disorder is suspected; Bright light therapy and progressive muscle relaxation have small studies;",
age: "Adolescents and adults", specs: ["psych","endo"],
keywords: ["night eating syndrome","nocturnal eating","evening hyperphagia","morning anorexia","eating after awakening","OSFED other specified feeding eating disorder","Night Eating Questionnaire NEQ","sleep related eating disorder zolpidem","binge eating disorder differential","sertraline night eating","obesity type 2 diabetes night eating","CBT night eating"],
related: ["binge-eating-disorder","eating-disorders","obesity-adult","insomnia-adult","depression-adult","dm-adult","restless-legs","gerd-adult","weightloss-adult","hypoglycaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Night eating syndrome is evening hyperphagia (≥ 25% of daily intake after dinner) and/or waking to eat ≥ 2×/week with full awareness, plus morning anorexia, insomnia, evening low mood or a belief that eating is needed to sleep — distinguish from binge eating disorder and sleep-related eating disorder (parasomnia, hypnotics), screen with the NEQ, and treat with regular daytime meals, sleep hygiene, adapted CBT and SSRIs (sertraline), addressing obesity, diabetes and depression.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Intake</h4><p>≥ 25% after dinner.</p></div>
<div><h4>Waking</h4><p>Eat ≥ 2/week.</p></div>
<div><h4>Aware</h4><p>Yes (vs SRED).</p></div>
<div><h4>Morning</h4><p>No appetite.</p></div>
<div><h4>Screen</h4><p>NEQ ≥ 25.</p></div>
<div><h4>Treat</h4><p>CBT, SSRI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Night eating is rarely recognised in Bhutan — ask about evening and night eating patterns in people with obesity, diabetes and insomnia; counsellors and the psychiatry department at JDWNRH can provide CBT-based support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Circadian delay of eating ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Delayed circadian rhythm of food intake with normal sleep timing; serotonin, melatonin and leptin changes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Evening/night eating, morning anorexia, insomnia, low mood.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>BED, SRED, bulimia, hypoglycaemia, GORD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NEQ, diaries, HbA1c, mood screening.</li></ul>
` },

{ id: "staging", title: "Night eating screener", html: `
<p>Enter intake and features: the tool estimates criteria.</p>
<div class="calc" data-calc="nescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Meal regularity, CBT, SSRI.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sertraline (SSRI; ${dr("fluoxetine")} alternative).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: glycaemic impact; check for hypoglycaemia.</li><li>On hypnotics: consider SRED.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wakes twice nightly to eat, aware, skips breakfast", "NES — CBT, regular meals, SSRI"],["No memory of night eating on zolpidem", "SRED — stop zolpidem"],["Large binges with loss of control at any time", "Binge eating disorder"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Weight gain, poor glucose control, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Diaries, weight, mood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Night eating complaint", [F.s("Aware of episodes?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("NES criteria → CBT, SSRI")], ["No", F.e("SRED — sleep medicine, stop hypnotics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as lack of willpower", "Shame, no treatment", "Recognise disorder"],["Missing hypnotic-induced SRED", "Injury, weight gain", "Ask about awareness"],["Ignoring mood", "Persistent symptoms", "Screen depression"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature vs SRED?", "Awareness of eating.")}
${qa("Intern/MO", "Morning symptom?", "Morning anorexia.")}
${qa("Specialist", "Drug with RCT evidence?", "Sertraline.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Allison KC, et al. Proposed diagnostic criteria for NES (2010) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/20127938/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">O'Reardon JP, et al. Sertraline for NES (2006) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/16816231/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Allison KC, et al. Night Eating Questionnaire (2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18083069/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, differentials, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "nescalc"]], "qc")}
` }
]
});
