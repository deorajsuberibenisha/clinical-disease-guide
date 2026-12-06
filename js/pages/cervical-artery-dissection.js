/* Cervical artery dissection (CeAD) — internal carotid or vertebral artery dissection; ~1–2% of ischaemic stroke but ~1/5 in the
   young; new unilateral headache/neck pain, Horner, lower cranial nerve palsy, then stroke/TIA; antiplatelet or anticoagulant —
   similar outcomes; recurrence ~4%.
   NEW page (batch N-82, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026 (full text, Europe PMC):
   - Hagrass AI, Almaghary BK, Mostafa MA, et al. Antiplatelets versus anticoagulation in cervical artery dissection: a systematic
     review and meta-analysis of 2064 patients. Drugs R D 2022;22(3):187–203 (PMC9433613): CeAD 1–2% of ischaemic stroke, ~one-fifth
     in younger patients; incidence ~2.6/100,000/year; recurrent stroke risk highest in first 2 weeks; ICH, TIA, rarely death;
     antiplatelet and anticoagulant similar rates of recurrent stroke, TIA, haemorrhage, mortality, complete recanalisation;
     guideline support only Class IIa/LOE B from one RCT (CADISS); possibly avoid unnecessary anticoagulation.
   - Lounsbury E, Niznick N, Mallick R, et al. Recurrence of cervical artery dissection: a systematic review and meta-analysis.
     Int J Stroke 2024;19(4):388–396 (PMC10964388): 29 studies, 5898 patients; recurrence infrequent (~4% baseline for all-comers;
     5% with routine surveillance imaging, 3% without); stroke from recurrent dissection rarer; higher with fibromuscular dysplasia,
     arterial tortuosity, younger age, family history; associations — connective tissue disorders, hypertension, infection, major
     trauma, physical activity; return to activity individualised.
   - Chaibi A, Russell MB. A risk–benefit assessment strategy to exclude cervical artery dissection in spinal manual-therapy: a
     comprehensive review. Ann Med 2019;51(2):118–127 (PMC7857472): ICAD 3–5× more common than VAD; headache and/or neck pain
     commonest first symptoms — new, unilateral, sudden, may mimic migraine or cluster; ICAD pain periorbital/frontal/upper anterior
     neck ipsilateral; Horner syndrome, lower cranial nerve palsies (compression); intracranial rupture → SAH; spontaneous VAD
     series — stroke 67%, TIA 10%, pain alone 12%; ICAD series — stroke 55%, TIA 12%, amaurosis fugax 3%, local signs 27%; 3-month
     good outcome (mRS 0–2) 89%; causal link with manipulation unproven — red flags must prompt referral. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cervical-artery-dissection",
title: "Cervical artery (carotid/vertebral) dissection",
subtitle: "A young adult with sudden one-sided neck pain or headache, a small pupil and droopy lid, or a stroke after a neck jolt — image the neck arteries (CTA/MRA) and start antiplatelet or anticoagulant",
age: "Adults 30–50 y; leading stroke cause in the young", specs: ["neuro", "emerg", "medicine"],
keywords: ["cervical artery dissection", "carotid dissection", "vertebral artery dissection", "CeAD", "CAD", "ICA dissection", "VAD", "Horner syndrome neck pain", "stroke in young", "neck manipulation stroke", "dissection antiplatelet anticoagulation", "CADISS", "fibromuscular dysplasia"],
related: ["stroke-adult", "headache-adult", "neckpain-adult", "sah-adult", "marfan-ehlers-danlos", "cluster-headache", "stroke-child"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Who</h4><p>~1/5 of strokes in the young ${r(1)}.</p></div>
<div><h4>Warning</h4><p>New unilateral head/neck pain, Horner, cranial nerve palsy ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Antiplatelet = anticoagulant for outcomes ${r(1)}.</p></div>
<div><h4>Recur</h4><p>~4%; stroke from recurrence rarer ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CTA neck is available at JDWNRH; a young adult with stroke or Horner plus neck pain should have neck vessel imaging, not just a brain CT ${r(1)} ${LB.loc()}. Ask about road accidents, falls and traditional neck massage ${LB.exp("LOCAL")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Incidence", "~2.6 /100,000/year " + r(1)],
["Site", "Carotid 3–5× more than vertebral " + r(3)],
["Outcome", "mRS 0–2 at 3 months in 89% " + r(3)],
["Associations", "Connective tissue disease, FMD, hypertension, infection, trauma, exertion " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Intimal tear → intramural haematoma → stenosis/occlusion or pseudoaneurysm; stroke mostly embolic; compression of adjacent nerves causes Horner and lower cranial nerve palsies ${r(3)} ${LB.exp("MECH")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antiplatelet vs anticoagulant", "Equivalent in meta-analysis; only IIa/B guidance " + r(1)],
["Neck manipulation", "Causal role unproven " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Carotid: periorbital/frontal/anterior neck pain, Horner, amaurosis fugax, hemispheric stroke ${r(3)}.</li>
<li>Vertebral: occipital/posterior neck pain, posterior circulation stroke ${r(3)} ${LB.exp("VAD")}.</li>
<li>Pain may mimic migraine or cluster headache ${r(3)}.</li>
<li>SAH if intracranial ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Migraine/cluster", "Recurrent, typical features " + P("cluster-headache", "Cluster")],
["Mechanical neck pain", "No neuro signs " + P("neckpain-adult", "Neck pain")],
["SAH/RCVS", "Thunderclap " + P("sah-adult", "SAH")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>CTA or MRA neck and head (MRI fat-sat for haematoma) ${LB.exp("IMG")}.</li>
<li>Brain CT/MRI for infarct ${r(1)}.</li>
<li>Look for FMD, connective tissue disease if recurrent/young ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Dissection red flags and plan", html: `<div class="calc" data-calc="ceadplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Acute stroke pathway as usual ${P("stroke-adult", "Stroke")} ${LB.exp("TPA")}.</li>
<li>Antiplatelet (aspirin) or anticoagulant (${dr("heparin_ufh")} → ${dr("warfarin")}) — similar outcomes ${r(1)}.</li>
<li>Duration ~3–6 months, then reimage ${LB.exp("DUR")}.</li>
<li>Highest stroke risk first 2 weeks ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Aspirin ± clopidogrel", "Antiplatelet " + r(1)],
[dr("heparin_ufh"), "Anticoagulant start " + r(1)],
[dr("warfarin"), "Anticoagulant " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Connective tissue disease/FMD:</b> higher recurrence ${r(2)} ${P("marfan-ehlers-danlos", "EDS")}.</li>
<li><b>Young athletes:</b> individualise return ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Neck pain + Horner, no stroke", "CTA; start antithrombotic " + r(3) + " " + r(1)],
["Chiropractor patient with occipital pain + vertigo", "VAD — image " + r(3)],
["Asks about future sport", "Recurrence ~4% " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Stroke, TIA, ICH, pseudoaneurysm, SAH; rare death ${r(1)} ${r(3)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat vessel imaging; counsel on recurrence ${r(2)} ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unilateral head/neck pain ± Horner/stroke", [F.s("CTA/MRA neck"), F.a, F.d("Dissection?"), F.a, F.b([["Yes", F.s("Antiplatelet or anticoagulant")], ["No", F.s("Other cause")]]), F.a, F.e("Reimage; counsel")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Brain CT only", "Missed dissection", "Image neck vessels " + r(1)],
["Treating as migraine", "Stroke", "New unilateral + Horner " + r(3)],
["Waiting to treat", "Early stroke risk", "Start promptly " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Pupil sign?", "Ipsilateral Horner (miosis, ptosis).")}
${qa("Intern/MO", "Share of young strokes?", "About one-fifth.")}
${qa("Registrar", "Antiplatelet vs anticoagulant?", "Similar outcomes.")}
${qa("Specialist", "Recurrence?", "About 4%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hagrass AI, Almaghary BK, Mostafa MA, et al. Antiplatelets versus anticoagulation in cervical artery dissection: a systematic review and meta-analysis of 2064 patients. Drugs R D 2022;22(3):187–203. <a href="https://europepmc.org/article/PMC/PMC9433613" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Lounsbury E, Niznick N, Mallick R, et al. Recurrence of cervical artery dissection: a systematic review and meta-analysis. Int J Stroke 2024;19(4):388–396. <a href="https://europepmc.org/article/PMC/PMC10964388" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Chaibi A, Russell MB. A risk–benefit assessment strategy to exclude cervical artery dissection in spinal manual-therapy: a comprehensive review. Ann Med 2019;51(2):118–127. <a href="https://europepmc.org/article/PMC/PMC7857472" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Hagrass 2022", "<span class='pass'>Read</span>", "AP vs AC"],
["Lounsbury 2024", "<span class='pass'>Read</span>", "Recurrence"],
["Chaibi 2019", "<span class='pass'>Read</span>", "Symptoms"],
["Merck", "<span class='warn'>No page</span>", ""],
["Imaging modality, duration, thrombolysis", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
