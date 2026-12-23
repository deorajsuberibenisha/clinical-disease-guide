/* Opioid use disorder — NEW (batch N-196, 22 Dec 2026). Related: opioid-overdose, substance-use-adult, hiv-adult, hepatitis-adult, hiv-pep-prep, neonatal-abstinence-syndrome, chronic-pain, cannabis-use, depression-adult, alcohol-withdrawal. Sources (search summaries): WHO updates guidelines on opioid dependence treatment and overdose prevention (rapid communication April 2026; PAHO; WHO Mongolia; Feb 2025 update): continued strong recommendation for OAMT with methadone and oral buprenorphine; long-acting injectable buprenorphine conditional; naloxone and training for people likely to witness overdose incl. people who use opioids and families/friends. WHO guidance Dec 2025 on maintaining OAMT as essential health service (take-home schemes). WHO 2009 guidelines psychosocially assisted pharmacological treatment of opioid dependence (NBK143167/143185/143166/143171; AFRO PDF): methadone average effective 60–120 mg; buprenorphine adjusted by reassessment. DSM-5 criteria, COWS scale, induction (methadone 20–30 mg start, slow titration, QT; buprenorphine when COWS ≥ 8–12 to avoid precipitated withdrawal), mortality halved, HIV/HCV testing, pregnancy continue OAMT, symptomatic withdrawal (clonidine/lofexidine, loperamide), naltrexone after detox, ASAM 2020 national practice guideline recalled, marked. Calculator: cowscalc. */
registerPage({
id: "opioid-use-disorder",
title: "Opioid use disorder",
subtitle: "Opioid use disorder (opioid dependence) is a chronic relapsing condition involving heroin, prescription opioids or other opioids such as tramadol and codeine, with high risks of overdose death, HIV, hepatitis C, crime and social harm. Diagnosis rests on loss of control, craving, tolerance, withdrawal and continued use despite harm. WHO strongly recommends opioid agonist maintenance treatment (OAMT) with methadone (usually effective at 60–120 mg/day) or buprenorphine, and added long-acting injectable buprenorphine (conditional) in 2026. OAMT halves mortality and reduces HIV transmission. Combine it with psychosocial support. Give take-home naloxone and overdose training to people who use opioids and their families. Manage withdrawal symptomatically if detoxification is chosen, warning that tolerance falls and overdose risk rises afterwards.",
age: "Adolescents and adults", specs: ["psych","medicine","ph"],
keywords: ["opioid use disorder","opioid dependence","heroin addiction","methadone maintenance","buprenorphine","opioid agonist therapy","naloxone take-home","opioid withdrawal","COWS","harm reduction","needle exchange","tramadol misuse"],
related: ["opioid-overdose","substance-use-adult","hiv-adult","hepatitis-adult","hiv-pep-prep","neonatal-abstinence-syndrome","chronic-pain","cannabis-use","depression-adult","alcohol-withdrawal"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO: methadone or buprenorphine maintenance strongly recommended;${r(1)} methadone usually effective at 60–120 mg/day;${r(3)} naloxone and training for people who use opioids and their families.${r(1,2)}</p>
<div class="glance">
<div><h4>Chronic</h4><p>Relapsing.</p></div>
<div><h4>Treat</h4><p>Methadone / bupe.</p></div>
<div><h4>Withdrawal</h4><p>COWS.</p></div>
<div><h4>Overdose</h4><p>Naloxone.</p></div>
<div><h4>Test</h4><p>HIV, HCV, HBV.</p></div>
<div><h4>Support</h4><p>Psychosocial.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Misuse of pharmaceutical opioids (e.g. tramadol, codeine syrups) and other drugs among young people is a recognised concern; refer to the national treatment and rehabilitation services and offer HIV/hepatitis testing ${LB.loc()}. Keep naloxone available in emergency departments and teach families overdose response ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Untreated OUD carries ~10–20 times the general population mortality; OAMT reduces death substantially ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mu-opioid receptor adaptation causes tolerance and withdrawal; reward-pathway changes drive craving and compulsive use.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Methadone vs buprenorphine first choice; take-home dosing rules.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Craving, escalating use, withdrawal (yawning, rhinorrhoea, lacrimation, mydriasis, piloerection, cramps, diarrhoea), injection marks, abscesses, endocarditis, social decline.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chronic pain with appropriate opioid use, other substance use disorders, psychiatric comorbidity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine drug screen; HIV, HBV, HCV, syphilis, TB screen; LFT; pregnancy test.</li><li>ECG (QT) before/with methadone.</li><li>Assess mental health, social situation.</li></ul>
` },

{ id: "staging", title: "COWS tool", html: `
<p>Enter withdrawal item scores: the tool totals COWS and advises on induction.</p>
<div class="calc" data-calc="cowscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>OAMT: methadone (start low, titrate slowly to effective 60–120 mg) or buprenorphine (induce in moderate withdrawal).${r(1,3)}</li><li>Psychosocial support, housing/employment help.</li><li>Take-home naloxone and overdose education.${r(1)}</li><li>Harm reduction: sterile injecting equipment, vaccination (HBV).</li><li>Withdrawal management if chosen: symptomatic (clonidine, loperamide, antiemetic); warn about lost tolerance.</li><li>Treat HIV/HCV, mental illness.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("naloxone")}; ${dr("loperamide")}; ${dr("metoclopramide")}; methadone, buprenorphine, clonidine, naltrexone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: continue/start OAMT (do not withdraw); neonatal abstinence monitoring.</li><li>Adolescents: family involvement; buprenorphine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Released from prison", "High overdose risk — naloxone, rapid OAMT"],["Precipitated withdrawal on buprenorphine", "Wait for moderate withdrawal; more buprenorphine/symptomatic"],["Methadone + QT 500 ms", "Cardiology; reduce dose/switch"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Overdose, HIV/HCV, endocarditis, abscesses, VTE, legal and social harms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular dosing review; drug screens; infection testing; mental health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Opioid dependence", [F.s("Assess; infections; mental health"), F.a, F.d("Wants maintenance?"), F.b([["Yes", F.e("Methadone or buprenorphine + support")], ["Detox", F.e("Symptomatic withdrawal; naloxone; relapse plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Detox without naloxone", "Overdose death", "Naloxone"],["Too-rapid methadone titration", "Deaths in induction", "Start low, go slow"],["Moralising approach", "Disengagement", "Non-judgemental"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Overdose antidote?", "Naloxone.")}
${qa("Intern/MO", "Effective methadone range?", "60–120 mg/day.")}
${qa("Specialist", "Risk when starting buprenorphine too early?", "Precipitated withdrawal.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Updated guidelines on opioid dependence treatment and overdose prevention (2026) (via search summary). <a href="https://www.paho.org/en/news/6-4-2026-who-updates-guidelines-opioid-dependence-treatment-and-overdose-prevention" target="_blank" rel="noopener">WHO/PAHO</a></li>
<li id="ref-2">WHO. Guidance on maintaining OAMT as essential service (Dec 2025) (via search summary). <a href="https://www.who.int/news/item/16-12-2025-who-s-new-guidance-on-maintaining-opioid-agonist-maintenance-treatment-as-an-essential-health-service" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO 2009. Psychosocially assisted pharmacological treatment of opioid dependence (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK143167/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["OAMT recommendation, LAI buprenorphine, naloxone, methadone range", "<span class='warn'>Search summary</span>", "WHO"],["Induction details, COWS, pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cowscalc"]], "qc")}
` }
]
});
