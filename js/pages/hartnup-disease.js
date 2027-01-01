/* Hartnup disease — NEW (batch N-439, 22 Dec 2026). Related: scurvy-pellagra, inborn-errors-metabolism, renal-fanconi-syndrome, photodermatoses, cerebral-palsy, depression-adult, devdelay-child, nephrogenic-diabetes-insipidus, intellectual-disability-adult, genetic-counselling. Sources (search summaries): MSD/Merck Manual Professional, Hartnup disease (SLC6A19 sodium-dependent neutral amino acid transporter expressed in kidney and intestinal epithelia, autosomal recessive; oral niacin or niacinamide 50–100 mg twice a day for prevention with good nutrition; oral nicotinamide 20 mg once a day for attacks; avoid sulfonamide-containing antibiotics); NORD Hartnup disease (dietary nicotinamide or niacin may prevent episodes); MedlinePlus (sun protection, high-protein diet, mental health treatment; rare reports of severe nervous system disease and death); Mount Sinai health library (good prognosis, attacks diminishing with age). The tryptophan–nicotinamide link, why most carriers are well and disease appears with marginal protein intake, the character and triggers of episodes, the specific urine amino acid pattern and its distinction from Fanconi syndrome, and the sick-day advice recalled, marked. Calculator: hartcalc. */
registerPage({
id: "hartnup-disease",
title: "Hartnup disease",
subtitle: "Reference summaries (via search summary): the disorder comes from variants in the sodium-dependent neutral amino acid transporter gene SLC6A19, which is expressed in kidney and intestinal epithelia, and is inherited as an autosomal recessive trait; symptoms are due to niacin deficiency and resemble those of pellagra, particularly the rash on parts of the body exposed to the sun, and sun exposure, fever, medications and poor nutrition can trigger them; supplementing the diet with nicotinamide or niacin may help to prevent episodes, with oral niacin or niacinamide 50 to 100 mg twice a day recommended for prevention alongside good nutrition, daily supplementation reducing both the number and severity of attacks in symptomatic patients with niacin deficiency, and oral nicotinamide 20 mg once a day listed for attacks, with dosing for attacks varying across sources; other measures are sun protection, a high-protein diet, mental health treatment when needed, and avoidance of antibiotics containing sulfonamides; prognosis is good and the frequency of attacks usually diminishes with age, although severe nervous system disease and even deaths have rarely been reported in families with this disorder. Recalled: the transporter moves neutral amino acids across the brush border of the intestine and proximal tubule, and the one that matters is tryptophan, the precursor of nicotinamide — so losing it in the urine and failing to absorb it from food produces a conditional niacin deficiency; the striking thing about the condition is that most people who carry it are entirely well, because a good protein intake supplies enough nicotinamide, and disease appears only when diet is poor or demand rises, which is why it was historically described in malnourished populations and is relevant wherever protein intake is marginal; the episodes are characteristic — a photosensitive, scaly, pigmented rash on the face, neck, backs of the hands and other sun-exposed skin, identical to pellagra, with intermittent cerebellar ataxia that comes and goes over days to weeks, and sometimes headache, emotional lability, psychosis or collapse, all provoked by febrile illness, sunlight, sulfonamides or a period of poor eating; diagnosis is straightforward and cheap — urine amino acid chromatography shows a gross neutral aminoaciduria involving alanine, serine, threonine, valine, leucine, isoleucine, phenylalanine, tyrosine, tryptophan, histidine and glutamine, while proline, hydroxyproline and arginine are normal, which distinguishes it from generalised aminoaciduria of Fanconi syndrome; treatment is nicotinamide with a high-protein diet and sun protection, ataxia and rash resolve over weeks, and families should be told to increase protein and nicotinamide during illness and to avoid sulfonamides.",
age: "Children and adults", specs: ["medicine","derm","neuro"],
keywords: ["hartnup disease","slc6a19","neutral aminoaciduria","pellagra-like rash with normal diet","intermittent ataxia with rash","tryptophan transport defect","nicotinamide treatment","photosensitive rash child"],
related: ["scurvy-pellagra","inborn-errors-metabolism","renal-fanconi-syndrome","photodermatoses","cerebral-palsy","depression-adult","devdelay-child","nephrogenic-diabetes-insipidus","intellectual-disability-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a pellagra-like photosensitive rash and episodes of unsteadiness lasting days to weeks, brought on by fever, sunlight, sulfonamides or a spell of poor eating, has Hartnup disease; urine amino acid chromatography shows gross loss of neutral amino acids with normal proline and arginine, which separates it from Fanconi syndrome, and nicotinamide with a high-protein diet and sun protection resolves both rash and ataxia.${r(1,2)}</p>
<div class="glance">
<div><h4>Lost</h4><p>Tryptophan.</p></div>
<div><h4>Rash</h4><p>Like pellagra.</p></div>
<div><h4>Walk</h4><p>Unsteady in bouts.</p></div>
<div><h4>Urine</h4><p>Neutral amino acids.</p></div>
<div><h4>Treat</h4><p>Nicotinamide.</p></div>
<div><h4>Avoid</h4><p>Sulfonamides.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where protein intake can be marginal in some households, this diagnosis matters because it is cheap to confirm and cheap to treat. A pellagra-like rash in a child who is not obviously malnourished should prompt urine amino acid chromatography through a referral laboratory. Advise more protein and nicotinamide during any febrile illness, and avoid sulfonamide antibiotics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive; most carriers remain well with good protein intake (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of neutral amino acid transport in gut and proximal tubule wastes tryptophan, the precursor of nicotinamide, producing a conditional niacin deficiency.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dose of nicotinamide during attacks.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Photosensitive scaly pigmented rash on face, neck and backs of hands.</li><li>Intermittent cerebellar ataxia over days to weeks.</li><li>Headache, emotional lability, occasionally psychosis; triggered by fever, sun, sulfonamides or poor diet.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Dietary pellagra", "Poor diet or alcohol; normal urine amino acids"],["Renal Fanconi syndrome", "Generalised aminoaciduria including proline; glycosuria and acidosis"],["Carcinoid syndrome", "Flushing and diarrhoea; raised 5-HIAA"],["Episodic ataxias", "No rash; channel gene variants"],["Photosensitive eczema", "No ataxia or aminoaciduria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine amino acid chromatography (neutral aminoaciduria with normal proline and arginine).</li><li>SLC6A19 sequencing where confirmation is needed.</li><li>Nutritional assessment; exclude other causes of pellagra.</li></ul>
` },

{ id: "staging", title: "Hartnup disease tool", html: `
<p>Enter age and note features: the tool guides testing, dosing and prevention.</p>
<div class="calc" data-calc="hartcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral niacin or nicotinamide 50–100 mg twice a day for prevention, with good nutrition.${r(1,2)}</li><li>Nicotinamide during attacks, with a high-protein diet.</li><li>Sun protection; avoid sulfonamide-containing antibiotics.</li><li>Increase protein and nicotinamide during febrile illness; psychological support if needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Nicotinamide replaces what cannot be made from tryptophan; protein intake is as important as the tablet.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: attacks are commonest and diminish with age.</li><li>Malnourished populations: disease is much likelier to become manifest.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ataxia during a febrile illness", "Treat the infection, give nicotinamide, increase protein; expect recovery over weeks"],["Rash recurring despite treatment", "Check adherence, protein intake and sun exposure"],["Needing an antibiotic", "Avoid sulfonamides; choose an alternative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent ataxia and rash, psychiatric episodes; rarely severe neurological disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly with diet review and a written sick-day plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pellagra-like rash with intermittent ataxia", [F.s("Urine amino acid chromatography"), F.a, F.d("Neutral aminoaciduria with normal proline?"), F.b([["Yes", F.e("Hartnup disease: nicotinamide, high-protein diet, sun protection")], ["No", F.e("Dietary pellagra or Fanconi syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming dietary pellagra", "Recurrences continue", "Send urine amino acids"],["Prescribing a sulfonamide", "Provokes an attack", "Choose another antibiotic"],["Stopping nicotinamide when well", "Attacks return with illness", "Continue prevention and a sick-day plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which amino acid matters most?", "Tryptophan.")}
${qa("Intern/MO", "Which test makes the diagnosis?", "Urine amino acid chromatography.")}
${qa("Specialist", "Which amino acids remain normal in the urine?", "Proline, hydroxyproline and arginine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Hartnup disease (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/inherited-disorders-of-metabolism/hartnup-disease" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">NORD. Hartnup disease (via search summary). <a href="https://rarediseases.org/rare-diseases/hartnup-disease/" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SLC6A19 genetics, nicotinamide doses, triggers, sulfonamide avoidance, prognosis", "<span class='warn'>Search summary</span>", "MSD/NORD/MedlinePlus"],["Tryptophan link, why carriers stay well, episode character, urine pattern and its distinction", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hartcalc"]], "qc")}
` }
]
});
