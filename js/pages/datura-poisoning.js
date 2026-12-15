/* Datura (thorn apple) and anticholinergic poisoning — NEW (batch N-117, 15 Dec 2026).
   Related: poisoning-adult, poisoning-child, mushroom-poisoning, pesticide-poisoning, delirium-adult, febrile-seizures.
   Sources read: Bhutan STG 2024 section 1.4.2 Anticholinergic toxidrome (causes atropine, chlorpheniramine, diphenhydramine, promethazine,
   tricyclics; agitation, confusion, altered mental status, seizures, hypertension, tachycardia, hyperthermia, dilated pupils, dry warm skin;
   ABCDE, supportive care, IV diazepam 10 mg for seizures; see TCA section). Merck Manual Professional, Plant poisoning (jimsonweed —
   anticholinergic symptoms, hyperthermia, seizures, hallucinations; supportive; possibly physostigmine for severe hyperthermia or seizures;
   most plant ingestions minimal unless concentrated or brewed into tea). Search summaries: Iran case series 2014 (PMC4075664 — most settled with
   benzodiazepines, none needed physostigmine), EMRA review (onset 30–60 min, lasts 24–48 h; ~0.1 mg atropine per seed; physostigmine risks),
   delayed gastric emptying. Marked: Bhutan plant distribution and traditional use, charcoal window, child doses (expert/local). No image used. */
registerPage({
id: "datura-poisoning",
title: "Datura (thorn apple) poisoning",
subtitle: "Datura grows wild near villages and roadsides. Children eat the seeds, and adults are poisoned through contaminated flour, herbal remedies or deliberate drugging. It causes the classic anticholinergic picture — 'hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter' — which lasts one to two days. Most patients recover with benzodiazepines, cooling and good nursing.",
age: "All ages", specs: ["emerg", "paeds", "medicine"],
keywords: ["datura", "datura poisoning", "thorn apple", "jimsonweed", "dhatura", "anticholinergic toxidrome", "anticholinergic poisoning", "atropine poisoning", "plant poisoning", "physostigmine", "mad as a hatter"],
related: ["poisoning-adult", "poisoning-child", "pesticide-poisoning", "delirium-adult"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Anticholinergic toxidrome: agitation, confusion, seizures, tachycardia, hyperthermia, dilated pupils, dry warm skin (STG).${r(1)} Management is <b>ABCDE and supportive</b>, with <b>IV diazepam</b> for agitation/seizures (STG).${r(1)} Onset 30–60 min, lasting 24–48 h (review).${r(3)} Physostigmine is only for severe cases (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Hot, dry, red.</p></div>
<div><h4>Pupils</h4><p>Wide.</p></div>
<div><h4>Mind</h4><p>Delirium.</p></div>
<div><h4>Treat</h4><p>Diazepam.</p></div>
<div><h4>Cool</h4><p>Hyperthermia.</p></div>
<div><h4>Lasts</h4><p>24–48 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG lists the anticholinergic toxidrome with IV ${dr("diazepam")} 10 mg ${r(1)}. Datura grows in warm valleys and near settlements; children eat seeds or fruits; adults may be poisoned through seed-contaminated grain or traditional remedies, or by drugging for theft ${LB.loc()}. Physostigmine is generally not available — benzodiazepines and supportive care are the mainstay ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Sources of anticholinergic poisoning", html: `
${tbl(["Source", "Note"], [
["Datura seeds, flowers, tea", "Seeds most toxic (~0.1 mg atropine each) (review)"],
["Antihistamines", "Chlorpheniramine, promethazine (STG)"],
["Tricyclics", "Amitriptyline — broad QRS (STG)"],
["Atropine overdose", "After OP treatment (STG)"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Tropane alkaloids (atropine, scopolamine) block muscarinic receptors: no sweating, tachycardia, mydriasis, ileus, retention, central delirium (Merck) ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Physostigmine", "Antidote, effective (some studies)", "Risk of bradycardia/seizures", "Benzodiazepines first; physostigmine only severe, no QRS widening (Merck; reviews)"]])}
` },

{ id: "presentation", title: "Features (STG)", html: `
<ul>
<li>Agitation, hallucinations (picking at the air), confusion, seizures.</li>
<li>Tachycardia, hypertension, hyperthermia.</li>
<li>Dilated pupils, dry flushed warm skin, dry mouth, urinary retention, absent bowel sounds ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Distinguish"], [
["Sympathomimetic (amphetamine)", "Sweaty skin (STG)"],
["Organophosphate", "Pinpoint pupils, secretions (STG)"],
["Encephalitis, meningitis", "Neck stiffness, CSF"],
["Heat stroke, sepsis", "History"],
["Alcohol withdrawal", "Sweating, tremor"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Why"], [
["Glucose", "Exclude hypoglycaemia"],
["ECG", "QRS (TCA), arrhythmia"],
["Electrolytes, CK, creatinine", "Rhabdomyolysis " + LB.exp()],
["Bladder scan/palpation", "Retention"]])}` },

{ id: "staging", title: "Datura poisoning tool", html: `
<p>Enter weight, time and observations and tick features: the tool grades severity and gives the plan (STG; Merck).</p>
<div class="calc" data-calc="daturatox"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>ABCDE; quiet room; continuous observation (STG).</li>
<li>${dr("diazepam")} 10 mg IV (child 0.2 mg/kg) for agitation/seizures (STG; child dose expert); ${dr("midazolam")} IM if no IV ${LB.exp()}.</li>
<li>Cooling; catheter for retention ${LB.exp()}.</li>
<li>${dr("activated_charcoal")} if early and airway safe ${LB.exp()}.</li>
<li>Broad QRS: sodium bicarbonate (see TCA) (STG).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("diazepam"), "10 mg IV, repeat", "STG"],
[dr("midazolam"), "IM/IV", LB.exp()],
[dr("activated_charcoal"), "1 g/kg (max 50 g)", LB.exp()],
["Physostigmine", "0.5–2 mg slow IV, specialist", "Merck 'possibly'; not routinely available " + LB.loc()]])}
<p>Avoid haloperidol/phenothiazines (anticholinergic, lower seizure threshold) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Seeds, fruits; more hyperthermia " + LB.exp()],
["Older adults", "Delirium from drugs " + LB.exp()],
["Mass poisoning", "Contaminated flour " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Family of five confused after eating bread", "Datura in flour — treat all, inform public health"],
["Traveller drugged and robbed", "Supportive; medico-legal report"],
["Agitated child, 40.5 °C", "Diazepam, active cooling"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Hyperthermia, rhabdomyolysis", LB.exp()],
["Seizures, injury", "STG"],
["Aspiration", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Discharge when mental state normal; counsel about plant safety ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anticholinergic patient", [F.s("ABCDE, glucose, ECG"), F.a, F.d("Agitation/seizure?"), F.a, F.b([["Yes", F.e("IV diazepam, cool")], ["No", F.e("Observe 24–48 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it 'psychosis'", "Missed poisoning", "Check pupils, skin"],
["Haloperidol", "Worse toxicity", "Benzodiazepine"],
["Restraint without sedation", "Hyperthermia", "Sedate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Skin in anticholinergic vs sympathomimetic?", "Dry vs sweaty (STG).")}
${qa("Intern/MO", "First-line for agitation?", "IV diazepam (STG).")}
${qa("Specialist", "When avoid physostigmine?", "TCA overdose / broad QRS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 1.4.2 Anticholinergic toxidrome.</li>
<li id="ref-2">Merck Manual Professional Version. Plant poisoning. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/plant-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Acute Datura stramonium poisoning in East of Iran — a case series (PMC4075664); EMRA review of jimson weed toxicity (via search summaries).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 1.4.2", "<span class='pass'>Read directly</span>", "Toxidrome, diazepam"],
["Merck plant poisoning", "<span class='pass'>Read directly</span>", "Jimsonweed"],
["Reviews", "<span class='warn'>Search summaries</span>", "Course, physostigmine"],
["Calculator", "<span class='pass'>Tested</span>", "daturatox"]], "qc")}` }
]
});
