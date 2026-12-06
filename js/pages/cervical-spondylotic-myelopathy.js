/* Cervical spondylotic (degenerative cervical) myelopathy (DCM) — osteophytes, disc and ligament (PLL/LF) hypertrophy or
   ossification compress the cervical cord; clumsy numb hands, gait imbalance, Hoffmann, hyperreflexia, sphincter loss; MRI; mJOA
   severity — mild 15–17, moderate 12–14, severe ≤ 11; surgery for moderate/severe; surgery or supervised rehab for mild.
   NEW page (batch N-81, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Cervical spondylosis and spondylotic cervical myelopathy (Rubin M; Mar 2025): osteoarthritis;
     congenitally narrow canal (< 10 mm) predisposes; ligamentum flavum hypertrophy; foraminal osteophytes C5–6, C6–7 → radiculopathy;
     radiculomyelopathy; gradual spastic paresis, hand/foot paraesthesia, hyperreflexia; asymmetric, non-segmental, worse with
     cough/Valsalva; central cord syndrome after trauma; later upper-limb atrophy and flaccid weakness at level, spasticity below;
     MRI, CT, CT myelography; radiculopathy only — NSAIDs or corticosteroid, soft collar; cord involvement/refractory — laminectomy,
     anterior approach with fusion usually preferred; indications — intractable pain, cord compromise (progressive weakness,
     bowel/bladder); baclofen for spasms.
   - Fehlings MG, Tetreault LA, Riew KD, et al. A clinical practice guideline for the management of patients with degenerative
     cervical myelopathy. Global Spine J 2017;7(3 Suppl):70S–83S (PMC5684840): mJOA mild 15–17, moderate 12–14, severe 0–11;
     surgery recommended severe and moderate (moderate evidence, strong); mild — surgery or supervised structured rehabilitation
     (weak); if nonoperative, operate on deterioration, suggest if not improving; nonmyelopathic cord compression without
     radiculopathy — no prophylactic surgery, counsel and follow; with radiculopathy — higher risk, surgery or close follow-up/
     rehab; DCM most common cause of adult spinal cord dysfunction; surgical complications low.
   - Gibson J, Nouri A, Krueger B, et al. Degenerative cervical myelopathy: a clinical review. Yale J Biol Med 2018;91(1):43–48
     (PMC5872640): incidence ≥ 4.1, prevalence ≥ 60.5 per 100,000 (North America); disc degeneration, osteophytes, cord–canal
     mismatch, instability, PLL/LF hypertrophy and ossification (OPLL common in East Asians); symptoms — neck pain, poor hand
     dexterity, balance problems, paraesthesia, weakness, bowel/bladder; signs — hyperreflexia (sens 72%, spec 43%), Hoffmann
     (59/84), inverted brachioradialis (51/81), clonus and Babinski (13/100); ≥ 1 sign in 79% DCM; 52% combined radiculopathy;
     grip-and-release normal 25–30 in 15 s; MRI imaging of choice; CT myelogram if no MRI; Nurick, JOA, mJOA scales. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cervical-spondylotic-myelopathy",
title: "Cervical spondylotic (degenerative cervical) myelopathy",
subtitle: "An older adult who drops things, can't do buttons and walks unsteadily, with brisk reflexes and a Hoffmann sign — the neck is squeezing the cord; MRI, grade with mJOA, and refer moderate or worse for surgery",
age: "Adults > 50 y mostly", specs: ["neuro", "nsurg", "ortho", "rehab"],
keywords: ["cervical spondylotic myelopathy", "degenerative cervical myelopathy", "DCM", "CSM", "cervical stenosis", "cervical cord compression", "Hoffmann sign", "inverted brachioradialis", "mJOA", "OPLL", "ossification of posterior longitudinal ligament", "clumsy hands", "myelopathy hand", "central cord syndrome", "cervical laminectomy"],
related: ["neckpain-adult", "cord-compression-adult", "subacute-combined-degeneration", "hereditary-spastic-paraplegia", "syringomyelia-chiari", "carpal-tunnel-adult", "mnd-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Symptoms</h4><p>Clumsy numb hands, imbalance, weakness, sphincter loss ${r(3)}.</p></div>
<div><h4>Signs</h4><p>Hyperreflexia, Hoffmann, inverted brachioradialis, clonus, Babinski ${r(3)}.</p></div>
<div><h4>Test</h4><p>MRI cervical spine ${r(1)} ${r(3)}.</p></div>
<div><h4>Decide</h4><p>mJOA ≤ 14 → surgery; 15–17 → surgery or supervised rehab ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Heavy loads carried on the back and neck may add to spondylosis ${LB.exp("LOCAL")}. MRI is at JDWNRH; cervical decompression may need referral ${LB.loc()}. Any progressive myelopathy needs prompt referral, not repeated analgesics ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Burden", "Most common adult cord dysfunction " + r(2)],
["Epidemiology", "Incidence ≥ 4.1, prevalence ≥ 60.5 /100,000 " + r(3)],
["Risk", "Narrow canal (< 10 mm), OPLL (East Asians), instability " + r(1) + " " + r(3)],
["Combined radiculopathy", "~52% " + r(3)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Disc degeneration → osteophytes, ligament hypertrophy/ossification → canal stenosis; static and dynamic compression → ischaemia, inflammation, demyelination ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Mild DCM", "Surgery or supervised rehab (weak) " + r(2)],
["Compression without myelopathy", "No prophylactic surgery; counsel, follow " + r(2)],
["Approach", "Anterior with fusion usually preferred " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Neck pain, poor dexterity, imbalance, paraesthesia ${r(3)}.</li>
<li>Spastic legs; wasting/weak hands at the level ${r(1)}.</li>
<li>Worse with cough/Valsalva; Lhermitte ${r(1)} ${r(3)}.</li>
<li>Grip-and-release &lt; 25–30 in 15 s ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["B12 deficiency", "Absent ankle jerks, low B12 " + P("subacute-combined-degeneration", "SCD")],
["MND", "Fasciculations, no sensory loss " + P("mnd-adult", "MND")],
["Carpal tunnel", "Median sensory only " + P("carpal-tunnel-adult", "CTS")],
["Syrinx", P("syringomyelia-chiari", "Syringomyelia")],
["Tumour/metastasis", P("cord-compression-adult", "Cord compression")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI cervical spine; CT myelogram if MRI impossible ${r(3)}.</li>
<li>EMG/NCS, evoked potentials if peripheral cause suspected ${r(3)}.</li>
<li>B12 ${LB.exp("B12")}.</li>
</ul>
` },

{ id: "staging", title: "mJOA severity and plan", html: `<div class="calc" data-calc="dcmplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Severe (mJOA ≤ 11) and moderate (12–14): surgery ${r(2)}.</li>
<li>Mild (15–17): surgery or supervised rehabilitation; operate if worse ${r(2)}.</li>
<li>Radiculopathy only: NSAID, short steroid, soft collar ${r(1)}.</li>
<li>Spasms: ${dr("baclofen")} ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["NSAID", "Radicular pain " + r(1)],
[dr("baclofen"), "Spasticity " + r(1)],
[dr("prednisolone"), "Radiculopathy short course " + r(1) + " " + LB.exp("DOSE")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>East Asian:</b> OPLL more common ${r(3)}.</li>
<li><b>After a fall:</b> central cord syndrome ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["MRI compression, no symptoms", "Counsel, follow " + r(2)],
["Mild DCM, declines surgery", "Supervised rehab, review; operate if worse " + r(2)],
["Elderly fall, arms weak > legs", "Central cord syndrome " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Progressive paresis, falls, incontinence; surgical complications low ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Serial mJOA; teach warning symptoms ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hand clumsiness + gait problem", [F.s("Myelopathy signs"), F.a, F.s("MRI cervical"), F.a, F.d("mJOA?"), F.a, F.b([["≤ 14", F.s("Surgery")], ["15–17", F.s("Surgery or rehab")]]), F.a, F.e("Review, reassess")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it carpal tunnel", "Cord damage", "Check reflexes " + r(3)],
["Hyporeflexia excludes DCM", "Radiculopathy masks", "Look for both " + r(3)],
["Collar for myelopathy", "Delay", "Refer " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Most specific bedside signs?", "Clonus and Babinski.")}
${qa("Intern/MO", "Imaging of choice?", "MRI.")}
${qa("Registrar", "Moderate mJOA?", "12–14.")}
${qa("Specialist", "Mild DCM options?", "Surgery or supervised structured rehabilitation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cervical spondylosis and spondylotic cervical myelopathy. Rubin M. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/cervical-spondylosis-and-spondylotic-cervical-myelopathy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Fehlings MG, Tetreault LA, Riew KD, et al. A clinical practice guideline for the management of patients with degenerative cervical myelopathy. Global Spine J 2017;7(3 Suppl):70S–83S. <a href="https://europepmc.org/article/PMC/PMC5684840" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Gibson J, Nouri A, Krueger B, et al. Degenerative cervical myelopathy: a clinical review. Yale J Biol Med 2018;91(1):43–48. <a href="https://europepmc.org/article/PMC/PMC5872640" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read</span>", "Mar 2025"],
["AO Spine guideline 2017", "<span class='pass'>Read</span>", "mJOA plan"],
["Gibson 2018", "<span class='pass'>Read</span>", "Signs"],
["Local, B12, steroid dose", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
