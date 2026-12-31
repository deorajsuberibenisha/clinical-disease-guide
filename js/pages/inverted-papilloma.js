/* Sinonasal inverted papilloma — NEW (batch N-390, 22 Dec 2026). Related: nasal-polyps, nasal-obstruction, rhinosinusitis-adult, epistaxis-adult, nasopharyngeal-cancer, smell-loss, nasal-septum-disorders, facial-pain-approach, head-neck-paraganglioma, nasal-vestibulitis. Sources (search summaries): Journal of Laryngology & Otology 139-case series (recurrence 5.75%, malignancy 6.5%); PMC9422424 17-year review (Krouse T3 and recurrence; 2.7% malignancy); PMC3969439, PMC5700512, PMC6848628 reviews (recurrence ranges, Krouse, demucosation, HPV, smoking); Brazilian J Otorhinolaryngol (Cannady). Demographics, symptoms, imaging signs, biopsy rule, follow-up, red flags recalled, marked. Calculator: ipapcalc. */
registerPage({
id: "inverted-papilloma",
title: "Sinonasal inverted papilloma",
subtitle: "Reviews and case series (via search summary): recurrence 5.7–32% in older open series, about 6% in endoscopic series; malignant transformation about 2.7–11% (squamous cell carcinoma); Krouse staging most used (T1 nasal cavity only; T2 ostiomeatal complex/ethmoid/medial maxilla; T3 other maxillary walls, frontal, sphenoid; T4 extrasinus or malignancy) — T3 predicts recurrence; T1–T2 endoscopic, T3–T4 may need combined/external approaches; incomplete resection and failure to remove mucosa at attachment are the main causes of recurrence; recurrences mostly early; HPV 16/18, smoking and older age linked to recurrence and malignancy; no reliable biomarker. Recalled: benign epithelial tumour growing inward into stroma; men 40–70 years; unilateral nasal obstruction, rhinorrhoea, epistaxis, anosmia; unilateral polypoid mass from lateral nasal wall; CT shows focal hyperostosis at attachment site; MRI \"convoluted cerebriform pattern\"; biopsy before surgery; unilateral polyp in adult = biopsy; long follow-up with endoscopy at least 5 years; red flags — pain, cranial nerve signs, orbital symptoms, bone destruction.",
age: "Adults (usually 40–70 years; men 2–3 times more than women)", specs: ["ent","onc","surg"],
keywords: ["inverted papilloma","inverting papilloma","schneiderian papilloma","unilateral nasal polyp","one sided nasal blockage","nasal tumour benign","sinonasal papilloma","krouse staging","nose mass bleeding"],
related: ["nasal-polyps","nasal-obstruction","rhinosinusitis-adult","epistaxis-adult","nasopharyngeal-cancer","smell-loss","nasal-septum-disorders","facial-pain-approach","head-neck-paraganglioma","nasal-vestibulitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult (often a man over 40) with one-sided nasal blockage, discharge or bleeding and a polyp on one side only should be suspected of having an inverted papilloma — a benign but locally aggressive tumour that can recur and turns into cancer in about 1 in 10; arrange CT (and MRI), biopsy every unilateral nasal polyp, stage it (Krouse), and refer for complete endoscopic removal including the attachment site, with endoscopic follow-up for years.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>One-sided polyp.</p></div>
<div><h4>Who</h4><p>Men 40–70.</p></div>
<div><h4>Risk</h4><p>~1 in 10 cancer.</p></div>
<div><h4>Image</h4><p>CT + MRI.</p></div>
<div><h4>Treat</h4><p>Complete resection.</p></div>
<div><h4>Follow</h4><p>≥ 5 years.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a one-sided nasal polyp in an adult should not be treated with steroid sprays alone; refer to ENT at JDWNRH or regional referral hospitals for nasal endoscopy, CT and biopsy; complex or recurrent cases may need referral abroad through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 0.5–4% of nasal tumours; most common benign sinonasal epithelial tumour (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proliferation of the sinonasal (Schneiderian) epithelium growing inwards into the underlying stroma, usually from the lateral nasal wall or maxillary sinus; HPV (especially 16/18), smoking and occupational exposures implicated; can harbour or progress to squamous cell carcinoma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported recurrence and malignancy rates vary widely between series because of different staging, follow-up and surgical approaches.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Unilateral nasal obstruction (commonest), rhinorrhoea, epistaxis, reduced smell, facial fullness.</li><li>Firm, irregular, pale-pink polypoid mass on one side.</li><li>Red flags for malignancy: pain, numbness of cheek, diplopia, proptosis, tearing, bone erosion, neck nodes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Inflammatory nasal polyps", "Bilateral, asthma, smooth grey"],["Antrochoanal polyp", "Young, unilateral, smooth stalk to choana"],["Squamous cell carcinoma", "Pain, nerve signs, bone destruction"],["Juvenile angiofibroma", "Adolescent boy, heavy bleeding"],["Olfactory neuroblastoma, melanoma", "Roof of nose, pigmented, bleeding"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Nasal endoscopy and biopsy (avoid biopsy of a pulsatile or vascular mass before imaging).</li><li>CT sinuses: unilateral opacification, focal hyperostosis at attachment site.</li><li>MRI: convoluted cerebriform pattern; separates tumour from retained secretions.</li><li>Stage by Krouse (T1–T4).</li></ul>
` },

{ id: "staging", title: "Inverted papilloma tool", html: `
<p>Enter extent and features: the tool gives the Krouse stage and approach.</p>
<div class="calc" data-calc="ipapcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery is the treatment: complete endoscopic resection with removal of mucosa and drilling of bone at the attachment site.${r(1,2)}</li><li>T1–T2: endoscopic; T3–T4: extended endoscopic (e.g. medial maxillectomy) or combined/external approaches.</li><li>Malignancy found: oncological resection, radiotherapy, multidisciplinary team.</li><li>Stop smoking.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment shrinks inverted papilloma; steroid sprays only treat associated inflammation and must not delay diagnosis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older smokers: higher malignancy risk — lower threshold for wide resection.</li><li>Recurrent disease: often early, at the original attachment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unilateral polyp removed elsewhere without histology", "Request histology; image; endoscopic review"],["Recurrence 1 year after surgery", "Re-image, revision with attachment drilling"],["Cheek numbness and bone erosion", "Suspect carcinoma — urgent biopsy and staging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, malignant transformation, sinusitis, orbital or intracranial extension, surgical complications (bleeding, tearing problems, CSF leak).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endoscopy every 3–6 months for 2 years, then yearly for at least 5 years (longer if high risk); MRI if endoscopy cannot see the site.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult with unilateral nasal mass", [F.s("Endoscopy, CT ± MRI"), F.a, F.d("Biopsy: inverted papilloma?"), F.b([["Yes", F.e("Krouse stage, complete resection, long follow-up")], ["No", F.e("Manage per histology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid spray for a one-sided polyp", "Delayed diagnosis", "Biopsy unilateral polyps"],["Polypectomy without histology", "Missed tumour or cancer", "Always send tissue"],["Stopping follow-up at 1 year", "Late recurrence missed", "Follow ≥ 5 years"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Man aged 40–70 with unilateral nasal obstruction.")}
${qa("Intern/MO", "CT sign at the attachment site?", "Focal hyperostosis.")}
${qa("Specialist", "Main cause of recurrence?", "Incomplete resection of the attachment mucosa.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Surgical outcomes of sinonasal inverted papilloma: a 17-year review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9422424/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Sinonasal inverted papilloma review (recurrence, malignancy, HPV) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3969439" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Recurrence, malignancy, Krouse, HPV", "<span class='warn'>Search summary</span>", "Series/reviews"],["Symptoms, imaging, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ipapcalc"]], "qc")}
` }
]
});
