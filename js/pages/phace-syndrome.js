/* PHACE syndrome — NEW (batch N-439, 22 Dec 2026). Related: infantile-haemangioma, vascular-malformations, stroke-child, coarctation-of-aorta, sturge-weber-syndrome, devdelay-child, hearing-loss, glaucoma, klippel-trenaunay-syndrome, genetic-counselling. Sources (search summaries): PHACE syndrome diagnostic criteria consensus statement (PMC4995066 and PubMed 19858157 — two tiers, segmental haemangioma or one over 5 cm on face or scalp plus one major or two minor criteria, cerebrovascular, brain, cardiovascular, ocular and ventral or midline systems, possible PHACE for neck, chest or arm lesions or no cutaneous haemangioma); PHACE consensus care document (PMC6001075 — updated criteria, cervical and cerebrovascular anomalies in the majority, no predictable course, screening prompted by segmental head haemangioma, monitoring recommendations lacking evidence); PMC6599593 (propranolol in 32 infants with arterial anomalies, average 1.8 mg/kg/day for 12.3 months, neurological events, ulceration or necrosis in three); PubMed 23266923 2013 propranolol consensus conference; PMC3529954, PMC5774589 (about 20% risk with a large segmental facial haemangioma; stenoses and occlusions leading to arterial ischaemic stroke). The acronym, the imaging-before-treatment rule, the appearance and distribution of the haemangioma, the nature of the arteriopathy, the propranolol dilemma and how it is handled, and the other associations recalled, marked. Calculator: phacecalc. */
registerPage({
id: "phace-syndrome",
title: "PHACE syndrome",
subtitle: "Consensus documents and cohort studies (via search summary): a multidisciplinary group set up two tiers, PHACE syndrome and possible PHACE, with definite disease requiring a characteristic segmental haemangioma or one larger than 5 cm on the face or scalp plus one major criterion or two minor criteria, across cerebrovascular, structural brain, cardiovascular, ocular and ventral or midline systems, while cases with a haemangioma on the neck, chest or arm only, or with no cutaneous haemangioma, may still qualify as possible PHACE; a later consensus care document reviews the literature, details emerging comorbidities and updates the pre-existing diagnostic criteria, and notes that cervical and cerebrovascular anomalies are found in the majority of affected individuals but do not have a predictable course for treatment, with screening prompted by a segmental infantile haemangioma of the head; cerebral vessels can develop stenoses and occlusions that may lead to acute arterial ischaemic stroke, and with a large segmental facial haemangioma there is roughly a 20% risk of the syndrome; in a retrospective review of 32 infants with definite disease and arterial anomalies the average propranolol dose was 1.8 mg/kg/day divided twice or three times daily for an average of 12.3 months, some patients had neurological events during treatment and three had worsening haemangioma ulceration or tissue necrosis; a 2013 consensus conference on propranolol for infantile haemangioma included recommendations for this syndrome that its authors described as conservative and expected to be revised; consensus documents say screening and monitoring recommendations lack evidence-based data. Recalled: the acronym stands for posterior fossa malformations, haemangioma, arterial anomalies, cardiac anomalies and coarctation of the aorta, and eye abnormalities, with S added for sternal clefting or supraumbilical raphe; the practical message is that a large segmental facial haemangioma is not a cosmetic problem but a marker of possible arterial and cardiac disease, so every infant with one needs an MRI and MRA of the head and neck, an echocardiogram including the arch, and an eye examination before treatment is started, not after; the haemangioma is typically plaque-like and segmental rather than a discrete lump, most often over the frontotemporal or mandibular segments, and is far commoner in girls; arterial anomalies include dysplasia, hypoplasia, aberrant course and persistent embryonic vessels, and progressive stenosis can produce moyamoya-like disease and stroke in infancy or later; the dilemma with propranolol is real — it is the best treatment for the haemangioma but lowers blood pressure and may reduce perfusion across a stenosis, so in severe arteriopathy it is started at a low dose, increased slowly, given in divided doses and with neurological monitoring, sometimes with aspirin, after discussion with neurology; other associations include hypothyroidism, hearing loss, headache, developmental and speech delay, and dental and airway haemangiomas causing stridor.",
age: "Newborns and infants", specs: ["derm","paeds","neuro"],
keywords: ["phace syndrome","segmental facial haemangioma","posterior fossa malformation haemangioma","arterial anomalies coarctation","plaque haemangioma infant","propranolol in arteriopathy","stroke in infancy haemangioma","sternal cleft supraumbilical raphe"],
related: ["infantile-haemangioma","vascular-malformations","stroke-child","coarctation-of-aorta","sturge-weber-syndrome","devdelay-child","hearing-loss","glaucoma","klippel-trenaunay-syndrome","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A large plaque-like segmental haemangioma over an infant's face or scalp carries roughly a 20% risk of PHACE syndrome, so it is a reason for MRI and MRA of the head and neck, an echocardiogram including the arch, and an eye examination before any treatment; cervical and cerebral arterial anomalies are present in the majority, stenoses can cause infant stroke, and propranolol — the best drug for the haemangioma — must be introduced cautiously when severe arteriopathy is present.${r(1,2)}</p>
<div class="glance">
<div><h4>Mark</h4><p>Segmental plaque.</p></div>
<div><h4>Risk</h4><p>About 20%.</p></div>
<div><h4>Image</h4><p>Before treating.</p></div>
<div><h4>Vessels</h4><p>Usually abnormal.</p></div>
<div><h4>Heart</h4><p>Check the arch.</p></div>
<div><h4>Drug</h4><p>Go slow.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a segmental facial haemangioma should prompt referral before ${dr("propranolol")} is started, not after — an echocardiogram is widely available and will pick up coarctation, and MRI with angiography needs referral. If imaging is not possible, start at a low dose in divided doses, increase slowly, and monitor for neurological symptoms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Roughly 20% of large segmental facial haemangiomas; far commoner in girls (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A developmental field defect affecting structures derived from the same embryonic segments, giving haemangioma with vascular, cardiac, brain and eye anomalies.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening and monitoring schedules lack evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Segmental plaque-like haemangioma of face or scalp, often frontotemporal or mandibular.</li><li>Cervical and cerebral arterial anomalies; posterior fossa malformations.</li><li>Coarctation and other cardiac anomalies; eye abnormalities; sternal cleft or supraumbilical raphe.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Ordinary infantile haemangioma", "Discrete, not segmental; no associated anomalies"],["Sturge–Weber syndrome", "Capillary malformation, not haemangioma; leptomeningeal involvement"],["LUMBAR syndrome", "Lower body segmental haemangioma with spinal and urogenital anomalies"],["Kasabach–Merritt phenomenon", "Thrombocytopenia with a vascular tumour"],["Congenital haemangioma", "Fully formed at birth; does not proliferate"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI and MRA of head and neck.</li><li>Echocardiogram including the aortic arch.</li><li>Ophthalmology assessment; thyroid function; hearing; airway assessment if stridor.</li></ul>
` },

{ id: "staging", title: "PHACE syndrome tool", html: `
<p>Enter lesion size and note features: the tool applies the criteria and guides treatment.</p>
<div class="calc" data-calc="phacecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complete imaging and cardiac and eye assessment before starting treatment.${r(1,2)}</li><li>${dr("propranolol")} around 1.8 mg/kg/day in divided doses for about a year in reported series.</li><li>With severe arteriopathy, start low, increase slowly, monitor neurologically, consider aspirin after neurology discussion.</li><li>Watch for ulceration and necrosis; screen for hypothyroidism, hearing loss and developmental delay.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Propranolol lowers perfusion pressure, which matters across an arterial stenosis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Possible PHACE: neck, chest or arm lesions, or no cutaneous haemangioma.</li><li>Children with arteriopathy: lifelong stroke awareness.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Severe arteriopathy needing treatment", "Low slow propranolol with neurological monitoring and specialist input"],["Ulcerating haemangioma", "Wound care; reassess the drug, as necrosis has been reported on treatment"],["Stridor", "Airway haemangioma — urgent ENT assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arterial ischaemic stroke, heart failure from coarctation, visual loss, ulceration, developmental delay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly during the proliferative phase, then 3–6-monthly with neurological, cardiac and eye review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with a large segmental facial haemangioma", [F.s("MRI/MRA head and neck; echocardiogram with arch; eye examination"), F.a, F.d("Major or two minor criteria met?"), F.b([["Yes", F.e("PHACE syndrome: cautious propranolol with monitoring; multidisciplinary care")], ["No", F.e("Treat as infantile haemangioma; keep reviewing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting propranolol before imaging", "Perfusion failure across a stenosis", "Image first"],["Calling it cosmetic", "Cardiac and vascular disease missed", "Segmental means screen"],["Forgetting the arch", "Coarctation missed", "Echo must include the arch"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does the acronym cover?", "Posterior fossa, haemangioma, arterial, cardiac and eye anomalies, with sternal clefting.")}
${qa("Intern/MO", "What is the risk with a large segmental facial haemangioma?", "About 20%.")}
${qa("Specialist", "Why is propranolol risky here?", "It lowers perfusion pressure across arterial stenoses.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PHACE syndrome consensus care document (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6001075" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Propranolol in PHACE syndrome with arterial anomalies (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/6599593/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic tiers and criteria, risk figure, propranolol dose and adverse events", "<span class='warn'>Search summary</span>", "Consensus/cohort"],["Acronym, imaging-before-treatment rule, arteriopathy detail, other associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phacecalc"]], "qc")}
` }
]
});
