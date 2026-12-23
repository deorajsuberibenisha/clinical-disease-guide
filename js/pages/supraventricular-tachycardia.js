/* Supraventricular tachycardia (AVNRT, AVRT) — NEW (batch N-182, 22 Dec 2026). Related: arrhythmia-adult, palpitations-approach, wpw-syndrome, af-adult, ventricular-tachycardia, ecg-interpretation, syncope-adult, heart-disease-pregnancy, chd-child, thyroid-adult. Sources (search summaries): Brugada J, et al. 2019 ESC Guidelines for the management of patients with SVT (Eur Heart J ehz467; BORIS PDF; slide summaries); Swiss Med Wkly/Cardiovasc Med review (MDPI 1664-204X/24/4/w02167); SVT overview (PubMed 31941731): stable patients — 12-lead ECG then vagal manoeuvres first (Class I), modified Valsalva preferred (conversion 17% → 43%); adenosine 6–18 mg IV with saline flush (Class I) after excluding asthma/severe COPD; then (AVNRT) synchronised cardioversion third line; wide complex — adenosine only if no pre-excitation on resting ECG (IIa); management from conservative to curative ablation. IV verapamil/diltiazem/beta-blocker second line, ablation preferred for recurrent symptomatic, haemodynamically unstable → cardioversion, adenosine contraindications/heart transplant dose reduction, pill-in-pocket, pregnancy recalled, marked. Calculator: svtcalc. */
registerPage({
id: "supraventricular-tachycardia",
title: "Supraventricular tachycardia (AVNRT, AVRT)",
subtitle: "Paroxysmal supraventricular tachycardia is a regular narrow-complex tachycardia, usually 150–250/min, caused by re-entry. AVNRT is the commonest form, followed by AVRT via an accessory pathway. It starts and stops abruptly, with palpitations, dizziness or chest discomfort. If the patient is stable, record a 12-lead ECG and start with the modified Valsalva manoeuvre. If that fails, give IV adenosine (6–18 mg with a rapid flush), then IV verapamil, diltiazem or a beta-blocker. Unstable patients need synchronised cardioversion. Catheter ablation cures most patients.",
age: "Any age; AVNRT commonest in young women; commonest arrhythmia in children", specs: ["cardio","emerg","medicine"],
keywords: ["supraventricular tachycardia","SVT","AVNRT","AVRT","paroxysmal SVT","narrow complex tachycardia","modified Valsalva","adenosine","catheter ablation","re-entry tachycardia","vagal manoeuvres","pre-excitation"],
related: ["arrhythmia-adult","palpitations-approach","wpw-syndrome","af-adult","ventricular-tachycardia","syncope-adult","heart-disease-pregnancy","chd-child","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Stable: ECG then modified Valsalva (Class I) — doubles conversion;${r(1,2)} adenosine 6–18 mg IV flush;${r(1)} ablation curative in most.${r(3)}</p>
<div class="glance">
<div><h4>ECG</h4><p>Regular narrow QRS.</p></div>
<div><h4>1st</h4><p>Modified Valsalva.</p></div>
<div><h4>2nd</h4><p>Adenosine.</p></div>
<div><h4>3rd</h4><p>Verapamil/BB.</p></div>
<div><h4>Unstable</h4><p>DC cardioversion.</p></div>
<div><h4>Cure</h4><p>Ablation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Modified Valsalva (blow into a 10 mL syringe for 15 seconds, then lie flat with legs raised) works without drugs and can be done at any BHU ${LB.loc()}. Adenosine and a defibrillator are needed for refractory cases; refer recurrent SVT for ablation evaluation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~2.3/1000; usually structurally normal heart ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>AVNRT: dual AV-nodal pathways (slow/fast). AVRT: accessory pathway — orthodromic (narrow) or antidromic (wide).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adenosine dose escalation (6, 12, 18 mg vs range) and role of first-line ablation.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden-onset regular palpitations, neck pounding (frog sign), dizziness, dyspnoea, chest pain, polyuria afterwards; syncope uncommon.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sinus tachycardia, atrial flutter with 2:1 block (rate ~150), atrial tachycardia, AF (irregular), VT (wide).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG during tachycardia and after (pre-excitation?).${r(1)}</li><li>Electrolytes, TSH; echo if structural concern; ambulatory monitoring for paroxysms.</li></ul>
` },

{ id: "staging", title: "SVT management tool", html: `
<p>Tick findings: the tool gives the next step.</p>
<div class="calc" data-calc="svtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Unstable (shock, syncope, ischaemia, HF): synchronised DC cardioversion.</li><li>Stable: modified Valsalva → adenosine 6 mg rapid IV + flush (then 12, 18 mg) → IV verapamil/diltiazem or beta-blocker → cardioversion.${r(1,2)}</li><li>Long-term: catheter ablation (success ~95%) or beta-blocker/verapamil; pill-in-pocket for infrequent episodes.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Adenosine, verapamil (plain text); ${dr("diltiazem")}; ${dr("metoprolol")}; ${dr("bisoprolol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Asthma: avoid adenosine — use verapamil.</li><li>Pre-excited AF: avoid AV-nodal blockers.</li><li>Pregnancy: vagal manoeuvres, adenosine safe.</li><li>Infants: ice to face (diving reflex), adenosine 0.1–0.3 mg/kg.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rate 180 regular, BP fine", "Modified Valsalva"],["Adenosine reveals flutter waves", "Atrial flutter — rate/rhythm control, anticoagulate"],["Wide-complex regular tachycardia", "Treat as VT unless certain"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tachycardiomyopathy (incessant), syncope, adenosine transient asystole/bronchospasm.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiology for recurrent episodes or pre-excitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Regular narrow-complex tachycardia", [F.s("Unstable?"), F.a, F.d("Yes or no"), F.b([["Yes", F.e("Synchronised DC cardioversion")], ["No", F.e("Modified Valsalva → adenosine → verapamil/BB")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Slow adenosine push", "Ineffective", "Rapid bolus + flush"],["Verapamil in VT/pre-excited AF", "Collapse/VF", "Confirm narrow regular"],["No ECG during episode", "Missed diagnosis", "Record first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest SVT?", "AVNRT.")}
${qa("Intern/MO", "First-line in stable SVT?", "Modified Valsalva.")}
${qa("Specialist", "Curative therapy?", "Catheter ablation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brugada J, et al. 2019 ESC Guidelines for SVT (BORIS PDF) (via search summary). <a href="https://boris.unibe.ch/134533/1/ehz467.pdf" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">2019 ESC SVT guideline review (Cardiovasc Med, MDPI) (via search summary). <a href="https://www.mdpi.com/1664-204X/24/4/w02167" target="_blank" rel="noopener">MDPI</a></li>
<li id="ref-3">Supraventricular tachycardia: an overview of diagnosis and management (PubMed 31941731) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31941731/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Vagal first, modified Valsalva, adenosine 6–18 mg", "<span class='warn'>Search summary</span>", "ESC 2019"],["Ablation, special groups", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "svtcalc"]], "qc")}
` }
]
});
