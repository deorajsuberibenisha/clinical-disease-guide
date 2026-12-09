/* Wolff-Parkinson-White syndrome. NEW disease (batch N-88, 9 Dec 2026). Related: arrhythmia-adult, af-adult, syncope-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: amiodarone 50 mg/mL injection and 200 mg tablet, propranolol, metoprolol;
   adenosine and procainamide not listed. Merck Manual Professional, Wolff-Parkinson-White syndrome (Nov 2026, read directly 9 Dec:
   manifest WPW in ~1–3/1000; accessory AV connection — short PR, wide QRS with delta wave, secondary repolarisation changes, with
   paroxysmal SVT; orthodromic AVRT is the commonest tachycardia (> 90%); AF can conduct ultrafast down the pathway and initiate VF
   and sudden death; stable SVT — vagal manoeuvres then IV adenosine, then IV beta-blocker, diltiazem or verapamil; stable regular
   wide-QRS — IV procainamide, IV amiodarone or synchronised cardioversion; pre-excited AF (irregular wide QRS) — IV procainamide or
   synchronised DC cardioversion (cardioversion if unstable or drugs fail); long term — catheter ablation of the pathway (success ~94%,
   complications ~1%); asymptomatic pre-excitation needs risk stratification; ablation for high-risk asymptomatic, may be considered
   for low-risk; if no ablation, almost any oral antiarrhythmic except digoxin; sudden death ~0.15%/year). Second independent source
   not obtained (Europe PMC search timed out) — marked 1 source. */
registerPage({
id: "wpw-syndrome",
title: "Wolff-Parkinson-White (WPW) Syndrome",
subtitle: "An extra electrical wire between the upper and lower chambers of the heart, present from birth. It shows on the ECG as a short PR interval and a slurred 'delta wave', and causes sudden attacks of fast heartbeat. Rarely, if atrial fibrillation develops, the extra wire can drive the heart dangerously fast. A catheter procedure (ablation) burns the extra pathway and cures most people.",
age: "Children and adults", specs: ["cardio", "emerg", "paeds"],
keywords: ["Wolff-Parkinson-White", "WPW", "pre-excitation", "delta wave", "short PR interval", "accessory pathway", "AVRT", "pre-excited atrial fibrillation", "catheter ablation", "SVT young"],
related: ["arrhythmia-adult", "af-adult", "syncope-adult", "inherited-arrhythmia-syndromes"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Short PR + delta wave + attacks of palpitations = WPW. An <b>irregular, very fast, wide-QRS</b> tachycardia in a young person may be pre-excited AF: treat with IV procainamide or synchronised cardioversion (Merck).${r(1)} Catheter ablation is the long-term treatment.</p>
<div class="glance">
<div><h4>How common</h4><p>~1–3 per 1000 (Merck).</p></div>
<div><h4>ECG</h4><p>Short PR, delta wave, wide QRS (Merck).</p></div>
<div><h4>Usual attack</h4><p>Orthodromic AVRT, &gt; 90% (Merck).</p></div>
<div><h4>Danger</h4><p>Pre-excited AF → VF (Merck).</p></div>
<div><h4>Pre-excited AF</h4><p>Procainamide or cardioversion (Merck).</p></div>
<div><h4>Cure</h4><p>Ablation ~94% success (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has IV amiodarone, propranolol and metoprolol; adenosine and procainamide are not listed. Synchronised cardioversion is available in emergency departments and is the safe choice for an unstable or irregular wide-complex tachycardia. Catheter ablation requires referral abroad. Any ECG showing a delta wave should be reviewed by a physician or cardiologist.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Cause", "Accessory atrioventricular connection"],
["Frequency", "Manifest WPW ~1–3/1000"],
["ECG", "Short PR, wide QRS with delta wave, secondary repolarisation changes"],
["Commonest tachycardia", "Orthodromic AVRT (&gt; 90%)"],
["Sudden death", "~0.15% per year"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("WPW", [F.s("Accessory pathway bypasses AV node"), F.a, F.e("Ventricle pre-excited — delta wave"), F.a, F.b([["Re-entry", F.e("AVRT (palpitations)")], ["AF", F.e("Ultrafast conduction → VF")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Asymptomatic pre-excitation", "Risk stratification; ablate if high risk, may consider if low risk", "Cardiology referral"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Note"], [
["Paroxysmal palpitations", "Re-entrant SVT (Merck)"],
["Dizziness, syncope", "Fast AF — red flag"],
["Incidental ECG finding", "Asymptomatic pre-excitation (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["AVNRT", "No delta wave in sinus rhythm"],
["Ventricular tachycardia", "Regular wide QRS; structural heart disease"],
["Bundle branch block", "No short PR"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["12-lead ECG in sinus rhythm", "Delta wave, short PR (Merck)"],
["ECG during attack", "Narrow regular (AVRT) or irregular wide (pre-excited AF)"],
["Echocardiogram", "Associated structural disease"],
["Electrophysiology study", "Risk stratification and ablation (Merck)"]])}
` },

{ id: "staging", title: "WPW acute tachycardia helper", html: `
<p>Choose the rhythm and tick stability; the tool gives Merck's first-line treatment.</p>
<div class="calc" data-calc="wpwacute"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Unstable</b>: synchronised cardioversion (Merck).${r(1)}</li>
<li><b>Stable regular narrow</b>: vagal manoeuvres → IV adenosine → IV beta-blocker, diltiazem or verapamil (Merck).</li>
<li><b>Stable regular wide</b>: IV procainamide, IV amiodarone or synchronised cardioversion (Merck).</li>
<li><b>Pre-excited AF</b> (irregular wide): IV procainamide or synchronised cardioversion (Merck).</li>
<li><b>Long term</b>: catheter ablation; if not possible, oral antiarrhythmics but not digoxin (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use (Merck)", "Notes"], [
["Adenosine IV", "Regular narrow SVT", "Not on NEML"],
["Procainamide IV", "Pre-excited AF, regular wide QRS", "Not on NEML"],
["Amiodarone", "Regular wide QRS", "NEML IV"],
["Digoxin", "Avoid for long-term WPW therapy (Merck)", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children/young adults with SVT", "Check sinus-rhythm ECG for delta wave"],
["No symptoms, delta wave found", "Risk stratification (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["20-year-old, HR 250 irregular, wide QRS, BP 80/50", "Synchronised cardioversion (Merck)"],
["Same rhythm, BP normal", "IV procainamide or cardioversion (Merck)"],
["Delta wave on pre-employment ECG, no symptoms", "Cardiology risk stratification (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["VF and sudden death", "Merck (~0.15%/year)"],
["Ablation complications", "~1% (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Cardiology follow-up; after ablation, ECG to confirm loss of the delta wave.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "WPW 12-lead ECG", src: "images/wpw-ecg.png", mod: "12-lead ECG", ctx: "Wolff-Parkinson-White syndrome", loc: "All leads", find: "Short PR interval with a slurred upstroke (delta wave) at the start of a widened QRS", interp: "Delta wave = ventricular pre-excitation via an accessory pathway (Merck)", by: "Ksheka (en.wikipedia)", page: "https://commons.wikimedia.org/wiki/File:Wolff-Parkinson-White_syndrome_12_lead_EKG.png", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tachycardia in known/suspected WPW", [F.d("Unstable?"), F.a, F.b([["Yes", F.e("Synchronised cardioversion")], ["No", F.d("Rhythm?")]]), F.a, F.b([["Regular narrow", F.e("Vagal → adenosine")], ["Irregular wide", F.e("Procainamide or cardioversion")]]), F.a, F.ok("Refer for ablation")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating irregular wide tachycardia like ordinary AF", "Ultrafast pathway conduction, VF (Merck)", "Procainamide or cardioversion"],
["Long-term digoxin in WPW", "Merck: avoid", "Other antiarrhythmics / ablation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ECG triad of WPW?", "Short PR, delta wave, wide QRS (Merck).")}
${qa("Intern/MO", "Pre-excited AF, stable — drug?", "IV procainamide (Merck).")}
${qa("Specialist", "Long-term therapy for symptomatic WPW?", "Catheter ablation (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Wolff-Parkinson-White (WPW) syndrome. Nov 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/wolff-parkinson-white-wpw-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; amiodarone on NEML"],
["Merck", "<span class='pass'>Read directly</span>", "Nov 2026"],
["Second source", "<span class='unv'>1 source</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "wpwacute"]], "qc")}` }
]
});
