/* Hot flushes (vasomotor symptoms): approach and treatment — NEW (batch N-243, 22 Dec 2026). Related: menopause-adult, premature-ovarian-insufficiency, night-sweats-approach, flushing-approach, thyroid-adult, breast-cancer-adult, neuroendocrine-tumours, phaeochromocytoma, contraception-adult, osteoporosis-adult. Sources (search summaries): NICE NG23 Menopause: identification and management (2015, updated 7 November 2024): HRT is the most effective treatment for vasomotor symptoms; consider menopause-specific CBT for people over 40; tailor benefit–risk information by age; breast cancer risk table removed pending update (refer to MHRA table); NICE discussion aid for HRT. Prevalence, FSH use, differentials, regimens, non-hormonal drugs, CYP2D6 caution, fezolinetant, POI management recalled, marked. Calculator: vmscalc. */
registerPage({
id: "hot-flushes-approach",
title: "Hot flushes (vasomotor symptoms): approach and treatment",
subtitle: "Hot flushes and night sweats affect up to 80% of women around the menopause and last a median of about 7 years. Diagnosis is clinical in women over 45 with typical symptoms. FSH is not needed. Consider FSH under 40–45 (premature ovarian insufficiency) or on hormonal contraception. Exclude other causes if the pattern is atypical or occurs in men: Hyperthyroidism; Drugs: tamoxifen, aromatase inhibitors, GnRH analogues, SSRIs, niacin, nitrates, alcohol; Infection or TB (night sweats with fever and weight loss), lymphoma; Carcinoid (flushing with diarrhoea, wheeze), phaeochromocytoma (episodic with headache and palpitations); Androgen deprivation in men; Anxiety; Treatment (NICE NG23, updated 2024): HRT is the most effective treatment. Oestrogen alone after hysterectomy; with a progestogen if a uterus is present. Transdermal oestrogen has lower VTE risk. Discuss individual benefits and risks; safest started under 60 or within 10 years of menopause; Menopause-specific CBT is an option; Lifestyle measures: layered clothing, weight loss, less alcohol and caffeine, exercise; Non-hormonal options where HRT is contraindicated or declined (e.g. after breast cancer): SSRIs or SNRIs (venlafaxine; avoid paroxetine and fluoxetine with tamoxifen because of CYP2D6), gabapentin, clonidine, fezolinetant (NK3 antagonist; check liver function); Avoid unregulated herbal remedies (black cohosh: liver toxicity, interactions); Premature ovarian insufficiency: HRT until at least the age of natural menopause.",
age: "Adult women", specs: ["obg","endo","medicine"],
keywords: ["hot flushes","vasomotor symptoms","night sweats menopause","HRT first line hot flushes","transdermal oestrogen VTE","NICE NG23 2024","menopause CBT","non-hormonal hot flush treatment","venlafaxine hot flushes","gabapentin clonidine flushes","fezolinetant","tamoxifen hot flushes"],
related: ["menopause-adult","premature-ovarian-insufficiency","night-sweats-approach","flushing-approach","thyroid-adult","breast-cancer-adult","neuroendocrine-tumours","phaeochromocytoma","contraception-adult","osteoporosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Typical hot flushes over 45 need no blood test; HRT is the most effective treatment (transdermal for lower VTE risk, add progestogen with a uterus); CBT and lifestyle help; if HRT is unsuitable use venlafaxine, gabapentin, clonidine or fezolinetant; atypical flushing or men → look for thyroid, drugs, infection, carcinoid.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Over 45</h4><p>Clinical diagnosis.</p></div>
<div><h4>Best</h4><p>HRT.</p></div>
<div><h4>Uterus</h4><p>Add progestogen.</p></div>
<div><h4>VTE risk</h4><p>Transdermal.</p></div>
<div><h4>No HRT</h4><p>Venlafaxine, gabapentin.</p></div>
<div><h4>Atypical</h4><p>Other causes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HRT options are limited in Bhutan — check the essential medicines list for available oestrogen and progestogen preparations; counsel on benefits and risks and review yearly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, often under-treated, and significantly affects quality of life ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oestrogen withdrawal narrows the hypothalamic thermoneutral zone (KNDy neurones).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Breast cancer risk estimates with HRT.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden heat in face and chest, sweating, palpitations, sleep disturbance.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thyroid, drugs, infection, lymphoma, carcinoid, phaeochromocytoma, anxiety.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None if typical over 45.</li><li>FSH under 45; TFT, others if atypical.</li></ul>
` },

{ id: "staging", title: "Hot flush tool", html: `
<p>Tick features: the tool suggests diagnosis and treatment options.</p>
<div class="calc" data-calc="vmscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>HRT or CBT.${r(1,2)}</li><li>Non-hormonal if contraindicated.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("conjugated_oestrogen")}; ${dr("venlafaxine")}; ${dr("gabapentin")}; transdermal estradiol, progestogen, clonidine and fezolinetant where available.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breast cancer: non-hormonal, oncology advice.</li><li>POI: HRT until natural menopause age.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 51, severe flushes, uterus", "Combined HRT (transdermal if VTE risk)"],["On tamoxifen, flushes", "Venlafaxine or gabapentin — not paroxetine"],["Man with flushes, weight loss", "Investigate — TB, lymphoma, carcinoid"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Poor sleep, mood change, work impact.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review HRT at 3 months, then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hot flushes", [F.s("Typical, age > 45?"), F.a, F.d("HRT suitable?"), F.b([["Yes", F.e("HRT ± CBT")], ["No", F.e("Venlafaxine/gabapentin/clonidine/fezolinetant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine FSH over 45", "Unhelpful", "Clinical diagnosis"],["Oestrogen alone with uterus", "Endometrial cancer", "Add progestogen"],["Paroxetine with tamoxifen", "Reduced efficacy", "Use venlafaxine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most effective treatment?", "HRT.")}
${qa("Intern/MO", "Uterus present?", "Add progestogen.")}
${qa("Specialist", "Tamoxifen-safe option?", "Venlafaxine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG23. Menopause: recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/ng23/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG23. Rationale and impact (via search summary). <a href="https://www.nice.org.uk/guidance/ng23/chapter/rationale-and-impact" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE news 2024. Updated menopause guidance and HRT discussion aid (via search summary). <a href="https://www.nice.org.uk/news/articles/discussion-aid-to-support-clinical-conversations-about-hrt-published-alongside-updated-guidance" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HRT most effective, CBT, update status", "<span class='warn'>Search summary</span>", "NICE NG23"],["Non-hormonal drugs, differentials, regimens", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vmscalc"]], "qc")}
` }
]
});
