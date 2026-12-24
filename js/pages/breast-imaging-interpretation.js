/* Breast imaging reports (BI-RADS) interpretation — NEW (batch N-357, 22 Dec 2026). Related: benign-breast, breast-cancer-adult, breast-pain-approach, nipple-discharge, hereditary-breast-ovarian-cancer, cancer-screening-adult, breast-abscess, gynaecomastia, imaging-radiation-safety, tumour-markers. Sources (search summaries): AAFP Guide to mammography reports: BI-RADS terminology (2010; p114 — categories; BI-RADS 3 < 2% malignancy, other studies 0.4–0.8%; reimaging 6 and 12 months; growth → biopsy); Hong Kong DoH management of mammography results table (4A > 2–≤ 10%, 4B, 4C; specialist for biopsy); Radiology 2008 category 4 PPV 16.2%; UCSF radiology concordance study (category 3 lowest management concordance); NCBI NBK459169; Cleveland Clinic, ACS, breastcancer.org (category 6 known cancer; category 0 additional imaging). Density A–D, palpable-lump rule, age-based first test, concordance recalled, marked. Calculator: biradscalc. */
registerPage({
id: "breast-imaging-interpretation",
title: "Breast imaging reports (BI-RADS) interpretation",
subtitle: "BI-RADS final assessment categories (via search summary): 0: incomplete; more imaging needed; 1: negative; 2: benign; 3: probably benign (malignancy risk 2% or less); short-interval follow-up at 6 months, often repeated at 12 and 24 months; growth means biopsy; 4: suspicious (above 2% to under 95%; 4A, 4B, 4C); tissue diagnosis; 5: highly suggestive (95% or more); biopsy; 6: known biopsy-proven cancer; Recalled: Density categories A–D; dense breasts lower mammographic sensitivity; A palpable lump with BI-RADS 1–2 imaging still needs triple assessment if clinically suspicious; Under 35–40: ultrasound first; Check concordance between imaging and biopsy result;",
age: "Adult women (and men with breast lumps)", specs: ["surg","onc","obg"],
keywords: ["BI-RADS","mammogram report","breast ultrasound","probably benign BI-RADS 3","suspicious BI-RADS 4","breast biopsy","breast density","triple assessment","radiology-pathology concordance","short interval follow-up","breast cancer screening","BI-RADS 0 recall"],
related: ["benign-breast","breast-cancer-adult","breast-pain-approach","nipple-discharge","hereditary-breast-ovarian-cancer","cancer-screening-adult","breast-abscess","gynaecomastia","imaging-radiation-safety","tumour-markers"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Read the BI-RADS category as an instruction: 0 means more imaging is needed, 1–2 return to routine screening, 3 (probably benign, about 2% or less chance of cancer) means short-interval imaging at about 6 months, 4 (suspicious) and 5 (highly suggestive) mean core biopsy, and 6 is already-proven cancer — but a palpable or clinically worrying lump still needs full triple assessment even if imaging is reassuring, and every biopsy result must agree with the imaging (discordance means re-biopsy or excision).${r(1,2,3)}</p>
<div class="glance">
<div><h4>0</h4><p>More imaging.</p></div>
<div><h4>1–2</h4><p>Routine.</p></div>
<div><h4>3</h4><p>6-month recheck.</p></div>
<div><h4>4–5</h4><p>Biopsy.</p></div>
<div><h4>6</h4><p>Known cancer.</p></div>
<div><h4>Lump</h4><p>Triple assessment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, mammography and ultrasound-guided biopsy are concentrated at JDWNRH; women with BI-RADS 4–5 reports should be referred promptly to the breast surgical team ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>ACR BI-RADS standardises reporting across mammography, ultrasound, MRI (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Features: mass shape/margin, calcification morphology/distribution, architectural distortion, asymmetry.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BI-RADS 3 surveillance duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Correlate with symptoms, age, risk.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fibroadenoma, cyst, fat necrosis, abscess, cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diagnostic mammography, ultrasound, core biopsy, MRI selectively.</li></ul>
` },

{ id: "staging", title: "BI-RADS tool", html: `
<p>Enter the category and context: the tool gives the next step.</p>
<div class="calc" data-calc="biradscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Category-guided; MDT for cancer.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/lactation: ultrasound first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BI-RADS 4, benign biopsy, discordant", "Re-biopsy/excision"],["BI-RADS 2 but hard fixed lump", "Triple assessment, biopsy"],["BI-RADS 3 lesion grew", "Biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, overdiagnosis, missed cancer if discordance ignored.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per category.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breast imaging report", [F.s("BI-RADS category"), F.a, F.d("4 or 5?"), F.b([["Yes", F.e("Core biopsy; check concordance")], ["No", F.e("0: more imaging; 3: 6 months; 1–2: routine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassuring on imaging alone", "Missed cancer", "Clinical exam"],["Losing BI-RADS 3 follow-up", "Delayed diagnosis", "Recall system"],["Accepting discordant biopsy", "False negative", "Concordance check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "BI-RADS 0?", "Incomplete — more imaging.")}
${qa("Intern/MO", "BI-RADS 3?", "Short-interval follow-up (6 months).")}
${qa("Specialist", "BI-RADS 4 action?", "Tissue diagnosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP BI-RADS guide (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2010/0715/p114.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">StatPearls BI-RADS (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK459169/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">HK DoH mammography management table (via search summary). <a href="https://www.healthbureau.gov.hk/phcc/rfs/assets/pdf/women/cancer/1-table3-management-of-mammography-results.pdf" target="_blank" rel="noopener">HK DoH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Categories, actions", "<span class='warn'>Search summary</span>", "AAFP/ACR"],["Density, concordance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "biradscalc"]], "qc")}
` }
]
});
