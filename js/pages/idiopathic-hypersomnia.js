/* Idiopathic hypersomnia — NEW (batch N-312, 22 Dec 2026). Related: narcolepsy, osa-adult, circadian-rhythm-sleep-disorders, sleep-problems-child, anxiety-depression-child, driving-medical-fitness, obesity-hypoventilation-syndrome, thyroid-child, headinjury-child, frontotemporal-dementia. Sources (search summaries): ICSD-3 IH criteria as summarised in reviews (PMC5558858, PMC9159677, NBK585065 — daily irrepressible sleep ≥ 3 months, no cataplexy; < 2 SOREMPs; MSLT ≤ 8 min or 24-h TST ≥ 660 min; exclude insufficient sleep); 24-h PSG study (79% missed by MSLT alone); criticism of criteria (Springer 2025); JZP-258 low-sodium oxybate trial (NCT03533114). Features, exclusions, AASM 2021 treatment recalled, marked. Calculator: ihcalc. */
registerPage({
id: "idiopathic-hypersomnia",
title: "Idiopathic hypersomnia",
subtitle: "A central disorder of hypersomnolence: daily irrepressible sleepiness for 3 months or more without cataplexy (via search summary). Features: often very long, unrefreshing sleep; severe sleep inertia (\"sleep drunkenness\"); long unrefreshing naps (recalled). ICSD-3 criteria (via search summary): fewer than 2 SOREMPs (excludes narcolepsy) plus either MSLT mean sleep latency of 8 minutes or less, or 24-hour total sleep time of 660 minutes or more. Exclude insufficient sleep and other causes. MSLT misses many cases; 24-hour PSG helps. Exclude (recalled): insufficient sleep (actigraphy/sleep diary for 1–2 weeks), OSA, depression, sedating drugs, hypothyroidism, post-head injury. Treatment (recalled; AASM 2021): Modafinil (strong recommendation); Others: low-sodium oxybate (FDA-approved for IH), pitolisant, clarithromycin, methylphenidate; Scheduled sleep, driving safety advice, workplace/education adjustments;",
age: "Adolescents and young adults (onset 10–30)", specs: ["neuro","psych"],
keywords: ["idiopathic hypersomnia","excessive daytime sleepiness without cataplexy","sleep drunkenness inertia","long unrefreshing sleep over 11 hours","MSLT mean sleep latency 8 minutes","24-hour polysomnography 660 minutes","central disorder of hypersomnolence","narcolepsy differential SOREMP","modafinil sleepiness","low-sodium oxybate","actigraphy sleep diary insufficient sleep","driving safety sleepiness"],
related: ["narcolepsy","osa-adult","circadian-rhythm-sleep-disorders","sleep-problems-child","anxiety-depression-child","driving-medical-fitness","obesity-hypoventilation-syndrome","thyroid-child","headinjury-child","frontotemporal-dementia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person with daily excessive sleepiness, very long unrefreshing nights and severe difficulty waking ("sleep drunkenness") — without cataplexy — may have idiopathic hypersomnia: exclude insufficient sleep (sleep diary/actigraphy), OSA, depression and drugs, confirm with PSG + MSLT (mean latency ≤ 8 min, < 2 SOREMPs) or 24-hour PSG (total sleep ≥ 660 min), and treat with modafinil plus safety advice.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Sleepiness ≥ 3 months.</p></div>
<div><h4>No</h4><p>Cataplexy.</p></div>
<div><h4>Clue</h4><p>Sleep drunkenness.</p></div>
<div><h4>MSLT</h4><p>≤ 8 min, < 2 SOREMP.</p></div>
<div><h4>Or</h4><p>TST ≥ 660 min.</p></div>
<div><h4>Rx</h4><p>Modafinil.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PSG/MSLT may require referral; use a 2-week sleep diary and Epworth score locally, screen for depression and OSA, and give driving advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably under-diagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unknown; possible GABA-A potentiating substance, circadian factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adequacy of MSLT criteria.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sleepiness, prolonged sleep, inertia, naps unrefreshing, cognitive fog.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Narcolepsy type 2, insufficient sleep, OSA, delayed sleep phase, depression, drugs.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Sleep diary/actigraphy, Epworth, PSG + MSLT, 24 h PSG, TFTs, depression screen.</li></ul>
` },

{ id: "staging", title: "IH tool", html: `
<p>Enter sleep study results: the tool interprets.</p>
<div class="calc" data-calc="ihcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Wake-promoting drugs; behavioural; safety.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Modafinil, pitolisant, low-sodium oxybate (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Students: academic accommodations.</li><li>Pregnancy: review medicines.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sleeps 12 h, still sleepy", "24 h PSG"],["MSLT 10 min but TST 700", "Meets criteria"],["Drowsy driver", "Advise not to drive until controlled"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Accidents, academic/work failure, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Epworth, function, medication side effects.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic daytime sleepiness", [F.s("Exclude insufficient sleep, OSA, drugs, mood"), F.a, F.d("Cataplexy or ≥ 2 SOREMP?"), F.b([["Yes", F.e("Narcolepsy")], ["No", F.e("IH if MSLT ≤ 8 or TST ≥ 660")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as lazy/depressed", "Missed diagnosis", "Sleep studies"],["MSLT alone", "Misses long sleepers", "24 h PSG"],["No sleep diary", "Insufficient sleep missed", "Diary/actigraphy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key absent feature?", "Cataplexy.")}
${qa("Intern/MO", "MSLT threshold?", "≤ 8 minutes.")}
${qa("Specialist", "Alternative criterion?", "24-h TST ≥ 660 min.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IH diagnostic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5558858/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">IH review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9159677/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls IH (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK585065/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICSD-3 criteria", "<span class='warn'>Search summary</span>", "Reviews"],["Treatment", "<span class='warn'>Recalled</span>", "AASM 2021"],["Calculator", "<span class='pass'>Tested</span>", "ihcalc"]], "qc")}
` }
]
});
