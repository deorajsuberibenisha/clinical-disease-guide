/* Intracerebral haemorrhage (ICH) — NEW (batch N-206, 22 Dec 2026). Related: stroke-adult, hypertensive-emergency, cerebral-amyloid-angiopathy, cerebral-avm, sah-adult, doac-management, warfarin-inr-management, headinjury-adult, coma-adult, stroke-rehab. Sources (search summaries): Greenberg SM, et al. 2022 AHA/ASA guideline for management of spontaneous ICH (Stroke 2022;53:e282–e361; PubMed 35579034; AHA top things to know, slides; Nebraska DHHS copy; Gothenburg copy): updated reversal — VKA PCC, dabigatran idarucizumab, factor Xa inhibitors andexanet; regimens limiting BP variability with smooth sustained control reduce expansion and improve outcome. 2026 AHA/ASA update (Ziai et al., Stroke 17 Dec 2026; epocrates summary; Pharmacy Times): SBP 130–140 within 30–60 min for SBP 140–220; more gradual above 220; reversal within 60 minutes; andexanet removed after US withdrawal; PCC for VKA and factor Xa inhibitors, idarucizumab for IIa inhibitors. LERN anticoagulant-associated ICH guideline. ICH score, platelets (PATCH), seizure prophylaxis not recommended, VTE IPC, cerebellar &gt; 3 cm surgery, avoid early DNR recalled, marked. Calculator: ichscore. */
registerPage({
id: "intracerebral-haemorrhage",
title: "Intracerebral haemorrhage (ICH)",
subtitle: "Spontaneous intracerebral haemorrhage causes 10–20% of strokes worldwide, more in Asia, and has high early mortality. Causes include hypertensive small-vessel disease (basal ganglia, thalamus, pons, cerebellum), cerebral amyloid angiopathy (lobar, older people), anticoagulants, AVMs, tumours and drugs. It presents with sudden headache, vomiting, focal deficit and reduced consciousness. Haematoma expansion occurs early, so diagnose with urgent CT, plus CTA for spot sign or vascular cause in selected patients. AHA/ASA 2022 and the 2026 update: lower systolic BP smoothly to 130–140 mmHg within an hour in patients presenting at 140–220 mmHg, avoiding large swings and falls below 130. Reverse anticoagulation within 60 minutes: PCC for warfarin (with IV vitamin K) and for factor Xa inhibitors, idarucizumab for dabigatran. Do not transfuse platelets for antiplatelet use unless surgery is planned. Treat seizures (no prophylaxis), give VTE prophylaxis with compression then heparin, and manage glucose and temperature. Refer to neurosurgery for cerebellar haematoma > 3 cm or brainstem compression, hydrocephalus (EVD) or selected lobar clots. Use the ICH score for prognosis, but avoid early do-not-resuscitate limitation.",
age: "Adults", specs: ["neuro","emerg","surg"],
keywords: ["intracerebral haemorrhage","ICH","haemorrhagic stroke","hypertensive haemorrhage","anticoagulant reversal ICH","PCC","blood pressure ICH 140","ICH score","haematoma expansion","cerebellar haemorrhage","external ventricular drain","spot sign"],
related: ["stroke-adult","hypertensive-emergency","cerebral-amyloid-angiopathy","cerebral-avm","sah-adult","doac-management","warfarin-inr-management","headinjury-adult","coma-adult","stroke-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SBP target 130–140 mmHg within 30–60 min (SBP 140–220), smooth control;${r(1,2)} reverse anticoagulation within 60 min — PCC for warfarin and factor Xa inhibitors, idarucizumab for dabigatran.${r(2)}</p>
<div class="glance">
<div><h4>Image</h4><p>CT now.</p></div>
<div><h4>BP</h4><p>130–140.</p></div>
<div><h4>Reverse</h4><p>&lt; 60 min.</p></div>
<div><h4>Surgery</h4><p>Cerebellar &gt; 3 cm.</p></div>
<div><h4>Score</h4><p>ICH score.</p></div>
<div><h4>Avoid</h4><p>Early DNR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Uncontrolled hypertension and alcohol make ICH common in Bhutan; CT is available at JDWNRH and regional referral hospitals, neurosurgery at JDWNRH ${LB.loc()}. IV labetalol and vitamin K are available; PCC may not be — FFP is the fallback for warfarin reversal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>30-day mortality ~40%; half of deaths occur in the first 2 days ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rupture of small penetrating arteries (lipohyalinosis) or amyloid-laden cortical vessels; expansion in first hours; perihaematomal oedema.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Andexanet (removed in 2026 update); BP lower limit.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden deficit, headache, vomiting, drowsiness, very high BP, seizures; cerebellar: ataxia, vomiting, reduced GCS.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ischaemic stroke (needs imaging), SAH, tumour bleed, haemorrhagic transformation, venous thrombosis, trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Non-contrast CT; CTA in younger/lobar/no hypertension.</li><li>FBC, INR, APTT, fibrinogen, glucose, U&E; drug history.</li><li>MRI later for underlying cause.</li></ul>
` },

{ id: "staging", title: "ICH score tool", html: `
<p>Enter findings: the tool calculates the ICH score and BP/reversal actions.</p>
<div class="calc" data-calc="ichscore"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ABC; intubate if GCS ≤ 8 or airway compromise.</li><li>BP: IV labetalol (or nicardipine) to SBP 130–140 smoothly.${r(2)}</li><li>Warfarin: PCC + IV vitamin K 10 mg; DOAC: PCC (Xa) or idarucizumab (dabigatran).${r(2)}</li><li>Seizures: treat; no prophylaxis. Glucose 6–10, normothermia.</li><li>IPC day 1; heparin after 24–48 h if stable.</li><li>Neurosurgery: cerebellar &gt; 3 cm, hydrocephalus, deteriorating lobar.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("labetalol")}; ${dr("vitamin_k")}; ${dr("tranexamic_acid")}; ${dr("levetiracetam")}; ${dr("mannitol")}; ${dr("hypertonic_saline")}; PCC, idarucizumab (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young/no hypertension: AVM, drugs (amphetamine/cocaine), venous thrombosis.</li><li>Pregnancy: eclampsia, AVM.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ICH on apixaban, 2 h ago", "PCC now"],["Cerebellar clot 4 cm, GCS falling", "Urgent neurosurgery"],["SBP 240", "Gradual reduction, avoid drop &gt; 70"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Expansion, hydrocephalus, raised ICP, seizures, VTE, pneumonia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term BP &lt; 130/80; restarting antithrombotics individualised.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute stroke symptoms", [F.s("CT now"), F.a, F.d("Haemorrhage?"), F.b([["Yes", F.e("BP 130–140, reverse, neurosurgery review")], ["No", F.e("Ischaemic stroke pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delayed reversal", "Expansion", "Reverse &lt; 60 min"],["Erratic BP", "Worse outcome", "Infusion, smooth"],["Early DNR", "Self-fulfilling prognosis", "Full care initially"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Hypertensive small-vessel disease.")}
${qa("Intern/MO", "SBP target?", "130–140 mmHg.")}
${qa("Specialist", "Dabigatran reversal?", "Idarucizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Greenberg SM, et al. 2022 AHA/ASA ICH guideline (PubMed 35579034) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35579034/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">2026 AHA/ASA ICH guideline update summary (epocrates) (via search summary). <a href="https://www.epocrates.com/online/article/2026-aha-asa-guideline-calls-for-faster-treatment-of-bleeding-strokes" target="_blank" rel="noopener">epocrates</a></li>
<li id="ref-3">AHA. 2022 ICH guideline clinical update slides (via search summary). <a href="https://www.heart.org/-/media/Files/Professional/Quality-Improvement/Hemorrhagic--Stroke/2022-Guideline-for-the-Management-of-Patients-With-Spontaneous-ICH-Clinical-Update-Slides.pdf" target="_blank" rel="noopener">AHA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BP target, reversal agents and timing, andexanet removal", "<span class='warn'>Search summary</span>", "AHA 2022/2026"],["ICH score, surgery, seizures, platelets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ichscore"]], "qc")}
` }
]
});
