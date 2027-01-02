/* Raised intracranial pressure in adults — NEW (batch N-290, 22 Dec 2026). Related: headinjury-adult, intracerebral-haemorrhage, sah-adult, brain-tumour-adult, brain-abscess, cerebral-venous-thrombosis, idiopathic-intracranial-hypertension, coma-adult, meningitis-adult, icp-child. Sources: no search run this batch — recalled from Brain Trauma Foundation Guidelines 4th ed (2016), Seattle International Severe TBI Consensus (SIBICC 2019), Neurocritical Care Society ENLS raised ICP protocol, CRASH trial (steroids harmful in TBI), marked. Calculator: ricpcalc. */
registerPage({
id: "raised-icp-adult",
title: "Raised intracranial pressure in adults",
subtitle: "ICP above 20–22 mmHg sustained, caused by mass lesions (tumour, haematoma, abscess), cerebral oedema (TBI, stroke, hepatic encephalopathy, hyponatraemia, hypoxic injury), hydrocephalus, venous outflow obstruction (cerebral venous sinus thrombosis) or idiopathic intracranial hypertension (recalled; Monro–Kellie doctrine; Brain Trauma Foundation 4th edition 2016). Features: Headache worse lying down or in the morning, vomiting, papilloedema, sixth nerve palsy, falling GCS; Herniation signs: unilateral fixed dilated pupil (uncal), Cushing's triad (hypertension, bradycardia, irregular respiration), extensor posturing; Management (recalled; BTF 2016, Neurocritical Care Society, Seattle consensus 2019): Tier 0: head up 30°, neck neutral (loosen ETT ties or collars), normothermia, normoglycaemia, serum sodium 140–145, treat seizures, adequate analgesia and sedation, avoid hypotension (SBP 100–110 or higher in TBI) and hypoxia (SpO2 94% or higher), PaCO2 35–40 mmHg (4.5–5.0 kPa); Osmotherapy for herniation or raised ICP: mannitol 0.25–1 g/kg IV over 15–20 min (watch osmolar gap or serum osmolality; avoid in hypotension), or hypertonic saline (3% 2–5 mL/kg, or 23.4% 30 mL via central line); Brief hyperventilation (PaCO2 30–35 mmHg) only as a bridge for impending herniation; Specific measures: dexamethasone for vasogenic oedema from tumour or abscess (NOT in TBI, per CRASH, or in stroke); neurosurgery for haematoma evacuation, EVD for hydrocephalus, decompressive craniectomy; anticoagulation for CVST; ICP monitoring for severe TBI (GCS 3–8 with abnormal CT); target CPP 60–70 mmHg; Lumbar puncture is CONTRAINDICATED with a mass lesion or signs of herniation: CT first;",
age: "Adults", specs: ["neuro","surg","emerg"],
keywords: ["raised intracranial pressure adult","ICP management tiered","Cushing triad herniation","papilloedema headache vomiting","mannitol osmotherapy","hypertonic saline ICP","head up 30 degrees","hyperventilation bridge herniation","cerebral perfusion pressure CPP","dexamethasone vasogenic oedema tumour","external ventricular drain hydrocephalus","decompressive craniectomy"],
related: ["headinjury-adult","intracerebral-haemorrhage","sah-adult","brain-tumour-adult","brain-abscess","cerebral-venous-thrombosis","idiopathic-intracranial-hypertension","coma-adult","meningitis-adult","icp-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Headache, vomiting, papilloedema and falling GCS suggest raised ICP; a blown pupil or Cushing's triad means herniation — elevate the head 30°, protect oxygenation, BP and CO2, give mannitol or hypertonic saline, hyperventilate only briefly as a bridge, get urgent CT and neurosurgery (evacuation, EVD, craniectomy), use dexamethasone only for tumour or abscess oedema, and never do an LP before imaging.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Headache, papilloedema.</p></div>
<div><h4>Herniation</h4><p>Pupil, Cushing.</p></div>
<div><h4>Tier 0</h4><p>Head up, O2, BP.</p></div>
<div><h4>Osmotic</h4><p>Mannitol/HTS.</p></div>
<div><h4>CPP</h4><p>60–70.</p></div>
<div><h4>Surgery</h4><p>EVD, evacuate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neurosurgery and ICP monitoring are available only at JDWNRH — transfer early with a doctor escort ${LB.loc()}.</p><p><b>District hospital:</b> head up 30°, protect the airway, give oxygen, keep systolic BP above 100 with 0.9% saline, check glucose, treat fits ${r(4)}. Mannitol 20% and 3% saline are listed only for regional and national referral hospitals ${r(5)}. A district may have neither: ask the pharmacy early, and do not delay transfer to look for them.</p><p><b>Regional hospital:</b> give mannitol or 3% saline if there are herniation signs, then transfer.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Neurological emergency with time-critical treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Monro–Kellie: fixed skull volume; compensation exhausted → steep ICP rise → falling CPP → ischaemia, herniation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mannitol vs hypertonic saline; CPP targets.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, vomiting, papilloedema, sixth nerve palsy, reduced GCS.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine, meningitis, metabolic encephalopathy, non-convulsive status.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT head urgently; sodium, glucose, osmolality, coagulation; CT venogram if CVST suspected.</li></ul>
` },

{ id: "staging", title: "Raised ICP action tool", html: `
<p>Enter values and signs: the tool calculates CPP and dosing.</p>
<div class="calc" data-calc="ricpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Tiered ICP control, cause-specific therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("mannitol")}; ${dr("hypertonic_saline")}; ${dr("dexamethasone")} (tumour/abscess only); ${dr("levetiracetam")}.</p>
<p>NEML 2025: mannitol 20% (350 mL) and 3% saline (100 mL) are for regional and national referral hospitals only ${r(5)}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Liver failure: hypertonic saline, sodium 145–155.</li><li>Pregnancy: consider CVST, eclampsia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blown pupil after head injury", "Mannitol/HTS, brief hyperventilation, neurosurgery"],["Tumour with oedema", "Dexamethasone, neurosurgical referral"],["Headache + papilloedema, normal CT", "CT venogram, then LP with opening pressure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Herniation, brain death, osmotherapy-induced AKI or hypernatraemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neuro-rehabilitation; visual field monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected raised ICP", [F.s("ABC, head up 30°, CT"), F.a, F.d("Herniation signs?"), F.b([["Yes", F.e("Mannitol/HTS, neurosurgery")], ["No", F.e("Tier 0, treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["LP before CT", "Herniation", "CT first"],["Prolonged hyperventilation", "Ischaemia", "Bridge only"],["Steroids in TBI", "Increased mortality", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cushing's triad?", "Hypertension, bradycardia, irregular breathing.")}
${qa("Intern/MO", "Mannitol dose?", "0.25–1 g/kg IV.")}
${qa("Specialist", "CPP target in TBI?", "60–70 mmHg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brain Trauma Foundation. Guidelines 4th edition (2016) (recalled, not searched). <a href="https://braintrauma.org/" target="_blank" rel="noopener">BTF</a></li>
<li id="ref-2">Hawryluk GWJ et al. SIBICC consensus (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31659383/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Neurocritical Care Society. ENLS ICP protocol (recalled). <a href="https://www.neurocriticalcare.org/" target="_blank" rel="noopener">NCS</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, emergency patient assessment and §1.5.1 Head injury.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ricpcalc"]], "qc")}
` }
]
});
