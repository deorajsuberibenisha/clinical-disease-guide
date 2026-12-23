/* Soft tissue sarcoma (adult) — NEW (batch N-180, 22 Dec 2026). Related: lumps-lipoma-cyst, bone-tumours, kaposi-sarcoma, rhabdomyosarcoma, neurocutaneous-syndromes, cancer-warning-adult, cancer-survivorship, palliative-care, lymphnode-adult. Sources (search summaries): ESMO–EURACAN Clinical Practice Guidelines soft tissue and visceral sarcomas 2017/2018 (iris.unito.it, cris.unibo.it) and 2008 ESMO (doc.rero.ch, boris.unibe.ch): refer any unexplained deep soft-tissue mass or superficial lesion &gt; 5 cm to a sarcoma centre; contrast MRI preferred for limbs/trunk; multiple core needle biopsies (14–16 G); excisional biopsy only small superficial lesions (2024 reportedly &lt; 3 cm — unconfirmed); wide excision with rim of normal tissue standard; RT for high-grade (G2–3), &gt; 5 cm, deep (II, A), others MDT. SEOM 2016 (PMC5138243), SEOM/GEIS 2020 consistent. Whoops excision, CT chest staging, retroperitoneal en bloc, doxorubicin first-line, Li–Fraumeni/NF1, lymphoedema history (Stewart–Treves) recalled, marked. Calculator: stscheck. */
registerPage({
id: "soft-tissue-sarcoma",
title: "Soft tissue sarcoma (adult)",
subtitle: "Soft tissue sarcomas are rare cancers of connective tissue: liposarcoma, leiomyosarcoma, undifferentiated pleomorphic sarcoma, synovial sarcoma and others. Most present as a painless enlarging lump in the limb, trunk or retroperitoneum. Red flags are a deep mass, a lump larger than 5 cm, a growing lump, or one that recurs after excision. Refer to a sarcoma centre for MRI and core biopsy before any surgery, never \"shell out\" the lump. Treatment is wide excision, with radiotherapy for high-grade, deep, large tumours.",
age: "Adults (any age; peak 50–70)", specs: ["onc","surg","ortho"],
keywords: ["soft tissue sarcoma","sarcoma lump","liposarcoma","leiomyosarcoma","synovial sarcoma","undifferentiated pleomorphic sarcoma","retroperitoneal sarcoma","deep lump larger than 5 cm","core needle biopsy","whoops excision","wide excision","GIST"],
related: ["lumps-lipoma-cyst","bone-tumours","kaposi-sarcoma","rhabdomyosarcoma","neurocutaneous-syndromes","cancer-warning-adult","cancer-survivorship","palliative-care","lymphnode-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Refer any deep mass or superficial lump &gt; 5 cm;${r(1)} MRI then core biopsy before surgery;${r(1)} RT for high-grade, &gt; 5 cm, deep tumours.${r(2)}</p>
<div class="glance">
<div><h4>Flags</h4><p>Deep, &gt; 5 cm, growing.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Biopsy</h4><p>Core, at centre.</p></div>
<div><h4>Stage</h4><p>CT chest.</p></div>
<div><h4>Surgery</h4><p>Wide excision.</p></div>
<div><h4>RT</h4><p>High-risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Before excising any "lipoma" that is deep, &gt; 5 cm or growing, get ultrasound/MRI and discuss with JDWNRH surgery/oncology — unplanned excision ruins limb-sparing options ${LB.loc()}. Sarcoma centre care may need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% of adult cancers; &gt; 50 subtypes; lipomas outnumber sarcomas ~100:1 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mesenchymal malignancy; translocations (synovial SS18::SSX), MDM2 amplification (liposarcoma); risk: prior RT, NF1, Li–Fraumeni, chronic lymphoedema.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size threshold for excisional biopsy (5 cm vs 3 cm in newer versions).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless enlarging mass; retroperitoneal — abdominal fullness, late; lung metastases.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lipoma, haematoma (can mask sarcoma), abscess, desmoid, lymphoma, metastatic carcinoma, myositis ossificans.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound first-line triage; contrast MRI (limb/trunk), CT (retroperitoneum).${r(1)}</li><li>Core biopsy along future excision track at sarcoma centre.</li><li>CT chest staging.</li></ul>
` },

{ id: "staging", title: "Lump triage tool", html: `
<p>Enter size and tick features: the tool flags sarcoma risk.</p>
<div class="calc" data-calc="stscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Wide excision (R0) by sarcoma surgeon; limb-sparing.${r(1)}</li><li>RT (pre- or postoperative) for G2–3, &gt; 5 cm, deep.${r(2)}</li><li>Chemotherapy (anthracycline-based) for selected high-risk/metastatic; subtype-specific agents.</li><li>Retroperitoneal: en bloc resection at high-volume centre.</li><li>Unplanned excision: re-excision ± RT.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Doxorubicin, ifosfamide (specialist, plain text); ${dr("morphine")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/young adults: rhabdomyosarcoma, synovial, Ewing — paediatric protocols.</li><li>NF1: rapidly painful growing neurofibroma — MPNST.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["8 cm deep thigh lump, 'lipoma'", "MRI + sarcoma centre referral"],["Sarcoma found after simple excision", "Refer for re-excision/RT"],["'Haematoma' not resolving", "Image — exclude sarcoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local recurrence, lung metastases, wound complications after RT, lymphoedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI of site and chest imaging (more often for high grade) for 10 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Soft-tissue lump", [F.s("Deep, &gt; 5 cm, growing or painful?"), F.a, F.d("Any red flag?"), F.b([["Yes", F.e("MRI → core biopsy at sarcoma centre")], ["No", F.e("Ultrasound / observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["'Whoops' excision", "Contamination, amputation risk", "Image + core first"],["Assuming haematoma", "Delay", "Follow to resolution"],["Biopsy at non-centre", "Wrong track", "Centre biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Red flags for a lump?", "Deep, &gt; 5 cm, growing, painful, recurrent.")}
${qa("Intern/MO", "Biopsy method?", "Core needle at sarcoma centre after MRI.")}
${qa("Specialist", "RT indication?", "High-grade, &gt; 5 cm, deep.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESMO–EURACAN. Soft tissue and visceral sarcomas guideline (via search summary). <a href="https://iris.unito.it/bitstream/2318/1795615/1/Annals%20of%20Oncology.pdf" target="_blank" rel="noopener">Ann Oncol</a></li>
<li id="ref-2">SEOM Clinical Guideline soft-tissue sarcoma 2016 (PMC5138243) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5138243/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ESMO soft tissue sarcoma recommendations 2008 (via search summary). <a href="https://doc.rero.ch/record/291488/files/mdn101.pdf" target="_blank" rel="noopener">RERO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Referral, MRI, core biopsy, wide excision, RT", "<span class='warn'>Search summary</span>", "ESMO–EURACAN"],["Subtypes, chemo, risk factors", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "stscheck"]], "qc")}
` }
]
});
