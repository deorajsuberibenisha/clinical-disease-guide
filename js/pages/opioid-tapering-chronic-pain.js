/* Opioid tapering in chronic non-cancer pain — NEW (batch N-348, 22 Dec 2026). Related: chronic-pain, opioid-use-disorder, opioid-overdose, opioid-conversion, polypharmacy-deprescribing, depression-adult, suicide-self-harm, lbp-adult, oa-adult, substance-use-adult. Sources (search summaries): Dowell D et al. CDC Clinical Practice Guideline for Prescribing Opioids for Pain — United States, 2022 (MMWR Recomm Rep 2022;71(3) — taper ≥ 1 year at 10%/month or slower; individualise; slow for withdrawal; maximise non-opioid treatments; follow up at least monthly; avoid rigid thresholds and rapid forced tapers); CDC highlighted updates; AAFP 2023 summary; CDC tapering pocket guide (avoid abrupt tapering); PMC10977898. Naloxone, OUD screening and MOUD, withdrawal medicines, suicide monitoring recalled, marked. Calculator: tapercalc. */
registerPage({
id: "opioid-tapering-chronic-pain",
title: "Opioid tapering in chronic non-cancer pain",
subtitle: "Safely reducing or stopping long-term opioids when harms outweigh benefits (via search summary). CDC 2022 guideline: taper collaboratively and individually, at about 10% per month or slower if used for more than a year (faster tapers for shorter use); avoid abrupt discontinuation; slow down for withdrawal; maximise non-opioid treatment; follow up at least monthly; don't apply dose thresholds rigidly. Recalled: Offer naloxone; Screen for opioid use disorder and offer buprenorphine or methadone if present; Manage withdrawal (clonidine, loperamide, NSAIDs); Watch for depression and suicidality; pausing a taper is acceptable;",
age: "Adults on long-term opioids", specs: ["medicine","pall","psych"],
keywords: ["opioid tapering","chronic pain opioids","CDC 2022 opioid guideline","10 percent per month taper","abrupt discontinuation opioids","opioid withdrawal management","naloxone co-prescription","opioid use disorder screen","buprenorphine switch","morphine milligram equivalents","deprescribing opioids","pain management non-opioid"],
related: ["chronic-pain","opioid-use-disorder","opioid-overdose","opioid-conversion","polypharmacy-deprescribing","depression-adult","suicide-self-harm","lbp-adult","oa-adult","substance-use-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When long-term opioids for chronic non-cancer pain are causing more harm than benefit, taper together with the patient rather than stopping suddenly: reduce by about 10% of the dose per month (faster only if use is shorter), see them at least monthly, slow or pause for withdrawal or distress, build up non-drug and non-opioid pain treatment, offer naloxone, screen for depression, suicidality and opioid use disorder — and switch to buprenorphine or methadone treatment if OUD is present.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rate</h4><p>~10%/month.</p></div>
<div><h4>Never</h4><p>Abrupt stop.</p></div>
<div><h4>Review</h4><p>Monthly.</p></div>
<div><h4>Add</h4><p>Non-opioid care.</p></div>
<div><h4>Offer</h4><p>Naloxone.</p></div>
<div><h4>OUD</h4><p>Buprenorphine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, tramadol and codeine are the most commonly misused prescription opioids; morphine use is mainly palliative — tapering plans should be shared with the dispensing pharmacy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rapid tapers raise risks of withdrawal, uncontrolled pain, illicit use and suicide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tolerance, dependence, opioid-induced hyperalgesia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Taper speed; mandatory thresholds.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Withdrawal: anxiety, yawning, sweating, diarrhoea, myalgia, insomnia, pain flare.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain flare vs withdrawal vs OUD vs depression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MME calculation; PHQ-9; OUD criteria; urine drug screen with consent.</li></ul>
` },

{ id: "staging", title: "Taper planner", html: `
<p>Enter current dose: the tool shows a monthly reduction.</p>
<div class="calc" data-calc="tapercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Shared plan, slow taper, multimodal pain care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("naloxone")} kit; withdrawal symptom relief; ${dr("paracetamol")}/NSAIDs; buprenorphine if OUD.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults, pregnancy: specialist plan (no withdrawal in pregnancy).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Overdose or serious harm", "Faster taper; naloxone; consider OUD treatment"],["Suicidal thoughts", "Pause taper; urgent mental health"],["Patient refuses taper", "Continue dialogue; safety measures"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Withdrawal, pain, illicit use, overdose, suicide.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>At least monthly during taper.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Long-term opioid, harms > benefits", [F.s("Shared decision; screen OUD"), F.a, F.d("OUD present?"), F.b([["No", F.e("Taper ~10%/month")], ["Yes", F.e("Buprenorphine/methadone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Abrupt stop", "Withdrawal, overdose", "Slow taper"],["Taper without support", "Failure", "Monthly review"],["Ignoring OUD", "Illicit use", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Taper rate?", "About 10% per month.")}
${qa("Intern/MO", "Always offer?", "Naloxone.")}
${qa("Specialist", "If OUD?", "Buprenorphine/methadone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC 2022 opioid guideline (via search summary). <a href="https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC recommendations and principles (via search summary). <a href="https://www.cdc.gov/overdose-prevention/hcp/clinical-guidance/recommendations-and-principles.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">AAFP summary 2023 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2023/1100/practice-guidelines-opioids-pain.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Taper rate, principles", "<span class='warn'>Search summary</span>", "CDC 2022"],["Naloxone, OUD, withdrawal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tapercalc"]], "qc")}
` }
]
});
