/* Postmenopausal bleeding — NEW (batch N-144, 22 Dec 2026). Related: endometrial-cancer, menopause-adult, cervical-cancer-adult, ovarian-adult, aub-adult, postcoital-bleeding, fibroids-adult, vulval-cancer, breast-cancer-adult. Sources (search summaries): NHS Scotland Right Decisions PMB pathway (≤ 4 mm no sampling unless recurrent, risk factors or irregular outline; &gt; 4 mm hysteroscopy/biopsy); review citing ACOG ≤ 4 mm &lt; 1% cancer; British Gynaecological Cancer Society 2021 (4 mm cut-off); meta-analysis 4 mm sensitivity 95%, 5 mm 90%; ACOG April 2026 update via Cleveland Clinic summary (TVUS plus biopsy for most; omit biopsy only for single episode, fully seen ≤ 4 mm, no strong risk factors; ~10% false negatives in Black women); AAFP 2026. NICE NG12 age-55 referral rule recalled, marked. Calculator: pmbwork. */
registerPage({
id: "postmenopausal-bleeding",
title: "Postmenopausal bleeding",
subtitle: "Any vaginal bleeding a year or more after the last period. It is endometrial cancer until shown otherwise, though atrophy and polyps are commoner. Examine, then transvaginal ultrasound: a thin, fully seen lining (≤ 4 mm) with a single bleed is low risk; anything else needs biopsy or hysteroscopy.",
age: "Postmenopausal women", specs: ["obg","onc"],
keywords: ["postmenopausal bleeding","PMB","endometrial thickness","endometrial biopsy","bleeding after menopause","endometrial hyperplasia","atrophic vaginitis bleeding"],
related:["endometrial-cancer","menopause-adult","cervical-cancer-adult","ovarian-adult","aub-adult","postcoital-bleeding","fibroids-adult","vulval-cancer","breast-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Endometrial thickness ≤ 4 mm on transvaginal ultrasound carries &lt; 1% cancer risk;${r(2)} but a single scan is not enough when bleeding recurs, the lining is not fully seen, or risk factors are present.${r(1)} ACOG 2026 now advises ultrasound <b>and</b> biopsy for most women.${r(3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 12 months after LMP.</p></div>
<div><h4>Examine</h4><p>Vulva, vagina, cervix.</p></div>
<div><h4>TVUS</h4><p>≤ 4 mm low risk.</p></div>
<div><h4>&gt; 4 mm</h4><p>Biopsy/hysteroscopy.</p></div>
<div><h4>Recurrent</h4><p>Hysteroscopy.</p></div>
<div><h4>Cancer</h4><p>~5–10%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Transvaginal ultrasound is available at regional and referral hospitals; endometrial sampling (Pipelle) and hysteroscopy mainly at JDWNRH ${LB.loc()}. Many women do not report bleeding after menopause — ask directly at NCD and cervical screening visits.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Notes"], [["Atrophic vaginitis/endometritis", "Commonest"],["Endometrial or cervical polyp", "Hysteroscopic removal"],["Endometrial hyperplasia", "With or without atypia"],["Endometrial cancer", "About 5–10% of PMB " + LB.exp()],["HRT (unscheduled bleeding), tamoxifen", "Investigate persistent/unscheduled bleeding"],["Cervical, vaginal, vulval cancer", "Seen on examination"],["Non-gynaecological", "Haematuria, rectal bleeding, anticoagulants"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Unopposed oestrogen (obesity, PCOS, oestrogen-only HRT, tamoxifen) drives hyperplasia and type 1 endometrial cancer ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>UK pathways reassure with ≤ 4 mm and a single episode;${r(1,4)} ACOG 2026 advises biopsy for most women because thickness is an insensitive predictor of high-grade cancers, with about 10% false negatives at 4 mm in Black women.${r(3)} Some use 5 mm for better specificity.${r(4)}</p>
` },

{ id: "presentation", title: "Risk factors", html: `
<ul><li>Obesity, diabetes, nulliparity, late menopause, PCOS.</li><li>Unopposed oestrogen, tamoxifen.</li><li>Lynch syndrome; family history of endometrial or colon cancer.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Pale dry vaginal walls, contact bleeding", "Atrophy"],["Visible cervical lesion", "Cervical cancer — biopsy"],["Blood in urine", "Urological source"],["Pelvic mass, bloating", "Ovarian tumour (oestrogen-secreting)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Speculum and bimanual examination; cervical sample if due or abnormal-looking.</li><li>Transvaginal ultrasound: endometrial thickness, outline, polyps, ovaries.</li><li>Endometrial biopsy (Pipelle) and/or hysteroscopy if &gt; 4 mm, not fully seen, irregular, recurrent bleeding or risk factors.${r(1)}</li><li>Hb if heavy bleeding; BMI, glucose.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter scan and history: the tool gives the next step (UK 4 mm pathway with ACOG 2026 caveat).</p>
<div class="calc" data-calc="pmbwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer urgently on a suspected-cancer pathway — NICE NG12: age ≥ 55 with PMB ${LB.exp("RECALLED")}.</li><li>Atrophy with thin lining, single bleed: vaginal oestrogen, safety-net for recurrence.</li><li>Polyp: hysteroscopic removal.</li><li>Hyperplasia without atypia: levonorgestrel intrauterine system or oral progestogen, repeat biopsy ${LB.exp()}.</li><li>Atypical hyperplasia or cancer: gynaecological oncology (hysterectomy).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Vaginal oestrogen for atrophy; levonorgestrel IUS for hyperplasia without atypia ${LB.exp()}; ${dr("tranexamic_acid")} only for heavy bleeding while awaiting diagnosis. Review HRT regimen; anticoagulation does not explain PMB without investigation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Tamoxifen: ultrasound thickness is unreliable — hysteroscopy for bleeding ${LB.exp()}.</li><li>On HRT: bleeding outside the expected pattern or persisting after 6 months of continuous combined HRT needs assessment.</li><li>Black women: thickness threshold less reliable — favour biopsy.${r(3)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["62 y, single spotting, ET 3 mm fully seen, BMI 24", "Reassure, vaginal oestrogen if atrophic; return if recurs"],["58 y, ET 9 mm, diabetes", "Biopsy/hysteroscopy"],["Second episode, ET 3 mm", "Hysteroscopy and biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed endometrial cancer, anaemia, delayed cervical/vulval cancer diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Any recurrence after reassurance needs hysteroscopy; hyperplasia surveillance biopsies every 6 months until two negative ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding ≥ 12 months after menopause", [F.s("Examine; refer urgently"), F.a, F.s("Transvaginal ultrasound"), F.a, F.d("≤ 4 mm, fully seen, single episode, no risk factors?"), F.b([["Yes", F.e("Low risk: treat atrophy, safety-net (ACOG: biopsy still often advised)")], ["No", F.e("Biopsy ± hysteroscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming atrophy without a scan", "Missed cancer", "Always TVUS"],["Reassuring recurrent bleeding with thin lining", "Missed cancer/polyp", "Hysteroscopy"],["Using thickness on tamoxifen", "Misleading", "Hysteroscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of PMB?", "Atrophy.")}
${qa("Intern/MO", "Reassuring thickness?", "≤ 4 mm, fully seen, single episode, no risk factors.")}
${qa("Specialist", "What changed in ACOG 2026?", "TVUS plus biopsy for most; thickness insensitive for high-grade cancers.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Scotland Right Decisions: Management of postmenopausal bleeding (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/media/wapb50za/management-of-post-menopausal-bleeding.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-2">Review of postmenopausal intrauterine pathology (PubMed 32520598), citing ACOG ≤ 4 mm &lt; 1% (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32520598/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ACOG April 2026 guidance on postmenopausal bleeding, via Cleveland Clinic summary (via search summary; primary not seen). <a href="https://consultqd.clevelandclinic.org/new-guidance-supports-dual-assessment-methods-for-postmenopausal-bleeding" target="_blank" rel="noopener">link</a></li>
<li id="ref-4">British Gynaecological Cancer Society 2021 guidance and accuracy meta-analysis, as cited in PMC8985823 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8985823" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["4 mm pathway", "<span class='warn'>Search summary</span>", "UK/BGCS"],["ACOG 2026", "<span class='warn'>Secondary summary</span>", "Primary not seen"],["NICE NG12 age 55", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pmbwork"]], "qc")}
` }
]
});
