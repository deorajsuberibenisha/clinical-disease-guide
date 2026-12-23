/* Medication-overuse headache — NEW (batch N-252, 22 Dec 2026). Related: headache-adult, cluster-headache, idiopathic-intracranial-hypertension, chronic-pain, opioid-use-disorder, prescription-drug-misuse, depression-adult, anxiety-adult, headache-child, post-dural-puncture-headache. Sources (search summaries): ICHD-3 8.2 Medication-overuse headache (ichd-3.org): headache ≥ 15 days/month with pre-existing headache disorder; regular overuse &gt; 3 months; simple analgesics ≥ 15 days/month; triptans, ergotamines, opioids and combination analgesics ≥ 10 days/month; thresholds based on expert opinion (StatPearls, PMC reviews). Epidemiology, EHF/EAN 2020 management (education, withdrawal, simultaneous prophylaxis, relapse) recalled, marked. Calculator: mohcalc. */
registerPage({
id: "medication-overuse-headache",
title: "Medication-overuse headache",
subtitle: "Medication-overuse headache (MOH) is headache on 15 or more days a month in a person with a pre-existing headache disorder (usually migraine or tension-type), with regular overuse of acute medication for more than 3 months (ICHD-3 8.2). Overuse thresholds: 10 or more days a month: triptans, ergotamines, opioids, combination analgesics, or several drug classes together; 15 or more days a month: simple analgesics (paracetamol, aspirin, NSAIDs); These thresholds are based on expert opinion. Opioids and codeine-containing combinations carry the highest risk. It affects 1–2% of the population, more in women; it is very common in headache clinics. Features: daily or near-daily headache, often on waking, worse after stopping medication; dependence behaviours; anxiety or depression. Exclude secondary causes first (red flags: new pattern over 50, focal signs, papilloedema, systemic features). Management (EHF, EAN 2020): Education alone works in many people (especially simple analgesic overuse); Withdrawal: abrupt for simple analgesics and triptans; gradual taper for opioids, barbiturates and benzodiazepines. Expect worse headache for 2–10 days; Bridging: short NSAID course (if not the overused drug), prednisolone (limited evidence), antiemetic; Start preventive treatment at the same time, which improves outcomes: amitriptyline, propranolol, topiramate, candesartan; onabotulinumtoxinA or CGRP monoclonal antibodies for chronic migraine; Then limit acute treatment to 2–3 days a week; keep a headache diary; Relapse is common (about 30% in a year): follow up;",
age: "Adults", specs: ["neuro","medicine"],
keywords: ["medication overuse headache","analgesic rebound headache","ICHD-3 8.2","triptan overuse 10 days","simple analgesic 15 days","codeine overuse headache","chronic daily headache","analgesic withdrawal","preventive treatment chronic migraine","amitriptyline topiramate","CGRP monoclonal antibody","headache diary"],
related: ["headache-adult","cluster-headache","idiopathic-intracranial-hypertension","chronic-pain","opioid-use-disorder","prescription-drug-misuse","depression-adult","anxiety-adult","headache-child","post-dural-puncture-headache"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Headache ≥ 15 days/month in someone with migraine or tension-type headache who takes triptans/opioids/combinations ≥ 10 days or simple analgesics ≥ 15 days a month for &gt; 3 months = MOH; exclude red flags; educate, withdraw the overused drug (taper opioids), start preventive treatment at the same time, then cap acute treatment at 2–3 days a week.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Headache</h4><p>≥ 15 d/mo.</p></div>
<div><h4>Triptan/opioid</h4><p>≥ 10 d.</p></div>
<div><h4>Simple</h4><p>≥ 15 d.</p></div>
<div><h4>Withdraw</h4><p>Taper opioids.</p></div>
<div><h4>Prevent</h4><p>Start now.</p></div>
<div><h4>Limit</h4><p>2–3 d/week.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Over-the-counter paracetamol and combination analgesics are easy to buy in Bhutan — ask about daily use in chronic headache; amitriptyline and propranolol are available for prevention ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, preventable, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Central sensitisation and altered pain modulation from frequent acute medication.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Withdrawal-first vs prophylaxis-first strategies.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Daily headache, early-morning, analgesic dependence.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chronic migraine without overuse, IIH, secondary headache.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Headache diary; imaging only for red flags.</li></ul>
` },

{ id: "staging", title: "MOH tool", html: `
<p>Enter headache and medication days: the tool checks ICHD-3 criteria.</p>
<div class="calc" data-calc="mohcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Educate, withdraw, prevent.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("propranolol")}; naproxen (bridging); ${dr("prednisolone")} (bridging, limited evidence).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Opioid users: supervised taper.</li><li>Depression/anxiety: treat concurrently.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Migraine, sumatriptan 14 d/month", "MOH — stop triptan, start prophylaxis"],["Daily codeine combination", "Gradual taper, support"],["New daily headache age 60", "Red flags — exclude secondary cause"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic disability, dependence, GI/renal harm from NSAIDs.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>At 2–3 months; relapse prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic daily headache", [F.s("Red flags?"), F.a, F.d("Overuse thresholds met?"), F.b([["Yes", F.e("MOH: withdraw + prevent")], ["No", F.e("Chronic migraine/TTH pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Adding more analgesics", "Worsens", "Recognise MOH"],["No preventive", "Relapse", "Start with withdrawal"],["Abrupt opioid stop", "Withdrawal", "Taper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Headache day threshold?", "≥ 15 days/month.")}
${qa("Intern/MO", "Triptan overuse?", "≥ 10 days/month.")}
${qa("Specialist", "Relapse rate?", "~30% in a year.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ICHD-3. 8.2 Medication-overuse headache (via search summary). <a href="https://ichd-3.org/8-headache-attributed-to-a-substance-or-its-withdrawal/8-2-medication-overuse-headache-moh/" target="_blank" rel="noopener">ICHD-3</a></li>
<li id="ref-2">Medication-overuse headache — StatPearls (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK538150/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Diener HC, et al. EAN guideline on MOH (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32196848/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICHD-3 criteria and thresholds", "<span class='warn'>Search summary</span>", "ICHD-3"],["Management, epidemiology", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mohcalc"]], "qc")}
` }
]
});
