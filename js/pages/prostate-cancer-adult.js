/* Prostate cancer — adults. NEW page (batch N-17, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: NICE NG12 Suspected cancer (§1.6.1–1.6.3: refer if prostate feels malignant on DRE; consider PSA + DRE with any LUTS,
   erectile dysfunction or visible haematuria; age-specific PSA thresholds 40–49 >2.5, 50–59 >3.5, 60–69 >4.5, 70–79 >6.5 µg/L; <40 and >79 clinical
   judgement). NICE NG131 Prostate cancer (2019, updated 2021) recommendations 1.1–1.5: mpMRI first line for suspected localised disease (Likert ≥3 →
   biopsy; 1–2 → shared decision); do not biopsy on PSA alone; no biopsy if high PSA + bone metastases; PSA density >0.15 / velocity >0.75 as re-referral
   triggers; Cambridge Prognostic Group table 1 (CPG1 Gleason 6 + PSA <10 + T1–2; CPG2 3+4 or PSA 10–20; CPG3 3+4 and PSA 10–20, or 4+3; CPG4 one of
   Gleason 8, PSA >20, T3; CPG5 two or more of these, or Gleason 9–10, or T4); no routine bone scan CPG1–2; CPG1 active surveillance; CPG2 choice; CPG3
   radical treatment (AS considered); CPG4–5 no AS, radical treatment; AS protocol PSA 3–4-monthly yr 1 then 6-monthly; ProtecT figures (10-yr
   prostate-cancer survival 98–99/100 any option; progression 21 vs 8 vs 8; metastases 8 vs 3 vs 3); sexual/urinary effects, sperm storage; intermittent
   ADT restart at PSA ≥10; hot flushes medroxyprogesterone 20 mg/day 10 weeks, cyproterone 50 mg BD 4 weeks; metastatic — palliative care early,
   docetaxel 75 mg/m² ×6 within 12 weeks of ADT if fit, bilateral orchidectomy as alternative to LHRH agonist, no first-line combined androgen
   blockade, bicalutamide 150 mg monotherapy option to keep sexual function; hormone-relapsed — MDT, docetaxel if Karnofsky ≥60%, dexamethasone
   0.5 mg daily third-line; spinal MRI if spinal symptoms with extensive spine metastases).
   NEML 2025: tamsulosin 0.4 mg, finasteride 5 mg listed; no bicalutamide, LHRH agonist or docetaxel found. Bhutan incidence data not found — none cited.
   Covers remaining-list item 'Prostate cancer'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "prostate-cancer-adult",
title: "Prostate Cancer — Adults",
subtitle: "Older man with urinary symptoms, a hard irregular prostate or a raised PSA: age-specific PSA thresholds, MRI before biopsy, Cambridge risk groups, active surveillance vs surgery/radiotherapy, and orchidectomy as affordable hormone therapy for metastatic disease",
age: "Adult", specs: ["uro", "onc", "surg"],
keywords: ["prostate cancer", "carcinoma prostate", "PSA", "prostate specific antigen", "digital rectal examination", "DRE", "Gleason", "Cambridge Prognostic Group", "active surveillance", "radical prostatectomy", "androgen deprivation", "orchidectomy", "bicalutamide", "docetaxel", "bone metastases", "hormone-relapsed"],
related: ["bph-adult", "cancer-warning-adult", "cord-compression-adult", "palliative-care", "chemo-symptoms", "urethral-stricture", "uti-adult", "lbp-adult", "osteoporosis-adult", "ed-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Many prostate cancers grow slowly and never threaten life; others spread to bone. The job is to find significant cancer without over-diagnosing harmless cancer, then match treatment to risk ${r(2)}.</p>
<div class="glance">
<div><h4>Refer urgently</h4><p>Prostate feels malignant on DRE ${r(1)}.</p></div>
<div><h4>Test PSA + DRE</h4><p>Any LUTS, erectile dysfunction or visible haematuria; refer if PSA above the age threshold ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>MRI first, then targeted biopsy; never biopsy on PSA alone ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Low risk: active surveillance; higher risk: surgery/radiotherapy; metastatic: hormone therapy (orchidectomy or LHRH agonist) ± docetaxel ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI, biopsy and radiotherapy need referral; radiotherapy is not available in Bhutan, so patients are referred abroad ${LB.loc()}. NEML 2025 lists tamsulosin and finasteride but no bicalutamide, LHRH agonist or docetaxel ${r(3)}. <b>Bilateral orchidectomy</b> is a NICE-endorsed alternative to LHRH injections for metastatic disease and can be done by a general surgeon or urologist ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Who is at risk", html: `
<ul>
<li>Risk rises with age; higher with family history and Black African–Caribbean background ${r(2)}.</li>
<li>Symptoms overlap with BPH (nocturia, frequency, hesitancy, retention) ${r(1)} ${P("bph-adult", "BPH")}.</li>
<li>Advanced disease: bone pain, weight loss, anaemia, spinal cord compression ${LB.exp("STANDARD")}.</li>
</ul>
${tbl(["Age (years)", "PSA referral threshold (µg/L) with possible symptoms " + r(1)], [
["&lt;40", "Clinical judgement"], ["40–49", "&gt;2.5"], ["50–59", "&gt;3.5"], ["60–69", "&gt;4.5"], ["70–79", "&gt;6.5"], ["&gt;79", "Clinical judgement"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Prostate cancer", [F.s("Adenocarcinoma, peripheral zone, androgen-driven"), F.a, F.s("Local growth → capsule (T3), seminal vesicles, bladder (T4)"), F.a, F.s("Spread to lymph nodes and bone (sclerotic)"), F.a, F.e("Hormone-sensitive → later hormone-relapsed")])} <p>${LB.exp("BIOLOGY STANDARD")} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "NICE", "Local reality"], [
["Screening asymptomatic men with PSA", "Not covered here; NICE tests men with symptoms " + r(1), "No national screening " + LB.loc()],
["mpMRI before biopsy", "First-line " + r(2), "Referral centre only " + LB.loc()],
["Metastatic ADT", "LHRH agonist or bilateral orchidectomy " + r(2), "Orchidectomy is cheaper and once-only " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Often none (found by PSA) or LUTS, erectile dysfunction, haematuria ${r(1)}.</li>
<li>DRE: hard, irregular, nodular, loss of median sulcus ${LB.exp("STANDARD")}.</li>
<li>Metastatic: back/bone pain, pathological fracture, cord compression, weight loss ${LB.exp("STANDARD")} ${P("cord-compression-adult", "Cord compression")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 68-year-old with 6 months of nocturia and hesitancy; DRE: hard nodule on the left lobe. → Refer urgently (malignant-feeling prostate) even before the PSA result ${r(1)}. PSA 28 µg/L; MRI and biopsy: Gleason 4+3 = 7, T2 → CPG 4 (PSA &gt;20) → radical prostatectomy or radiotherapy discussion; no active surveillance ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Benign prostatic hyperplasia", "Smooth, symmetric enlargement " + P("bph-adult", "BPH")],
["Prostatitis / UTI", "Fever, tender prostate; PSA falsely high " + P("uti-adult", "UTI")],
["Urethral stricture", "Thin stream, history of STI/instrumentation " + P("urethral-stricture", "Stricture")],
["Other bone metastases (myeloma, lung)", "Lytic lesions, protein electrophoresis " + P("myeloma-adult", "Myeloma")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>PSA (avoid during UTI; repeat if borderline) and DRE ${r(1)} ${LB.exp("UTI TIMING STANDARD")}.</li>
<li>Multiparametric MRI (Likert ≥3 → MRI-targeted biopsy) ${r(2)}.</li>
<li>Biopsy: Gleason score / grade group. Not needed if high PSA with bone metastases ${r(2)}.</li>
<li>Bone scan for higher risk (not routine in CPG 1–2); CT if MRI contraindicated and stage matters ${r(2)}.</li>
<li>Creatinine, Hb, ALP; ultrasound for hydronephrosis/retention ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "PSA threshold and Cambridge risk group", html: `<div class="calc" data-calc="prostatecpg"></div>` },

{ id: "manage", title: "Management", html: `
${tbl(["Group (NICE table 1)", "Offer " + r(2)], [
["CPG 1", "Active surveillance; surgery or radiotherapy only if AS unsuitable"],
["CPG 2", "Choice: active surveillance, radical prostatectomy or radical radiotherapy"],
["CPG 3", "Radical prostatectomy or radiotherapy; consider AS if declines"],
["CPG 4–5", "No active surveillance; radical treatment if long-term control likely"],
["Metastatic", "ADT (LHRH agonist or bilateral orchidectomy) + docetaxel 75 mg/m² ×6 within 12 weeks if fit; no first-line combined androgen blockade"],
["Hormone-relapsed", "MDT; docetaxel if Karnofsky ≥60%; dexamethasone 0.5 mg daily third-line; palliative care"]
])}
<h3>Explain before radical treatment ${r(2)}</h3>
<ul><li>Effects on erections, ejaculation, fertility (offer sperm storage), urinary continence; small rise in colorectal cancer after radiotherapy.</li></ul>
<h3>Hormone side effects ${r(2)}</h3>
<ul><li>Hot flushes: medroxyprogesterone 20 mg/day for 10 weeks; cyproterone 50 mg twice daily for 4 weeks if needed. Bone loss, sexual dysfunction — discuss ${P("osteoporosis-adult", "Osteoporosis")}.</li><li>Bicalutamide 150 mg monotherapy keeps sexual function but at some survival cost.</li></ul>
<h3>Palliative ${r(2)}</h3>
<ul><li>Early palliative care, regular needs assessment; analgesia; urgent MRI for spinal symptoms ${P("palliative-care", "Palliative care")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["LHRH agonist (e.g. goserelin)", "Androgen deprivation " + r(2), "Not found"],
["Bicalutamide 150 mg", "Monotherapy option / flare cover " + r(2), "Not found"],
["Docetaxel", "Metastatic hormone-sensitive or relapsed (oncologist) " + r(2), "Not found"],
[dr("dexamethasone"), "0.5 mg daily third-line hormonal therapy " + r(2), "Listed"],
[dr("tamsulosin"), "LUTS symptom relief " + LB.exp("STANDARD"), "0.4 mg"],
[dr("morphine"), "Bone pain " + LB.exp("STANDARD"), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Older or frail men:</b> watchful waiting may suit limited life expectancy ${LB.exp("STANDARD")}.</li><li><b>Family history:</b> lower threshold for testing ${r(2)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["PSA 80, bone pain, sclerotic spine lesions", "No biopsy needed; start ADT (orchidectomy or LHRH) — refer " + r(2)],
["Back pain + leg weakness in known prostate cancer", "Spinal cord compression — dexamethasone, urgent MRI " + P("cord-compression-adult", "Cord compression")],
["PSA 5.2 at 55 with nocturia", "Above 3.5 threshold → refer " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Urinary retention, hydronephrosis/renal failure, bone pain and fractures, cord compression, anaemia; treatment effects — incontinence, erectile dysfunction, hot flushes, bone loss ${r(2)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Active surveillance: PSA every 3–4 months in year 1, then every 6 months; DRE at 12 months; MRI at 12–18 months ${r(2)}.</li><li>Intermittent ADT: PSA every 3 months; restart at PSA ≥10 or symptoms ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("LUTS / ED / haematuria in a man", [F.s("DRE + PSA"), F.a, F.d("Malignant DRE or PSA above age threshold?"), F.a, F.b([["Yes", F.s("Urgent urology referral → MRI → biopsy")], ["No", F.s("Treat cause (BPH etc.), repeat if concern")]]), F.a, F.e("CPG group → surveillance / radical / ADT")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No DRE in LUTS", "Missed cancer", "DRE + PSA " + r(1)],
["Biopsy on PSA alone", "Over-diagnosis, sepsis risk", "MRI first, shared decision " + r(2)],
["Ignoring back pain on ADT", "Cord compression", "Urgent MRI " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "PSA threshold for a 65-year-old with LUTS?", "More than 4.5 µg/L (NICE NG12).")}
${qa("Intern/MO", "Urgent referral sign on examination?", "Prostate feels malignant on DRE.")}
${qa("Registrar", "Treatment for CPG 1?", "Active surveillance.")}
${qa("Specialist", "Alternative to LHRH agonist in metastatic disease?", "Bilateral orchidectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Suspected cancer: recognition and referral (NG12), section 1.6 prostate. <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">NICE. Prostate cancer: diagnosis and management (NG131). 2019, updated 2021. <a href="https://www.nice.org.uk/guidance/ng131" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG12 §1.6, NG131 §1.1–1.5", "<span class='pass'>Read</span>", "Thresholds, CPG table"], ["Bhutan incidence", "<span class='unv'>Not found</span>", "Not cited"], ["Clinical signs, biology", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
