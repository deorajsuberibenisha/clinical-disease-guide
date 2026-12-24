/* Salivary gland tumours (parotid and submandibular) — NEW (batch N-321, 22 Dec 2026). Related: salivary-gland-disorders, neck-lump-adult, bells-palsy-adult, oral-cancer, head-neck-paraganglioma, non-hodgkin-lymphoma, sjogren-syndrome, tb-lymphadenitis, thyroid-cancer, lumps-lipoma-cyst. Sources (search summaries): ASCO guideline management of salivary gland malignancy 2021 (summarised in reviews — preoperative FNA or core biopsy); Milan system reviews (PMC10646740, PMC10746347 — 6 tiers, 2015, second edition; PMC10376957 — pleomorphic adenoma commonest; benign IVA; carcinoma ex PA pitfall); FNA cytology for parotid tumours (PMC9693155 — resection, avoid enucleation; PMC6966685 — sensitivity 83–92%, specificity 93–100%); lobe-specific malignancy (PubMed 41561817). Warthin, gland-size rule, imaging, surgery details, malignant features, Frey recalled, marked. Calculator: salivcalc. */
registerPage({
id: "salivary-gland-tumours",
title: "Salivary gland tumours (parotid and submandibular)",
subtitle: "Most arise in the parotid and are benign; the commonest is pleomorphic adenoma (via search summary). Recalled: Warthin tumour is common in older smokers and may be bilateral; the smaller the gland (submandibular, minor), the higher the malignancy rate. Diagnosis (via search summary): ASCO 2021 recommends preoperative FNA or core biopsy, reported using the 6-tier Milan system. FNA sensitivity is 83–92% and specificity 93–100%. Carcinoma ex pleomorphic adenoma is easily missed on cytology. Treatment (via search summary): pleomorphic adenoma should be resected, avoiding enucleation (recurrence). Recalled: ultrasound first, then MRI; superficial or partial parotidectomy with facial nerve preservation; facial palsy, pain, fixity or rapid growth suggest malignancy (mucoepidermoid, adenoid cystic with perineural spread); malignant tumours may need neck dissection and radiotherapy; Frey syndrome after parotidectomy.",
age: "Adults (40–70)", specs: ["ent","surg","onc"],
keywords: ["salivary gland tumour","parotid lump","pleomorphic adenoma","Warthin tumour smoker","facial nerve palsy parotid mass malignant","Milan system salivary cytology","fine needle aspiration parotid","superficial parotidectomy","mucoepidermoid carcinoma","adenoid cystic perineural","submandibular gland mass","Frey syndrome"],
related: ["salivary-gland-disorders","neck-lump-adult","bells-palsy-adult","oral-cancer","head-neck-paraganglioma","non-hodgkin-lymphoma","sjogren-syndrome","tb-lymphadenitis","thyroid-cancer","lumps-lipoma-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A persistent lump in the parotid or submandibular region needs ultrasound with FNA or core biopsy — most parotid tumours are benign pleomorphic adenomas or Warthin tumours, but facial weakness, pain, fixity, rapid growth or neck nodes suggest malignancy; treat pleomorphic adenoma with parotidectomy preserving the facial nerve (never enucleate), and manage cancers in a head and neck MDT.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Pleomorphic adenoma.</p></div>
<div><h4>Smoker</h4><p>Warthin.</p></div>
<div><h4>Test</h4><p>US + FNA/core.</p></div>
<div><h4>Red flag</h4><p>Facial palsy.</p></div>
<div><h4>Surgery</h4><p>Parotidectomy.</p></div>
<div><h4>Never</h4><p>Enucleate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ultrasound and FNA are available at JDWNRH; parotid surgery by ENT/surgery there; TB lymphadenitis in the parotid area must be excluded ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~80% of parotid tumours are benign (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Epithelial/myoepithelial neoplasms; PLAG1 fusions in pleomorphic adenoma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extent of parotidectomy for benign tumours.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless slow lump; red flags pain, palsy, skin involvement, nodes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymph node, TB, lymphoma, Sjögren's, sialadenitis, cyst.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US + FNA/core, MRI, CT neck/chest if malignant.</li></ul>
` },

{ id: "staging", title: "Salivary tool", html: `
<p>Enter features: the tool estimates concern.</p>
<div class="calc" data-calc="salivcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; MDT for cancer.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None curative; postoperative analgesia; radiotherapy for high-grade cancer.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher malignancy proportion; haemangioma common.</li><li>Elderly smoker, bilateral: Warthin — can observe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parotid lump + facial weakness", "Malignant until proven otherwise"],["Warthin in frail 85-year-old", "Observe"],["Recurrent multinodular PA", "Specialist surgery ± RT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Facial nerve injury, Frey syndrome, recurrence, malignant change.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinic; MRI if recurrence suspected.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Parotid lump", [F.s("US + FNA/core"), F.a, F.d("Benign?"), F.b([["Yes", F.e("Parotidectomy (or observe Warthin)")], ["No", F.e("MDT: surgery ± neck dissection ± RT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Enucleation", "Recurrence", "Formal parotidectomy"],["Open biopsy", "Seeding", "FNA/core"],["Ignoring palsy", "Missed cancer", "Red flag"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest tumour?", "Pleomorphic adenoma.")}
${qa("Intern/MO", "Malignant red flag?", "Facial nerve palsy.")}
${qa("Specialist", "Cytology system?", "Milan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Milan system review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10376957/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">FNA cytology for parotid tumours (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9693155/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Salivary FNA review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6966685/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FNA, Milan, PA surgery", "<span class='warn'>Search summary</span>", "Reviews/ASCO"],["Warthin, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "salivcalc"]], "qc")}
` }
]
});
