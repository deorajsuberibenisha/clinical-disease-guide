/* Focal liver lesions (incidental liver masses) — NEW (batch N-225, 22 Dec 2026). Related: hcc-adult, abnormal-lfts, liverabscess-adult, hydatid, cirrhosis-adult, hepatitis-adult, pkd-adult, colorectal-cancer-adult, abdominal-xray-interpretation, pocus-basics. Sources (search summaries): Frenette C, et al. ACG Clinical Guideline: Focal Liver Lesions (Am J Gastroenterol 2024;119:1235–1271; PubMed 38958301; Henry Ford scholarly commons; ACG guideline highlight PDF 2025; Healio, Drugs.com, MedicalXpress, Guideline Central summaries): multiphase contrast MRI or CT (late arterial, portal venous, delayed) for FLL of unknown aetiology; multiphase MRI to distinguish hepatocellular adenoma; discontinue OCPs/hormone IUDs in adenoma; FNH evaluated with hepatobiliary-contrast MRI, OCPs not routinely stopped; haemangioma in cirrhosis/HBV surveillance population imaging every 3–6 months for ≥ 1 year; asymptomatic simple cysts no surveillance regardless of size. Adenoma 5 cm threshold, male/β-catenin, HCC LI-RADS, metastases, abscess, hydatid, work-up recalled (not confirmed), marked. Calculator: fllcalc. */
registerPage({
id: "focal-liver-lesions",
title: "Focal liver lesions (incidental liver masses)",
subtitle: "Focal liver lesions (FLLs) are common incidental findings on ultrasound or CT. Most are benign. The key question is whether the liver is otherwise normal or cirrhotic, or there is a history of cancer, because in cirrhosis or chronic HBV a new lesion is HCC until proved otherwise. ACG 2024 guideline: characterise uncertain lesions with multiphase contrast MRI (preferred) or CT (late arterial, portal venous and delayed phases). Simple cyst: anechoic and thin-walled. No surveillance regardless of size if asymptomatic; Haemangioma (commonest benign solid lesion): peripheral nodular enhancement with centripetal fill-in. No follow-up in a normal liver; in cirrhosis or HBV meeting surveillance criteria, image every 3–6 months for at least 1 year. Large symptomatic lesions are rare; Focal nodular hyperplasia: central scar, hepatobiliary-contrast MRI (retains contrast). No need to stop OCPs, and no follow-up if typical; Hepatocellular adenoma: young women on oestrogen, obesity, glycogen storage disease. Stop OCPs or hormonal IUDs. Lesions ≥ 5 cm, those in men, and β-catenin-mutated subtypes carry risks of bleeding and malignant transformation: resection or ablation. Smaller lesions: weight loss and surveillance. Avoid pregnancy without specialist input; HCC: arterial hyperenhancement with washout in cirrhosis (LI-RADS 5) can be diagnosed without biopsy; Metastases: multiple lesions with a known primary (colorectal, breast, lung, pancreas); Liver abscess: fever, rim enhancement (pyogenic, amoebic); Hydatid cyst: daughter cysts, calcified wall (serology; avoid aspiration without cover); Work-up: LFTs, HBsAg, anti-HCV, AFP (if cirrhosis or HBV), CEA/CA19-9 when malignancy is suspected. Biopsy only if imaging is indeterminate and the result will change management.",
age: "Adults", specs: ["gi","surg","onc"],
keywords: ["focal liver lesion","incidental liver lesion","liver mass","hepatic haemangioma","focal nodular hyperplasia","hepatocellular adenoma","liver cyst","liver metastases","LI-RADS","multiphase MRI liver","ACG focal liver lesions 2024","HCC incidental"],
related: ["hcc-adult","abnormal-lfts","liverabscess-adult","hydatid","cirrhosis-adult","hepatitis-adult","pkd-adult","colorectal-cancer-adult","abdominal-xray-interpretation","pocus-basics"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most incidental liver lesions are benign; characterise with multiphase MRI/CT; in cirrhosis or chronic HBV suspect HCC; stop oestrogen in adenoma (resect if ≥ 5 cm); typical FNH, haemangioma and simple cysts need no follow-up in a normal liver (ACG 2024).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Context</h4><p>Cirrhosis? Cancer?</p></div>
<div><h4>Image</h4><p>Multiphase MRI.</p></div>
<div><h4>Cyst</h4><p>No follow-up.</p></div>
<div><h4>Haemangioma</h4><p>Leave alone.</p></div>
<div><h4>Adenoma</h4><p>Stop OCP; ≥ 5 cm resect.</p></div>
<div><h4>Cirrhosis</h4><p>HCC until proven.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chronic hepatitis B and alcohol-related cirrhosis are common in Bhutan — any new liver lesion in these patients needs urgent multiphase CT and AFP; also consider hydatid cyst and amoebic abscess ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising imaging use produces many incidental lesions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vascular malformation (haemangioma), hyperplastic response (FNH), hormone-driven neoplasm (adenoma).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adenoma size thresholds and surveillance intervals.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; pain, bleeding (adenoma), fever (abscess).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Focal fat, perfusion anomaly, regenerative nodules.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Multiphase MRI/CT, LFT, viral markers, AFP.</li><li>Biopsy if indeterminate.</li></ul>
` },

{ id: "staging", title: "FLL tool", html: `
<p>Select imaging features and context: the tool suggests diagnosis and plan.</p>
<div class="calc" data-calc="fllcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Characterise.${r(1)}</li><li>Lesion-specific plan.${r(2)}</li><li>Hepatology/HPB MDT for uncertain or malignant lesions.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop oestrogen-containing contraception in adenoma; ${dr("tenofovir_hbv")} for chronic HBV per criteria; ${dr("metronidazole")} for amoebic abscess.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: adenoma growth/rupture risk.</li><li>Children: hepatoblastoma, haemangioma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6 cm adenoma, young woman", "Stop OCP, surgical referral"],["New 2 cm lesion in HBV cirrhosis", "Multiphase CT/MRI — LI-RADS"],["Typical haemangioma, normal liver", "Reassure, no follow-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adenoma haemorrhage, malignant change; missed HCC.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per lesion type; HCC surveillance in cirrhosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incidental liver lesion", [F.s("Cirrhosis/HBV/cancer history?"), F.a, F.d("High-risk context?"), F.b([["Yes", F.e("Multiphase imaging, AFP, MDT")], ["No", F.e("Characterise; benign → reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsying haemangioma", "Bleeding", "Image first"],["Ignoring cirrhosis context", "Missed HCC", "Ask"],["Following simple cysts", "Wasted resources", "No follow-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest benign solid liver lesion?", "Haemangioma.")}
${qa("Intern/MO", "Adenoma first step?", "Stop oestrogen-containing contraception.")}
${qa("Specialist", "FNH MRI hallmark?", "Retains hepatobiliary contrast; central scar.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Frenette C, et al. ACG Clinical Guideline: Focal Liver Lesions (2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38958301/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACG guideline highlight: focal liver lesions (via search summary). <a href="https://gi.org/wp-content/uploads/2025/04/GuidelineHighlight_FLL.pdf" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-3">Healio. ACG recommends full work-up of focal liver lesions (via search summary). <a href="https://www.healio.com/news/gastroenterology/20240703/acg-recommends-full-patient-workup-evaluation-to-differentiate-focal-liver-lesions" target="_blank" rel="noopener">Healio</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging, adenoma OCP, FNH, haemangioma surveillance, cysts", "<span class='warn'>Search summary</span>", "ACG 2024"],["Adenoma 5 cm, LI-RADS, other lesions, work-up", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fllcalc"]], "qc")}
` }
]
});
