/* Palliative sedation — NEW (batch N-153, 22 Dec 2026, session fac334e4). Sources (search summaries): EAPC 2009 framework (Cherny & Radbruch, Palliat Med 2009 — sedation an important, necessary therapy for selected patients with refractory distress; 10-point framework); Revised EAPC framework, Surges et al. Palliat Med 2024 (42 statements; 'suffering' includes physical, psychological and existential; 'refractory'; proportionality); Swiss revised recommendations (consult specialist palliative care first; EAPC definition); German review PMC11420285 (midazolam first choice; attention to relatives and team); EAPC e-book medication table (midazolam light sedation 2.5 mg SC / 1.25 mg IV, deep 5–10 mg SC / 2.5–5 mg IV; half-bolus repeat after 20 min SC or 5 min IV; maintenance 1 mg/h titrated; > 10 mg/h consider adding or changing; lorazepam alternative 1–3 mg; levomepromazine step 2); Alberta Health Services (RASS monitoring, loading 1–5 mg, infusion 1–10 mg/h); UK review PMC12269621 (terminal agitation: midazolam 2.5–5 mg SC hourly prn, 10–100 mg/24 h CSCI; haloperidol for hallucinations; avoid SC route in haemorrhage); Midazolam review PMC7065504 (accumulates in kidney failure). Bhutan STG: no section. Marked: Bhutan availability of syringe drivers and medicines (local). */
registerPage({
id: "palliative-sedation",
title: "Palliative Sedation for Refractory Suffering",
subtitle: "When a dying patient's agitation, breathlessness or pain cannot be relieved by any other means, sedation can be lowered just enough to relieve suffering. It is a last-resort, proportionate treatment — planned with the family, titrated, and monitored — not euthanasia.",
age: "Adults (end of life)", specs: ["medicine","onc"],
keywords: ["palliative sedation","terminal sedation","continuous deep sedation","refractory symptoms","terminal agitation","terminal restlessness","midazolam infusion","end of life sedation","proportionate sedation","RASS"],
related: ["palliative-care","palliative-child","delirium-adult","death-certification","cancer-survivorship","breaking-bad-news"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Palliative sedation is a <b>last resort</b> for <b>refractory</b> suffering in a dying patient, after specialist palliative advice where possible.${r(1,2)} <b>Midazolam</b> is first choice: e.g. 2.5 mg SC for light, 5–10 mg SC for deep sedation, then about <b>1 mg/h</b> by continuous infusion, titrated to comfort.${r(3)} Monitor comfort and sedation (RASS), and support the family and team.${r(4,5)}</p>
<div class="glance">
<div><h4>When</h4><p>Refractory, dying.</p></div>
<div><h4>Aim</h4><p>Comfort, not death.</p></div>
<div><h4>Drug</h4><p>Midazolam.</p></div>
<div><h4>Start</h4><p>Bolus, then 1 mg/h.</p></div>
<div><h4>Monitor</h4><p>Comfort, RASS.</p></div>
<div><h4>Family</h4><p>Explain, consent, support.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Midazolam and morphine are available at hospitals; where a syringe driver is unavailable, regular subcutaneous boluses through a butterfly line can be used ${LB.loc()}. Talk with the family about their religious and cultural wishes (for example, wishing the person to be aware at the time of death for prayers) before deep sedation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "What it is and is not", html: `
${tbl(["", "Palliative sedation", "Euthanasia"], [["Intention", "Relieve suffering", "End life"],["Method", "Titrated to comfort", "Lethal dose"],["Success", "Patient comfortable", "Death"]])}
<p>${r(1,6)}</p>
` },

{ id: "patho", title: "Types", html: `
<p>Light (patient rousable) or deep; intermittent or continuous; proportionate (titrated stepwise) is preferred.${r(2,6)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Existential suffering", "Revised EAPC includes it; others restrictive", "Specialist and team decision only"],["Hydration", "Individual decision with patient/family", "Discuss openly " + LB.exp()]])}
` },

{ id: "presentation", title: "Common refractory symptoms", html: `
<ul><li>Terminal agitation/delirium (commonest).${r(5)}</li><li>Breathlessness, massive haemorrhage, airway obstruction, refractory pain or seizures.${r(5)}</li></ul>
` },

{ id: "ddx", title: "Before calling a symptom refractory", html: `
${tbl(["Check", "Why"], [["Urinary retention, constipation", "Cause agitation"],["Pain, opioid toxicity", "Adjust opioid"],["Hypoxia, hypercalcaemia, drugs", "Reversible causes"],["Fear, spiritual distress", "Talk, chaplain/lama"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>None needed in the last days; focus on clinical assessment of comfort.</p>
` },

{ id: "staging", title: "Midazolam sedation tool", html: `
<p>Choose depth and route, and tick risk factors: the tool gives a starting bolus, infusion rate and titration steps.</p>
<div class="calc" data-calc="palsed"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Confirm the patient is dying and the symptom is refractory; get specialist/senior advice.${r(4)}</li><li>Discuss with patient (if possible) and family; agree aim, depth and hydration; document.${r(2)}</li><li>${dr("midazolam")}: bolus (2.5 mg SC light; 5–10 mg SC deep), repeat half-bolus after 20 min SC if needed; infusion from 1 mg/h, titrate.${r(3)}</li><li>Continue opioids for pain/breathlessness; add ${dr("haloperidol")} for hallucinations; second-line sedative (e.g. ${dr("phenobarbital")} or ${dr("chlorpromazine")}) by specialist if > 10 mg/h midazolam ${LB.exp()}.${r(3,5)}</li><li>Monitor comfort and RASS regularly; mouth care, positioning; support family and staff.${r(7)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Dose", "Note"], [[dr("midazolam"), "Bolus 2.5–10 mg SC; 1 mg/h start", "Halve in elderly/kidney failure"],[dr("haloperidol"), "1.5–2.5 mg SC prn", "Hallucinations"],[dr("lorazepam"), "1–3 mg", "Alternative"],[dr("morphine"), "Continue", "Pain/breathlessness"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Elderly, frail, kidney failure: half doses, slower increases (midazolam accumulates).${r(3,8)} Children: paediatric palliative team (see palliative-child).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Massive haemoptysis in a dying patient", "Midazolam IV/IM (not SC — poor absorption), dark towels, stay with patient"],["Family wants patient awake for prayers", "Lighter, intermittent sedation; agree timing"],["Agitation despite 10 mg/h midazolam", "Specialist: add second agent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory depression is uncommon with titration; paradoxical agitation; family distress ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bereavement support; team debrief.${r(4)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dying patient with intolerable symptom", [F.s("Reversible causes treated?"), F.a, F.s("Refractory → specialist + family"), F.a, F.e("Midazolam titrated, monitor RASS")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sedating without checking for full bladder", "Missed cause", "Examine first"],["Stopping opioids when sedating", "Pain/withdrawal", "Continue"],["SC drugs in shock/haemorrhage", "Poor absorption", "IV/IM"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line drug?", "Midazolam.")}
${qa("Intern/MO", "Starting infusion rate?", "About 1 mg/h, titrated.")}
${qa("Specialist", "Difference from euthanasia?", "Intent and proportional titration to comfort, not death.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cherny NI, Radbruch L. EAPC framework for sedation in palliative care. Palliat Med 2009 — abstract.</li>
<li id="ref-2">Surges SM et al. Revised EAPC framework on palliative sedation. Palliat Med 2024 — abstract.</li>
<li id="ref-3">EAPC e-book: The role of palliative sedation, Appendix 2 medication table — summary.</li>
<li id="ref-4">Swiss Medical Weekly: palliative sedation revised recommendations — summary.</li>
<li id="ref-5">UK palliative medicines review (PMC12269621) — summary.</li>
<li id="ref-6">PMC6350160 — terminology review — summary.</li>
<li id="ref-7">Alberta Health Services palliative sedation order set — summary.</li>
<li id="ref-8">Midazolam in palliative care review (PMC7065504) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EAPC framework", "<span class='warn'>Search summaries</span>", ""],["Doses", "<span class='warn'>Search summaries</span>", "EAPC table"],["Bhutan", "<span class='warn'>Local</span>", "Availability"],["Calculator", "<span class='pass'>Tested</span>", "palsed"]], "qc")}
` }
]
});
