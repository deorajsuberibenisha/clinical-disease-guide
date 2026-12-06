/* Multiple system atrophy (MSA-P, MSA-C) — alpha-synucleinopathy; autonomic failure (neurogenic orthostatic hypotension, urinary
   retention/urge incontinence, erectile dysfunction) with poorly levodopa-responsive parkinsonism and/or cerebellar ataxia; stridor,
   RBD; MDS 2022 criteria; symptomatic management; survival ~10 years.
   NEW page (batch N-79, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Multiple System Atrophy (Coon E; Full Review May 2025): men = women; mean onset 53; survival ~10 y;
     MSA-C (cerebellar) and MSA-P (parkinsonian, often no tremor, poor levodopa response); converge by ~5 y; glial cytoplasmic
     alpha-synuclein inclusions; MSA-P rigidity, bradykinesia, instability, jerky postural tremor, high-pitched strained dysarthria,
     no rest tremor or severe dyskinesia; autonomic — OH with syncope, retention, incontinence, constipation, ED, reduced sweating,
     dysphagia, faecal incontinence; RBD, stridor, sleep apnoea; nocturnal polyuria; DDx PD, DLB, pure autonomic failure, autonomic
     neuropathy, PSP, multi-infarct, drug parkinsonism; MRI midbrain/pons/cerebellum; MIBG preserved (preganglionic); autonomic tests;
     OH — volume expansion, compression garments, head-up bed ~10 cm, fludrocortisone, midodrine (supine hypertension), droxidopa,
     pyridostigmine; levodopa/carbidopa modest; oxybutynin/tolterodine and tamsulosin worsen OH, mirabegron does not; retention —
     self-catheterisation; constipation — fibre/softeners; sildenafil worsens OH; PT/OT/speech, palliative care; wheelchair within
     ~5 y; death ~10 y.
   - Wenning GK, Stankovic I, Vignatelli L, Fanciulli A, Calandra-Buonaura G, Seppi K, et al. The Movement Disorder Society criteria
     for the diagnosis of multiple system atrophy. Mov Disord 2022;37(6):1131–1148 (PMC9321158): entry — sporadic, progressive, onset
     > 30 y; clinically established = autonomic core (PVR > 100 mL, urge incontinence, or nOH ≥ 20/10 within 3 min) + poorly
     L-dopa-responsive parkinsonism and/or cerebellar syndrome (≥ 2 of gait/limb ataxia, dysarthria, oculomotor) + ≥ 2 supportive
     features + ≥ 1 MRI marker + no exclusions; clinically probable = ≥ 2 core features (autonomic with any PVR/urge incontinence/nOH
     within 10 min; parkinsonism; ≥ 1 cerebellar sign) + ≥ 1 supportive (ED excluded) + no exclusions; poor L-dopa response < 30%
     MDS-UPDRS III on up to 1000 mg ≥ 1 month; supportive motor — rapid progression, moderate–severe postural instability within
     3 y, craniocervical dystonia from L-dopa, severe speech impairment within 3 y, severe dysphagia within 3 y, unexplained Babinski,
     jerky myoclonic tremor, postural deformities (antecollis, Pisa, camptocormia); non-motor — stridor, inspiratory sighs, cold
     discoloured hands/feet, ED < 60 y (probable), pathological laughter/crying; exclusions — substantial persistent L-dopa response,
     unexplained anosmia, fluctuating cognition, recurrent visual hallucinations or dementia within 3 y, vertical supranuclear gaze
     palsy, etc.; MRI — putaminal atrophy/hypointensity, hot cross bun, MCP atrophy/sign, pontine/cerebellar atrophy; PVR is most
     specific bladder sign (sens 34%, spec 95%); nOH ≥ 20/10 sens 46% spec 76%. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "multiple-system-atrophy",
title: "Multiple system atrophy (MSA)",
subtitle: "'Parkinson's' that does not respond to levodopa, with fainting on standing, a bladder that won't empty and a strangled voice or stridor at night — a faster, autonomic-led disease that needs different care",
age: "Adults, onset > 30 (mean ~53)", specs: ["neuro", "medicine", "rehab", "pall"],
keywords: ["multiple system atrophy", "MSA", "MSA-P", "MSA-C", "Shy-Drager", "olivopontocerebellar atrophy", "striatonigral degeneration", "atypical parkinsonism", "Parkinson plus", "levodopa unresponsive", "neurogenic orthostatic hypotension", "autonomic failure", "hot cross bun sign", "stridor sleep", "REM sleep behaviour disorder", "midodrine", "fludrocortisone"],
related: ["parkinsons-adult", "hereditary-ataxias", "syncope-adult", "gaze-palsies-ino", "osa-adult", "dementia-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "May 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Core</h4><p>Autonomic failure + poorly levodopa-responsive parkinsonism and/or cerebellar ataxia ${r(1)} ${r(2)}.</p></div>
<div><h4>Measure</h4><p>Lying/standing BP (≥ 20/10 drop), bladder residual (&gt; 100 mL) ${r(2)}.</p></div>
<div><h4>Clues</h4><p>Stridor, early severe dysarthria, antecollis, cold hands, no rest tremor ${r(1)} ${r(2)}.</p></div>
<div><h4>Prognosis</h4><p>Wheelchair ~5 y, death ~10 y — plan early ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diagnosis is clinical with MRI support at JDWNRH ${LB.loc()}. Lying–standing BP and a bladder scan/catheter residual can be done anywhere ${r(2)}. Involve family early for advance care planning ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Predominant features"], [
["MSA-P", "Rigidity, bradykinesia, instability, jerky tremor " + r(1)],
["MSA-C", "Gait/limb ataxia, dysarthria, nystagmus " + r(1)],
["Both", "Autonomic failure; RBD; stridor " + r(1)]
])}
<p>Types converge after ~5 years ${r(1)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>Alpha-synuclein accumulates in oligodendroglia (glial cytoplasmic inclusions) with degeneration of striatonigral, olivopontocerebellar and autonomic pathways; autonomic lesion is preganglionic so cardiac MIBG is preserved ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["OH threshold", "MDS 2022 uses ≥ 20/10 (more sensitive than old 30/15) " + r(2)],
["Biomarkers", "Not for diagnosis without MRI marker yet " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fainting/dizziness on standing, retention, urge incontinence, ED, constipation ${r(1)}.</li>
<li>Parkinsonism without rest tremor; poor/transient levodopa response ${r(1)}.</li>
<li>Ataxia, scanning or strained high-pitched speech ${r(1)}.</li>
<li>Stridor, sleep apnoea, acting out dreams ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Parkinson disease", "Rest tremor, good levodopa response, anosmia " + P("parkinsons-adult", "PD")],
["PSP", "Vertical gaze palsy, early falls " + P("gaze-palsies-ino", "Gaze palsy")],
["Dementia with Lewy bodies", "Early dementia, hallucinations " + P("dementia-adult", "Dementia")],
["Sporadic ataxia / hereditary ataxia", "No autonomic failure " + P("hereditary-ataxias", "Ataxia")],
["Drug-induced OH/parkinsonism", "Medication review " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Orthostatic BP/HR at 3 and 10 min ${r(2)}.</li>
<li>Post-void residual (ultrasound/catheter) ${r(2)}.</li>
<li>MRI: putaminal atrophy/hypointensity, hot cross bun, MCP atrophy ${r(2)}.</li>
<li>Levodopa trial up to 1000 mg/day ≥ 1 month ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "MDS 2022 MSA criteria checker", html: `<div class="calc" data-calc="msacrit"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>OH: fluids/salt, compression, head-up bed ~10 cm; fludrocortisone, midodrine (watch supine hypertension), droxidopa, pyridostigmine ${r(1)}.</li>
<li>Levodopa trial — modest benefit ${r(1)}.</li>
<li>Bladder: mirabegron (spares BP); self-catheterisation for retention ${r(1)}.</li>
<li>Constipation: fibre, softeners ${r(1)}.</li>
<li>PT/OT/speech, swallow; palliative care, advance directives ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
["Midodrine", "OH; supine hypertension " + r(1)],
["Fludrocortisone", "OH " + r(1)],
["Oxybutynin / tamsulosin / sildenafil", "Worsen OH — caution " + r(1)],
["Levodopa–carbidopa", "Trial " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Night stridor:</b> sleep study; may need CPAP/airway review ${r(1)} ${LB.exp("STRIDOR")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'PD' with fainting and retention in year 1", "Think MSA " + r(2)],
["Midodrine started, headache lying flat", "Supine hypertension — head-up, timing " + r(1)],
["Urge incontinence on oxybutynin, falls", "OH worsened — mirabegron " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, aspiration, stridor/sudden death at night, UTIs ${r(1)} ${LB.exp("SUDDEN")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>3–6 monthly multidisciplinary review ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Parkinsonism or ataxia + autonomic failure", [F.s("Orthostatic BP, PVR"), F.a, F.s("Levodopa trial"), F.a, F.d("Poor response?"), F.a, F.b([["Yes", F.s("MRI markers → MSA")], ["No", F.s("PD more likely")]]), F.a, F.e("Symptomatic + palliative")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring bladder residual", "Missed key sign", "Scan " + r(2)],
["Bladder/ED drugs without BP check", "Syncope", "Choose mirabegron " + r(1)],
["Late palliative input", "Rapid course", "Early planning " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Pathology protein?", "Alpha-synuclein in oligodendroglia.")}
${qa("Intern/MO", "MRI sign in MSA-C?", "Hot cross bun.")}
${qa("Registrar", "nOH definition (MDS)?", "≥ 20 mmHg systolic (± 10 diastolic) drop.")}
${qa("Specialist", "Entry criteria?", "Sporadic, progressive, onset after 30.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Multiple system atrophy. Coon E. May 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/autonomic-nervous-system/multiple-system-atrophy-msa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Wenning GK, Stankovic I, Vignatelli L, Fanciulli A, Calandra-Buonaura G, Seppi K, et al. The Movement Disorder Society criteria for the diagnosis of multiple system atrophy. Mov Disord 2022;37(6):1131–1148. <a href="https://europepmc.org/article/PMC/PMC9321158" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck MSA", "<span class='pass'>Read</span>", "May 2025"],
["MDS 2022 criteria", "<span class='pass'>Read</span>", "Core/supportive/exclusion"],
["Stridor care, follow-up interval", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
