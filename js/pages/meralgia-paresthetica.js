/* Meralgia paresthetica (MP) — lateral femoral cutaneous nerve (LFCN) entrapment at the inguinal ligament; burning/numb lateral
   thigh, purely sensory; clinical diagnosis; ultrasound CSA > 5 mm²; SNAP amplitude/side-to-side ratio; conservative first, then
   ultrasound-guided steroid + local anaesthetic injection, surgery (decompression or neurectomy) for refractory cases.
   NEW page (batch N-80, 7 Dec 2026, session f75a768b).
   Source read directly 7 Dec 2026 (full text, Europe PMC):
   - Ahmed MS, Varrassi G, Hadjiconstanti D, Zis P. The diagnosis and management of meralgia paresthetica: a narrative review.
     Pain Ther 2025;14(1):103–119 (PMC11751351): sensory mononeuropathy of LFCN; burning lateral thigh, paraesthesia, numbness;
     any age, classically 3rd–4th decades; prevalence ~43/100,000, 247/100,000 in diabetes, up to 100/100,000 military; up to 20%
     bilateral; often misdiagnosed as lumbar radiculopathy/stenosis/disc; bedside — pelvic compression test (45 s, relief = positive),
     neurodynamic test (knee flexion + hip adduction reproduces symptoms), Tinel medial to ASIS; ultrasound CSA > 5 mm² (sens 87–96%,
     spec 90–96%), LFCN visible 90–97%; MRI less useful at standard field (3 T: sens 71%, spec 94%); nerve conduction — SNAP
     often unrecordable even in normals; SNAP < 3 µV and side-to-side amplitude ratio > 2.3; SSEP conflicting; management —
     conservative (loose clothing, analgesia, physio, ice, NSAID 7–10 days, avoid aggravating activity) resolved ~50% (137/277) and
     25/45 in two series; US-guided steroid + local anaesthetic injection — high response, repeat injections often needed; one
     small placebo RCT (Kloosterziel) showed no significant difference; meta-analysis injection 89% vs surgery 83% success (NS);
     decompression often good but neurectomy higher relief in comparative series (permanent numbness); pulsed RF, botulinum toxin,
     acupuncture, kinesio taping, muscle energy technique — small studies, need RCTs. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "meralgia-paresthetica",
title: "Meralgia paresthetica (lateral femoral cutaneous nerve entrapment)",
subtitle: "Burning, tingling or numb patch on the outer thigh with no weakness and normal reflexes — a trapped sensory nerve at the groin, not a slipped disc; loosen the belt, treat pain, inject if it persists",
age: "Adults (30s–40s typical); diabetes, obesity, pregnancy, tight belts", specs: ["neuro", "medicine", "ortho", "rehab"],
keywords: ["meralgia paresthetica", "meralgia paraesthetica", "Bernhardt-Roth syndrome", "lateral femoral cutaneous nerve", "LFCN entrapment", "lateral thigh numbness", "burning thigh", "outer thigh tingling", "inguinal ligament nerve", "pelvic compression test", "tight belt thigh numbness"],
related: ["lbp-adult", "neuropathy-adult", "dm-adult", "obesity-adult", "carpal-tunnel-adult", "tarsal-tunnel-syndrome", "antenatal-care"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Clue</h4><p>Burning/numb outer thigh; no weakness, reflexes normal ${r(1)}.</p></div>
<div><h4>Who</h4><p>~43/100,000; 247/100,000 in diabetes; up to 20% bilateral ${r(1)}.</p></div>
<div><h4>Bedside</h4><p>Pelvic compression test, Tinel medial to ASIS ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Conservative → US-guided steroid injection → surgery ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tight kira belts, gho belts, heavy waist-carried loads and pregnancy may compress the nerve — ask about them ${LB.exp("LOCAL")} ${LB.loc()}. Most patients settle with reassurance and loosening; refer to JDWNRH for injection only if persistent ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Nerve", "LFCN — purely sensory, anterolateral thigh " + r(1)],
["Age", "Any; classically 3rd–4th decade " + r(1)],
["Misdiagnosis", "Often called lumbar radiculopathy/disc " + r(1)],
["Risk factors", "Diabetes, military; obesity, pregnancy, tight clothing " + r(1) + " " + LB.exp("RISK")]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>The LFCN is compressed where it passes under or through the inguinal ligament near the anterior superior iliac spine ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Injection efficacy", "Case series high; one small placebo RCT no significant difference " + r(1)],
["Surgery type", "Decompression keeps sensation; neurectomy more reliable relief but permanent numbness " + r(1)],
["SNAP vs SSEP", "Conflicting; SNAP often unrecordable " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Burning, tingling, numbness over outer/front thigh ${r(1)}.</li>
<li>Worse standing/walking, tight clothing ${LB.exp("AGG")}.</li>
<li>No weakness, no reflex change, no back pain pattern ${LB.exp("NEG")}.</li>
<li>Positive pelvic compression, neurodynamic or Tinel test ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["L2–L3 radiculopathy", "Weak hip flexion/quads, knee jerk change " + P("lbp-adult", "Back pain")],
["Femoral neuropathy", "Quadriceps weakness " + LB.exp("FEM")],
["Diabetic amyotrophy/plexopathy", "Pain + weakness " + P("dm-adult", "Diabetes")],
["Pelvic/retroperitoneal mass", "Red flags, progression " + LB.exp("MASS")],
["Hip disease", "Groin pain on movement"]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is clinical ${r(1)}.</li>
<li>Ultrasound: LFCN CSA &gt; 5 mm² (sensitivity 87–96%, specificity 90–96%) ${r(1)}.</li>
<li>Nerve conduction: SNAP &lt; 3 µV or side-to-side ratio &gt; 2.3; often unrecordable ${r(1)}.</li>
<li>Glucose/HbA1c; imaging of spine/pelvis if atypical ${LB.exp("ATYP")}.</li>
</ul>
` },

{ id: "staging", title: "Meralgia check and step plan", html: `<div class="calc" data-calc="mpcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Loose clothing/belts, weight loss, avoid aggravating activity, ice ${r(1)}.</li>
<li>NSAID short course 7–10 days; physiotherapy ${r(1)}.</li>
<li>Neuropathic agents if persistent: ${dr("gabapentin")}, ${dr("amitriptyline")} ${LB.exp("NEURO")}.</li>
<li>US-guided steroid + local anaesthetic injection; repeat may be needed ${r(1)}.</li>
<li>Refractory: decompression, pulsed RF, or neurectomy ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["NSAID", "Short course " + r(1)],
[dr("gabapentin"), "Neuropathic pain " + LB.exp("NEURO")],
[dr("amitriptyline"), "Neuropathic pain " + LB.exp("NEURO")],
[dr("methylprednisolone"), "Perineural injection with local anaesthetic " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Diabetes:</b> ~6× prevalence ${r(1)}.</li>
<li><b>Pregnancy/postpartum:</b> muscle energy technique RCT in postpartum women ${r(1)}.</li>
<li><b>Military:</b> belts and equipment ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Thigh burning, MRI shows disc bulge", "Examine — no weakness/reflex change suggests MP " + r(1)],
["Thigh numbness + quadriceps weakness", "Not MP — femoral nerve/L3 " + LB.exp("FEM")],
["Failed two injections", "Surgical opinion " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Chronic neuropathic pain; permanent numbness after neurectomy ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review 6–8 weeks after conservative measures ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Outer thigh burning/numbness", [F.s("Check power, reflexes"), F.a, F.d("Pure sensory LFCN area?"), F.a, F.b([["Yes", F.s("Conservative")], ["No", F.s("Spine/femoral work-up")]]), F.a, F.e("Persistent → US injection → surgery")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it sciatica/disc", "Wrong treatment", "Map sensory area " + r(1)],
["Ignoring weakness", "Missing radiculopathy/mass", "Full neuro exam"],
["Neurectomy first", "Permanent numbness", "Stepwise " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Nerve?", "Lateral femoral cutaneous nerve.")}
${qa("Intern/MO", "Motor deficit?", "None — purely sensory.")}
${qa("Registrar", "US cut-off?", "CSA > 5 mm².")}
${qa("Specialist", "Injection vs surgery success?", "89% vs 83%, not significantly different (meta-analysis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ahmed MS, Varrassi G, Hadjiconstanti D, Zis P. The diagnosis and management of meralgia paresthetica: a narrative review. Pain Ther 2025;14(1):103–119. <a href="https://europepmc.org/article/PMC/PMC11751351" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Ahmed 2025 review", "<span class='pass'>Read</span>", "Diagnosis, management"],
["Merck", "<span class='warn'>No page</span>", ""],
["Risk factors, neuropathic drugs, follow-up", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
