/* Stiff-person syndrome (SPS) — progressive axial/proximal rigidity and painful spasms with falls; anti-GAD65 (autoimmune, with
   type 1 diabetes, thyroiditis, vitiligo, pernicious anaemia), anti-amphiphysin (paraneoplastic, breast cancer), glycine receptor;
   subtypes classic, partial/focal, PERM; diazepam first line, baclofen, gabapentin, levetiracetam; IVIG best evidence; rituximab
   no better than placebo in RCTs; steroids avoided.
   NEW page (batch N-81, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Stiff-person syndrome (Feldman AM; May 2026): CNS disorder with neuromuscular features; most have
     anti-GAD antibodies; autoimmune (type 1 diabetes, thyroiditis, vitiligo, pernicious anaemia), paraneoplastic (rare;
     antiamphiphysin, usually not anti-GAD; breast, lung, renal, thyroid, colon, Hodgkin), idiopathic; insidious trunk/abdominal
     stiffness and spasms, less in limbs; exam — muscle hypertrophy and stiffness; diagnosis — symptoms, antibodies, response to
     diazepam, EMG showing continuous normal motor unit activity; diazepam or clonazepam first line (somnolence, dependence);
     baclofen oral or intrathecal (catheter leak caution); gabapentin; IVIG if not responding; rituximab or plasma exchange if IVIG
     fails; glucocorticoids limited benefit — avoid.
   - Lenglet T, Honnorat J, Attarian S. Systematic review of immune and symptomatic treatments for stiff-person syndrome. Eur J Neurol
     2025;32(11):e70435 (PMC12639332): 36 studies, 5 RCTs (rituximab ×2, IVIg, baclofen, levetiracetam); axial and proximal limb
     muscles, gait disturbance, postural instability, frequent falls; high GAD65 titres in most; amphiphysin, glycine receptor;
     subtypes — classic, partial/focal, PERM; IVIg strongest evidence — stiffness, spasms, walking, pain, mRS; maintenance
     effective in 30–40%; first-line immunotherapy for classic SPS with severe/refractory symptoms; high cost; baclofen moderate
     evidence (pump complications); levetiracetam moderate; diazepam/lorazepam/clonazepam weak evidence improvement; botulinum
     toxin; TPE mixed; rituximab — 2 RCTs no difference vs placebo; HSCT — benefit with high adverse events; IV steroids — no
     improvement. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "stiff-person-syndrome",
title: "Stiff-person syndrome (SPS)",
subtitle: "Board-stiff back and belly with sudden painful spasms set off by noise, touch or fright, and falls like a toppling statue — check anti-GAD, give diazepam, and think of IVIG; it is not anxiety or tetanus",
age: "Adults (30s–60s); women more often", specs: ["neuro", "medicine", "endo"],
keywords: ["stiff-person syndrome", "stiff-man syndrome", "SPS", "anti-GAD", "GAD65 antibody", "amphiphysin", "glycine receptor antibody", "PERM", "progressive encephalomyelitis with rigidity and myoclonus", "axial rigidity spasms", "startle spasms", "continuous motor unit activity", "IVIG stiffness"],
related: ["tetanus-adult", "dystonia", "anxiety-adult", "dm-adult", "thyroid-adult", "vitiligo", "breast-cancer-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Clinical</h4><p>Progressive trunk/abdominal stiffness, spasms, falls ${r(1)} ${r(2)}.</p></div>
<div><h4>Antibody</h4><p>Anti-GAD65 most; amphiphysin = paraneoplastic ${r(1)}.</p></div>
<div><h4>First line</h4><p>${dr("diazepam")}; then ${dr("baclofen")}, ${dr("gabapentin")} ${r(1)}.</p></div>
<div><h4>Immunotherapy</h4><p>${dr("ivig")} best evidence; rituximab = placebo ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Anti-GAD testing needs a referral laboratory; a clear response to diazepam and the clinical picture support diagnosis meanwhile ${r(1)} ${LB.loc()}. Rule out tetanus in unvaccinated patients with wounds ${P("tetanus-adult", "Tetanus")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Features"], [
["Autoimmune", "Anti-GAD; type 1 DM, thyroiditis, vitiligo, pernicious anaemia " + r(1)],
["Paraneoplastic", "Rare; anti-amphiphysin; breast, lung, renal, thyroid, colon, Hodgkin " + r(1)],
["Idiopathic", r(1)],
["Variants", "Classic, partial/focal, PERM " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Antibodies against GABA-synapse proteins reduce inhibitory input to spinal anterior horn neurons → continuous co-contraction ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Rituximab", "Merck: if IVIG fails; review: 2 RCTs no benefit " + r(1) + " " + r(2)],
["Steroids", "Limited benefit; avoid " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Insidious axial and abdominal stiffness, lumbar hyperlordosis ${r(1)} ${LB.exp("LORD")}.</li>
<li>Painful spasms; gait disturbance, falls ${r(2)}.</li>
<li>Exam: muscle hypertrophy, stiffness ${r(1)}.</li>
<li>Phobias, speech problems in some ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Tetanus", "Wound, trismus " + P("tetanus-adult", "Tetanus")],
["Dystonia", P("dystonia", "Dystonia")],
["Spastic paraparesis", "Brisk reflexes, UMN " + P("hereditary-spastic-paraplegia", "HSP")],
["Functional/anxiety", "Diagnosed by exclusion " + P("anxiety-adult", "Anxiety")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Anti-GAD65 (high titre); amphiphysin, glycine receptor ${r(1)} ${r(2)}.</li>
<li>EMG: continuous normal motor unit activity ${r(1)}.</li>
<li>Glucose/HbA1c, TSH, B12 ${r(1)} ${LB.exp("LABS")}.</li>
<li>Amphiphysin positive: cancer screen (breast) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "SPS check and treatment ladder", html: `<div class="calc" data-calc="spsladder"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>${dr("diazepam")} first line (sedation, dependence) ${r(1)}.</li>
<li>${dr("baclofen")} oral or intrathecal; ${dr("gabapentin")}; ${dr("levetiracetam")} ${r(1)} ${r(2)}.</li>
<li>${dr("ivig")} for inadequate response; maintenance helps 30–40% ${r(2)}.</li>
<li>Plasma exchange for selected cases ${r(2)}.</li>
<li>Paraneoplastic: treat tumour ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Evidence"], [
[dr("diazepam"), "First line; weak evidence " + r(2)],
[dr("baclofen"), "Moderate " + r(2)],
[dr("levetiracetam"), "Moderate " + r(2)],
[dr("ivig"), "Strong " + r(2)],
[dr("methylprednisolone"), "No improvement — avoid " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Type 1 diabetes:</b> common association ${r(1)} ${P("dm-adult", "Diabetes")}.</li>
<li><b>Breast cancer:</b> amphiphysin SPS ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with T1DM, rigid back, falls", "Anti-GAD, EMG " + r(1)],
["Diazepam high dose, still falling", "IVIG " + r(2)],
["Amphiphysin positive", "Breast imaging " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, fractures, disability; benzodiazepine dependence; intrathecal pump problems ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Track stiffness, spasms, walking, falls ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Axial stiffness + spasms", [F.s("Anti-GAD, EMG"), F.a, F.d("SPS?"), F.a, F.b([["Yes", F.s("Diazepam → baclofen")], ["Amphiphysin", F.s("Cancer screen")]]), F.a, F.e("Refractory → IVIG")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling functional", "Delay", "Anti-GAD/EMG " + r(1)],
["Steroids long-term", "Harm, no benefit", "Avoid " + r(1)],
["Abrupt benzo stop", "Withdrawal/spasms", "Taper " + LB.exp("TAPER")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main antibody?", "Anti-GAD65.")}
${qa("Intern/MO", "First-line drug?", "Diazepam.")}
${qa("Registrar", "Paraneoplastic antibody?", "Anti-amphiphysin (breast cancer).")}
${qa("Specialist", "Best-evidence immunotherapy?", "IVIG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Stiff-person syndrome. Feldman AM. May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/stiff-person-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Lenglet T, Honnorat J, Attarian S. Systematic review of immune and symptomatic treatments for stiff-person syndrome. Eur J Neurol 2025;32(11):e70435. <a href="https://europepmc.org/article/PMC/PMC12639332" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck SPS", "<span class='pass'>Read</span>", "May 2026"],
["Lenglet 2025 review", "<span class='pass'>Read</span>", "Treatment evidence"],
["Lordosis, labs, taper", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
