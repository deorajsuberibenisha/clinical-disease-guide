/* Nausea and vomiting in adults — approach — NEW (batch N-138, 22 Dec 2026). Related: ge-adult, bowel-obstruction-adult, gastroparesis, hyperemesis-preg, headache-adult, vertigo-adult, dka-adult, chemo-symptoms, cyclical-vomiting, ponv. Sources (search summaries): Johns J, Lawrence K. Evaluation and treatment of nausea and vomiting in adults. Am Fam Physician 2024 (PubMed 38804756): acute without alarms → symptomatic; serotonin or dopamine antagonist if no cause; metoclopramide + aspirin for migraine; shortest duration. AAFP 2004 Practical selection of antiemetics (antihistamines/anticholinergics for vestibular; 5-HT3 for GI irritation/postoperative; QT caution). AAFP 2007 evaluation. Marked: doses (expert). Calculator: vomitwork. */
registerPage({
id: "nausea-vomiting-adult",
title: "Nausea and vomiting in adults — approach",
subtitle: "Acute vomiting without alarm features needs symptom control only; look for obstruction, raised intracranial pressure, DKA, pregnancy, MI and drug toxicity. Choose the antiemetic by the likely cause.",
age: "Adults", specs: ["medicine","gi","emerg"],
keywords: ["nausea","vomiting","antiemetic choice","persistent vomiting","chronic nausea","cannabinoid hyperemesis"],
related:["ge-adult","bowel-obstruction-adult","gastroparesis","hyperemesis-preg","headache-adult","vertigo-adult","dka-adult","chemo-symptoms","cyclical-vomiting","ponv"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute nausea and vomiting <b>without alarm features</b> is treated symptomatically without extensive tests; chronic symptoms need a wider search.${r(1)}</p>
<div class="glance">
<div><h4>Alarm</h4><p>Pain, blood, neuro.</p></div>
<div><h4>Pregnancy</h4><p>Test.</p></div>
<div><h4>Glucose</h4><p>DKA.</p></div>
<div><h4>Fluids</h4><p>Dehydration.</p></div>
<div><h4>Drug</h4><p>By cause.</p></div>
<div><h4>Short</h4><p>Shortest course.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Metoclopramide, promethazine and ondansetron are used in Bhutan hospitals; check the current NEML level before prescribing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Examples"], [["GI", "Gastroenteritis, obstruction, gastroparesis, pancreatitis, hepatitis, appendicitis"],["Neurological", "Migraine, raised ICP, vestibular disease, meningitis"],["Metabolic/endocrine", "Pregnancy, DKA, uraemia, hypercalcaemia, adrenal insufficiency"],["Drugs/toxins", "Opioids, chemotherapy, digoxin, alcohol, cannabis"],["Other", "MI (inferior), sepsis, psychiatric"]])}
<p>Typical acute causes: gastroenteritis, food-borne illness, migraine, vestibular disturbance, early pregnancy and medicines.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>The vomiting centre receives input from the gut (5-HT3), chemoreceptor trigger zone (D2), vestibular system (H1, muscarinic) and cortex — the basis for drug choice.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ondansetron is widely used for adult gastroenteritis but adult evidence is limited.${r(1)} Metoclopramide is limited to short courses because of extrapyramidal effects (regulatory advice) ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Timing (morning — pregnancy, raised ICP), relation to meals, content (bile, blood, faeculent).</li><li>Pain, distension, constipation (obstruction).</li><li>Headache, visual change, neuro signs.</li><li>Drugs, alcohol, cannabis (hot showers relieve — cannabinoid hyperemesis).</li><li>Assess dehydration; examine abdomen and hernial orifices.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Faeculent vomit, distension", "Bowel obstruction"],["Headache, papilloedema", "Raised ICP"],["Vertigo, nystagmus", "Vestibular"],["Thirst, polyuria, ketones", "DKA"],["Missed period", "Pregnancy/hyperemesis"],["Early satiety in diabetes", "Gastroparesis"],["Cyclical episodes with cannabis use", "Cannabinoid hyperemesis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test in women of reproductive age; glucose and ketones.</li><li>U&amp;E, LFT, lipase, calcium if persistent or unwell.</li><li>ECG if older/diabetic with epigastric symptoms.</li><li>Imaging only if obstruction or other surgical cause suspected.</li></ul>
` },

{ id: "staging", title: "Antiemetic selector", html: `
<p>Choose the likely cause: the tool suggests a drug class and cautions (AAFP 2004/2024; doses expert).</p>
<div class="calc" data-calc="vomitwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral rehydration if possible; IV fluids if dehydrated.</li><li>Treat the cause; stop offending drugs.</li><li>Antiemetic for the shortest time needed.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ondansetron")} (GI, postoperative, chemotherapy; QT caution); ${dr("metoclopramide")} (gastric stasis, migraine; avoid in obstruction and young adults' dystonia risk); ${dr("promethazine")} (vestibular, sedation); ${dr("haloperidol")} (drug-induced, palliative).${r(2)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: see hyperemesis-preg.</li><li>Palliative: see malignant-bowel-obstruction and chemo-symptoms.</li><li>Older adults: sedation and falls with antihistamines.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man, 25, daily vomiting, frequent hot showers, cannabis user", "Cannabinoid hyperemesis — stop cannabis"],["Woman, 70, vomiting, no flatus, old scar", "Obstruction — NG tube, surgery; no metoclopramide"],["Man, 60 diabetic, nausea and sweating", "ECG — inferior MI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, hypokalaemia, metabolic alkalosis, Mallory-Weiss tear, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Chronic symptoms (&gt; 4 weeks): endoscopy, gastric emptying, psychiatric and drug review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nausea and vomiting", [F.s("Hydration, pregnancy test, glucose"), F.a, F.d("Alarm features?"), F.b([["Yes", F.e("Investigate: obstruction, ICP, DKA, MI")], ["No", F.e("Symptomatic antiemetic, fluids")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Metoclopramide in obstruction", "Perforation risk", "Examine first"],["Missing pregnancy", "Wrong drugs", "Test"],["Long antiemetic courses", "Side effects", "Shortest time"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Acute vomiting without alarms?", "Symptomatic treatment without extensive tests.")}
${qa("Intern/MO", "Best class for vestibular vomiting?", "Antihistamine/anticholinergic.")}
${qa("Specialist", "Migraine-related nausea?", "Metoclopramide with aspirin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Johns J, Lawrence K. Evaluation and treatment of nausea and vomiting in adults. Am Fam Physician 2024 (PubMed 38804756) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2024/0500/nausea-vomiting-adults.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">Flake ZA et al. Practical selection of antiemetics. Am Fam Physician 2004;69:1169 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2004/0301/p1169.html" target="_blank" rel="noopener">aafp.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP 2024/2004", "<span class='warn'>Search summary</span>", "Approach, drug choice"],["Doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vomitwork"]], "qc")}
` }
]
});
