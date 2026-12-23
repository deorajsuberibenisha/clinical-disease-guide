/* Cancer pain — NEW (batch N-204, 22 Dec 2026). Related: palliative-care, chronic-pain, cord-compression-adult, hypercalcaemia, nausea-vomiting-adult, constipation-adult, opioid-overdose, palliative-sedation, palliative-child, bone-tumours. Sources (search summaries): Fallon M, et al. ESMO Clinical Practice Guidelines: management of cancer pain in adults (Ann Oncol 2018;29 Suppl 4:iv166–iv191; esmo.org; PMC pmid 29127593; Medical Independent; Medthority): analgesia per WHO ladder by severity; new recommendations on step 2, ketamine, cannabinoids; low-dose strong opioids instead of weak opioids without more adverse effects; summary table (PMC11368595): oral morphine first line for severe pain; fentanyl/buprenorphine safest eGFR &lt; 30; subcutaneous if oral/transdermal fail, IV if SC contraindicated; IR opioids for breakthrough (I,A); gabapentinoid, TCA or duloxetine first line neuropathic. SEOM guideline (Clin Transl Oncol, s12094-017-1791-2): paracetamol and NSAIDs effective at any step. WHO 2018 guidelines for pharmacological and radiotherapeutic management of cancer pain (WHO 9789241550390). Breakthrough 1/6 rule, laxative prophylaxis, radiotherapy 8 Gy single fraction, opioid conversion ratios, toxicity signs recalled, marked. Calculator: opioidcalc. */
registerPage({
id: "cancer-pain",
title: "Cancer pain",
subtitle: "Pain affects most people with advanced cancer and is often undertreated. Assess it comprehensively: intensity (NRS), type (nociceptive somatic or visceral, neuropathic, mixed), breakthrough episodes, and the psychological, social and spiritual components (total pain). Rule out oncological emergencies such as spinal cord compression, pathological fracture and bowel obstruction. ESMO 2018 and WHO 2018: give analgesia by mouth, by the clock, matched to severity. Use paracetamol or NSAIDs for mild pain. For moderate pain, low-dose strong opioids are an alternative to weak opioids. Oral morphine is first-line for moderate to severe pain, titrated with immediate-release doses. Use a breakthrough dose of about one-sixth of the 24-hour dose. Fentanyl or buprenorphine are safest when eGFR < 30. Use the subcutaneous route if oral is not possible. Neuropathic pain: gabapentinoid, tricyclic or duloxetine. Bone pain: single-fraction radiotherapy, NSAIDs, bisphosphonates or denosumab. Always prescribe a laxative with opioids, plus an antiemetic as needed. Watch for toxicity (myoclonus, delirium), especially in renal failure.",
age: "Adults and adolescents with cancer", specs: ["pall","onc"],
keywords: ["cancer pain","WHO analgesic ladder","oral morphine","breakthrough pain","opioid titration","opioid conversion","neuropathic cancer pain","bone metastases pain","opioid-induced constipation","subcutaneous syringe driver","opioid toxicity","total pain"],
related: ["palliative-care","chronic-pain","cord-compression-adult","hypercalcaemia","nausea-vomiting-adult","constipation-adult","opioid-overdose","palliative-child","bone-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Analgesia by WHO ladder by severity; low-dose strong opioid acceptable at step 2;${r(1)} oral morphine first line for severe pain, fentanyl/buprenorphine safest if eGFR &lt; 30; IR opioid for breakthrough;${r(2)} gabapentinoid/TCA/duloxetine for neuropathic pain.${r(2)}</p>
<div class="glance">
<div><h4>Assess</h4><p>Type, severity.</p></div>
<div><h4>Mild</h4><p>Paracetamol/NSAID.</p></div>
<div><h4>Severe</h4><p>Oral morphine.</p></div>
<div><h4>Breakthrough</h4><p>1/6 of daily.</p></div>
<div><h4>Always</h4><p>Laxative.</p></div>
<div><h4>Bone</h4><p>Radiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Oral morphine (immediate-release) is available in hospitals; the palliative care service at JDWNRH supports districts. Fear of opioids among families and staff is a major barrier — explain that addiction is rare in cancer pain ${LB.loc()}. Radiotherapy is not available in Bhutan; refer abroad for bone metastases where feasible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to two-thirds of advanced cancer patients have moderate–severe pain ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tumour invasion of bone, viscera and nerves; treatment-related pain (chemotherapy neuropathy, post-surgery).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of step 2 weak opioids; cannabinoids.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Background and breakthrough pain; incident pain on movement; neuropathic burning/shooting; visceral colic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cord compression, fracture, infection, constipation, obstruction, hypercalcaemia, opioid-induced hyperalgesia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Targeted imaging (MRI spine, X-ray bone).</li><li>Renal function, calcium.</li></ul>
` },

{ id: "staging", title: "Opioid tool", html: `
<p>Enter current opioid use: the tool computes daily morphine equivalent and breakthrough dose.</p>
<div class="calc" data-calc="opioidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>By mouth, by the clock, by the ladder.${r(1,4)}</li><li>Titrate IR morphine 5–10 mg 4-hourly + PRN; convert to modified-release.</li><li>Breakthrough: IR opioid ~1/6 of 24-h dose.${r(2)}</li><li>Renal impairment: reduce/avoid morphine; fentanyl/buprenorphine.${r(2)}</li><li>Adjuvants: neuropathic agents, dexamethasone (nerve compression, liver capsule), radiotherapy.</li><li>Laxative + antiemetic; manage toxicity (reduce dose/switch).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("tramadol")}; ${dr("gabapentin")}; ${dr("amitriptyline")}; ${dr("dexamethasone")}; ${dr("senna")}; ${dr("lactulose")}; ${dr("metoclopramide")}; ${dr("haloperidol")}; ${dr("naloxone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/renal: lower doses, longer intervals.</li><li>Children: WHO two-step approach (paracetamol/ibuprofen, then morphine).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Back pain + leg weakness", "Cord compression — dexamethasone, MRI"],["Myoclonus, confusion on morphine with AKI", "Toxicity — reduce, switch, hydrate"],["Cannot swallow", "SC syringe driver (half oral morphine dose)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Undertreated pain, opioid toxicity, constipation, nausea, falls.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review pain scores within 24–72 h of changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cancer pain", [F.s("Assess type, severity, emergencies"), F.a, F.d("Severity?"), F.b([["Mild", F.e("Paracetamol/NSAID")], ["Moderate–severe", F.e("Oral morphine titration + laxative + adjuvants")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No laxative", "Constipation", "Co-prescribe"],["PRN only", "Uncontrolled pain", "Regular dosing"],["Morphine in renal failure", "Toxicity", "Fentanyl/buprenorphine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line strong opioid?", "Oral morphine.")}
${qa("Intern/MO", "Breakthrough dose?", "~1/6 of 24-h opioid dose.")}
${qa("Specialist", "Opioid in eGFR &lt; 30?", "Fentanyl or buprenorphine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESMO. Management of cancer pain in adults (2018) (via search summary). <a href="https://esmo.org/guidelines/supportive-and-palliative-care/cancer-pain" target="_blank" rel="noopener">ESMO</a></li>
<li id="ref-2">Summary of cancer pain recommendations (PMC11368595) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11368595/table/tbl2" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">SEOM clinical guideline for cancer pain (via search summary). <a href="https://link.springer.com/article/10.1007/s12094-017-1791-2" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-4">WHO. Guidelines for management of cancer pain in adults and adolescents (via search summary). <a href="https://www.who.int/publications/i/item/9789241550390" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Ladder, step 2, morphine, renal, breakthrough, neuropathic", "<span class='warn'>Search summary</span>", "ESMO/WHO"],["Laxatives, conversions, radiotherapy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "opioidcalc"]], "qc")}
` }
]
});
