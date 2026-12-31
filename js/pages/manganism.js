/* Manganese toxicity (manganism) — NEW (batch N-406, 22 Dec 2026). Related: parkinsons-adult, drug-induced-parkinsonism, parenteral-nutrition, hepatic-encephalopathy, wilson-haemochromatosis, dystonia, occupational-health, substance-use-adult, lead-poisoning, thallium-poisoning. Sources (search summaries): StatPearls Manganese toxicity (NBK560903); BMC Pharmacol Toxicol 2016 (s40360-016-0099-0 — occupational, ephedrone); Neurol Int 2025 (MDPI 15/2/54 — PN, inherited disorders, reversibility with chelation); PubMed 26154659 (pallidal vs nigral, no Lewy bodies, levodopa unresponsive); PMC4613768, PMC4399965, PMC10452806. Phase description, gait, MRI pattern, liver disease, genetic forms, blood levels, PAS, iron interaction recalled, marked. Calculator: mangcalc. */
registerPage({
id: "manganism",
title: "Manganese toxicity (manganism)",
subtitle: "StatPearls NBK560903 and reviews (via search summary): exposure from air, food, water or total parenteral nutrition, or impaired excretion/transporter defects; occupational — mining, welding, battery manufacture, fungicides; ephedrone (methcathinone) made by oxidising ephedrine/pseudoephedrine with potassium permanganate causes manganism in young drug users; IV manganese bypasses gut and biliary control — accumulation in PN including children; manganism damages globus pallidus (vs substantia nigra in Parkinson disease), no Lewy bodies, poor levodopa response; may be reversible if diagnosed early and treated with chelation. Recalled: early psychiatric phase (\"manganese madness\" — irritability, hallucinations, compulsive behaviour), then parkinsonism with symmetrical rigidity, early gait and balance problems, dystonia, \"cock-walk\" gait, hypophonia, little rest tremor; MRI — bilateral symmetrical T1 hyperintensity of globus pallidus; also in chronic liver disease (acquired hepatocerebral degeneration) and SLC30A10/SLC39A14 genetic hypermanganesaemia (with polycythaemia, liver disease); blood manganese poorly reflects brain levels; treatment — remove exposure, reduce/stop Mn in PN, EDTA chelation (limited evidence), para-aminosalicylic acid in reports, iron repletion (iron deficiency increases Mn uptake), trial of levodopa.",
age: "Adults (welders, miners, drug users); children on long-term PN", specs: ["neuro","medicine"],
keywords: ["manganism","manganese toxicity","manganese poisoning","welder parkinsonism","ephedrone parkinsonism","methcathinone","cock walk gait","globus pallidus t1 hyperintensity","parenteral nutrition manganese"],
related: ["parkinsons-adult","drug-induced-parkinsonism","parenteral-nutrition","hepatic-encephalopathy","wilson-haemochromatosis","dystonia","occupational-health","substance-use-adult","lead-poisoning","thallium-poisoning"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Parkinsonism with early falls, gait disturbance and dystonia but little tremor and poor response to levodopa, especially in a welder, miner, battery worker, ephedrone user, a patient on long-term parenteral nutrition or one with cirrhosis, suggests manganese toxicity; MRI shows symmetrical bright globus pallidus on T1; remove the exposure (including manganese in PN), correct iron deficiency and consider chelation early.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Parkinsonism, dystonia.</p></div>
<div><h4>Exposure</h4><p>Welding, PN.</p></div>
<div><h4>MRI</h4><p>T1 bright pallidum.</p></div>
<div><h4>Levodopa</h4><p>Poor.</p></div>
<div><h4>Treat</h4><p>Remove source.</p></div>
<div><h4>Early</h4><p>Chelation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider manganism in miners, welders and ferro-alloy industry workers with parkinsonism; take an occupational history, refer for MRI at JDWNRH, and notify occupational health ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occupational manganism is now less common but persists in mining and ferro-alloy industries (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Manganese accumulates in basal ganglia (globus pallidus, striatum), causing oxidative injury, mitochondrial dysfunction and impaired dopamine release with relatively intact nigral neurons.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Chelation benefit is uncertain; some report reversibility only when early.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Early: irritability, mood change, hallucinations, compulsions.</li><li>Later: bradykinesia, symmetrical rigidity, dystonia, gait ("cock-walk"), falls, hypophonia.</li><li>Little resting tremor; cognitive slowing.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Parkinson disease", "Asymmetric, rest tremor, levodopa response"],["Drug-induced parkinsonism", "Antipsychotics, metoclopramide"],["Wilson disease", "Young, KF rings, low ceruloplasmin"],["Hepatic encephalopathy", "Asterixis, ammonia"],["Progressive supranuclear palsy", "Vertical gaze palsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Occupational/drug/PN history; blood (whole-blood) manganese, 24-h urine.</li><li>MRI brain (T1 pallidal hyperintensity); liver function, iron studies.</li><li>DaT scan normal in manganism (recalled).</li></ul>
` },

{ id: "staging", title: "Manganese tool", html: `
<p>Enter level and findings: the tool suggests likelihood and actions.</p>
<div class="calc" data-calc="mangcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove exposure: workplace change, stop ephedrone, reduce Mn in PN.${r(1,2)}</li><li>Correct iron deficiency.</li><li>Chelation (EDTA) or para-aminosalicylic acid in specialist centres.</li><li>Trial of levodopa; ${dr("trihexyphenidyl")} or botulinum for dystonia; physiotherapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Levodopa response usually poor; avoid dopamine antagonists.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children on long-term PN: monitor manganese and liver.</li><li>Cirrhosis: pallidal T1 signal common; treat liver disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young adult with parkinsonism and drug use", "Ask about home-made ephedrone"],["Welder with gait problems", "MRI, blood Mn, remove from exposure"],["PN patient with tremor and confusion", "Check Mn, adjust trace elements"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent parkinsonism, falls, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology follow-up; repeat MRI/Mn after exposure removal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Atypical parkinsonism", [F.s("Occupational/drug/PN/liver history"), F.a, F.d("T1 pallidal hyperintensity?"), F.b([["Yes", F.e("Manganism likely: remove source, chelation")], ["No", F.e("Other parkinsonism causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as Parkinson disease", "Ongoing exposure", "Occupational history"],["Forgetting PN trace elements", "Iatrogenic toxicity", "Review PN formula"],["Ignoring iron deficiency", "More Mn uptake", "Check iron"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Brain area mainly affected?", "Globus pallidus.")}
${qa("Intern/MO", "Typical MRI?", "Bilateral T1 pallidal hyperintensity.")}
${qa("Specialist", "Drug linked to manganism?", "Ephedrone (methcathinone) made with permanganate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Manganese toxicity (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK560903" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Manganese-induced parkinsonism and Parkinson's disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26154659/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources, ephedrone, PN, pallidal pathology, chelation", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Clinical phases, MRI, treatments", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mangcalc"]], "qc")}
` }
]
});
