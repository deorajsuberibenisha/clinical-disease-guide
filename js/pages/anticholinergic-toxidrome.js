/* Anticholinergic toxidrome (antimuscarinic poisoning) — NEW (batch N-163, 22 Dec 2026). Related: datura-poisoning, poisoning-adult, poisoning-child, tricyclic-overdose, antipsychotic-overdose, stimulant-toxicity, serotonin-syndrome, neuroleptic-malignant-syndrome, polypharmacy-deprescribing. Sources (search summaries): LITFL physostigmine CCC; EMCrit IBCC anticholinergic: dilated pupils, delirium, tachycardia, dry skin (dry skin separates from sympathomimetic); retention, ileus; ECG to detect sodium-channel blockade (TCA). Calgary CPT pearls: physostigmine for haemodynamically stable antimuscarinic delirium; diagnostic value; reduces intubation; avoid in acute TCA; absolute contraindications SBP &lt; 90, ventricular dysrhythmia, HR &lt; 60; relative — asthma, obstruction, conduction delay; slow bolus, &gt; 2 mg increases bradycardia/asystole risk. ToxIC registry (815 pts) and Burns 2000: physostigmine alone associated with less intubation. CIUSSS antidote page. Dose 0.5–1 mg slow IV (children 0.02 mg/kg), mnemonic and cooling recalled, marked. Calculator: achcheck. */
registerPage({
id: "anticholinergic-toxidrome",
title: "Anticholinergic toxidrome (antimuscarinic poisoning)",
subtitle: "Many drugs and plants block acetylcholine: antihistamines, tricyclics, antipsychotics, antispasmodics, and Datura. Poisoning causes the classic picture of hot dry skin, flushing, dilated pupils, fast heart rate, urinary retention, absent bowel sounds and agitated delirium. Treat with supportive care and benzodiazepines; physostigmine helps selected patients when given with expert advice.",
age: "Adults and children", specs: ["emerg","medicine","psych"],
keywords: ["anticholinergic toxidrome","antimuscarinic poisoning","anticholinergic poisoning","mad as a hatter","dry as a bone","physostigmine","antihistamine overdose","datura","delirium dry skin","urinary retention poisoning"],
related: ["datura-poisoning","poisoning-adult","poisoning-child","tricyclic-overdose","antipsychotic-overdose","stimulant-toxicity","neuroleptic-malignant-syndrome","polypharmacy-deprescribing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dry skin, mydriasis, tachycardia, retention, ileus and delirium;${r(1,2)} benzodiazepines for agitation; physostigmine for stable antimuscarinic delirium without QRS widening.${r(2,3)}</p>
<div class="glance">
<div><h4>Hot</h4><p>Hyperthermia.</p></div>
<div><h4>Dry</h4><p>No sweat.</p></div>
<div><h4>Red</h4><p>Flushed.</p></div>
<div><h4>Blind</h4><p>Big pupils.</p></div>
<div><h4>Mad</h4><p>Delirium.</p></div>
<div><h4>Full</h4><p>Bladder.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Datura (dhatura) seed ingestion, chlorphenamine/promethazine and amitriptyline overdoses are local causes ${LB.loc()}. Physostigmine is not on the essential list — supportive care and benzodiazepines are the mainstay; seek poison advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sources: antihistamines (chlorphenamine, promethazine, diphenhydramine), TCAs, antipsychotics, antiparkinson drugs (trihexyphenidyl), antispasmodics (hyoscine, dicyclomine), Datura, Atropa ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Competitive muscarinic blockade in brain (delirium, hallucinations), heart (tachycardia), glands (dry skin/mouth), eye (mydriasis), gut and bladder (ileus, retention), skin (hyperthermia from no sweating).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Physostigmine use varies; contraindications remain debated — consult toxicology.${r(2,3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Agitated delirium, picking at air, mumbling speech, hallucinations.</li><li>Dry flushed skin, dry mouth, dilated poorly reactive pupils, tachycardia, fever, retention, absent bowel sounds; myoclonus.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sympathomimetic (sweaty), serotonin syndrome (clonus, diarrhoea, sweating), NMS (rigidity), alcohol/benzodiazepine withdrawal, encephalitis, sepsis, heat stroke.${r(1)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG (QRS &gt; 100 ms suggests TCA/sodium-channel blockade), glucose, temperature, U&amp;E, CK, paracetamol level, bladder scan.${r(1)}</li></ul>
` },

{ id: "staging", title: "Toxidrome tool", html: `
<p>Tick features: the tool scores the toxidrome and checks physostigmine safety.</p>
<div class="calc" data-calc="achcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive: quiet room, cooling, IV fluids, catheterise for retention.</li><li>Agitation: benzodiazepines titrated; avoid antipsychotics (anticholinergic) ${LB.exp()}.</li><li>Physostigmine 0.5–1 mg slow IV over 5 min, repeat after 10–15 min (max ~2 mg) in stable patients, ECG monitored, atropine at bedside ${LB.exp()}.${r(3)}</li><li>Activated charcoal if early and airway safe.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("diazepam")}, ${dr("midazolam")}; ${dr("activated_charcoal")}; ${dr("atropine")} available for physostigmine-induced bradycardia; physostigmine (plain text — antidote); ${dr("sodium_bicarbonate")} if QRS wide.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: small doses of antihistamine or Datura can cause severe toxicity.</li><li>Elderly: chronic anticholinergic burden causes delirium — deprescribe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Delirious, dry, HR 130, QRS 90, after chlorphenamine", "Benzodiazepine; physostigmine with expert advice"],["Delirium + QRS 130 after amitriptyline", "No physostigmine — bicarbonate"],["Family ate Datura seeds", "Supportive, cooling, benzodiazepines, observe all"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperthermia, rhabdomyolysis, seizures, aspiration, injuries from agitation; physostigmine — bradycardia, asystole, bronchospasm, seizures.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Delirium may last 24–72 h; psychiatric assessment for intentional ingestion; review chronic anticholinergic medicines.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Agitated, dry, dilated pupils", [F.s("ECG, temp, glucose, bladder"), F.a, F.d("QRS &gt; 100 ms?"), F.b([["Yes", F.e("Treat as TCA: bicarbonate; no physostigmine")], ["No", F.e("Benzodiazepines, cooling; physostigmine if stable and expert-guided")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Haloperidol for delirium", "Worsens anticholinergic effect", "Benzodiazepines"],["Physostigmine with wide QRS", "Asystole", "Check ECG"],["Missing urinary retention", "Agitation persists", "Bladder scan/catheter"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key sign separating anticholinergic from sympathomimetic?", "Dry skin.")}
${qa("Intern/MO", "Contraindication to physostigmine?", "QRS widening/TCA, bradycardia, hypotension.")}
${qa("Specialist", "Physostigmine adult dose?", "0.5–1 mg slow IV, repeat to ~2 mg with monitoring.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EMCrit IBCC. Anticholinergic poisoning (via search summary). <a href="https://cmefix.emcrit.org/ibcc/anticholinergic/" target="_blank" rel="noopener">EMCrit</a></li>
<li id="ref-2">LITFL. Physostigmine (via search summary). <a href="https://litfl.com/ccc/physostigmine/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-3">University of Calgary CPT pearl. Physostigmine (via search summary). <a href="https://cumming.ucalgary.ca/sites/default/files/teams/127/CPT%20Pearl%20Physostigmine.pdf" target="_blank" rel="noopener">Calgary</a></li>
<li id="ref-4">Physostigmine vs benzodiazepines (ToxIC registry) (PMC6597673) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6597673" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, physostigmine role", "<span class='warn'>Search summary</span>", "EMCrit/Calgary/LITFL"],["Doses, sources list", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "achcheck"]], "qc")}
` }
]
});
