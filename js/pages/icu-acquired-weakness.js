/* ICU-acquired weakness and post-intensive care syndrome (PICS) — NEW (batch N-215, 22 Dec 2026). Related: mechanical-ventilation, sepsis-adult, icu-sedation-analgesia, delirium-adult, gbs-adult, myasthenia-adult, ptsd-adult, nerve-conduction-emg, pulmonary-rehab, nutrition-adult. Sources (search summaries): ICUAW reviews and trials (PMC10644573; PMC7056321; Crit Care 2023 s13054-023-04676-3; Vilnius thesis; Melbourne repository; Clinical review ICUAW PubMed 26242743 / Crit Care s13054-015-0993-7 / PMC4526175; medRxiv 2023 pilot RCT): MRC sum score &lt; 48 moderate, &lt; 36 severe (max 60); thesis cut-off &lt; 46; assess on awakening and at ICU discharge at minimum; prevention — aggressive sepsis treatment, early mobilisation, avoid hyperglycaemia, avoid PN in first week; early mobilisation with best practice reduces weakness; MRC higher with mobilisation while ventilated (50.0 vs 42.0); in-bed immobilisation most significant factor; recovery weeks–months, may persist 2 years; ICUAW within PICS framework. Incidence, CIP/CIM, risk factors, ABCDEF, PICS domains recalled, marked. Calculator: mrccalc. */
registerPage({
id: "icu-acquired-weakness",
title: "ICU-acquired weakness and post-intensive care syndrome (PICS)",
subtitle: "ICU-acquired weakness (ICUAW) is generalised, symmetrical, flaccid limb weakness (proximal more than distal, facial muscles spared) that develops during critical illness with no other cause. It affects about 25–50% of patients ventilated for more than a week and those with sepsis or multi-organ failure. Forms: critical illness polyneuropathy, critical illness myopathy, or both (with muscle atrophy). Risk factors: sepsis, multi-organ failure, prolonged immobilisation (the strongest modifiable factor), hyperglycaemia, corticosteroids, neuromuscular blockers and early parenteral nutrition. Diagnosis: the MRC sum score (12 muscle groups, 0–60) in a cooperative patient; < 48 is ICUAW and < 36 severe. Assess on awakening and at ICU discharge. Nerve conduction studies and EMG distinguish neuropathy from myopathy if the picture is atypical or recovery is slow. Exclude GBS, myasthenia, spinal cord lesions and electrolyte disturbance. Consequences: ventilator weaning failure, dysphagia, prolonged stay, and weakness up to 2 years or longer. Prevention: treat sepsis, early mobilisation (including while ventilated), the ABCDEF bundle (pain assessment, spontaneous awakening and breathing trials, choice of sedation, delirium management, early mobility, family engagement), avoiding hyperglycaemia, minimising deep sedation, steroids and paralysis, and avoiding early parenteral nutrition. PICS covers new or worsening physical, cognitive (memory, attention) and mental health problems (anxiety, depression, PTSD) after ICU, and PICS-F in family members. Management: rehabilitation, ICU diaries, follow-up clinics and psychological support.",
age: "Adults", specs: ["medicine","rehab","neuro"],
keywords: ["ICU acquired weakness","ICUAW","critical illness polyneuropathy","critical illness myopathy","post-intensive care syndrome","PICS","MRC sum score","ABCDEF bundle","early mobilisation ICU","weaning failure weakness","ICU survivor rehabilitation","PICS-F family"],
related: ["mechanical-ventilation","sepsis-adult","icu-sedation-analgesia","delirium-adult","gbs-adult","myasthenia-adult","ptsd-adult","nerve-conduction-emg","pulmonary-rehab","nutrition-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MRC sum score &lt; 48 = ICUAW (&lt; 36 severe); immobilisation is the key modifiable risk; mobilise early (even ventilated), treat sepsis, avoid hyperglycaemia and early PN; weakness may persist 2 years.${r(1,2)}</p>
<div class="glance">
<div><h4>Score</h4><p>MRC &lt; 48.</p></div>
<div><h4>Types</h4><p>CIP, CIM.</p></div>
<div><h4>Risk</h4><p>Sepsis, bed rest.</p></div>
<div><h4>Prevent</h4><p>ABCDEF.</p></div>
<div><h4>PICS</h4><p>Body, mind, mood.</p></div>
<div><h4>After</h4><p>Rehab, follow-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ICU survivors return to districts weak and deconditioned — involve physiotherapy early in ICU and arrange community rehabilitation and mental health follow-up ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>ICUAW is associated with higher mortality and disability ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Microvascular and inflammatory nerve injury, muscle proteolysis, channelopathy, disuse atrophy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MRC cut-off (48 vs 46).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Symmetrical flaccid weakness, reduced reflexes (CIP), failed weaning, preserved facial muscles.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GBS, myasthenia, spinal cord lesion, hypokalaemia/hypophosphataemia, botulism, stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRC sum score.${r(1)}</li><li>NCS/EMG if atypical; CK, electrolytes; MRI spine if indicated.</li></ul>
` },

{ id: "staging", title: "MRC tool", html: `
<p>Enter scores: the tool totals the MRC sum score.</p>
<div class="calc" data-calc="mrccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early mobilisation and physiotherapy.${r(2)}</li><li>ABCDEF bundle; minimise sedation.</li><li>Glycaemic control; avoid early PN.${r(2)}</li><li>ICU follow-up: physical, cognitive, psychological.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug; ${dr("paracetamol")} for pain; minimise ${dr("midazolam")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: frailty, slower recovery.</li><li>COVID/ARDS survivors: high PICS rates.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Failed weaning, MRC 30", "Rehab, tracheostomy, NCS if atypical"],["Asymmetrical weakness", "Look for other cause (stroke, cord)"],["Nightmares after discharge", "PTSD screen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Prolonged ventilation, falls, disability, depression, PTSD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ICU follow-up clinic 2–3 months; rehab.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Weak ICU patient", [F.s("MRC sum score"), F.a, F.d("&lt; 48 and symmetrical?"), F.b([["Yes", F.e("ICUAW — rehab")], ["No/atypical", F.e("NCS/EMG, imaging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Deep sedation for days", "Immobility", "Daily awakening"],["Ignoring mental health", "PICS untreated", "Screen"],["Missing GBS", "Untreated", "Check reflexes/CSF"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MRC sum score max?", "60.")}
${qa("Intern/MO", "ICUAW threshold?", "&lt; 48.")}
${qa("Specialist", "Strongest modifiable risk?", "Immobilisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ICUAW secondary analysis (PMC7056321) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7056321" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Clinical review: ICU acquired weakness (Crit Care 2015) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26242743/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRC thresholds, prevention, mobilisation data, persistence", "<span class='warn'>Search summary</span>", "Reviews"],["Incidence, CIP/CIM, ABCDEF, PICS", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mrccalc"]], "qc")}
` }
]
});
