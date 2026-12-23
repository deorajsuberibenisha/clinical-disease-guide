/* Anabolic–androgenic steroid misuse — NEW (batch N-250, 22 Dec 2026). Related: male-hypogonadism, gynaecomastia, male-infertility, erythrocytosis-approach, lipids-adult, htn-adult, acne-rosacea, substance-use-adult, eating-disorders, hepatitis-b-serology. Sources: no search run for this topic this batch — content recalled from Endocrine Society scientific statement on AAS (Pope et al., Endocr Rev 2014), Bhasin et al. Endocrine Society testosterone guideline 2018 (haematocrit &gt; 54% threshold), UK harm-reduction guidance for image and performance enhancing drugs, marked. Calculator: aascalc. */
registerPage({
id: "anabolic-steroid-misuse",
title: "Anabolic–androgenic steroid misuse",
subtitle: "Anabolic–androgenic steroid (AAS) use is common among gym users and bodybuilders for image or performance: lifetime prevalence 1–6% of men. Often used in cycles or \"stacks\" with other drugs (growth hormone, insulin, clenbuterol, thyroxine, diuretics, hCG, aromatase inhibitors, SARMs). Effects: Cardiovascular: hypertension, LVH and cardiomyopathy, dyslipidaemia (very low HDL), erythrocytosis (thrombosis), arrhythmia, premature MI, stroke, sudden death; Endocrine: suppression of the hypothalamic–pituitary–testicular axis causing testicular atrophy and infertility (azoospermia). Hypogonadism on stopping (low mood, low libido, fatigue: drives continued use). Gynaecomastia; Liver (oral 17α-alkylated): cholestasis, adenomas, peliosis; Skin: acne, male pattern baldness; Psychiatric: aggression, mood swings, depression on withdrawal (suicide risk), dependence; Women: virilisation (deep voice, clitoromegaly, hirsutism; often irreversible), menstrual disturbance; Injection: abscesses, HIV and hepatitis B/C from shared needles; Adolescents: premature epiphyseal closure; Assessment (non-judgemental, harm reduction): Substances, doses, routes, duration; BP, BMI, examination (testes, gynaecomastia, injection sites); Tests: FBC (Hct), lipids, LFT, renal (CK is raised from training), HbA1c, LH/FSH/testosterone/oestradiol, PSA if 40 or over, HIV/HBV/HCV, ECG; echo if long-term use or symptoms; Management: Advise stopping; Haematocrit over 0.54: stop and venesect if symptomatic; Treat BP and lipids; Post-cessation hypogonadism: recovery can take months to years. Specialist endocrine care (hCG or SERMs) if persistent; Fertility referral; Psychological support; screen for depression and body dysmorphia (muscle dysmorphia); Needle and syringe programmes, vaccination (HBV);",
age: "Adolescents and adults", specs: ["endo","psych","medicine"],
keywords: ["anabolic steroid misuse","AAS bodybuilding","steroid cycle stack","anabolic steroid cardiomyopathy","erythrocytosis haematocrit steroids","testicular atrophy azoospermia steroids","post-cycle hypogonadism","gynaecomastia steroids","SARMs","virilisation women steroids","muscle dysmorphia","needle exchange gym users"],
related: ["male-hypogonadism","gynaecomastia","male-infertility","erythrocytosis-approach","lipids-adult","htn-adult","acne-rosacea","substance-use-adult","eating-disorders","hepatitis-b-serology"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask gym users non-judgementally; AAS cause hypertension, cardiomyopathy, very low HDL, erythrocytosis, testicular atrophy/infertility, gynaecomastia, liver injury, mood disorders and virilisation in women; check BP, Hct, lipids, LFT, hormones, BBVs and ECG; support cessation and manage post-cycle hypogonadism and depression.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Heart</h4><p>BP, LVH, HDL ↓.</p></div>
<div><h4>Blood</h4><p>Hct &gt; 0.54.</p></div>
<div><h4>Testes</h4><p>Atrophy, azoospermia.</p></div>
<div><h4>Stopping</h4><p>Hypogonadism.</p></div>
<div><h4>Mood</h4><p>Depression risk.</p></div>
<div><h4>Needles</h4><p>BBV testing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Gym culture is growing in Thimphu and Phuentsholing with steroids bought online or across the border — ask about supplements and injections, and offer HBV vaccination and BBV testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A hidden public-health issue ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Supraphysiological androgens; negative feedback suppresses LH/FSH.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medical support for post-cycle therapy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Muscularity, acne, gynaecomastia, small testes, mood change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary hypogonadism, Cushing, other drug use.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, lipids, LFT, hormones, PSA, BBV, ECG, echo.</li></ul>
` },

{ id: "staging", title: "AAS harm tool", html: `
<p>Enter results: the tool flags harms and actions.</p>
<div class="calc" data-calc="aascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Harm reduction and cessation.${r(1,3)}</li><li>Treat complications.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amlodipine")}; ${dr("atorvastatin")}; ${dr("hepb_vaccine")}; specialist endocrine therapy for persistent hypogonadism.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: virilisation.</li><li>Adolescents: growth arrest.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bodybuilder, Hct 0.58, headache", "Stop AAS, venesect"],["Low mood, libido after stopping", "Post-cycle hypogonadism — support, endocrine"],["Couple infertility, partner uses AAS", "Semen analysis; stop AAS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>MI, stroke, cardiomyopathy, infertility, suicide.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hormones and semen every 3–6 months after stopping.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gym user, suspected AAS", [F.s("Non-judgemental history"), F.a, F.d("Using now?"), F.b([["Yes", F.e("Harm screen, advise stopping")], ["No", F.e("Assess recovery, mood, fertility")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking", "Missed harm", "Routine enquiry"],["Judgemental approach", "Disengagement", "Harm reduction"],["Missing depression after stopping", "Suicide", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Testicular effect?", "Atrophy, azoospermia.")}
${qa("Intern/MO", "Hct threshold?", "&gt; 0.54.")}
${qa("Specialist", "Post-cycle issue?", "Hypogonadism, depression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pope HG, et al. Adverse health consequences of performance-enhancing drugs — Endocrine Society statement (2014) (recalled, not searched). <a href="https://academic.oup.com/edrv/article/35/3/341/2354626" target="_blank" rel="noopener">Endocr Rev</a></li>
<li id="ref-2">Bhasin S, et al. Testosterone therapy guideline (Endocrine Society 2018) (recalled). <a href="https://academic.oup.com/jcem/article/103/5/1715/4939465" target="_blank" rel="noopener">JCEM</a></li>
<li id="ref-3">Harm reduction for image and performance enhancing drugs (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK544305/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Harms, tests, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "aascalc"]], "qc")}
` }
]
});
