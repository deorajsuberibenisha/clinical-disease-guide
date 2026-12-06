/* Transient global amnesia (TGA) — sudden witnessed anterograde (± retrograde) amnesia with repetitive questioning, clear
   consciousness and identity, no focal signs, resolving < 24 h; age ~60s; triggers (exertion incl. sex, emotion, water/temperature);
   Hodges–Warlow criteria; hippocampal CA1 DWI dots at 24–48 h; benign — low recurrence, no excess stroke/epilepsy; reassure.
   NEW page (batch N-82, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026 (full text, Europe PMC):
   - Spiegel DR, Smith J, Wade RR, et al. Transient global amnesia: current perspectives. Neuropsychiatr Dis Treat 2017;13:2691–2703
     (PMC5661450): sudden anterograde + retrograde amnesia up to 24 h, subtle deficits may last days; incidence 3.4–10.4/100,000
     (5–10/100,000 community; higher > 50 y); peak age ~62; recurrence 2.9–26.3%/year by follow-up, 8% over 7 y, 6.3% in another
     series; migraine increases risk; TIA patients have more vascular risk factors than TGA; more psychiatric comorbidity than TIA;
     Hodges & Warlow 1990 criteria — witnessed, anterograde amnesia, cognition limited to amnesia, no clouding/loss of identity, no
     focal signs, no epileptic features, resolves within 24 h, no recent head injury or active epilepsy; most last 1–8 h; repetitive
     questioning 92%; precipitants in 89% — emotional stress, physical effort (incl. sex), water/temperature change; headache and
     nausea ~10%; dizziness, anxiety symptoms; DWI 1–3 mm CA1 hippocampal foci most visible 24–48 h; theories — venous congestion
     (Valsalva), migraine-like spreading depression, arterial ischaemia (less likely: longer than TIA, no focal signs, fewer vascular
     risk factors), psychogenic; mean duration 4–8 h, > 97% > 1 h.
   - Romoli M, Tuna MA, Li L, et al. Time trends, frequency, characteristics and prognosis of short-duration transient global amnesia.
     Eur J Neurol 2020;27(5):887–893 (PMC7115816): 639 patients; transient epileptic amnesia typically < 1 h is main differential;
     TGA < 1 h in 8.8–32% (more recognised now); same features and long-term risk of seizures/epilepsy and major cardiovascular
     events as longer TGA; EEG in 65.7%, none epileptic. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "transient-global-amnesia",
title: "Transient global amnesia (TGA)",
subtitle: "A 60-year-old who, after a cold swim, heavy work or an upsetting call, keeps asking 'what am I doing here?' but knows who they are and has no weakness — it's TGA; observe, check for stroke or seizure features, and reassure",
age: "Adults 50–70 y (peak ~62)", specs: ["neuro", "emerg", "medicine"],
keywords: ["transient global amnesia", "TGA", "sudden memory loss", "repetitive questioning", "anterograde amnesia", "amnestic episode", "hippocampal DWI", "transient epileptic amnesia", "Hodges Warlow criteria", "memory loss after swimming", "memory loss after sex"],
related: ["stroke-adult", "epilepsy-adult", "delirium-adult", "dementia-adult", "headache-adult", "anxiety-adult", "alcohol-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2020",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Witnessed amnesia, repetitive questions, identity intact, no focal signs ${r(1)}.</p></div>
<div><h4>Duration</h4><p>Mostly 1–8 h; must end &lt; 24 h ${r(1)}.</p></div>
<div><h4>Triggers</h4><p>Exertion (incl. sex), emotion, hot/cold water — 89% ${r(1)}.</p></div>
<div><h4>Prognosis</h4><p>Benign; recurrence ~6–8% ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Families may fear stroke or spirit possession — a calm explanation that memory returns and the brain is not damaged helps ${LB.loc()}. If any focal sign, confusion about identity or seizure feature is present, treat as stroke/seizure and refer ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Incidence", "3.4–10.4 /100,000/year; higher > 50 " + r(1)],
["Duration", "Mean 4–8 h; < 1 h in 9–32% " + r(1) + " " + r(2)],
["Risk", "Migraine; fewer vascular risks than TIA " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Transient hippocampal (CA1) dysfunction; theories — venous congestion with Valsalva, spreading depression, emotional/hyperventilation vasoconstriction; arterial ischaemia less likely ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Short (< 1 h) episodes", "Same prognosis; epileptic amnesia must be considered " + r(2)],
["Routine MRI", "DWI dots best at 24–48 h; not needed for diagnosis " + r(1) + " " + LB.exp("MRI")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sudden inability to lay down new memories; repeats questions (92%) ${r(1)}.</li>
<li>Knows own name, can perform complex tasks ${r(1)}.</li>
<li>Headache, nausea (~10%), dizziness, anxiety ${r(1)}.</li>
<li>Permanent gap for the episode afterwards ${LB.exp("GAP")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Transient epileptic amnesia", "< 1 h, recurrent, on waking " + r(2) + " " + P("epilepsy-adult", "Epilepsy")],
["TIA/stroke (PCA)", "Focal signs, vascular risk " + P("stroke-adult", "Stroke")],
["Delirium/intoxication", "Clouded attention " + P("delirium-adult", "Delirium")],
["Head injury", "Excludes TGA " + r(1)],
["Dissociative amnesia", "Loss of identity " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Neuro exam during attack; glucose ${LB.exp("GLU")}.</li>
<li>CT/MRI if atypical; DWI hippocampal dots at 24–48 h ${r(1)}.</li>
<li>EEG if short/recurrent or epileptic features ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Hodges–Warlow TGA check", html: `<div class="calc" data-calc="tgacheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Observe until resolved; reassure patient and family ${r(1)}.</li>
<li>No specific treatment ${r(1)}.</li>
<li>Any criterion not met → investigate for stroke/seizure ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["None", "Self-limiting " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Migraine:</b> higher TGA risk ${r(1)}.</li>
<li><b>Anxious personality:</b> more frequent ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Episode 40 min, third one", "EEG — epileptic amnesia " + r(2)],
["Amnesia + right hemianopia", "Not TGA — PCA stroke " + r(1)],
["Unwitnessed", "Criteria need a witness " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Recurrence; subtle deficits for days ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>No excess long-term stroke or epilepsy risk ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sudden amnesia, repetitive questions", [F.s("Witness; neuro exam"), F.a, F.d("All Hodges–Warlow criteria?"), F.a, F.b([["Yes", F.s("TGA: observe, reassure")], ["No", F.s("Stroke/seizure work-up")]]), F.a, F.e("Resolves < 24 h")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Thrombolysing TGA", "Harm", "Check criteria " + LB.exp("TPA")],
["Missing PCA stroke", "Untreated stroke", "Field/focal exam " + r(1)],
["Ignoring short repeats", "Missed epilepsy", "EEG " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hallmark?", "Repetitive questioning with intact identity.")}
${qa("Intern/MO", "Maximum duration?", "24 hours.")}
${qa("Registrar", "MRI finding?", "Small hippocampal CA1 DWI dots at 24–48 h.")}
${qa("Specialist", "Main short-episode mimic?", "Transient epileptic amnesia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Spiegel DR, Smith J, Wade RR, et al. Transient global amnesia: current perspectives. Neuropsychiatr Dis Treat 2017;13:2691–2703. <a href="https://europepmc.org/article/PMC/PMC5661450" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Romoli M, Tuna MA, Li L, et al. Time trends, frequency, characteristics and prognosis of short-duration transient global amnesia. Eur J Neurol 2020;27(5):887–893. <a href="https://europepmc.org/article/PMC/PMC7115816" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Spiegel 2017", "<span class='pass'>Read</span>", "Criteria, epidemiology"],
["Romoli 2020", "<span class='pass'>Read</span>", "Short TGA prognosis"],
["Merck", "<span class='warn'>No TGA section</span>", ""],
["MRI routine, glucose, thrombolysis", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
