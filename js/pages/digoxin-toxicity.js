/* Digoxin toxicity — NEW (batch N-126, 16 Dec 2026).
   Related: af-adult, hf-adult, arrhythmia-adult, potassium-adult, aki-adult, beta-blocker-ccb-overdose, drug-interactions.
   Sources read: Merck Manual Professional, Drugs for heart failure — digoxin (narrow therapeutic window, especially with renal dysfunction and
   perhaps in women; hypokalaemia/hypomagnesaemia from diuretics allow toxicity at lower levels). Search summaries: Australian Prescriber 2016
   (indications inconsistent; K > 5 strong indication; amount and level help dose but not essential; chronic toxicity may not need Fab), LITFL
   (acute — nausea 2–4 h, peak 6 h, arrhythmia 8–12 h; chronic — visual xanthopsia; calcium not contraindicated), Delphi consensus PMC10599802
   (Fab for VT/VF, asystole, symptomatic high-grade AV block), UK SmPC (K > 6.5 resistant to treatment; Vd 5 L/kg), Austin protocol (40 mg vial;
   1–2 vials), recent data that formulas overstate dose. Marked: dose formulas, atropine (expert). No image used. */
registerPage({
id: "digoxin-toxicity",
title: "Digoxin toxicity",
subtitle: "Digoxin is still used for AF and heart failure in Bhutan, especially in older people with rheumatic heart disease. Toxicity creeps in when the kidneys fail, potassium falls or interacting drugs are added: nausea, confusion, yellow vision and any arrhythmia. Stop digoxin, fix potassium and magnesium, and give Fab antibodies for life-threatening toxicity.",
age: "Adults (mostly older)", specs: ["cardio", "medicine", "emerg"],
keywords: ["digoxin toxicity", "digoxin poisoning", "digitalis toxicity", "digoxin Fab", "DigiFab", "xanthopsia", "digoxin level high"],
related: ["af-adult", "hf-adult", "arrhythmia-adult", "potassium-adult", "aki-adult", "beta-blocker-ccb-overdose", "drug-interactions"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Narrow therapeutic window; toxicity with renal dysfunction, low K or Mg (Merck).${r(1)} Chronic: GI upset, confusion, <b>yellow vision</b>, any arrhythmia. <b>Fab</b> for VT/VF, asystole, symptomatic high-grade block, or K &gt; 5 in acute overdose (consensus; AP).${r(2)}</p>
<div class="glance">
<div><h4>Stop</h4><p>Digoxin.</p></div>
<div><h4>Check</h4><p>K, Mg, Cr.</p></div>
<div><h4>Level</h4><p>≥ 6 h post-dose.</p></div>
<div><h4>Fab</h4><p>Life-threat.</p></div>
<div><h4>Calcium</h4><p>Not banned.</p></div>
<div><h4>Trigger</h4><p>Kidneys.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("digoxin")} is on the NEML; digoxin Fab availability is limited — check JDWNRH pharmacy ${LB.loc()}. Digoxin levels are measured at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Acute vs chronic (LITFL)", html: `${tbl(["Acute overdose", "Chronic toxicity"], [["Vomiting 2–4 h, hyperkalaemia, arrhythmia 8–12 h", "Older, CKD, diuretics, GI, confusion, visual, arrhythmia"]])}` },

{ id: "patho", title: "Mechanism (Merck)", html: `<p>Na⁺/K⁺-ATPase inhibition; AV-node block; increased automaticity ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Australian Prescriber", "UK SmPC", "This guide"], [["K threshold for Fab", "> 5", "> 6.5 resistant", "> 5 acute; clinical judgement chronic"]])}` },

{ id: "presentation", title: "Features", html: `<ul><li>Nausea, anorexia, confusion, fatigue, visual changes; bradycardia, AV block, ectopics, bidirectional VT ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Triggers", html: `${tbl(["Trigger", "Note"], [["AKI/CKD", "Merck"],["Hypokalaemia, hypomagnesaemia", "Merck"],["Amiodarone, verapamil, clarithromycin", "Raise levels " + LB.exp()]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Digoxin level", "≥ 6 h post-dose"],["K, Mg, creatinine", "All"],["ECG", "Monitor"]])}` },

{ id: "staging", title: "Digoxin toxicity tool", html: `
<p>Enter level, potassium and features: the tool decides on Fab and estimates dose (consensus; AP).</p>
<div class="calc" data-calc="digtox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Stop ${dr("digoxin")}; correct K and Mg (${dr("magnesium_sulfate")}).</li><li>Fab for life-threatening toxicity (consensus).</li><li>${dr("atropine")} for bradycardia while waiting ${LB.exp()}.</li><li>Hyperkalaemia: conventional; calcium allowed (LITFL).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [["Digoxin Fab (40 mg vial)", "1–2 vials, repeat"],[dr("atropine"), "Bradycardia"],[dr("insulin_glucose"), "Hyperkalaemia"]])}` },

{ id: "populations", title: "Older adults", html: `<p>Low muscle mass hides poor renal function — calculate CrCl (see prescribing-renal-hepatic).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["80-year-old with AF, vomiting, HR 38, AKI", "Stop, atropine, Fab"],["Child swallowed grandmother's tablets", "Level, K, observe 12 h"]])}` },

{ id: "complications", title: "Complications", html: `<p>VT/VF, asystole, death ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Restart at lower dose only if needed; level and creatinine checks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Suspected digoxin toxicity", [F.s("Stop, ECG, K/Mg/Cr, level"), F.a, F.d("Life-threatening?"), F.a, F.b([["Yes", F.e("Fab")], ["No", F.e("Supportive, correct electrolytes")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Level drawn 2 h after dose", "Falsely high", "≥ 6 h"],["Checking level after Fab", "Uninterpretable", "Clinical"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Visual sign?", "Yellow vision (xanthopsia).")}
${qa("Intern/MO", "Electrolytes worsening toxicity?", "Low K and Mg (Merck).")}
${qa("Specialist", "Fab indications?", "VT/VF, asystole, symptomatic high-grade block, high K (consensus).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Drugs for heart failure (digoxin). <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/heart-failure/drugs-for-heart-failure" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Australian Prescriber 2016 (10.18773/austprescr.2016.006); LITFL digoxin toxicity; Delphi consensus PMC10599802; UK SmPC DigiFab; Austin Health protocol — via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Risk factors"],["Fab guidance", "<span class='warn'>Search summaries</span>", "Indications"],["Calculator", "<span class='pass'>Tested</span>", "digtox"]], "qc")}` }
]
});
