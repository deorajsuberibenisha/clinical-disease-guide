/* Hepatocellular adenoma (HCA) — NEW (batch N-318, 22 Dec 2026). Related: focal-liver-lesions, hcc-adult, glycogen-storage-disease, contraception-adult, obesity-adult, liver-transplant-recipient, hepatomegaly-approach, polycystic-liver-disease, anabolic-steroid-misuse, masld-adult. Sources (search summaries): EASL CPG on management of benign liver tumours (J Hepatol 2016; EASL PDF); HCA reviews (PMC7206317 — six subtypes; rupture risk factors exophytic, inflammatory, sonic hedgehog, androgen, pregnancy, male; PMC7383747 — haemorrhage, HCC; MRI subtypes ~80%; EASL biopsy if inconclusive; ACG guideline; PMC12901198). OCP cessation, weight loss, 5 cm/male/β-catenin resection, embolisation, pregnancy monitoring recalled, marked. Calculator: hcacalc. */
registerPage({
id: "hepatocellular-adenoma",
title: "Hepatocellular adenoma (HCA)",
subtitle: "A benign liver tumour, mainly in young and middle-aged women taking oral contraceptives or other steroids (via search summary). Recalled other risk factors: anabolic steroids, obesity, glycogen storage disease. There are six subtypes, including HNF1A, inflammatory, β-catenin and sonic hedgehog. Risks (via search summary): haemorrhage and malignant transformation to HCC. Rupture is more likely in exophytic, inflammatory or sonic hedgehog subtypes, high-androgen states, pregnancy and men. Diagnosis (via search summary): contrast MRI subtypes about 80%; EASL recommends biopsy when inconclusive. Management (recalled; EASL 2016): Stop oral contraceptives and lose weight; reassess at 6 months; Resect if ≥ 5 cm persisting, in any man, or if β-catenin-mutated; Bleeding: embolisation; Pregnancy: monitor by ultrasound;",
age: "Young–middle-aged women", specs: ["gi","surg"],
keywords: ["hepatocellular adenoma","liver adenoma oral contraceptive","HNF1A inflammatory beta-catenin adenoma","adenoma rupture haemorrhage","malignant transformation HCC","stop contraceptive pill liver lesion","5 cm adenoma resection","male adenoma resect","contrast MRI liver lesion subtype","glycogen storage disease adenoma","embolisation bleeding adenoma","EASL benign liver tumours"],
related: ["focal-liver-lesions","hcc-adult","glycogen-storage-disease","contraception-adult","obesity-adult","liver-transplant-recipient","hepatomegaly-approach","polycystic-liver-disease","anabolic-steroid-misuse","masld-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A liver mass in a young woman on the pill may be a hepatocellular adenoma — characterise by contrast MRI (biopsy if unclear), stop oestrogen and encourage weight loss, re-image at 6 months, resect lesions persisting ≥ 5 cm, any adenoma in a man, or β-catenin-mutated tumours, and embolise acute bleeding.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women on OCP.</p></div>
<div><h4>Risks</h4><p>Bleed, HCC.</p></div>
<div><h4>Imaging</h4><p>MRI.</p></div>
<div><h4>First</h4><p>Stop OCP.</p></div>
<div><h4>Resect</h4><p>≥ 5 cm, men, β-cat.</p></div>
<div><h4>Bleed</h4><p>Embolise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ultrasound and CT detect liver lesions; MRI and liver surgery at JDWNRH or referral — stopping hormonal contraception (switch to IUD/barrier) is a simple first step ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; incidence linked to OCP use ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Monoclonal hepatocyte proliferation with subtype-specific mutations.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of 5 cm lesions in women; subtype-based decisions.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Incidental, RUQ pain, acute haemorrhage/shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>FNH, HCC, haemangioma, metastasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast MRI (hepatobiliary agent), AFP, biopsy if needed.</li></ul>
` },

{ id: "staging", title: "HCA tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="hcacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-based.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop combined oral contraceptive; non-hormonal contraception.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: US monitoring; resect large before pregnancy.</li><li>Men: always resect.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6 cm adenoma, 6 months off OCP", "Resect"],["Sudden pain, Hb drop", "CT, embolise"],["Multiple small (adenomatosis)", "Manage largest; surveillance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, rupture, HCC.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI at 6 months, then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Liver adenoma", [F.s("Stop OCP; weight loss; MRI 6 months"), F.a, F.d("≥ 5 cm, male or β-catenin?"), F.b([["Yes", F.e("Resection")], ["No", F.e("Surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Continuing OCP", "Growth", "Stop"],["Observing in men", "HCC risk", "Resect"],["Calling it FNH without MRI", "Missed risk", "Characterise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Oral contraceptives.")}
${qa("Intern/MO", "Size threshold?", "5 cm.")}
${qa("Specialist", "Subtype with HCC risk?", "β-catenin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EASL CPG benign liver tumours (via search summary). <a href="https://easl.eu/wp-content/uploads/2016/10/EASL-CPG-on-Management-of-benign-liver-tumours.pdf" target="_blank" rel="noopener">EASL</a></li>
<li id="ref-2">HCA subtypes review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7206317/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">HCA review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7383747/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Subtypes, risks, MRI", "<span class='warn'>Search summary</span>", "Reviews"],["Thresholds, OCP", "<span class='warn'>Recalled</span>", "EASL 2016"],["Calculator", "<span class='pass'>Tested</span>", "hcacalc"]], "qc")}
` }
]
});
