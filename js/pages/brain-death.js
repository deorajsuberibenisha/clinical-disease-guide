/* Brain death (death by neurological criteria) — NEW (batch N-135, 16 Dec 2026). Related: coma-adult, headinjury-adult, organ-donation, death-certification, resuscitation-decisions, arrest-adult. Sources read: Merck Manual Professional, Brain death/death by neurologic criteria (Jul 2026 — total cessation of integrated brain function incl. brainstem accepted legally in most of world; not in infants < 37 weeks; requirements: known catastrophic structural/metabolic cause, exclude depressant/paralysing drugs, alcohol, reversible metabolic disorders; do not assess if breathing, rousable, not comatose, brainstem reflexes; trained credentialed clinicians; ≥ 24 h after injury; temperature > 36 °C; SBP ≥ 100, MAP ≥ 75; EEG if status suspected; 8-item checklist — coma, absent cough/gag, corneal and pupillary, oculocephalic and caloric reflexes, apnoea test with preoxygenation and baseline PaCO2 35–45; stop test for hypotension, desaturation, arrhythmia; ancillary EEG or perfusion tests when exam/apnoea test cannot be completed; one complete assessment, second recommended; children 2 exams 48 h apart in some states). Marked: apnoea endpoints (AAN — expert), Bhutan legal status (local). No image used. */
registerPage({
id: "brain-death",
title: "Brain death (death by neurological criteria)",
subtitle: "When a catastrophic brain injury destroys all brain function including the brainstem, the person is dead even though a ventilator keeps the heart beating. Diagnosis needs strict prerequisites, a full brainstem examination and an apnoea test by trained senior doctors — and honest, compassionate talk with the family.",
age: "Adults and children ≥ 37 weeks' gestation", specs: ["neuro","emerg"],
keywords: ["brain death","brainstem death","death by neurological criteria","apnoea test","brainstem reflexes","organ donation"],
related: ["coma-adult","headinjury-adult","organ-donation","death-certification","resuscitation-decisions","arrest-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Brain death requires a <b>known catastrophic cause</b>, exclusion of drugs, metabolic causes, hypothermia and hypotension, absent brainstem reflexes and a <b>positive apnoea test</b> (Merck).${r(1)} Wait ≥ 24 h after injury; ancillary tests when the exam cannot be completed; a second examination is recommended (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Known.</p></div>
<div><h4>Exclude</h4><p>Drugs, cold, BP.</p></div>
<div><h4>Reflexes</h4><p>All absent.</p></div>
<div><h4>Apnoea</h4><p>Test.</p></div>
<div><h4>Ancillary</h4><p>If needed.</p></div>
<div><h4>Family</h4><p>Explain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has no detailed national brain-death protocol in public sources; determination happens in the JDWNRH ICU by senior clinicians ${LB.loc()}. Religious beliefs about the consciousness leaving the body after death matter to families — allow time and lama involvement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Checklist (Merck)", html: `
${tbl(["Item", "Requirement"], [["Cause", "Catastrophic, irreversible"],["Confounders", "No drugs, metabolic, T < 36 °C, MAP < 75"],["Coma", "No response"],["Brainstem", "No pupil, corneal, oculocephalic, caloric, cough, gag"],["Apnoea test", "No breathing"],["Ancillary", "EEG/perfusion if needed"]])}
` },

{ id: "patho", title: "Concept (Merck)", html: `
<p>Ventilators sustain circulation after total brain death; brain death equals death legally in most countries.</p>
` },

{ id: "conflicts", title: "Number of exams", html: `
<p>One complete assessment in adults; second recommended; children two exams 48 h apart in some places (Merck).</p>
` },

{ id: "presentation", title: "Before testing", html: `
<ul><li>≥ 24 h after injury; normothermia; BP targets (Merck).</li></ul>
` },

{ id: "ddx", title: "Mimics", html: `
${tbl(["Condition", "Clue"], [["Sedative/alcohol effect", "Drug levels"],["Locked-in syndrome", "Vertical eye movements"],["Hypothermia", "Temperature"],["Guillain–Barré (severe)", "History"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>CT/MRI cause; electrolytes, glucose, gas; drug levels; ancillary EEG or perfusion (Merck).</p>
` },

{ id: "staging", title: "Brain death checklist", html: `
<p>Tick each prerequisite and finding: the tool tracks completion (Merck).</p>
<div class="calc" data-calc="bdcheck"></div>
` },

{ id: "manage", title: "After determination", html: `
<ul><li>Document time of death (time of completed determination) ${LB.exp()}.</li><li>Discuss organ donation only if legal framework exists (see organ-donation).</li><li>Withdraw ventilation with family support.</li></ul>
` },

{ id: "drugs", title: "Drugs to exclude", html: `
<p>${dr("midazolam")}, ${dr("morphine")}, ${dr("phenobarbital")}, alcohol, neuromuscular blockers (Merck).</p>
` },

{ id: "populations", title: "Children", html: `
<p>Two exams by different clinicians 48 h apart in some guidelines (Merck).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Massive ICH, GCS 3, on midazolam", "Wait for drug clearance"],
["Apnoea test unstable", "Ancillary test"]])}
` },

{ id: "complications", title: "Apnoea test risks (Merck)", html: `
<p>Hypoxia, hypotension, arrhythmia — stop and take blood gas.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Family bereavement support ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Possible brain death", [F.s("Prerequisites met?"), F.a, F.e("Brainstem exam"), F.a, F.e("Apnoea test / ancillary")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Testing too early", "False positive", "≥ 24 h, clear drugs"],
["Spinal reflexes mistaken for life", "Confusion", "Explain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Minimum gestation?", "37 weeks (Merck).")}
${qa("Intern/MO", "Temperature requirement?", "> 36 °C (Merck).")}
${qa("Specialist", "When ancillary tests?", "When exam/apnoea test cannot be completed (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Brain death/death by neurologic criteria. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/brain-death" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Criteria"],
["Apnoea endpoints, Bhutan law", "<span class='warn'>Expert/local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "bdcheck"]], "qc")}
` }
]
});
