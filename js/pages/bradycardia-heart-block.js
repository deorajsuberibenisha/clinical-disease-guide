/* Bradycardia and heart block (AV block, sinus node dysfunction) — NEW (batch N-182, 22 Dec 2026). Related: pacemaker-devices, syncope-adult, arrhythmia-adult, ecg-interpretation, digoxin-toxicity, beta-blocker-ccb-overdose, thyroid-adult, arrest-adult, lyme-disease, acs-adult. Sources (search summaries): Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and CRT (PubMed 34455427; Eur Heart J ehab364; ESC Essential Messages; Pocket Guidelines; Imperial/Leiden repositories): section 5.2.1.3 — second-degree Mobitz II, 2:1, advanced/high-grade (P:QRS ≥ 3:1) and third-degree AV block as an indication category. UCSF Hospital Handbook bradyarrhythmia: pacing for acquired Mobitz II, high-grade or third-degree AV block without reversible causes. Atropine 500 µg–3 mg (ERC/ALS), adrenaline 2–10 µg/min, isoprenaline, transcutaneous pacing, temporary wire, sinus node dysfunction pacing for symptom correlation, inferior MI block often resolves, hyperkalaemia/drug causes, congenital CHB anti-Ro, Lyme carditis recalled, marked. Calculator: bradycheck. */
registerPage({
id: "bradycardia-heart-block",
title: "Bradycardia and heart block (AV block, sinus node dysfunction)",
subtitle: "Bradycardia (heart rate under 50–60/min) ranges from normal (athletes, sleep) to life-threatening. Causes include sinus node disease, AV block (first-degree, Mobitz I/Wenckebach, Mobitz II, 2:1, high-grade and complete), drugs (beta-blockers, calcium-channel blockers, digoxin, amiodarone), hypothyroidism, hyperkalaemia, inferior MI, hypothermia and raised ICP. Unstable patients get atropine, then adrenaline/isoprenaline infusion or transcutaneous pacing. Mobitz II, high-grade and complete AV block without a reversible cause need a permanent pacemaker.",
age: "Mostly older adults; congenital CHB in infants of anti-Ro mothers", specs: ["cardio","emerg","medicine"],
keywords: ["bradycardia","heart block","complete heart block","third degree AV block","Mobitz II","Mobitz I","Wenckebach","sick sinus syndrome","atropine","transcutaneous pacing","permanent pacemaker","bradycardia drug induced"],
related: ["syncope-adult","arrhythmia-adult","digoxin-toxicity","beta-blocker-ccb-overdose","thyroid-adult","arrest-adult","lyme-disease","acs-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mobitz II, 2:1, high-grade and third-degree AV block form the core pacing indication (2021 ESC);${r(1)} first exclude reversible causes.${r(3)}</p>
<div class="glance">
<div><h4>Check</h4><p>Adverse features.</p></div>
<div><h4>Drug</h4><p>Atropine.</p></div>
<div><h4>Then</h4><p>Adrenaline / pacing.</p></div>
<div><h4>Reversible</h4><p>Drugs, K⁺, thyroid.</p></div>
<div><h4>Pace</h4><p>Mobitz II, CHB.</p></div>
<div><h4>Benign</h4><p>1st degree, Mobitz I.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Common reversible causes in Bhutan: beta-blocker/CCB doses, digoxin, hyperkalaemia in CKD, hypothyroidism, and organophosphate poisoning — check medication list, K⁺ and TSH first ${LB.loc()}. Permanent pacing is available at JDWNRH; transcutaneous pacing via defibrillator pads can bridge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Conduction disease rises with age (fibrosis); pacemaker implantation is common in &gt; 70s ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sinus node or AV-nodal/His–Purkinje failure; infranodal block (Mobitz II, wide-QRS CHB) is unstable with slow escape.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Asymptomatic Mobitz I in elderly and first-degree with long PR — individualised.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, dizziness, syncope (Stokes–Adams), dyspnoea, chest pain, confusion; cannon a-waves and variable S1 in CHB.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Athlete's heart, vasovagal, drug effect, hypothyroidism, hypothermia, raised ICP (Cushing), hyperkalaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG, rhythm strip; ambulatory monitoring for intermittent symptoms.</li><li>K⁺, Ca²⁺, Mg²⁺, TSH, troponin, digoxin level, drug review.</li><li>Echo for structural disease.</li></ul>
` },

{ id: "staging", title: "Bradycardia tool", html: `
<p>Enter HR and tick features: the tool gives next steps.</p>
<div class="calc" data-calc="bradycheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Adverse features (shock, syncope, ischaemia, HF): atropine 500 µg IV, repeat to 3 mg; adrenaline 2–10 µg/min or isoprenaline; transcutaneous pacing; temporary transvenous wire ${LB.exp()}.</li><li>Treat reversible causes (stop drugs, correct K⁺, glucagon/calcium for overdose, thyroxine).</li><li>Permanent pacemaker: Mobitz II, 2:1 infranodal, high-grade, CHB without reversible cause; symptomatic sinus node disease.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atropine")}; ${dr("adrenaline_inf")}; isoprenaline (plain text); ${dr("thyroxine")} for hypothyroidism.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Inferior MI: AV block often transient (AV-nodal).</li><li>Infants of anti-Ro mothers: congenital CHB — fetal echo surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HR 32, CHB, BP 80/40", "Atropine, adrenaline, pace"],["On bisoprolol + diltiazem, HR 38", "Stop drugs, monitor; pace if unstable"],["Asymptomatic HR 45 in young runner", "Physiological"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Syncope with injury, sudden death (asystole/torsades), HF.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pacemaker clinic; drug review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bradycardia", [F.s("Adverse features?"), F.a, F.d("Yes or no"), F.b([["Yes", F.e("Atropine → adrenaline/pacing")], ["No", F.e("Risk of asystole (Mobitz II, CHB, pauses &gt; 3 s)? → monitor, plan pacing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Pacing before checking K⁺/drugs", "Missed reversible cause", "Review first"],["Relying on atropine in wide-QRS CHB", "Often ineffective", "Pace"],["Discharging Mobitz II", "Sudden death", "Admit/pace"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which second-degree block is dangerous?", "Mobitz II.")}
${qa("Intern/MO", "First drug for unstable bradycardia?", "Atropine 500 µg IV.")}
${qa("Specialist", "Pacing indication in AV block?", "Mobitz II, 2:1, high-grade, third-degree without reversible cause.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and CRT (PubMed 34455427) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34455427/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESC Essential Messages: 2021 cardiac pacing (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/cardiac-pacing-and-cardiac-resynchronization-therapy" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">UCSF Hospital Handbook. Bradyarrhythmia and pacemaker indications (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/2376" target="_blank" rel="noopener">UCSF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AV block pacing categories, reversible causes", "<span class='warn'>Search summary</span>", "ESC/UCSF"],["Atropine/adrenaline doses, pacing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bradycheck"]], "qc")}
` }
]
});
