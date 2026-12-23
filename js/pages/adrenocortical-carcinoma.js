/* Adrenocortical carcinoma — NEW (batch N-192, 22 Dec 2026). Related: adrenal-incidentaloma, cushing-syndrome, primary-aldosteronism, phaeochromocytoma, adrenal-insufficiency, hirsutism, potassium-adult, palliative-care. Sources (search summaries): Fassnacht M, et al. European Society of Endocrinology clinical practice guidelines on management of adrenocortical carcinoma in adults, with ENSAT (Eur J Endocrinol 2018; PubMed 30299884; ESE PDF; UniTo; Maastricht; Erasmus; UMC Utrecht): all suspected/proven ACC to MDT expert team; careful clinical assessment, detailed endocrine work-up for autonomous hormone excess, adrenal-focused imaging; surgery only by surgeons experienced in adrenal/oncological surgery, complete en bloc resection incl. oligometastatic; against routine surgery for widespread metastases; expert adrenal pathologist, Weiss score, Ki67; adjuvant mitotane if high risk (ENSAT III, R1, Ki67 &gt; 10%) for ≥ 2 and ≤ 5 years; suggest against adjuvant radiotherapy (no consensus); advanced: mitotane monotherapy or mitotane + EDP by prognosis; add EDP on progression; recurrence with DFI ≥ 12 months and feasible complete resection → surgery/local therapy. Hormone panel (1 mg DST, DHEAS, androgens, oestradiol in men, metanephrines, renin/aldosterone), avoid biopsy (exclude phaeo), open approach for suspected ACC &gt; 6 cm/invasive, mitotane levels 14–20 mg/L, glucocorticoid replacement on mitotane, staging CT chest recalled, marked. Calculator: acccheck. */
registerPage({
id: "adrenocortical-carcinoma",
title: "Adrenocortical carcinoma",
subtitle: "Adrenocortical carcinoma (ACC) is a rare, aggressive cancer (about 1 per million per year) with peaks in childhood (TP53/Li-Fraumeni) and at 40–50 years. About 60% are hormone-secreting, most often rapidly progressive Cushing's, virilisation from androgens, or mixed. Suspect it in an adrenal mass > 4 cm, a heterogeneous lesion with > 20 HU unenhanced CT attenuation, or rapid growth. The 2018 ESE/ENSAT guideline advises MDT discussion, full endocrine work-up, en bloc resection by an experienced adrenal surgeon, and expert pathology (Weiss score, Ki67). Adjuvant mitotane is suggested for high recurrence risk (stage III, R1, Ki67 > 10%) for 2–5 years. Advanced disease is treated with mitotane ± etoposide-doxorubicin-cisplatin (EDP).",
age: "Children < 5 and adults 40–50", specs: ["endo","onc","surg"],
keywords: ["adrenocortical carcinoma","ACC","adrenal cancer","large adrenal mass","Weiss score","Ki67 adrenal","ENSAT stage","mitotane","EDP chemotherapy","virilisation","rapid Cushing syndrome","Li-Fraumeni adrenal"],
related: ["adrenal-incidentaloma","cushing-syndrome","primary-aldosteronism","phaeochromocytoma","adrenal-insufficiency","hirsutism","potassium-adult","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MDT and full endocrine work-up for all;${r(1)} en bloc resection by experienced surgeon; Weiss + Ki67;${r(1)} adjuvant mitotane 2–5 years if stage III, R1 or Ki67 &gt; 10%.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Mass &gt; 4 cm.</p></div>
<div><h4>CT</h4><p>&gt; 20 HU.</p></div>
<div><h4>Hormones</h4><p>Cortisol, androgens.</p></div>
<div><h4>Surgery</h4><p>En bloc.</p></div>
<div><h4>Adjuvant</h4><p>Mitotane.</p></div>
<div><h4>Advanced</h4><p>EDP-mitotane.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Large adrenal masses should be referred early for expert adrenal surgery and oncology (usually abroad); exclude phaeochromocytoma with metanephrines before any procedure and do not biopsy ${LB.loc()}. Patients on mitotane need glucocorticoid replacement and sick-day rules ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>5-year survival ~60–80% stage I–II, &lt; 15% stage IV ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>TP53, CTNNB1, IGF2 overexpression; inherited in Li-Fraumeni, Beckwith-Wiedemann, Lynch, MEN1.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adjuvant mitotane in low-risk; laparoscopic vs open surgery.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rapid Cushing's, hirsutism/virilisation, feminisation in men, hypertension/hypokalaemia; abdominal mass/pain; incidental.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adenoma, phaeochromocytoma, metastasis, myelolipoma, lymphoma, adrenal haemorrhage.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hormones: 1 mg DST/24 h UFC, ACTH, DHEAS, androgens, 17-OHP, oestradiol (men), metanephrines, aldosterone/renin.${r(1)}</li><li>CT/MRI adrenal; CT chest/abdomen/pelvis staging; FDG-PET if unclear.</li><li>No biopsy unless metastatic non-operable and after phaeo excluded.</li></ul>
` },

{ id: "staging", title: "ACC tool", html: `
<p>Enter values: the tool flags suspicion and adjuvant mitotane need.</p>
<div class="calc" data-calc="acccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT at expert centre.${r(1)}</li><li>Complete en bloc resection (open for large/invasive).${r(1)}</li><li>Adjuvant mitotane if ENSAT III, R1 or Ki67 &gt; 10% for 2–5 years; no routine adjuvant RT.${r(1)}</li><li>Advanced: mitotane ± EDP; add EDP on progression.${r(1)}</li><li>Recurrence ≥ 12 months: surgery/local therapy.${r(1)}</li><li>Control hormone excess (steroidogenesis inhibitors).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")}; ${dr("prednisolone")}; ${dr("spironolactone")}; mitotane, metyrapone, etoposide, doxorubicin, cisplatin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: TP53 testing; specialist paediatric oncology.</li><li>Pregnancy: poor prognosis; MDT.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["8 cm heterogeneous adrenal mass + Cushing's", "Metanephrines, hormones, staging, expert open adrenalectomy"],["R0, stage II, Ki67 15%", "Adjuvant mitotane"],["Recurrence at 2 years, single lesion", "Surgery/local therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, metastases (lung, liver, bone), adrenal insufficiency on mitotane, hormone excess complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT every 3 months for 2 years, then less often for ≥ 10 years; mitotane levels.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adrenal mass suspicious", [F.s("Hormones incl. metanephrines; staging CT"), F.a, F.d("Resectable?"), F.b([["Yes", F.e("En bloc resection → adjuvant mitotane if high risk")], ["No", F.e("Mitotane ± EDP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy of adrenal mass", "Tumour seeding / phaeo crisis", "Avoid"],["Non-expert laparoscopic surgery", "Capsule rupture", "Expert centre"],["No steroid cover on mitotane", "Adrenal crisis", "Replace"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Histological score?", "Weiss score.")}
${qa("Intern/MO", "Size suggesting malignancy?", "&gt; 4 cm (with &gt; 20 HU).")}
${qa("Specialist", "Adjuvant mitotane criteria?", "Stage III, R1 or Ki67 &gt; 10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fassnacht M, et al. ESE/ENSAT guidelines on adrenocortical carcinoma (2018) (via search summary). <a href="https://www.ese-hormones.org/media/1494/ese-ensat-acc-guidelines-13-5-2018.pdf" target="_blank" rel="noopener">ESE</a></li>
<li id="ref-2">ESE ACC guideline (PubMed 30299884) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30299884" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ESE ACC guideline record (Maastricht) (via search summary). <a href="https://cris.maastrichtuniversity.nl/en/publications/european-society-of-endocrinology-clinical-practice-guidelines-on" target="_blank" rel="noopener">Maastricht</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MDT, surgery, pathology, mitotane, EDP, recurrence", "<span class='warn'>Search summary</span>", "ESE/ENSAT 2018"],["Hormone panel, mitotane levels, follow-up", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "acccheck"]], "qc")}
` }
]
});
