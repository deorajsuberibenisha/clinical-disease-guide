/* Mad honey (grayanotoxin) poisoning — NEW (batch N-126, 16 Dec 2026).
   Related: poisoning-adult, aconite-poisoning, arrhythmia-adult, syncope-adult, datura-poisoning.
   Sources (search summaries): Jansen et al., Grayanotoxin poisoning: 'mad honey disease' and beyond (Cardiovasc Toxicol 2012, PMC3404272 —
   sodium channel and muscarinic effects; bradycardia, hypotension, altered mental status; complete heart block, asystole reported); Clin
   Toxicol 2008 review (69 patients; saline and atropine alone almost always successful); emergency review (atropine 0.5–2 mg, saline 100
   mL/h); case series PMC8367389 (AV block, hypotension; Nepal and Turkey cases respond to atropine); ED series (discharge 18–48 h); no modern
   fatalities reported. Marked: Bhutan cliff-honey context, pacing threshold (expert/local). No image used. */
registerPage({
id: "mad-honey-poisoning",
title: "Mad honey (wild rhododendron honey) poisoning",
subtitle: "Wild honey from Himalayan cliff bees can contain grayanotoxin from rhododendron flowers. Within hours of eating it, people become dizzy, sweaty and faint with a very slow pulse and low blood pressure. It looks frightening, but saline and atropine almost always fix it within a day.",
age: "Adults", specs: ["emerg", "cardio"],
keywords: ["mad honey", "grayanotoxin", "rhododendron honey", "wild honey poisoning", "honey bradycardia", "cliff honey"],
related: ["poisoning-adult", "aconite-poisoning", "arrhythmia-adult", "syncope-adult", "datura-poisoning"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Grayanotoxin causes <b>bradycardia, hypotension, AV block and altered consciousness</b> (review).${r(1)} <b>IV saline and atropine</b> are almost always successful; discharge in 18–48 h; no modern deaths (reviews).${r(1)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Wild honey?</p></div>
<div><h4>Look</h4><p>Slow pulse.</p></div>
<div><h4>Treat</h4><p>Saline.</p></div>
<div><h4>Atropine</h4><p>0.5 mg.</p></div>
<div><h4>Block</h4><p>Pace rarely.</p></div>
<div><h4>Recovery</h4><p>&lt; 48 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rhododendrons are abundant in Bhutan and wild/cliff honey is collected and sold locally ${LB.loc()}. Ask about honey in anyone with unexplained bradycardia and hypotension, especially in spring ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features", html: `<p>Dizziness, sweating, nausea, blurred vision, syncope, sinus bradycardia, junctional rhythm, complete heart block (reviews).</p>` },

{ id: "patho", title: "Mechanism", html: `<p>Grayanotoxins keep sodium channels open and act on muscarinic receptors (review).</p>` },

{ id: "conflicts", title: "Note", html: `<p>Sometimes taken intentionally as a tonic or for sexual effect (PubMed 19683834).</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Symptoms within minutes to hours of eating honey (review).</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Inferior MI", "Chest pain, ECG"],["Aconite", "Tingling, VT"],["Organophosphate", "Secretions"],["Beta-blocker overdose", "Drug history"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["ECG", "Block"],["Troponin", "If chest pain " + LB.exp()]])}` },

{ id: "staging", title: "Mad honey tool", html: `
<p>Enter pulse and BP: the tool grades and advises (reviews).</p>
<div class="calc" data-calc="madhoney"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>IV normal saline; ${dr("atropine")} 0.5 mg, repeat to 2 mg (reviews).</li><li>Temporary pacing for refractory block ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("atropine"), "First line"],[dr("adrenaline_inf"), "Rarely needed " + LB.exp()]])}` },

{ id: "populations", title: "Older people", html: `<p>Ischaemia possible — lower threshold for admission ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Couple faint after wild honey, HR 38", "Saline, atropine both"],["Heart block persists", "Pacing"]])}` },

{ id: "complications", title: "Complications", html: `<p>Falls from syncope; rare MI ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Advice on honey sources ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Bradycardia after honey", [F.s("ECG, BP"), F.a, F.e("Saline + atropine"), F.a, F.e("Observe to 24–48 h")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about food", "Missed diagnosis", "Ask"],["Immediate permanent pacing", "Unnecessary", "Atropine first"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxin?", "Grayanotoxin from rhododendron.")}
${qa("Intern/MO", "Treatment?", "Saline and atropine (review).")}
${qa("Specialist", "Prognosis?", "Excellent; no modern deaths (review).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Jansen SA et al. Grayanotoxin poisoning: 'mad honey disease' and beyond. Cardiovasc Toxicol 2012 (PMC3404272); Clin Toxicol 2008 review (PubMed 18568799); case series PMC8367389 — via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Reviews", "<span class='warn'>Search summaries</span>", "Core"],["Bhutan context", "<span class='warn'>Local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "madhoney"]], "qc")}` }
]
});
