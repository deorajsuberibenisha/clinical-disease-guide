/* Baclofen toxicity and withdrawal — NEW (batch N-359, 22 Dec 2026). Related: spasticity-management, cerebral-palsy, sci-rehab, ms-adult, ckd-adult, prescribing-renal-hepatic, neuroleptic-malignant-syndrome, serotonin-syndrome, malignant-hyperthermia, poisoning-adult. Sources (search summaries): Baclofen toxicity reviews and case reports (PMC7444097, PMC8956503 'A small dose can cause a major problem', PMC5030105, PMC3229794 — CNS depression, respiratory failure, flaccid paralysis, bradycardia, hypotension, hypothermia, may mimic brain death; UK ECTR guidance: haemodialysis for severe toxicity in renal impairment; 4-h HD removes 79%; paediatric case negligible vs renal excretion); Medtronic ITB overdose/withdrawal warning signs and emergency procedures (early itch, spasticity, hypotension, tingling; advanced fever, altered mental status, rigidity; restore IT baclofen; oral not to be relied on); PMC514562 (ITB withdrawal life-threatening), PMC10908597, PMC8182184. Oral withdrawal, CKD dosing, mimics recalled, marked. Calculator: baclocalc. */
registerPage({
id: "baclofen-toxicity-withdrawal",
title: "Baclofen toxicity and withdrawal",
subtitle: "Toxicity (overdose, or normal doses in renal impairment): drowsiness to deep coma that can mimic brain death, respiratory failure, hypotonia, bradycardia, hypotension, hypothermia, seizures (via search summary). Management: Supportive care; Haemodialysis for severe toxicity in renal impairment (a 4-hour session removes about 79%); Intrathecal baclofen withdrawal (pump failure or empty reservoir): Itch, rebound spasticity, hypotension, paraesthesia, then fever, altered mental state and rigidity; can be fatal; Restore intrathecal baclofen. Oral baclofen and benzodiazepines are a bridge only; Recalled: Abrupt oral withdrawal can cause hallucinations and seizures; taper; Reduce the dose in CKD; Withdrawal mimics sepsis, NMS, serotonin syndrome and malignant hyperthermia;",
age: "Adults and children (cerebral palsy, spinal cord injury, MS)", specs: ["neuro","rehab","emerg","neph"],
keywords: ["baclofen toxicity","baclofen overdose","baclofen renal impairment","intrathecal baclofen withdrawal","baclofen pump failure","spasticity rebound","pruritus withdrawal","coma mimics brain death","haemodialysis baclofen","baclofen in CKD","oral baclofen withdrawal","alcohol use baclofen"],
related: ["spasticity-management","cerebral-palsy","sci-rehab","ms-adult","ckd-adult","prescribing-renal-hepatic","neuroleptic-malignant-syndrome","serotonin-syndrome","malignant-hyperthermia","poisoning-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Baclofen can cause deep coma, slow breathing, slow pulse, floppy limbs and low temperature after overdose or with ordinary doses in kidney failure (haemodialysis helps when kidneys are impaired), while sudden withdrawal — especially when an intrathecal pump fails or runs empty — causes itching, rebound spasticity and low blood pressure progressing to high fever, confusion and rigidity that can be fatal: restore intrathecal baclofen urgently (oral baclofen and benzodiazepines only bridge), and taper oral baclofen rather than stopping it abruptly.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Toxic</h4><p>Coma, ↓HR, ↓temp.</p></div>
<div><h4>CKD</h4><p>Accumulates.</p></div>
<div><h4>Dialysis</h4><p>If renal failure.</p></div>
<div><h4>Withdrawal</h4><p>Itch, spasm, fever.</p></div>
<div><h4>Pump</h4><p>Restore IT dose.</p></div>
<div><h4>Oral</h4><p>Taper.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, intrathecal pumps are rare but oral baclofen is used for spasticity — reduce the dose in kidney disease and warn families not to stop it suddenly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Renally cleared; long half-life in CKD (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GABA-B agonism; withdrawal causes sympathetic and motor overactivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dialysis benefit with normal renal function.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Toxicity: encephalopathy, seizures, absent reflexes; withdrawal: hyperthermia, rhabdomyolysis, DIC.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, NMS, serotonin syndrome, malignant hyperthermia, autonomic dysreflexia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal function, CK, cultures; pump interrogation/imaging (catheter).</li></ul>
` },

{ id: "staging", title: "Baclofen tool", html: `
<p>Enter context: the tool suggests priorities.</p>
<div class="calc" data-calc="baclocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; dialysis; restore intrathecal therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oral ${dr("baclofen")} bridge; ${dr("diazepam")} or ${dr("lorazepam")} for withdrawal; cooling.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Alcohol use disorder treated with baclofen: overdose risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Coma + CKD on baclofen", "Haemodialysis"],["Pump alarm, itching, spasms", "Urgent pump team; oral baclofen bridge"],["Fever, rigidity, confusion", "ICU; restore IT baclofen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, rhabdomyolysis, multiorgan failure, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pump refill schedule; renal dosing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Baclofen problem", [F.s("Toxicity or withdrawal?"), F.a, F.d("Toxicity with renal failure?"), F.b([["Yes", F.e("Supportive + haemodialysis")], ["No", F.e("Withdrawal: restore IT dose, bridge")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Declaring brain death", "Reversible coma", "Exclude baclofen"],["Oral alone for IT withdrawal", "Progression", "Restore IT"],["Full dose in CKD", "Toxicity", "Renal dosing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Early ITB withdrawal sign?", "Itching.")}
${qa("Intern/MO", "CKD toxicity treatment?", "Haemodialysis.")}
${qa("Specialist", "Definitive ITB withdrawal treatment?", "Restore intrathecal baclofen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Baclofen toxicity review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7444097/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ITB withdrawal case report (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC514562/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Medtronic ITB emergency procedures (via search summary). <a href="https://www.medtronic.com/en-us/l/patients/treatments-therapies/drug-pump-severe-spasticity/living-with-itb-therapy/overdose-withdrawal-warning-signs.html" target="_blank" rel="noopener">Medtronic</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Toxicity, ITB withdrawal", "<span class='warn'>Search summary</span>", "Reviews"],["Oral withdrawal, CKD", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "baclocalc"]], "qc")}
` }
]
});
