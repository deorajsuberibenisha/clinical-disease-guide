/* Thoracic outlet compression syndromes. NEW disease (batch N-64, 6 Dec 2026).
   Sources read: Merck Manual Professional, Thoracic Outlet Compression Syndromes (Andrew M Feldman, full review May 2026: poorly defined;
   neurogenic (lower trunk brachial plexus) most; venous, arterial; cervical rib, abnormal first rib, scalene insertion, malunited clavicle;
   women 25–55; pain and paraesthesia from neck/shoulder to medial arm and hand, C8–T1 sensory loss; rare hand weakness, Raynaud, gangrene;
   provocative manoeuvres poor; bruits, cervical rib on X-ray; electrodiagnostics in all; MRI brachial plexus/cervical spine; physical
   therapy, NSAIDs, low-dose tricyclics; surgery for significant/progressive deficits). MedlinePlus 001434 Thoracic outlet syndrome
   (extra rib, tight band; prior injury or overuse; long necks and droopy shoulders; pinky and ring finger symptoms). NEML 2025. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "thoracic-outlet-syndrome",
title: "Thoracic Outlet Syndrome",
subtitle: "Pain and tingling from the neck and shoulder down the inner arm into the ring and little fingers, from compression of the brachial plexus (rarely the subclavian vessels) above the first rib. Most improve with physiotherapy; surgery only for real, progressive deficits.",
age: "Adults (women 25–55)", specs: ["neuro", "ortho", "surg"],
keywords: ["thoracic outlet syndrome", "TOS", "cervical rib", "arm tingling ring little finger", "brachial plexus compression", "subclavian vein thrombosis effort", "neurogenic thoracic outlet"],
related: ["carpal-tunnel-adult", "ulnar-neuropathy-cubital", "neckpain-adult", "shoulder-adult", "raynaud-phenomenon"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A group of poorly defined disorders with pain and paraesthesia in the neck, shoulder, arm or hand from compression at the thoracic outlet ${r(1)}.</p>
<div class="glance"><div><h4>Who</h4><p>Women 25–55; long neck, drooping shoulders, overuse ${r(1, 2)}.</p></div><div><h4>Symptoms</h4><p>Neck/shoulder to inner arm, ring and little fingers ${r(1, 2)}.</p></div><div><h4>Test</h4><p>Nerve conduction/EMG; MRI; X-ray for cervical rib ${r(1)}.</p></div><div><h4>Treat</h4><p>Physiotherapy, NSAID, low-dose tricyclic ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Nerve conduction studies and MRI are at JDWNRH. ${D("amitriptyline", "Amitriptyline")} 25 mg (NEML) can be used at low dose for neuropathic pain; posture and shoulder-girdle exercises are the mainstay.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Types and causes", html: `${tbl(["Item", "Detail"], [["Neurogenic (most)", "Lower trunk of brachial plexus over the first rib " + r(1)], ["Venous / arterial", "Subclavian vein or artery " + r(1)], ["Causes", "Cervical rib, abnormal first rib, scalene anomalies, malunited clavicle fracture; fibrous band " + r(1, 2)], ["Risks", "Injury, shoulder overuse, long neck, drooping shoulders " + r(2)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("TOS", [F.s("Narrow space between clavicle and first rib / scalenes"), F.a, F.e("Brachial plexus (C8–T1) or vessels compressed")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Provocative manoeuvres (arm raised overhead) have poor sensitivity and specificity — do not rely on them ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Pain and tingling", "Neck/shoulder to medial arm, hand, sometimes chest wall " + r(1)], ["Sensory loss", "C8–T1 (ring, little finger, inner forearm) " + r(1, 2)], ["Vascular", "Cyanosis, swelling, Raynaud, rarely gangrene " + r(1)], ["Weakness", "Infrequent; whole hand " + r(1)]])}<h3>The typical patient</h3><p>A 35-year-old woman who lifts heavy loads has neck pain and tingling in the ring and little fingers of her right hand, worse with arms overhead. Do nerve studies and a cervical X-ray; start shoulder-girdle physiotherapy and an NSAID ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Ulnar neuropathy at the elbow", "Elbow tenderness, Tinel at the elbow"], ["Cervical radiculopathy (C8)", "Neck movement worsens; MRI cervical spine"], ["Carpal tunnel", "Thumb–middle fingers, night symptoms"], ["Pancoast tumour", "Smoker, Horner syndrome, apical mass"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Electrodiagnostic tests in all with suggestive symptoms ${r(1)}.</li><li>MRI of brachial plexus and/or cervical spine ${r(1)}.</li><li>X-ray for a cervical rib; listen for subclavian bruits ${r(1)}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="toscheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Physical therapy (posture, shoulder-girdle strengthening) ${r(1)}.</li><li>NSAIDs; low-dose tricyclic antidepressant (e.g. ${D("amitriptyline", "amitriptyline")} 10–25 mg at night) ${r(1)}.</li><li>Surgery (rib or scalene release) only for significant or progressive neurovascular deficits not responding to conservative care, decided by a specialist ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("ibuprofen", "Ibuprofen")}, ${D("amitriptyline", "amitriptyline")} — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Young athletes with arm swelling after exertion: venous TOS (effort thrombosis) — urgent assessment ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Cold, pale fingers with a cervical rib", "Arterial TOS — vascular referral"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Raynaud, distal gangrene (rare), venous thrombosis ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review after 6–12 weeks of physiotherapy ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Neck-to-hand tingling", [F.s("Nerve studies, MRI, X-ray"), F.a, F.b([["No deficit", F.ok("Physio, NSAID, TCA")], ["Progressive deficit / vascular", F.e("Specialist ± surgery")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Diagnosing on provocative tests", "Use nerve studies and imaging"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which fingers are typically affected in neurogenic TOS?", "Ring and little fingers (C8–T1).")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Feldman AM. Thoracic Outlet Compression Syndromes (TOS). Merck Manual Professional Version, full review May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/thoracic-outlet-compression-syndromes-tos" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Thoracic outlet syndrome (article 001434). <a href="https://medlineplus.gov/ency/article/001434.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Amitriptyline dose", "<span class='unv'>Standard low-dose practice</span>"]], "qc")}` }
]
});
})();
