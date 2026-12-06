/* Brachial and lumbosacral plexopathy, including neuralgic amyotrophy (Parsonage-Turner syndrome) — pain and mixed motor/sensory
   deficit not fitting one root or nerve; causes (trauma, birth traction, metastatic breast/lung or pelvic cancer, radiation fibrosis,
   anticoagulant haematoma, diabetes, neurofibromatosis); NA — severe shoulder pain then winging/weakness, slow recovery.
   NEW page (batch N-80, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Brachial plexus and lumbosacral plexus disorders (Feldman AM; May 2026): rostral brachial → shoulder,
     caudal → hand, lumbar → legs, sacral → pelvis/legs; causes — birth traction, trauma (fall forcing head away from shoulder),
     metastatic breast/lung (brachial) or intestinal/genitourinary (lumbosacral) cancer, anticoagulant haematoma (lumbosacral),
     neurofibromatosis, post-radiation fibrosis, diabetes; acute brachial neuritis — men, young adults, any age; severe supraclavicular
     pain, weakness and reduced reflexes as pain resolves, severe weakness in 3–10 days, regresses over months; serratus anterior
     (winging), upper trunk, anterior interosseous (cannot make "O"); EMG/NCS; MRI or CT of plexus and spine for all except typical
     brachial neuritis; treat cause; glucocorticoids no proven benefit; surgery for injuries, haematoma, tumours; RT/chemo for
     metastases; glycaemic control for diabetic plexopathy.
   - van Alfen N, van Eijk JJ, Ennik T, et al. Incidence of neuralgic amyotrophy (Parsonage Turner syndrome) in a primary care
     setting — a prospective cohort study. PLoS One 2015;10(5):e0128361 (PMC4445915): incidence ~1/1000/year (vs 2–3/100,000
     previously); ~3% of new neck/shoulder/arm complaints in primary care; classic phenotype ~70% — acute shoulder pain, scapular
     winging, weak abduction/external rotation, weak pinch and pronation; recovery slow 1–2 years, many long-term complaints;
     corticosteroid RCT failed recruitment; median diagnostic delay 11 weeks; case definition — subacute onset, pain NRS ≥ 7,
     multifocal upper plexus with winged scapula, monophasic, slow recovery, trauma/malignancy/diabetes/radiation excluded;
     exclusion signs — progression > 3 months, passive ROM restriction only, Horner, perfectly symmetric weakness, diabetes.
   - Lustenhouwer R, van Alfen N, Cameron IGM, et al. NA-CONTROL trial protocol. Trials 2019;20(1):482 (PMC6686223): men:women 2:1;
     idiopathic median onset ~40 y, hereditary ~28 y; residual scapular dyskinesia from maladaptive motor control; specific
     multidisciplinary rehabilitation (physio + occupational therapy, motor relearning, self-management) promising. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "brachial-plexopathy",
title: "Brachial and lumbosacral plexopathy (incl. neuralgic amyotrophy / Parsonage-Turner)",
subtitle: "Severe shoulder pain for days, then a winged scapula and weak arm as the pain settles — think neuralgic amyotrophy, not frozen shoulder; a painful weak limb after cancer, radiation or anticoagulation needs a scan",
age: "Adults (NA median ~40 y, men 2:1); infants (birth traction)", specs: ["neuro", "ortho", "rehab", "onc"],
keywords: ["brachial plexopathy", "lumbosacral plexopathy", "neuralgic amyotrophy", "Parsonage-Turner syndrome", "brachial neuritis", "winged scapula", "scapular winging", "anterior interosseous palsy", "radiation plexopathy", "Pancoast plexopathy", "diabetic amyotrophy", "plexus injury", "lumbosacral plexus haematoma"],
related: ["shoulder-adult", "neckpain-adult", "thoracic-outlet-syndrome", "birth-injury", "breast-cancer-adult", "lung-cancer-adult", "dm-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "May 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Pattern</h4><p>Pain + weakness not fitting one root/nerve ${r(1)}.</p></div>
<div><h4>NA</h4><p>Severe shoulder pain → winging, weakness within 3–10 days ${r(1)}.</p></div>
<div><h4>Common</h4><p>NA ~1/1000/year; diagnosis delayed median 11 weeks ${r(2)}.</p></div>
<div><h4>Image</h4><p>MRI/CT plexus for all except typical NA ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Road traffic and fall injuries (head forced away from shoulder) and birth traction are the likely local causes ${r(1)} ${LB.loc()}. EMG/NCS and plexus MRI are at JDWNRH; refer early ${LB.exp("LOCAL")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Cause", "Notes"], [
["Trauma", "Traction/fall; birth injury in infants " + r(1)],
["Metastatic cancer", "Breast/lung (brachial); bowel/GU (lumbosacral) " + r(1)],
["Radiation fibrosis", "After breast radiotherapy " + r(1)],
["Haematoma", "Anticoagulants — lumbosacral " + r(1)],
["Diabetes", "Lumbosacral (amyotrophy) " + r(1)],
["Neuralgic amyotrophy", "Immune; idiopathic or hereditary " + r(2) + " " + r(3)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Roots intertwine in the plexus so deficits cross root and nerve boundaries; NA is likely an autoimmune attack on peripheral nerves, with later maladaptive motor control of the scapula ${r(1)} ${r(2)} ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Steroids in NA", "Commonly given; no proven benefit; RCT failed to recruit " + r(1) + " " + r(2)],
["Incidence of NA", "Old 2–3/100,000 vs prospective 1/1000 " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>NA: sudden severe shoulder/supraclavicular pain (NRS ≥ 7) ${r(1)} ${r(2)}.</li>
<li>Weakness and reduced reflexes as pain fades; winging (serratus anterior), weak abduction/external rotation ${r(1)} ${r(2)}.</li>
<li>Anterior interosseous: cannot make an "O" ${r(1)}.</li>
<li>Also phrenic, recurrent laryngeal, lumbosacral involvement ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Rotator cuff/frozen shoulder", "Passive range limited, no wasting " + P("shoulder-adult", "Shoulder")],
["Cervical radiculopathy", "Neck pain, dermatomal " + P("neckpain-adult", "Neck")],
["Pancoast tumour", "Horner, progressive " + P("lung-cancer-adult", "Lung cancer")],
["Thoracic outlet", P("thoracic-outlet-syndrome", "TOS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>EMG/NCS to map plexus vs root ${r(1)}.</li>
<li>MRI/CT plexus and spine (except typical NA) ${r(1)}.</li>
<li>Glucose; chest X-ray; clotting if anticoagulated ${LB.exp("LABS")}.</li>
</ul>
` },

{ id: "staging", title: "Plexopathy pattern check", html: `<div class="calc" data-calc="plexcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat cause: surgery for injury/haematoma/tumour; RT/chemo for metastases ${r(1)}.</li>
<li>Diabetic plexopathy: glycaemic control ${r(1)}.</li>
<li>NA: analgesia (${dr("gabapentin")}, ${dr("amitriptyline")}) ${LB.exp("ANALG")}; steroid unproven ${r(1)}.</li>
<li>Rehabilitation: physio + OT, scapular motor relearning ${r(3)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("gabapentin"), "Neuropathic pain " + LB.exp("ANALG")],
[dr("amitriptyline"), "Neuropathic pain " + LB.exp("ANALG")],
[dr("prednisolone"), "NA — no proven benefit " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants:</b> birth traction ${r(1)} ${P("birth-injury", "Birth injury")}.</li>
<li><b>Hereditary NA:</b> median onset ~28 y, recurrent ${r(3)}.</li>
<li><b>Cancer survivors:</b> recurrence vs radiation fibrosis ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Shoulder pain 1 week, now winged scapula", "NA — clinical diagnosis, rehab " + r(2)],
["Painful weak leg on warfarin", "Lumbosacral haematoma — urgent CT " + r(1)],
["Arm weakness years after breast RT", "Imaging: tumour vs fibrosis " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Long-term pain, fatigue, scapular dyskinesia in most NA patients ${r(2)} ${r(3)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>NA recovery slow, 1–2 years ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Painful weak limb, not one root/nerve", [F.s("EMG/NCS"), F.a, F.d("Typical NA?"), F.a, F.b([["Yes", F.s("Analgesia, rehab")], ["No", F.s("MRI/CT plexus")]]), F.a, F.e("Treat cause")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling NA frozen shoulder", "Delay", "Look for winging " + r(2)],
["No imaging in non-typical", "Missed tumour", "MRI/CT " + r(1)],
["Ignoring anticoagulant", "Haematoma", "CT " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Winging muscle?", "Serratus anterior.")}
${qa("Intern/MO", "NA timing of weakness?", "3–10 days, as pain resolves.")}
${qa("Registrar", "NA incidence?", "About 1/1000 per year.")}
${qa("Specialist", "Steroid evidence?", "None proven.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Brachial plexus and lumbosacral plexus disorders. Feldman AM. May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/brachial-plexus-and-lumbosacral-plexus-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">van Alfen N, van Eijk JJ, Ennik T, et al. Incidence of neuralgic amyotrophy (Parsonage Turner syndrome) in a primary care setting — a prospective cohort study. PLoS One 2015;10(5):e0128361. <a href="https://europepmc.org/article/PMC/PMC4445915" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Lustenhouwer R, van Alfen N, Cameron IGM, et al. NA-CONTROL: study protocol for a randomised controlled trial of rehabilitation in neuralgic amyotrophy. Trials 2019;20(1):482. <a href="https://europepmc.org/article/PMC/PMC6686223" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck plexus", "<span class='pass'>Read</span>", "May 2026"],
["van Alfen 2015", "<span class='pass'>Read</span>", "Incidence, phenotype"],
["NA-CONTROL 2019", "<span class='pass'>Read</span>", "Rehab, demographics"],
["Analgesics, labs", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
