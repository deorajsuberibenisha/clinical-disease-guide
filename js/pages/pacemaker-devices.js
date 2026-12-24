/* Pacemakers/ICDs — NEW (batch N-152, 22 Dec 2026, session fac334e4). Sources (search summaries): HRS/ASA 2011 perioperative CIED consensus (individualise; patient's CIED team should advise; electromagnetic interference is the commonest problem); NHS Scotland perioperative CIED guideline Dec 2023 (sections on PPM, diathermy, magnet); Stanford review (malfunction classes — failure to pace, failure to capture, abnormal rate, undersensing, oversensing; 12-lead ECG and chest X-ray to diagnose; pseudomalfunction e.g. hysteresis); LITFL (device alteration depends on EMI, device type, dependency, rate-adaptive features; magnet → asynchronous fixed-rate pacing; diathermy pad position); PMC4896049 (magnet asynchronous pacing; oversensing most common malfunction; paced rhythm obscures STEMI); Özkartal 2022 (magnet response varies by manufacturer/device); RSNA 2018 (MRI possible with MR-conditional devices under protocol). Bhutan STG: no section. Marked: ICD magnet effect (suspends shocks, no pacing change) and bipolar diathermy advice (expert, widely taught), Bhutan device services (local). */
registerPage({
id: "pacemaker-devices",
title: "Pacemakers and Implanted Defibrillators — Practical Care",
subtitle: "Patients with a pacemaker or ICD come to every ward: before surgery, after a shock, with syncope or a slow pulse. Know the device type, whether the patient depends on it, what a magnet does, and how to spot malfunction on an ECG.",
age: "Adults and children with devices", specs: ["cardio","surg"],
keywords: ["pacemaker","permanent pacemaker","ICD","implantable cardioverter defibrillator","CRT","cardiac implantable electronic device","CIED","magnet pacemaker","diathermy pacemaker","pacemaker malfunction","failure to capture","oversensing","ICD shock"],
related: ["arrhythmia-adult","syncope-adult","perioperative-care","hf-adult","inherited-arrhythmia-syndromes","arrest-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Find out: <b>device type</b> (pacemaker, ICD, CRT), <b>reason</b>, and whether the patient is <b>pacing-dependent</b>.${r(1,2)} Electromagnetic interference (diathermy) is the commonest perioperative problem.${r(1)} A <b>magnet</b> usually makes a pacemaker pace at a fixed rate; on an ICD it usually suspends shocks — responses vary by maker.${r(3,4)} ${LB.exp()}</p>
<div class="glance">
<div><h4>Ask</h4><p>Type, reason, dependent?</p></div>
<div><h4>ECG</h4><p>Spikes followed by capture?</p></div>
<div><h4>CXR</h4><p>Lead position, fracture.</p></div>
<div><h4>Surgery</h4><p>Pad away, short bursts.</p></div>
<div><h4>Magnet</h4><p>Pacer: fixed rate; ICD: shocks off.</p></div>
<div><h4>Shocked</h4><p>ECG, electrolytes, device check.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Pacemaker implantation and interrogation are done at the national referral hospital; patients should carry their device card, and the referral hospital's cardiology team should be contacted before elective surgery near the device or for any suspected malfunction ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Device types", html: `
${tbl(["Device", "Does"], [["Pacemaker (single/dual chamber)", "Treats slow rhythms: sick sinus, AV block"],["ICD", "Shocks/overdrive-paces VT/VF; also paces"],["CRT (biventricular)", "Heart failure with wide QRS"]])}
` },

{ id: "patho", title: "Pacing codes", html: `
<p>Letters describe chamber paced, chamber sensed and response (e.g. VVI, DDD); a magnet converts to asynchronous modes (VOO, DOO).${r(5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Magnet vs reprogramming", "Magnet response device-specific; reprogram for dependent patients with heavy EMI", "Ask device team"],["MRI", "Contraindication historically; MR-conditional devices allowed under protocol", "Only with device team protocol"]])}
` },

{ id: "presentation", title: "Problems", html: `
<ul><li>Syncope, dizziness, slow pulse (failure to pace/capture).${r(3)}</li><li>Pacemaker syndrome, palpitations; ICD shocks (appropriate or inappropriate).</li><li>Pocket infection, haematoma, lead displacement after implantation ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "ECG malfunction patterns", html: `
${tbl(["Problem", "ECG"], [["Failure to capture", "Spike without following complex"],["Failure to pace/oversensing", "Pauses with no spike"],["Undersensing", "Spikes at wrong times, on top of own beats"],["Normal hysteresis", "Pseudomalfunction — check programming"]])}
<p>${r(3)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>12-lead ECG, chest X-ray (lead fracture/displacement), electrolytes (potassium), device interrogation.${r(3)}</p>
` },

{ id: "staging", title: "Device safety tool", html: `
<p>Choose the device and situation: the tool lists precautions and what to do.</p>
<div class="calc" data-calc="cied"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Before surgery: device card, last check date, dependency; contact device team if surgery near device or heavy diathermy.${r(1)}</li><li>In theatre: bipolar diathermy preferred; return pad placed so current path avoids the device; short bursts; monitor pulse with oximetry ${LB.exp()}.${r(6)}</li><li>Defibrillation if needed: pads away from the generator (anterior–posterior), then device check ${LB.exp()}.</li><li>Slow rhythm with malfunction: atropine/isoprenaline/transcutaneous pacing as bridge; urgent cardiology.</li><li>ICD shock: single shock and well — ECG, electrolytes, device check; multiple shocks — emergency (storm or inappropriate) ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("atropine"), "Bradycardia bridge"],[dr("adrenaline_inf"), "Chronotrope bridge " + LB.exp()],[dr("cefazolin"), "Implantation prophylaxis"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: devices rare — always specialist. End of life: discuss deactivating ICD shocks ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Pacing-dependent patient for laparotomy", "Device team: reprogram asynchronous; bipolar diathermy"],["Spikes with no QRS, HR 30, dizzy", "Failure to capture — transcutaneous pacing, cardiology"],["ICD shocked three times today", "ECG monitor, electrolytes, emergency referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection (pocket, endocarditis), lead fracture/displacement, pneumothorax at insertion, inappropriate shocks ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular device clinic checks; battery replacement; device check after surgery with diathermy or after shocks ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient with device for surgery", [F.s("Type, dependency, last check"), F.a, F.b([["Little EMI, far site", F.e("Proceed, monitor")], ["Near device / dependent / ICD", F.e("Device team plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming a magnet works the same on all devices", "Unexpected behaviour", "Check maker/team"],["Ignoring STEMI in paced rhythm", "Missed MI", "Use paced-rhythm criteria, troponin"],["No device check after surgery", "Altered programming", "Interrogate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest perioperative CIED problem?", "Electromagnetic interference.")}
${qa("Intern/MO", "ECG of failure to capture?", "Pacing spike without a following complex.")}
${qa("Specialist", "Magnet on a typical pacemaker?", "Asynchronous fixed-rate pacing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HRS/ASA 2011 expert consensus: perioperative management of CIEDs — summary.</li>
<li id="ref-2">NHS Scotland perioperative CIED guideline (Dec 2023) — summary.</li>
<li id="ref-3">Stanford: Cardiac rhythm management devices — summary.</li>
<li id="ref-4">Özkartal T et al. J Clin Med 2022 — summary.</li>
<li id="ref-5">PMC4896049 — pacemaker basics review — summary.</li>
<li id="ref-6">LITFL: Pacemakers — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "HRS/ASA, reviews"],["ICD magnet, diathermy details", "<span class='warn'>Expert</span>", "Marked"],["Bhutan services", "<span class='warn'>Local</span>", "Verify"],["Calculator", "<span class='pass'>Tested</span>", "cied"]], "qc")}
` }
]
});
