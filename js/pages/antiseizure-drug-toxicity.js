/* Antiseizure drug toxicity (phenytoin, carbamazepine, valproate, phenobarbital) — NEW (batch N-127, 16 Dec 2026).
   Related: epilepsy-adult, epilepsy-child, poisoning-adult, drug-interactions, dili-adult, epilepsy-pregnancy.
   Sources read: Merck Manual Professional, Symptoms and treatment of specific poisons — carbamazepine (progressive CNS depression, occasional
   seizures, rare arrhythmia; supportive after decontamination; IV sodium bicarbonate for arrhythmias) and valproate (CNS/respiratory
   depression, hyperammonaemia ± hepatotoxicity; L-carnitine 100 mg/kg IV max 6 g over 30 min then 15 mg/kg 4-hourly; oral for asymptomatic).
   Search summaries: StatPearls anticonvulsant toxicity (ataxia, nystagmus; severe ataxia at phenytoin 30–40 mg/L; supportive; serial
   carbamazepine levels 4-hourly; charcoal haemoperfusion), cohort (valproate severe toxicity mainly > 400 mg/kg). Marked: phenobarbital
   enhanced elimination, interactions, purple glove (expert). No image used. */
registerPage({
id: "antiseizure-drug-toxicity",
title: "Antiseizure drug toxicity",
subtitle: "Phenytoin, carbamazepine, valproate and phenobarbital are the workhorse epilepsy drugs in Bhutan. Too much — from overdose, dose changes or interacting drugs such as isoniazid and fluconazole — causes unsteadiness, double vision, drowsiness and sometimes paradoxical seizures. Most cases need supportive care and a level; valproate overdose may need carnitine.",
age: "All ages", specs: ["neuro", "emerg"],
keywords: ["phenytoin toxicity", "carbamazepine overdose", "valproate overdose", "phenobarbital overdose", "anticonvulsant toxicity", "hyperammonaemia valproate", "L-carnitine", "nystagmus ataxia drug"],
related: ["epilepsy-adult", "epilepsy-child", "poisoning-adult", "drug-interactions", "dili-adult", "epilepsy-pregnancy"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Toxicity: ataxia, nystagmus, drowsiness, coma; carbamazepine arrhythmias → bicarbonate; valproate hyperammonaemia → <b>L-carnitine</b> (Merck).${r(1)} Phenytoin severe ataxia around 30–40 mg/L (review).${r(2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Ataxia, nystagmus.</p></div>
<div><h4>Level</h4><p>Check.</p></div>
<div><h4>CBZ</h4><p>QRS → bicarb.</p></div>
<div><h4>VPA</h4><p>Ammonia → carnitine.</p></div>
<div><h4>Care</h4><p>Supportive.</p></div>
<div><h4>Cause</h4><p>Interactions?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Phenytoin and carbamazepine levels are measured at JDWNRH ${LB.loc()}. TB treatment (isoniazid raises phenytoin; rifampicin lowers most) often changes levels ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "By drug", html: `${tbl(["Drug", "Toxicity"], [["Phenytoin", "Ataxia, nystagmus, confusion (review)"],["Carbamazepine", "Coma, seizures, respiratory depression, arrhythmias (review; Merck)"],["Valproate", "CNS depression, hyperammonaemia, hepatotoxicity (Merck)"],["Phenobarbital", "Coma, hypothermia " + LB.exp()]])}` },

{ id: "patho", title: "Kinetics", html: `<p>Phenytoin has saturable (zero-order) kinetics — small dose increases cause large level rises ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Enhanced elimination", html: `<p>Charcoal haemoperfusion/haemodialysis options for severe carbamazepine (StatPearls); toxicology advice ${LB.exp()}.</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Unsteady gait, slurred speech, double vision, drowsiness, vomiting ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Stroke", "Focal signs"],["Post-ictal state", "Recent seizure"],["Hepatic encephalopathy", "Liver disease"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Drug level", "Serial for CBZ (4-hourly)"],["Albumin", "Phenytoin correction " + LB.exp()],["Ammonia, LFT", "Valproate"],["ECG", "CBZ"]])}` },

{ id: "staging", title: "Antiseizure toxicity tool", html: `
<p>Choose drug and enter level/amount: the tool gives the plan (Merck; reviews).</p>
<div class="calc" data-calc="asdtox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Withhold drug; supportive care (reviews).</li><li>CBZ arrhythmia: ${dr("sodium_bicarbonate")} (Merck).</li><li>Valproate hyperammonaemia: L-carnitine (Merck).</li><li>Seizures: ${dr("lorazepam")} ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("phenytoin"), "Narrow range"],[dr("carbamazepine"), "Enzyme inducer"],[dr("valproate"), "Ammonia"],[dr("phenobarbital"), "Long half-life"]])}` },

{ id: "populations", title: "Children", html: `<p>Accidental ingestion of carbamazepine can cause coma in toddlers ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["On phenytoin, started INH, now ataxic", "Level; reduce dose"],["Valproate overdose, vomiting, confused", "Ammonia; carnitine"]])}` },

{ id: "complications", title: "Complications", html: `<p>Aspiration, falls, cerebellar damage ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Restart at adjusted dose; review interactions ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Antiseizure toxicity", [F.s("Withhold; level"), F.a, F.e("Supportive; drug-specific steps"), F.a, F.e("Find cause")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Increasing phenytoin by large steps", "Toxicity", "Small steps"],["Ignoring TB drugs", "Interactions", "Ask"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic phenytoin toxicity signs?", "Ataxia, nystagmus.")}
${qa("Intern/MO", "Valproate hyperammonaemia treatment?", "L-carnitine (Merck).")}
${qa("Specialist", "CBZ broad QRS?", "Sodium bicarbonate (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Symptoms and treatment of specific poisons (carbamazepine; valproate).</li>
<li id="ref-2">StatPearls, Anticonvulsants toxicity; PMC1884232 valproate cohort; SESLHD toxicology summary — via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "CBZ, VPA"],["Reviews", "<span class='warn'>Search summaries</span>", "Phenytoin"],["Calculator", "<span class='pass'>Tested</span>", "asdtox"]], "qc")}` }
]
});
