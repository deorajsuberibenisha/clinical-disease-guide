/* Procedural sedation and analgesia (ED and ward procedures, children and adults) — NEW (batch N-110, 14 Dec 2026).
   Related: shoulder-dislocation, elbow-injuries, fractures-child, wounds, local-anaesthetic-toxicity, arrest-adult, hand-injuries.
   Sources read: NICE CG112 Sedation in under 19s (assessment, ASA, fasting 2-4-6 — not needed for minimal sedation, nitrous oxide, or
   moderate sedation with verbal contact; monitoring — depth, respiration, SpO2, HR, pain; capnography and 3-lead ECG for deep; BLS for all,
   ILS for moderate, ALS for deep; separate monitoring person; painful procedures: nitrous oxide and/or oral/IN midazolam, then IV/IM ketamine;
   local anaesthetic as well; painless imaging: chloral hydrate < 15 kg or midazolam, no routine ketamine/opioids; discharge criteria).
   NEML 2025: midazolam, ketamine, propofol, fentanyl, nitrous oxide, naloxone, flumazenil (checked). Marked: adult practice, doses,
   reversal doses (expert). No image used. */
registerPage({
id: "procedural-sedation",
title: "Procedural sedation and analgesia",
subtitle: "Reducing a dislocated shoulder, suturing a frightened child or setting a fracture is easier and kinder with sedation — but sedation is a continuum that can slide into airway obstruction. Choose the lightest level that works, assess and monitor properly, and have a separate person whose only job is watching the patient.",
age: "Children and adults", specs: ["emerg", "paeds", "surg"],
keywords: ["procedural sedation", "conscious sedation", "ketamine sedation", "midazolam sedation", "nitrous oxide", "sedation in children", "ASA grade", "fasting before sedation", "dissociative sedation", "sedation monitoring", "emergency department sedation"],
related: ["shoulder-dislocation", "elbow-injuries", "fractures-child", "wounds", "local-anaesthetic-toxicity", "arrest-adult", "hand-injuries"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Assess (history, ASA, airway); fasting is <b>not needed</b> for minimal sedation, nitrous oxide, or moderate sedation with verbal contact (NICE CG112).${r(1)} For painful procedures use nitrous oxide/oral or intranasal midazolam, then <b>ketamine</b> IV/IM, plus local anaesthetic (NICE CG112).${r(1)} A separate trained person monitors; BLS for all, ALS for deep sedation (NICE CG112).</p>
<div class="glance">
<div><h4>Assess</h4><p>ASA, airway.</p></div>
<div><h4>Fasting</h4><p>Often not needed.</p></div>
<div><h4>Painful</h4><p>N₂O, midazolam, ketamine.</p></div>
<div><h4>Monitor</h4><p>Separate person.</p></div>
<div><h4>Kit</h4><p>Airway, reversal.</p></div>
<div><h4>Discharge</h4><p>Criteria met.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 lists ${dr("midazolam")}, ${dr("ketamine")}, propofol, ${dr("naloxone")}, flumazenil and nitrous oxide ${r(2)}. Ketamine is widely used in Bhutanese district hospitals because it preserves airway reflexes and blood pressure ${LB.loc()}. Sedation should only be given where oxygen, suction, bag-mask and a pulse oximeter are working ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Levels of sedation", html: `
${tbl(["Level", "Response", "Airway"], [
["Minimal (anxiolysis)", "Normal response to voice", "Unaffected"],
["Moderate ('conscious')", "Purposeful response to voice/touch", "Maintained"],
["Deep", "Response to repeated/painful stimulus", "May need support"],
["Dissociative (ketamine)", "Trance-like, analgesia, amnesia", "Reflexes usually preserved " + LB.exp()],
["General anaesthesia", "Unrousable", "Needs support"]])}
` },

{ id: "patho", title: "Choosing the drug (NICE CG112)", html: `
${tbl(["Procedure", "Options"], [
["Painless imaging (child)", "Chloral hydrate (< 15 kg) or midazolam; not ketamine/opioids"],
["Painful (laceration, manipulation)", "Nitrous oxide and/or oral/IN midazolam; if unsuitable, ketamine IV/IM"],
["Dental (child)", "Nitrous oxide or midazolam"],
["Upper GI endoscopy", "IV midazolam"],
["Lower GI endoscopy", "Fentanyl + IV midazolam"]])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old rule", "Current", "This guide"], [
["Fasting for ED ketamine", "Strict 6 h", "Risk-based; 2-4-6 for deep elective (NICE)", "Do not delay urgent procedures " + LB.exp()],
["Propofol in ED", "Anaesthetists only", "Trained ED doctors", "Only with anaesthetic-level skills " + LB.exp()]])}
` },

{ id: "presentation", title: "Pre-sedation assessment", html: `
<ul>
<li>Medical condition, previous sedation/anaesthesia problems, medicines, allergies, weight (NICE CG112) ${r(1)}.</li>
<li>ASA grade; airway (OSA, tonsils, small jaw); last food/drink.</li>
<li>Consent; explain to child and parent.</li>
</ul>
` },

{ id: "ddx", title: "Who should not be sedated in ED", html: `
${tbl(["Feature", "Action"], [
["ASA III–V, infants < 1 year", "Anaesthetist " + LB.exp()],
["Difficult airway", "Anaesthetist"],
["Ketamine: < 3 months, active psychosis, raised ICP concern (relative)", LB.exp()]])}
` },

{ id: "invest", title: "Monitoring (NICE CG112)", html: `
${tbl(["Level", "Monitor"], [
["Minimal/N₂O", "Clinical observation"],
["Moderate", "Depth, respiration, SpO₂, HR, pain, distress"],
["Deep", "Plus capnography, BP every 5 min, 3-lead ECG"]])}
` },

{ id: "staging", title: "Sedation safety and dose tool", html: `
<p>Enter weight, level and fasting and tick the checks: the tool flags safety gaps and calculates doses (NICE CG112; doses expert).</p>
<div class="calc" data-calc="procsed"></div>
` },

{ id: "manage", title: "Procedure", html: `
<ul>
<li>Team: operator + separate sedationist/monitor (NICE CG112).</li>
<li>Equipment: oxygen, suction, bag-mask, airway adjuncts, SpO₂, capnography for deep, reversal drugs.</li>
<li>Local anaesthetic for painful procedures (NICE).</li>
<li>Titrate slowly; manage airway — jaw thrust, oxygen, bag-mask.</li>
<li>Recovery and discharge criteria; written advice (NICE CG112).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("ketamine"), "IV 1–1.5 mg/kg; IM 4 mg/kg", "Dissociative; laryngospasm, vomiting, emergence reactions " + LB.exp()],
[dr("midazolam"), "Oral 0.5 mg/kg (max 20 mg); IN 0.3 mg/kg; IV 0.05–0.1 mg/kg", "Respiratory depression " + LB.exp()],
["Nitrous oxide 50%", "Self-administered", "Minimal sedation (NICE)"],
["Fentanyl", "1 microgram/kg IV", "Analgesia " + LB.exp()],
[dr("naloxone"), "10 microgram/kg (max 0.4 mg)", "Opioid reversal"],
["Flumazenil", "10 microgram/kg (max 200 microgram)", "Benzodiazepine reversal " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "NICE CG112 applies; parents present"],
["Older adults", "Lower doses, slower titration " + LB.exp()],
["Pregnancy", "Aspiration risk — senior/anaesthetist"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-year-old with forearm fracture to reduce, ate 2 h ago", "Ketamine IV — urgent; weigh risk; airway ready"],
["SpO₂ falls to 85% after midazolam + fentanyl", "Stimulate, jaw thrust, oxygen, bag-mask, naloxone"],
["Laryngospasm on ketamine", "Jaw thrust, CPAP with bag-mask; suxamethonium if persistent (expert)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Respiratory depression, airway obstruction", "NICE"],
["Laryngospasm, vomiting, emergence (ketamine)", LB.exp()],
["Hypotension (midazolam/opioid/propofol)", LB.exp()]])}` },

{ id: "followup", title: "Discharge", html: `<ul><li>Normal vital signs, awake/baseline, no pain/nausea, responsible adult, written advice (NICE CG112).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Procedural sedation", [F.s("Assess, consent"), F.a, F.d("High risk?"), F.a, F.b([["Yes", F.e("Anaesthetist")], ["No", F.e("Choose lightest effective level")]]), F.a, F.e("Team, kit, monitoring"), F.a, F.e("Procedure + LA"), F.a, F.e("Recovery; discharge criteria")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Operator also monitoring", "Missed hypoxia", "Separate person"],
["Stacking doses quickly", "Oversedation", "Titrate, wait"],
["No local anaesthetic", "More sedation needed", "Add LA (NICE)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which sedation needs no fasting?", "Minimal, nitrous oxide, moderate with verbal contact (NICE CG112).")}
${qa("Intern/MO", "Extra monitoring for deep sedation?", "Capnography, 3-lead ECG, BP every 5 min (NICE).")}
${qa("Specialist", "Ketamine dose IV?", "1–1.5 mg/kg (expert).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Sedation in under 19s: using sedation for diagnostic and therapeutic procedures (CG112). <a href="https://www.nice.org.uk/guidance/cg112" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE CG112", "<span class='pass'>Read directly</span>", "Fasting, drugs, monitoring"],
["NEML 2025", "<span class='pass'>Checked</span>", "Drugs listed"],
["Doses, adult practice", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "procsed"]], "qc")}` }
]
});
