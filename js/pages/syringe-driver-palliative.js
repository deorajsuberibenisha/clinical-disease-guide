/* Syringe drivers (continuous subcutaneous infusion) in palliative care — NEW (batch N-226, 22 Dec 2026). Related: last-days-of-life, cancer-pain, palliative-breathlessness, palliative-sedation, nausea-vomiting-adult, delirium-adult, bowel-obstruction-adult, confirmation-of-death, chemo-symptoms, ckd-adult. Sources (search summaries): Scottish Palliative Care Guidelines — syringe pumps: compatibility and stability tables 2a–7 and single drugs in 24-hour subcutaneous infusion tables 1a–1f (NHS Right Decisions); Safer Care Victoria syringe driver compatibility guidance 2021 (cross-references anticipatory medicines and opioid conversion); Patient.info syringe drivers; PMC5364569: compatibility table figures are maximum stable amounts, NOT clinical doses; midazolam first-line sedative 10–60 mg/24 h, &gt; 30 mg specialist advice; follow local guidelines for mixing; steady state 3–4 hours; dose must be calculated when converting routes. Morphine 2:1 ratio (not confirmed in results; standard palliative teaching), other doses, sites, monitoring, anticipatory prescribing recalled, marked. Calculator: csci calc (cscicalc). */
registerPage({
id: "syringe-driver-palliative",
title: "Syringe drivers (continuous subcutaneous infusion) in palliative care",
subtitle: "A syringe driver (pump) delivers a continuous subcutaneous infusion (CSCI) over 24 hours when the oral route is no longer possible (dysphagia, vomiting, bowel obstruction, weakness, reduced consciousness in the last days of life) or absorption is poor. It is not a sign that death is imminent, nor is it a form of euthanasia. Steady state takes about 4–6 hours, so give a stat subcutaneous dose when starting if symptoms are present. Common drugs (follow local palliative formulary and compatibility tables; Scottish Palliative Care Guidelines): Morphine for pain or breathlessness: oral to SC morphine is roughly 2:1 (e.g. oral 30 mg/24 h becomes SC 15 mg/24 h). Breakthrough dose about 1/6 of the 24-hour dose SC as needed; Oxycodone or alfentanil in renal impairment; Midazolam for agitation, anxiety or myoclonus: 10–30 mg/24 h. Over 30–60 mg needs specialist advice; Haloperidol 1.5–5 mg/24 h for nausea or delirium; Levomepromazine 5–25 mg for nausea or terminal agitation; Metoclopramide 30–60 mg for gastric stasis (not in complete obstruction with colic); Cyclizine 75–150 mg (precipitates with some drugs); Hyoscine butylbromide 60–120 mg for colic or secretions; glycopyrronium for secretions; Do not use diazepam or prochlorperazine subcutaneously; Dilute with water for injection (or 0.9% saline for some drugs). Generally use no more than 3 drugs, and check the compatibility tables. Site: upper chest, abdomen or upper arm, avoiding oedema, irradiated skin and bony areas. Inspect 4-hourly for inflammation and change if reactions occur. Monitoring: rate and volume checks 4-hourly, a documented chart, review of symptom control and breakthrough use daily, then adjust the 24-hour dose (add the breakthrough total). Anticipatory \"just in case\" medicines (pain, nausea, agitation, secretions, breathlessness) should be prescribed for all patients in the last days of life.",
age: "Adults (children with specialist input)", specs: ["pall","medicine"],
keywords: ["syringe driver","syringe pump","continuous subcutaneous infusion","CSCI palliative","morphine subcutaneous conversion","midazolam syringe driver","anticipatory medicines","just in case medicines","end of life symptom control","haloperidol subcutaneous","hyoscine butylbromide secretions","compatibility tables"],
related: ["cancer-pain","nausea-vomiting-adult","delirium-adult","bowel-obstruction-adult","confirmation-of-death","chemo-symptoms","ckd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CSCI over 24 h when the oral route fails; oral→SC morphine ~2:1; breakthrough ≈ 1/6 of 24-h dose; midazolam, haloperidol, levomepromazine, hyoscine butylbromide; check compatibility; prescribe anticipatory medicines.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>Oral route lost.</p></div>
<div><h4>Morphine</h4><p>Oral ÷ 2.</p></div>
<div><h4>Breakthrough</h4><p>1/6 of 24 h.</p></div>
<div><h4>Agitation</h4><p>Midazolam.</p></div>
<div><h4>Nausea</h4><p>Haloperidol.</p></div>
<div><h4>Secretions</h4><p>Hyoscine butylbromide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Syringe pumps may be scarce in district hospitals and homes — where unavailable, use regular 4-hourly subcutaneous injections via an indwelling butterfly; morphine availability is regulated, so plan supply with the hospital pharmacy before discharge for home death ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CSCI maintains comfort at the end of life ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Subcutaneous absorption avoids gut; steady state after hours.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Conversion ratios and maximum combinations.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications: dysphagia, vomiting, obstruction, dying phase.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reversible causes of inability to swallow.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal function (opioid choice) if appropriate.</li><li>Symptom scores.</li></ul>
` },

{ id: "staging", title: "CSCI tool", html: `
<p>Enter oral morphine dose: the tool calculates SC and breakthrough doses.</p>
<div class="calc" data-calc="cscicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Convert doses, check compatibility.${r(1)}</li><li>Site care and monitoring.${r(3)}</li><li>Daily review.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("midazolam")}; ${dr("haloperidol")}; ${dr("metoclopramide")}; levomepromazine, cyclizine, hyoscine butylbromide, glycopyrronium, oxycodone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Renal failure: avoid morphine accumulation — oxycodone/alfentanil, reduce doses.</li><li>Opioid-naïve: morphine 5–10 mg SC/24 h.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On morphine MR 60 mg/day, now unable to swallow", "SC morphine 30 mg/24 h + 5 mg breakthrough"],["Precipitate in syringe", "Change, check compatibility"],["Site red and swollen", "Resite, consider dilution"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Site reactions, precipitation, pump failure, over- or under-dosing.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4-hourly checks; daily dose review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unable to take oral medicines", [F.s("Identify symptoms, current doses"), F.a, F.d("Symptoms present now?"), F.b([["Yes", F.e("Stat SC dose + start CSCI")], ["No", F.e("Start CSCI; anticipatory medicines")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["1:1 oral to SC morphine", "Double dose", "Halve"],["No breakthrough prescription", "Uncontrolled symptoms", "Prescribe PRN"],["Waiting for driver to work", "4–6 h delay", "Give stat dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Oral to SC morphine ratio?", "About 2:1.")}
${qa("Intern/MO", "Breakthrough dose?", "≈ 1/6 of 24-hour dose.")}
${qa("Specialist", "Drugs not to give SC?", "Diazepam, prochlorperazine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Scottish Palliative Care Guidelines. Syringe pump compatibility and stability tables (via search summary). <a href="https://rightdecisions.scot.nhs.uk/scottish-palliative-care-guidelines/syringe-pump-driver-guidelines/syringe-pump-driver-compatibles/compatibility-and-stability-tables-for-subcutaneous-infusion-2a-to-7" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-2">Safer Care Victoria. Syringe driver compatibility guidance (via search summary). <a href="https://www.safercare.vic.gov.au/sites/default/files/2021-02/GUIDANCE_Syringe%20driver%20compatability%20FINAL_0.pdf" target="_blank" rel="noopener">SCV</a></li>
<li id="ref-3">Patient.info. Syringe drivers (via search summary). <a href="https://patient.info/doctor/drug-therapy/syringe-drivers" target="_blank" rel="noopener">Patient.info</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Compatibility caveat, midazolam range, steady state", "<span class='warn'>Search summary</span>", "Scottish/SCV"],["Morphine ratio, other doses, site care", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cscicalc"]], "qc")}
` }
]
});
