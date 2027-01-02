/* Local anaesthetic safe doses and local anaesthetic systemic toxicity (LAST) — NEW (batch N-110, 14 Dec 2026).
   Related: procedural-sedation, wounds, arrest-adult, rib-fractures, hand-injuries, dental-emergency-procedures, anaphylaxis-adult.
   Sources read: AAGBI Quick Reference Handbook 3-10 Local anaesthetic toxicity (2018–19, reproduced by NHS Lothian Right Decisions):
   signs (sudden mental change, agitation, loss of consciousness ± seizures; bradycardia, conduction block, asystole, VT; may occur some
   time after injection); stop injecting, call help, lipid rescue pack, 100% oxygen, airway, IV access; arrest → CPR + lipid, recovery may
   take > 1 h; no arrest → conventional therapy, consider lipid; seizures → incremental benzodiazepine/thiopental/propofol; lipid 20%:
   1.5 mL/kg over 1 min, 15 mL/kg/h, repeat boluses at 5 and 10 min, double rate after 5 min, max 12 mL/kg; propofol not a substitute;
   after: exclude pancreatitis, report. AAGBI 2010 guideline (via search): lignocaine not as antiarrhythmic; 1 L lipid available where
   cardiotoxic doses used. NEML 2025: lignocaine 2% plain and with adrenaline, bupivacaine 0.5%, lipid emulsion 20% (checked).
   Marked: maximum dose figures (standard limits, expert), prevention steps. No image used. */
registerPage({
id: "local-anaesthetic-toxicity",
title: "Local anaesthetic safe doses and toxicity (LAST)",
subtitle: "Lignocaine and bupivacaine are used every day for suturing, blocks and procedures. Too much — or an accidental injection into a vein — causes seizures and cardiac arrest. Know the maximum dose in millilitres for your patient before you start, and know where the lipid emulsion is.",
age: "All ages", specs: ["emerg", "surg", "dental"],
keywords: ["local anaesthetic toxicity", "LAST", "lignocaine toxicity", "lidocaine toxicity", "bupivacaine toxicity", "lipid emulsion", "Intralipid", "maximum dose lignocaine", "local anaesthetic maximum dose", "perioral numbness", "nerve block complications"],
related: ["procedural-sedation", "wounds", "arrest-adult", "rib-fractures", "hand-injuries", "dental-emergency-procedures", "anaphylaxis-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Calculate the <b>maximum dose in mL</b> before injecting ${LB.exp()}. Toxicity: agitation, seizures, arrhythmia, collapse — may occur some time after injection (AAGBI).${r(1)} <b>Stop</b>, help, oxygen/airway, IV access, benzodiazepine for seizures, <b>20% lipid 1.5 mL/kg</b> then 15 mL/kg/h; CPR may need > 1 hour (AAGBI).${r(1)}</p>
<div class="glance">
<div><h4>Lignocaine</h4><p>Plain 3 mg/kg, max 200 mg.</p></div>
<div><h4>With adrenaline</h4><p>7 mg/kg, max 500 mg.</p></div>
<div><h4>Bupivacaine</h4><p>2 mg/kg, max 150 mg.</p></div>
<div><h4>Warning</h4><p>Tingling lips.</p></div>
<div><h4>Rescue</h4><p>Lipid 20%.</p></div>
<div><h4>Arrest</h4><p>Long CPR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 lists lignocaine 2% (plain and with adrenaline), ${dr("bupivacaine")} 0.5% and ${dr("lipid_emulsion")} 20% ${r(2)}. <b>Lipid emulsion is listed for national and regional referral hospitals only</b>: check your stock before any large block. If there is none: stop injecting, give oxygen, stop fits with a benzodiazepine, start CPR if needed, and call the referral hospital at once. Where it is stocked, every operating theatre, labour room and emergency department using blocks should keep a labelled lipid rescue pack ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Maximum doses (standard limits)", html: `
${tbl(["Drug", "Max dose", "1% = 10 mg/mL"], [
["Lignocaine plain", "3 mg/kg (max 200 mg)", "70 kg: 20 mL of 1%; 10 mL of 2%"],
["Lignocaine + adrenaline", "7 mg/kg (max 500 mg)", "70 kg: 24.5 mL of 2%"],
["Bupivacaine", "2 mg/kg (max 150 mg)", "70 kg: 28 mL of 0.5% (cap 30 mL)"]])}
<p>These are the Bhutan formulary limits.${r(3)} They are the total for all injections together. 80 kg, plain lignocaine: 3 × 80 = 240 mg, so stop at 200 mg = 20 mL of 1% or 10 mL of 2%. Use less where the blood supply is rich, such as the ribs ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Sodium channel blockade (expert)", [F.e("High blood level (overdose, IV injection, vascular site)"), F.a, F.e("CNS: tingling, tinnitus, agitation → seizures → coma"), F.a, F.e("Heart: conduction block, arrhythmia, asystole (bupivacaine most cardiotoxic)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option", "AAGBI", "This guide"], [
["Antiarrhythmic in LAST", "Lignocaine/amiodarone", "Not lignocaine", "Follow AAGBI"],
["Propofol instead of lipid", "Available", "Not a substitute (AAGBI)", "Lipid"]])}
` },

{ id: "presentation", title: "Clinical features (AAGBI)", html: `
<ul>
<li>Early: perioral tingling, metallic taste, dizziness, tinnitus, slurred speech ${LB.exp()}.</li>
<li>Severe: sudden mental change, agitation, loss of consciousness, tonic-clonic seizures (AAGBI) ${r(1)}.</li>
<li>Cardiovascular: sinus bradycardia, conduction blocks, asystole, ventricular tachyarrhythmias (AAGBI).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vasovagal faint", "Pallor, bradycardia, rapid recovery"],
["Anaphylaxis", "Rash, wheeze (rare with amides) (see anaphylaxis-adult)"],
["Adrenaline effect", "Palpitations, tremor"],
["High spinal", "After neuraxial block " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["ECG monitoring", "Arrhythmias"],
["Blood gas", "Acidosis worsens toxicity " + LB.exp()],
["Amylase/lipase after lipid", "Pancreatitis (AAGBI)"]])}
` },

{ id: "staging", title: "Max dose and lipid tool", html: `
<p>Enter weight and drug: the tool shows the maximum volume and, if toxicity is ticked, the lipid doses (AAGBI).</p>
<div class="calc" data-calc="lasttox"></div>
` },

{ id: "manage", title: "Management (AAGBI)", html: `
<ol>
<li>Stop injecting (remember infusions); call for help, arrest trolley and lipid pack.</li>
<li>100% oxygen; secure airway if needed; hyperventilation may reduce acidosis.</li>
<li>IV access.</li>
<li>Arrest: continuous CPR + lipid; recovery may take > 1 h.</li>
<li>No arrest: treat hypotension/arrhythmias conventionally; consider lipid.</li>
<li>Seizures: small incremental benzodiazepine (${dr("midazolam")}, ${dr("diazepam")}).</li>
<li>After: monitor, exclude pancreatitis, report.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("lipid_emulsion"), "20%: 1.5 mL/kg over 1 min; 15 mL/kg/h; max 12 mL/kg", "AAGBI"],
[dr("midazolam"), "1–2 mg IV increments", "Seizures"],
[dr("diazepam"), "5 mg IV increments", "Seizures"],
[dr("bupivacaine"), "Max 2 mg/kg, never above 150 mg", "Most cardiotoxic"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Use exact weight; small total volumes " + LB.exp()],
["Older, heart/liver disease", "Lower limits " + LB.exp()],
["Pregnancy", "Increased sensitivity " + LB.exp()],
["Obese", "Use ideal/lean weight " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Suturing large scalp laceration in a 15 kg child with 2% lignocaine", "Max 45 mg = 2.25 mL of 2% plain — dilute or use adrenaline mix"],
["Seizure 5 min after intercostal blocks", "Stop, oxygen, benzodiazepine, lipid"],
["Asystole after bupivacaine", "CPR + lipid, prolonged resuscitation"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Cardiac arrest", "AAGBI"],
["Hypoxic brain injury", LB.exp()],
["Lipid-related pancreatitis", "AAGBI"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Observe in monitored area; report adverse event ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected LAST", [F.s("Stop injecting; help"), F.a, F.e("Oxygen, airway, IV"), F.a, F.d("Cardiac arrest?"), F.a, F.b([["Yes", F.e("CPR + lipid; long resuscitation")], ["No", F.e("Treat seizures/arrhythmia; consider lipid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not converting mg/kg to mL", "Overdose", "Calculate mL first"],
["No aspiration before injection", "IV injection", "Aspirate, inject slowly"],
["Stopping CPR early", "Recovery can take > 1 h (AAGBI)", "Continue with lipid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Max plain lignocaine dose?", "3 mg/kg, max 200 mg (Bhutan formulary).")}
${qa("Intern/MO", "Lipid bolus dose?", "20% 1.5 mL/kg over 1 min (AAGBI).")}
${qa("Specialist", "Maximum cumulative lipid?", "12 mL/kg (AAGBI).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Association of Anaesthetists (AAGBI). Quick Reference Handbook 3-10: Local anaesthetic toxicity (reproduced by NHS Lothian). <a href="https://www.rightdecisions.scot.nhs.uk/sjh-theatres-and-anaesthetics/anaesthetic-emergencies/3-10-local-anaesthetic-toxicity/" target="_blank" rel="noopener">rightdecisions.scot.nhs.uk</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (lignocaine: at most 200 mg plain, 500 mg with adrenaline; bupivacaine: at most 150 mg) and 2016 edition (lignocaine 3 mg/kg plain; bupivacaine 2 mg/kg).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AAGBI QRH 3-10", "<span class='pass'>Read directly</span>", "Steps, lipid regimen"],
["NEML 2025", "<span class='pass'>Checked</span>", "LA, lipid listed"],
["Max dose figures", "<span class='pass'>Checked</span>", "Bhutan formulary 2016 and 2022"],
["Calculator", "<span class='pass'>Tested</span>", "lasttox"]], "qc")}` }
]
});
