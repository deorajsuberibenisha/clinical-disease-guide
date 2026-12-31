/* Quadrilateral space syndrome — NEW (batch N-421, 22 Dec 2026). Related: suprascapular-neuropathy, rotator-cuff-disorders, shoulder-adult, shoulder-dislocation, brachial-plexopathy, thoracic-outlet-syndrome, popliteal-artery-entrapment, raynaud-phenomenon, acute-limb-ischaemia, upper-extremity-dvt. Sources (search summaries): Hangge et al. J Clin Med 2018 (PMC5920460 — diagnosis and management); PMC8134859, PMC11695664, PMC4458922, PMC8569276 (presentation, EMG, Doppler, angiography with thrombolysis, conservative then decompression); PubMed 25649966, 29690525; medRxiv 2022 systematic review preprint; Cardiovasc Diagn Ther (cdt.amegroups 44828); Ithaca thesis. Boundaries, causes, vascular form specifics, MRI/MRA findings, dynamic angiography caveat, diagnostic injection, differential, rehab duration, surgical/vascular procedures recalled, marked. Calculator: qsscalc. */
registerPage({
id: "quadrilateral-space-syndrome",
title: "Quadrilateral space syndrome",
subtitle: "Reviews (via search summary): compression or injury of the axillary nerve and posterior circumflex humeral artery (PCHA) in the quadrilateral space; uncommon cause of paraesthesia and underdiagnosed cause of digital ischaemia in overhead athletes; prevalence higher in elite overhead athletes; silent deltoid atrophy, posterior shoulder pain, paraesthesias, point tenderness over the space; often a diagnosis of exclusion; NCS may show axillary neuropathy, EMG denervation of deltoid and teres minor; Doppler ultrasound identifies PCHA occlusion/aneurysm; angiography diagnostic and allows thrombolysis; initial conservative treatment (rehabilitation, analgesia); surgical decompression if unrelieved. Recalled: boundaries — teres minor (superior), teres major (inferior), long head triceps (medial), humeral surgical neck (lateral); causes — fibrous bands, hypertrophied muscles, paralabral cyst, fracture/dislocation (axillary nerve injury in shoulder dislocation is distinct), overhead throwing/volleyball/swimming; vascular form — PCHA aneurysm/thrombosis with distal embolisation (cold, painful fingers) — urgent; MRI — teres minor (± deltoid) atrophy/oedema, ganglion; MR angiography or dynamic angiography (occlusion in abduction-external rotation — though seen in asymptomatic people); diagnostic local anaesthetic injection into space; differential — suprascapular neuropathy, cuff tear, C5 radiculopathy, Parsonage–Turner, thoracic outlet syndrome; rehabilitation 3–6 months (stretching posterior capsule, avoid aggravating overhead activity); surgery — release of fibrous bands; vascular — thrombolysis/anticoagulation, PCHA ligation, aneurysm resection.",
age: "Young adults (overhead athletes)", specs: ["ortho","neuro","rehab"],
keywords: ["quadrilateral space syndrome","axillary nerve entrapment","posterior circumflex humeral artery aneurysm","teres minor atrophy","deltoid wasting athlete","digital ischaemia volleyball","quadrangular space","posterior shoulder pain overhead athlete"],
related: ["suprascapular-neuropathy","rotator-cuff-disorders","shoulder-adult","shoulder-dislocation","brachial-plexopathy","thoracic-outlet-syndrome","popliteal-artery-entrapment","raynaud-phenomenon","acute-limb-ischaemia","upper-extremity-dvt"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An overhead athlete with poorly localised posterior shoulder pain, tingling down the lateral arm, tenderness behind the shoulder and wasting of deltoid/teres minor — or with cold, painful, discoloured fingers — may have quadrilateral space syndrome (axillary nerve and posterior circumflex humeral artery compression); look for teres minor atrophy on MRI, check EMG and Doppler/angiography for the artery, treat nerve symptoms with 3–6 months of rehabilitation then decompression, and treat any arterial thrombosis or aneurysm with embolic fingers urgently.${r(1,2)}</p>
<div class="glance">
<div><h4>Nerve</h4><p>Axillary.</p></div>
<div><h4>Artery</h4><p>PCHA.</p></div>
<div><h4>MRI</h4><p>Teres minor atrophy.</p></div>
<div><h4>Urgent</h4><p>Digital ischaemia.</p></div>
<div><h4>First</h4><p>Rehab.</p></div>
<div><h4>Then</h4><p>Decompression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an athlete or archer with cold painful fingers needs urgent vascular assessment at JDWNRH (Doppler, angiography); nerve-type symptoms can start with physiotherapy and ${dr("ibuprofen")}; surgical decompression may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, underdiagnosed; mostly 20–40-year-old athletes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>In abduction and external rotation the space narrows; fibrous bands or hypertrophied muscle compress the nerve and artery, and repetitive trauma causes PCHA intimal injury, aneurysm, thrombosis and distal emboli.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of dynamic angiography (asymptomatic occlusion common); timing of surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Posterior shoulder pain, lateral arm paraesthesia.</li><li>Point tenderness over the space; deltoid/teres minor wasting.</li><li>Vascular: cold, painful fingers, splinter haemorrhages.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Suprascapular neuropathy", "Infraspinatus wasting"],["Rotator cuff tear", "Tendon tear on imaging"],["Thoracic outlet syndrome", "Whole-arm symptoms, provocative tests"],["C5 radiculopathy", "Neck pain, dermatomal"],["Parsonage–Turner syndrome", "Acute severe pain then weakness"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI shoulder (teres minor atrophy, ganglion).</li><li>EMG/NCS axillary nerve.</li><li>Doppler/MR or catheter angiography for PCHA.</li></ul>
` },

{ id: "staging", title: "Quadrilateral space tool", html: `
<p>Enter months of symptoms: the tool suggests management.</p>
<div class="calc" data-calc="qsscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Neurogenic: modify activity, posterior capsule stretching, analgesia 3–6 months.${r(1,2)}</li><li>Refractory: surgical decompression (release fibrous bands).</li><li>Vascular: urgent thrombolysis/anticoagulation, PCHA ligation or aneurysm resection.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anticoagulation for thrombosis (vascular team).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elite athletes: return-to-play after decompression usually good (recalled).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cold fingers in pitcher", "Urgent angiography"],["Normal MRI, typical symptoms", "Diagnostic injection, EMG"],["Recurrence after rehab", "Decompression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Digital ischaemia/gangrene, persistent weakness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6–12 weeks; EMG if not improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Overhead athlete, posterior shoulder pain", [F.s("Check fingers, MRI, EMG"), F.a, F.d("Digital ischaemia?"), F.b([["Yes", F.e("Urgent vascular: angiography, thrombolysis")], ["No", F.e("Rehab, then decompression if refractory")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring finger symptoms", "Gangrene", "Ask about cold/painful fingers"],["Labelling cuff tendinopathy", "Delay", "Teres minor on MRI"],["Over-reading dynamic angiogram", "Unneeded surgery", "Correlate clinically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Structures compressed?", "Axillary nerve and posterior circumflex humeral artery.")}
${qa("Intern/MO", "Muscles wasted?", "Deltoid and teres minor.")}
${qa("Specialist", "Vascular complication?", "PCHA aneurysm/thrombosis with digital emboli.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hangge PT et al. Quadrilateral space syndrome: diagnosis and management (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5920460/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Quadrilateral space syndrome review (via search summary). <a href="https://cdt.amegroups.org/article/view/44828/html" target="_blank" rel="noopener">CDT</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Presentation, EMG, Doppler/angiography, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Boundaries, causes, MRI, vascular procedures", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "qsscalc"]], "qc")}
` }
]
});
