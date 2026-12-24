/* Seasonal affective disorder (seasonal pattern depression) — NEW (batch N-324, 22 Dec 2026). Related: depression-adult, persistent-depressive-disorder, bipolar-adult, circadian-rhythm-sleep-disorders, insomnia-adult, vitamin-d-deficiency, anxiety-adult, cyclothymic-disorder, antidepressant-discontinuation, suicide-self-harm. Sources (search summaries): AAFP 2020 Seasonal affective disorder: common questions and answers (Am Fam Physician 102:668 — light 2,500–10,000 lux 30–60 min after waking; light, dawn simulation, CBT effective; bupropion prevention from Cochrane review of 3 RCTs; insufficient evidence for other prevention); Westrin & Lam 2007 long-term/preventive treatment (PubMed 17927295 — continue light all winter; bupropion XL reduces recurrence; preventive light small studies); PMC3181775, PMC5138072. Clinical features, SSRI treatment, light safety cautions recalled, marked. Calculator: seasadcalc. */
registerPage({
id: "seasonal-affective-disorder",
title: "Seasonal affective disorder (seasonal pattern depression)",
subtitle: "Recurrent depressive episodes, usually starting in autumn or winter and remitting in spring, with atypical features (oversleeping, carbohydrate craving, weight gain) (recalled). Treatment (via search summary; AAFP 2020): Bright light 2,500–10,000 lux for 30–60 minutes daily, shortly after waking (often 10,000 lux for 30 min); Dawn simulation and CBT are also effective; Continue light through winter because relapse is rapid if stopped early; Prevention (via search summary): Bupropion XL from early autumn reduces recurrence (three RCTs); Insufficient evidence for other antidepressants, preventive light, MBCT or vitamin D; Recalled: SSRIs (sertraline, fluoxetine) also treat episodes; caution with light therapy in bipolar disorder (switch risk) and retinal disease or photosensitising drugs.",
age: "Adults (onset 20s–30s); higher latitudes", specs: ["psych","medicine"],
keywords: ["seasonal affective disorder","winter depression","seasonal pattern","bright light therapy 10000 lux","dawn simulation","bupropion prevention","atypical depression oversleeping","carbohydrate craving","CBT for SAD","light box safety","vitamin D depression","summer remission"],
related: ["depression-adult","persistent-depressive-disorder","bipolar-adult","circadian-rhythm-sleep-disorders","insomnia-adult","vitamin-d-deficiency","anxiety-adult","cyclothymic-disorder","antidepressant-discontinuation","suicide-self-harm"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Depression that returns every autumn or winter and lifts in spring — often with oversleeping, carbohydrate craving and weight gain — is seasonal affective disorder: start morning bright light (10,000 lux for about 30 minutes after waking) continued through winter, or CBT or an SSRI, and consider bupropion XL from early autumn to prevent recurrence; check for bipolarity before light or antidepressants.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Autumn/winter.</p></div>
<div><h4>Features</h4><p>Oversleep, craving.</p></div>
<div><h4>Light</h4><p>10,000 lux AM.</p></div>
<div><h4>Also</h4><p>CBT, SSRI.</p></div>
<div><h4>Prevent</h4><p>Bupropion.</p></div>
<div><h4>Caution</h4><p>Bipolar.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, seasonal patterns may occur in winter in high valleys; light boxes may need importing; daily outdoor morning light is a low-cost alternative ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>More common at high latitudes and in women (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Circadian phase delay, melatonin and serotonin changes with short daylight.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Preventive light; vitamin D role.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Low mood, hypersomnia, appetite and weight increase, fatigue, withdrawal.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-seasonal depression, bipolar, hypothyroidism, psychosocial winter stressors.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PHQ-9, seasonal history ≥ 2 years, TSH; eye check if retinal disease.</li></ul>
` },

{ id: "staging", title: "SAD tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="seasadcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Light, CBT, SSRI; bupropion prevention.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; sertraline; bupropion XL (prevention).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bipolar: light only with mood stabiliser.</li><li>Pregnancy: light therapy reasonable first choice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypomania after light box", "Stop; reassess bipolar"],["Evening light causes insomnia", "Move to morning"],["Third winter episode", "Preventive bupropion from autumn"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, suicide, weight gain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Before each autumn: plan prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Winter depression", [F.s("Confirm seasonal pattern; screen bipolar"), F.a, F.d("Bipolar features?"), F.b([["Yes", F.e("Psychiatry; stabiliser")], ["No", F.e("Morning light / CBT / SSRI")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping light in January", "Relapse", "Continue to spring"],["Ignoring bipolar risk", "Switch", "Screen"],["Using ordinary lamps", "Ineffective", "Certified 10,000 lux"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical season?", "Autumn/winter.")}
${qa("Intern/MO", "Light dose?", "10,000 lux ~30 min morning.")}
${qa("Specialist", "Preventive drug?", "Bupropion XL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP SAD review 2020 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2020/1201/p668.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Long-term and preventative treatment for SAD (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/17927295/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">SAD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3181775/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Light, prevention", "<span class='warn'>Search summary</span>", "AAFP/review"],["Features, safety", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "seasadcalc"]], "qc")}
` }
]
});
