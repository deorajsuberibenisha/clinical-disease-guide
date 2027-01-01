/* Hutchinson–Gilford progeria syndrome — NEW (batch N-430, 22 Dec 2026). Related: short-stature, moderate-acute-malnutrition, aortic-aneurysm-dissection, cardiovascular-risk-assessment, stroke-adult, hair-loss, cutis-laxa, dental-caries, genetic-counselling, cardiomyopathy-adult. Sources (search summaries): GeneReviews Hutchinson-Gilford progeria syndrome NBK1121 (PubMed 20301300, updated 2023 — progerin mechanism, classic vs non-classic genotype ~10%, lonafarnib benefits, pulse wave velocity and wall stiffness, early diastolic dysfunction on tissue Doppler beyond age 5); plasma progerin and survival study (PMC10237348 — progerin fall within 4 months, ~2.5-year survival gain); NHS England lonafarnib evidence review (two matched cohorts, very low to low certainty, no cardiovascular outcome evidence); eLife 2023 mouse study (PubMed 36930696, PMC10023154); PMC9524302, PMC9795874. Incidence, sporadic de novo inheritance, full clinical timeline and skeletal findings, normal lipids, average age at death, drug and supportive care list, anaesthetic cautions, differential recalled, marked. Calculator: hgpscalc. */
registerPage({
id: "progeria",
title: "Hutchinson–Gilford progeria syndrome",
subtitle: "GeneReviews and studies (via search summary): caused by LMNA variants producing progerin — a truncated prelamin A that cannot be processed into mature lamin A; most have the classic genotype, while about 10% are non-classic, heterozygous for another LMNA variant in exon 11 or intron 11 that still produces progerin; GeneReviews (updated 2023) reports that lonafarnib results in an increase in life span, presumably from slowed cardiovascular disease progression, with decreased carotid-femoral pulse wave velocity and decreased arterial wall stiffness; a plasma progerin study found the magnitude of progerin decrease was positively associated with survival, levels fell within 4 months and stayed lower for up to 10 years, with an average estimated survival gain of 2.5 years; an NHS England evidence review found two matched cohort studies giving very low to low certainty evidence of a statistically significant increase in survival with lonafarnib, and no evidence on cardiovascular outcomes for oral lonafarnib versus no treatment; a 2023 mouse study reported 100% survival of treated progeria mice to the study end-point with improved arterial structure and function; diastolic dysfunction and cardiac strain are early cardiac abnormalities, usually detected beyond age five by tissue Doppler echocardiography. Recalled: about 1 in 4–8 million births; almost always a sporadic de novo change, so recurrence risk is very low; normal at birth, then from about 6–18 months — failure to thrive, loss of subcutaneous fat, scleroderma-like skin, alopecia with prominent scalp veins, small jaw and pinched nose, prominent eyes, delayed and crowded dentition, high-pitched voice, joint contractures and stiffness, hip dislocation, coxa valga, distal phalangeal resorption (acro-osteolysis), clavicular resorption, a horse-riding stance and wide-based shuffling gait; intelligence is normal; the disease is cardiovascular — progressive atherosclerosis with myocardial infarction, heart failure, stroke and transient ischaemic attacks, with death at an average age of about 14–15 years (untreated); other features — insulin resistance without typical diabetes, normal or low lipids (atherosclerosis is not lipid-driven), hearing loss, dry eyes from lagophthalmos; management — multidisciplinary; lonafarnib, low-dose aspirin, statin and often an ACE inhibitor; high-calorie feeding and nutrition support, physiotherapy and occupational therapy for contractures, dental care, hip surveillance, annual echocardiography and carotid imaging, hearing and eye care, careful anaesthesia (difficult airway, cardiac risk), avoid prolonged fasting and dehydration; differential — other progeroid syndromes (Werner syndrome — adult onset, mandibuloacral dysplasia, restrictive dermopathy, Wiedemann–Rautenstrauch), severe malnutrition, Cockayne syndrome.",
age: "Infants and children", specs: ["paeds","cardio","derm"],
keywords: ["progeria","hutchinson gilford progeria","premature ageing child","failure to thrive with aged appearance","lmna progerin","lonafarnib","bald child prominent veins","child with heart attack risk"],
related: ["short-stature","moderate-acute-malnutrition","aortic-aneurysm-dissection","cardiovascular-risk-assessment","stroke-adult","hair-loss","cutis-laxa","dental-caries","genetic-counselling","cardiomyopathy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who was normal at birth and then, from about 6 to 18 months, stops growing, loses subcutaneous fat, becomes bald with prominent scalp veins and develops joint stiffness has Hutchinson–Gilford progeria — a sporadic LMNA change producing progerin; intelligence is normal and the disease is cardiovascular, with myocardial infarction and stroke causing death at an average of 14 to 15 years untreated, so care centres on lonafarnib where available, aspirin, a statin, nutrition, physiotherapy, annual echocardiography and very careful anaesthesia.${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>6–18 months.</p></div>
<div><h4>Look</h4><p>Aged, bald.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
<div><h4>Threat</h4><p>Heart, stroke.</p></div>
<div><h4>Drug</h4><p>Lonafarnib.</p></div>
<div><h4>Risk</h4><p>Anaesthesia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lonafarnib is not available in Bhutan, so a suspected case needs referral abroad for genetic confirmation and treatment. Locally the priorities are high-calorie feeding, physiotherapy for contractures, dental and eye care, low-dose ${dr("aspirin")} and a statin under paediatric supervision, and warning any surgical or anaesthetic team about the cardiac and airway risks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare (about 1 in 4–8 million); almost always sporadic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Progerin remains farnesylated and embedded in the nuclear membrane, distorting nuclei and damaging vascular smooth muscle, so arteries stiffen and atherosclerosis advances without raised lipids.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size of the survival benefit from lonafarnib; cardiovascular outcome evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Growth failure, loss of fat, sclerodermatous skin, alopecia.</li><li>Small jaw, pinched nose, delayed crowded teeth, high voice.</li><li>Joint contractures, hip dislocation, acro-osteolysis; normal intelligence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Werner syndrome", "Onset in adolescence/adulthood, cataracts, WRN"],["Mandibuloacral dysplasia", "Similar features, different LMNA/ZMPSTE24 variants"],["Restrictive dermopathy", "Lethal in the newborn period"],["Wiedemann–Rautenstrauch", "Progeroid from birth, natal teeth"],["Severe malnutrition", "Reversible with feeding, no skeletal resorption"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LMNA sequencing.</li><li>Echocardiography with tissue Doppler, carotid-femoral pulse wave velocity, carotid imaging.</li><li>Growth charts, skeletal survey, dental, hearing and eye assessment.</li></ul>
` },

{ id: "staging", title: "Progeria tool", html: `
<p>Enter age and weight centile: the tool sets out cardiovascular and supportive priorities.</p>
<div class="calc" data-calc="hgpscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lonafarnib where available; ${dr("aspirin")} low dose and ${dr("atorvastatin")}.${r(1,2)}</li><li>High-calorie nutrition; physiotherapy and occupational therapy.</li><li>Annual echocardiography and vascular imaging; dental, hearing and eye care.</li><li>Careful anaesthesia; avoid fasting and dehydration.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lipid-lowering is used despite normal lipids, for vascular protection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Families: recurrence risk is very low (de novo), but mosaicism is possible.</li><li>Schools: normal intelligence — full education, adapted activity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Chest pain or collapse", "Treat as acute coronary event"],["Surgery needed", "Cardiac assessment, difficult airway plan, avoid long fasts"],["Stroke symptoms", "Urgent imaging, stroke pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Myocardial infarction, heart failure, stroke, fractures, joint disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly multidisciplinary review; annual cardiac imaging.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with growth failure and aged appearance", [F.s("LMNA testing; echo and vascular imaging"), F.a, F.d("Progerin-producing LMNA variant?"), F.b([["Yes", F.e("Progeria: lonafarnib, aspirin, statin, supportive care")], ["No", F.e("Other progeroid or nutritional causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming intellectual disability", "Education withheld", "Intelligence is normal"],["Reassurance from normal lipids", "Atherosclerosis still progresses", "Vascular surveillance"],["Routine anaesthesia", "Cardiac and airway disaster", "Specialist planning"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which protein?", "Progerin, from LMNA.")}
${qa("Intern/MO", "Main cause of death?", "Cardiovascular — myocardial infarction or stroke.")}
${qa("Specialist", "Which drug extends survival?", "Lonafarnib.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Hutchinson-Gilford progeria syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301300/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Plasma progerin and survival with lonafarnib (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10237348" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Progerin mechanism, lonafarnib survival data, evidence certainty", "<span class='warn'>Search summary</span>", "GeneReviews/NHS review"],["Clinical timeline, skeletal features, supportive care, anaesthesia", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hgpscalc"]], "qc")}
` }
]
});
