/* Gender incongruence and gender dysphoria: primary care approach — NEW (batch N-209, 22 Dec 2026). Related: depression-adult, anxiety-adult, suicide-self-harm, adolescent-health, autism-spectrum-disorder, eating-disorders, mpn-polycythaemia, vte-adult, lipids-adult, cervical-cancer-adult. Sources (search summaries): WPATH/USPATH response to the Cass Review (17 May 2024): stand by SOC8 (2022), describe adolescent chapter as in broad accordance with Cass on puberty blockers; Cass Review (Wikipedia; commentaries PMC12753552; Arch Sex Behav s10508-025-03335-8; Yale Integrity Project responses): evidence for social transition, puberty blockers and cross-sex hormones in youth very low/low certainty; only 1 of 50 puberty-blocker studies high quality; NHS stopped puberty blockers for new patients outside research; critiques of methods; US HHS gender dysphoria report (pre-peer review, 2025). ICD-11 definition and chapter, DSM-5-TR, adult assessment, hormone monitoring (haematocrit, prolactin, potassium, lipids, VTE), organ-based screening recalled, marked. This chapter is a neutral primary care overview; local law and national policy vary. Calculator: gahmon. */
registerPage({
id: "gender-incongruence",
title: "Gender incongruence and gender dysphoria: primary care approach",
subtitle: "ICD-11 defines gender incongruence as a marked and persistent incongruence between a person's experienced gender and their assigned sex; it is classified under conditions related to sexual health, not mental disorders. DSM-5-TR \"gender dysphoria\" requires clinically significant distress. People may present to primary care for support, mental health care, referral, or monitoring of gender-affirming hormones. Clinicians should provide respectful, non-judgemental care (preferred name and pronouns, confidentiality) and look for co-occurring depression, anxiety, self-harm, autism, eating disorders and minority stress. Adults: WPATH Standards of Care version 8 (2022) advise specialist assessment before medical transition. Feminising hormones (oestradiol, sometimes with anti-androgens) need monitoring of BP, weight, lipids, prolactin, potassium (with spironolactone) and VTE risk. Masculinising testosterone needs monitoring of haematocrit (polycythaemia), lipids, BP and liver tests. Organ-based screening follows the anatomy present (e.g. cervical screening if there is a cervix, prostate awareness). Children and adolescents: evidence for puberty blockers and hormones is of low certainty (Cass Review 2024). NHS England has restricted puberty blockers to research settings, while WPATH maintains its SOC8 position, so practice and law vary internationally. Refer young people to specialist multidisciplinary services, with psychosocial support as the foundation.",
age: "Adolescents and adults", specs: ["psych","endo","medicine"],
keywords: ["gender incongruence","gender dysphoria","transgender health","gender-affirming hormone therapy","WPATH SOC8","ICD-11 gender incongruence","testosterone monitoring haematocrit","oestradiol monitoring","puberty blockers","Cass review","trans primary care","minority stress"],
related: ["depression-adult","anxiety-adult","suicide-self-harm","adolescent-health","autism-spectrum-disorder","eating-disorders","mpn-polycythaemia","vte-adult","lipids-adult","cervical-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Respectful care, screen mental health; specialist assessment before medical transition; monitor hormones (testosterone → haematocrit; oestradiol → prolactin, K⁺ with spironolactone, VTE); youth evidence low certainty — practice varies.${r(1,2)}</p>
<div class="glance">
<div><h4>Define</h4><p>ICD-11.</p></div>
<div><h4>Approach</h4><p>Respect, privacy.</p></div>
<div><h4>Screen</h4><p>Mood, self-harm.</p></div>
<div><h4>Refer</h4><p>Specialist MDT.</p></div>
<div><h4>Monitor T</h4><p>Haematocrit.</p></div>
<div><h4>Monitor E</h4><p>Prolactin, VTE.</p></div>
</div>
${box("bt", "Bhutan note", `<p>There is no dedicated gender service in Bhutan; provide confidential, respectful care, screen for depression and self-harm, and liaise with JDWNRH psychiatry/endocrinology for anyone already taking hormones (often obtained abroad) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Minority stress contributes to high rates of depression and suicidality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Multifactorial and incompletely understood; not considered a mental disorder in ICD-11.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>WPATH SOC8 vs Cass Review on adolescent care.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent identification with a different gender, distress about sex characteristics, social and mental health difficulties.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Co-occurring conditions should be assessed (depression, autism, psychosis, body dysmorphic disorder) — they do not exclude gender incongruence.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline before/while on hormones: FBC (haematocrit), LFT, U&E, lipids, HbA1c, prolactin (oestradiol), BP, weight.</li></ul>
` },

{ id: "staging", title: "Hormone monitoring tool", html: `
<p>Enter results: the tool flags monitoring concerns.</p>
<div class="calc" data-calc="gahmon"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, confidential care; use preferred name/pronouns.</li><li>Mental health assessment and treatment; safety planning if suicidal.</li><li>Specialist referral for assessment and any medical transition.${r(1)}</li><li>Hormone monitoring per specialist plan; smoking cessation (VTE).</li><li>Organ-based screening; sexual health, fertility counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("spironolactone")}; testosterone, oestradiol, GnRH analogues (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: specialist MDT; low-certainty evidence for medical interventions; follow national policy.${r(2)}</li><li>Older people on oestrogen: higher VTE/CV risk — transdermal preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Self-sourced hormones online", "Harm reduction, baseline tests, specialist link"],["Haematocrit 0.54 on testosterone", "Reduce dose/hold, specialist"],["Suicidal adolescent", "Urgent mental health assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, suicide, VTE (oestrogen), polycythaemia (testosterone), discrimination.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hormone monitoring every 3 months in year 1, then 6–12 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Person raises gender concerns", [F.s("Respectful assessment, mental health screen"), F.a, F.d("Seeking medical care?"), F.b([["Yes", F.e("Specialist referral, baseline tests")], ["No", F.e("Ongoing support")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring mental health", "Missed risk", "Screen"],["Wrong-sex reference ranges blindly", "Misinterpretation", "Interpret by hormone status"],["No haematocrit on testosterone", "Polycythaemia", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ICD-11 chapter?", "Conditions related to sexual health.")}
${qa("Intern/MO", "Key test on testosterone?", "Haematocrit.")}
${qa("Specialist", "Key risk of oral oestrogen?", "VTE.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WPATH/USPATH. Response to the Cass Review (2024) (via search summary). <a href="https://wpath.org/media/cms/Documents/Public%20Policies/2024/17.05.24%20Response%20Cass%20Review%20FINAL%20with%20ed%20note.pdf" target="_blank" rel="noopener">WPATH</a></li>
<li id="ref-2">Cass Review overview (via search summary). <a href="https://en.wikipedia.com/wiki/Cass_review" target="_blank" rel="noopener">Wikipedia</a></li>
<li id="ref-3">Commentary on the Cass Review (PMC12753552) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12753552" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SOC8 position, Cass findings, NHS policy", "<span class='warn'>Search summary</span>", "WPATH/Cass"],["ICD-11, monitoring values", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gahmon"]], "qc")}
` }
]
});
