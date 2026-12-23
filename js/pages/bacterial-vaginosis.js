/* Bacterial vaginosis — NEW (batch N-255, 22 Dec 2026). Related: vaginal-discharge-approach, sti-adult, vulvovaginal-candidiasis, pid-adult, pretermlabour-preg, contraception-adult, hiv-adult, miscarriage-preg, vulvovaginitis-child, uti-adult. Sources (search summaries): CDC STI Treatment Guidelines 2021 — BV page and wall chart: metronidazole 500 mg BD 7 days, metronidazole 0.75% gel 5 days, clindamycin 2% cream 7 days; first-line unchanged since 2015; treatment of male partners has not been beneficial in preventing recurrence (CDC page); no test of cure if symptoms resolve (MDedge/J Fam Pract summary). Amsel/Nugent, risks, recurrent suppression, StepUp trial (Vodstrcil, NEJM 2025) recalled, marked. Calculator: bvcalc. */
registerPage({
id: "bacterial-vaginosis",
title: "Bacterial vaginosis",
subtitle: "Bacterial vaginosis (BV) is the commonest cause of abnormal vaginal discharge in women of reproductive age. Lactobacilli are replaced by anaerobes (Gardnerella, Prevotella, Atopobium) in a biofilm. Features: thin, white-grey, homogeneous, fishy-smelling discharge (worse after sex or menses), without itch or inflammation. Up to half are asymptomatic. Diagnosis: Amsel criteria (3 of 4): homogeneous discharge, pH over 4.5, positive whiff test with KOH, clue cells on microscopy; Or Nugent score 7–10 on Gram stain; Or molecular tests; Risks: new or multiple partners, douching, smoking, copper IUD. It is sexually associated (but not classed as an STI). It increases the risk of HIV and STI acquisition, PID, post-procedure infection, and preterm birth or late miscarriage. Treatment (CDC 2021, BASHH 2012/2023): Metronidazole 500 mg orally twice daily for 7 days (preferred), OR metronidazole 0.75% gel intravaginally once daily for 5 days, OR clindamycin 2% cream at night for 7 days (weakens latex condoms); Alternatives: tinidazole, secnidazole, or metronidazole 2 g single dose (higher relapse); Treat symptomatic women, all pregnant women with symptoms, and before gynaecological procedures (surgical termination, hysterectomy, IUD insertion); No test of cure if symptoms resolve; Routine partner treatment is NOT recommended in CDC 2021. However, the StepUp trial (NEJM 2025) found that treating male partners in monogamous couples (oral metronidazole plus topical clindamycin) halved recurrence; guidance is evolving; Recurrent BV (3 or more a year), about 50% recurrence within 12 months: Suppressive metronidazole 0.75% gel twice weekly for 4–6 months after a treatment course; Stop douching; consider changing a copper IUD; lactic acid gels or probiotics have limited evidence;",
age: "Women of reproductive age", specs: ["obg","id"],
keywords: ["bacterial vaginosis","BV fishy discharge","Amsel criteria","clue cells whiff test pH 4.5","Nugent score","metronidazole 500 mg twice daily 7 days","metronidazole gel","clindamycin cream","recurrent BV suppressive","BV pregnancy preterm","partner treatment StepUp trial","Gardnerella biofilm"],
related: ["vaginal-discharge-approach","sti-adult","vulvovaginal-candidiasis","pid-adult","pretermlabour-preg","contraception-adult","hiv-adult","miscarriage-preg","vulvovaginitis-child","uti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Thin grey fishy discharge without itch: BV (Amsel ≥ 3/4 — pH &gt; 4.5, clue cells, positive whiff, homogeneous discharge); treat with metronidazole 500 mg twice daily for 7 days (or vaginal gel/clindamycin); treat before procedures and in symptomatic pregnancy; recurrent BV → suppressive metronidazole gel twice weekly; partner treatment is an evolving area.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Discharge</h4><p>Grey, fishy.</p></div>
<div><h4>pH</h4><p>&gt; 4.5.</p></div>
<div><h4>Amsel</h4><p>≥ 3/4.</p></div>
<div><h4>Treat</h4><p>Metronidazole 7 d.</p></div>
<div><h4>Recurrent</h4><p>Gel 2×/week.</p></div>
<div><h4>Procedures</h4><p>Treat first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Syndromic management of vaginal discharge is used in Bhutan; metronidazole is on the essential list — a pH strip and wet mount improve accuracy where available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest vaginal infection; high recurrence ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of lactobacilli; polymicrobial anaerobic biofilm; amines cause odour.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Partner treatment.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fishy, thin discharge; no inflammation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Candida, trichomonas, cervicitis, desquamative vaginitis, foreign body.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>pH, whiff test, microscopy (clue cells), Gram stain; STI testing.</li></ul>
` },

{ id: "staging", title: "BV tool", html: `
<p>Tick Amsel criteria and context: the tool diagnoses and suggests treatment.</p>
<div class="calc" data-calc="bvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Metronidazole; suppress recurrence.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metronidazole")} oral or gel; clindamycin cream.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat symptomatic (oral metronidazole safe).</li><li>WSW: shared risk; partner may be affected.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4th episode this year", "Treat, then suppressive gel 4–6 months"],["Pregnant, fishy discharge", "Oral metronidazole 7 days"],["BV before surgical abortion", "Treat to reduce infection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PID, HIV/STI acquisition, preterm birth, post-op infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Only if symptoms persist/recur.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vaginal discharge", [F.s("pH, whiff, microscopy"), F.a, F.d("Amsel ≥ 3?"), F.b([["Yes", F.e("BV: metronidazole 7 days")], ["No", F.e("Candida/trichomonas/STI pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as thrush", "Persistent symptoms", "pH test"],["Douching advice", "Worsens BV", "Avoid douching"],["Ignoring recurrence plan", "Repeated episodes", "Suppression"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Clue cells?", "Epithelial cells coated with bacteria.")}
${qa("Intern/MO", "First-line?", "Metronidazole 500 mg BD 7 days.")}
${qa("Specialist", "Recurrent BV?", "Suppressive metronidazole gel twice weekly.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. STI Treatment Guidelines 2021: bacterial vaginosis (via search summary). <a href="https://www.cdc.gov/std/treatment-guidelines/BV.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC STI treatment wall chart (via search summary). <a href="https://www.CDC.gov/std/treatment-guidelines/wall-chart.pdf" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">Vodstrcil LA, et al. Male-partner treatment to prevent recurrence of BV (NEJM 2025) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2405404" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment regimens, partner statement", "<span class='warn'>Search summary</span>", "CDC 2021"],["Amsel, recurrence, StepUp", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bvcalc"]], "qc")}
` }
]
});
