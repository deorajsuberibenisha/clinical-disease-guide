/* Aconite (monkshood, bikh) poisoning — NEW (batch N-126, 16 Dec 2026).
   Related: poisoning-adult, datura-poisoning, arrhythmia-adult, arrest-adult, mad-honey-poisoning.
   Sources read: Merck Manual Professional, Plant poisoning (moderately poisonous plants table — aconitine from monkshood: bradycardia,
   arrhythmias, paraesthesia, weakness; supportive care; sodium bicarbonate). Search summaries: Paudel et al., Nepal case series (four
   patients mistaking aconite for medicinal plants; amiodarone; one death), Nepal 2022 report (confused with Nirmasi/Delphinium; atropine for
   bradycardia; ventricular arrhythmias refractory), Tibet 2025 case (Aconitum pendulum in Tibetan drug, refractory VT; aconite familiar in
   Tibetan medicine), review (lidocaine rarely effective; flecainide/amiodarone more associated with sinus rhythm), Nepal 2024 fatal case in a
   traditional healer. Marked: Bhutan Sowa Rigpa use, prolonged CPR/ECMO, doses (expert/local). No image used. */
registerPage({
id: "aconite-poisoning",
title: "Aconite (monkshood) poisoning",
subtitle: "Aconite grows in the high Himalaya and is used, after processing, in traditional medicines. Raw roots or badly prepared remedies cause tingling of the mouth and limbs, vomiting, and then dangerous heart rhythms within hours. There is no antidote — monitor the heart closely and treat arrhythmias aggressively.",
age: "All ages", specs: ["emerg", "medicine"],
keywords: ["aconite poisoning", "aconitine", "monkshood", "bikh", "Aconitum", "herbal poisoning arrhythmia", "Tibetan medicine poisoning", "Nirmasi"],
related: ["poisoning-adult", "datura-poisoning", "arrhythmia-adult", "arrest-adult", "mad-honey-poisoning"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Aconitine causes <b>paraesthesia, weakness, bradycardia and arrhythmias</b>; treatment is supportive (Merck).${r(1)} No antidote; atropine for bradycardia; ventricular arrhythmias often refractory — amiodarone/flecainide more successful than lidocaine (reports).${r(2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Tingling, GI, arrhythmia.</p></div>
<div><h4>Onset</h4><p>Minutes–2 h.</p></div>
<div><h4>Monitor</h4><p>24 h ECG.</p></div>
<div><h4>Slow</h4><p>Atropine.</p></div>
<div><h4>VT</h4><p>Amiodarone.</p></div>
<div><h4>Arrest</h4><p>Long CPR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Aconitum species grow in Bhutan's alpine zones; processed aconite is part of Sowa Rigpa pharmacopoeia, and roots may be mistaken for other medicinal plants ${LB.loc()}. Inform the National Traditional Medicine Hospital if a remedy is involved ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Sources", html: `${tbl(["Source", "Note"], [["Raw root mistaken for medicinal plant", "Nepal reports"],["Overdose of traditional preparations", "Tibet report"]])}` },

{ id: "patho", title: "Mechanism", html: `<p>Opens voltage-gated sodium channels — persistent depolarisation of heart and nerves ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Antiarrhythmics", html: `<p>Evidence is case-based; lidocaine rarely effective; amiodarone and flecainide most reported (review).</p>` },

{ id: "presentation", title: "Features", html: `<ul><li>Oral/limb tingling, weakness, vomiting, abdominal pain, hypotension, bradycardia, ventricular ectopics, VT/VF (Merck; reports).</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Mad honey", "Bradycardia, honey (see mad-honey-poisoning)"],["Organophosphate", "Secretions"],["Digoxin", "Medication history"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Continuous ECG", "24 h"],["K, Mg", "Correct"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "Aconite tool", html: `
<p>Enter time and observations, tick features: the tool gives the plan (Merck; reports).</p>
<div class="calc" data-calc="aconitetox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Resuscitation area, ECG 24 h.</li><li>${dr("atropine")} for bradycardia (report).</li><li>${dr("amiodarone_iv")} for VT; ${dr("sodium_bicarbonate")} may help (Merck).</li><li>${dr("activated_charcoal")} if early ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("amiodarone_iv"), "VT"],[dr("lidocaine_iv"), "Rarely effective (review)"],[dr("magnesium_sulfate"), LB.exp()]])}` },

{ id: "populations", title: "Groups at risk", html: `<p>Herb collectors, traditional healers, patients on traditional remedies (reports).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Family ate 'medicinal root', tingling", "Monitor all"],["Refractory VT", "Amiodarone, cardioversion, long CPR"]])}` },

{ id: "complications", title: "Complications", html: `<p>VF, death (reports).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Discharge when ECG normal for 12–24 h ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Suspected aconite", [F.s("ECG monitor"), F.a, F.b([["Brady", F.e("Atropine")], ["VT", F.e("Amiodarone / DC")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Sending home after vomiting stops", "Late arrhythmia", "Monitor 24 h"],["Stopping CPR early", "Reversible", "Prolong"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical early symptom?", "Tingling of mouth and limbs.")}
${qa("Intern/MO", "Bradycardia treatment?", "Atropine (report).")}
${qa("Specialist", "Antiarrhythmic least effective?", "Lidocaine (review).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Plant poisoning. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/plant-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Nepal and Tibet aconite case reports and review (JCDR 2008; nepjol; PMC12117196; PMC11444581; PMC7141719) via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Features"],["Case reports", "<span class='warn'>Search summaries</span>", "Management"],["Calculator", "<span class='pass'>Tested</span>", "aconitetox"]], "qc")}` }
]
});
