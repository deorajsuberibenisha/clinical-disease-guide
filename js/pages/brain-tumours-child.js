/* Brain tumours in children — NEW (batch N-195, 22 Dec 2026). Related: headache-child, hydrocephalus-child, childhood-solid-tumours, brain-tumour-adult, epilepsy-child, neurocutaneous-syndromes, retinoblastoma, diabetes-insipidus, cancer-survivorship, palliative-child. Sources (search summaries): HeadSmart / RCPCH-endorsed "Diagnosis of brain tumours in children" guideline (headsmart.org.uk clinical guideline; HeadSmart symptoms card; Humber leaflet; DFTB HeadSmart; Red Whale pearls; ADC 2012 abstract; UCL Accelerating diagnosis HeadSmart UK population data; BJGP): low-grade central tumours longest delays; one symptom at onset vs six at diagnosis; predictive red flags — abnormal movements, visual symptoms, vomiting, headache, seizures; symptoms fluctuate, resolution then recurrence and a normal neuro exam do not exclude tumour; new persistent headache — high risk same-day referral, lower risk specialist assessment within 2 weeks; risk factors — personal/family history of brain tumour, leukaemia, sarcoma, early breast cancer, prior cranial radiation, neurocutaneous syndromes (TSC); MRI (or contrast CT) imaging of choice. NICE NG12 adult-oriented. Tumour types/frequencies, WHO 2021 molecular classification (medulloblastoma WNT/SHH/group 3/4), posterior fossa location, dexamethasone, EVD/VP shunt/ETV, maximal safe resection, craniospinal RT ≥ 3–4 years, late effects (endocrine, neurocognitive), DIPG palliative RT recalled, marked. Calculator: cnschildcheck. */
registerPage({
id: "brain-tumours-child",
title: "Brain tumours in children",
subtitle: "CNS tumours are the commonest solid tumours of childhood and the leading cause of childhood cancer death. Main types are low-grade glioma (pilocytic astrocytoma), medulloblastoma, ependymoma, high-grade glioma including diffuse midline glioma (DIPG), craniopharyngioma and germ cell tumours. Diagnosis is often delayed because symptoms are non-specific and fluctuate. The HeadSmart/RCPCH guideline lists red flags: persistent or early-morning headache with vomiting, abnormal eye movements or visual loss, papilloedema, abnormal gait or coordination, head tilt, growth or puberty disturbance, polyuria (diabetes insipidus), behavioural change, seizures, increasing head circumference, and developmental regression. A normal examination does not exclude a tumour. Image urgently (MRI preferred). Manage raised ICP (dexamethasone, CSF diversion) and refer to a paediatric neuro-oncology MDT for surgery, radiotherapy (avoid in young children where possible) and chemotherapy, using molecular WHO 2021 classification.",
age: "0–18 years (peaks < 10)", specs: ["paeds","neuro","onc","surg"],
keywords: ["brain tumour child","paediatric CNS tumour","medulloblastoma","pilocytic astrocytoma","low-grade glioma","ependymoma","DIPG diffuse midline glioma","craniopharyngioma","HeadSmart","morning headache vomiting child","papilloedema child","raised intracranial pressure child"],
related: ["headache-child","hydrocephalus-child","childhood-solid-tumours","brain-tumour-adult","epilepsy-child","neurocutaneous-syndromes","retinoblastoma","diabetes-insipidus","cancer-survivorship","palliative-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Symptoms fluctuate — recovery or a normal exam does not exclude a tumour;${r(1)} red flags: abnormal movements, visual symptoms, vomiting, headache, seizures;${r(2)} MRI is the imaging of choice.${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>LGG, medullo.</p></div>
<div><h4>Head</h4><p>Morning headache.</p></div>
<div><h4>Eyes</h4><p>Squint, papilloedema.</p></div>
<div><h4>Gait</h4><p>Ataxia.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>ICP</h4><p>Dexamethasone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any child with persistent morning headache and vomiting, new squint, ataxia or head tilt should have fundoscopy and CT/MRI at JDWNRH without delay ${LB.loc()}. Paediatric neuro-oncology surgery and radiotherapy require referral abroad — start dexamethasone for raised ICP and arrange early transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~25% of childhood cancers; 5-year survival ~75% overall but very poor in DIPG ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embryonal and glial tumours with distinct molecular drivers (BRAF in pilocytic astrocytoma, H3K27M in DMG, WNT/SHH in medulloblastoma); ~2/3 infratentorial in children 1–10 years.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Referral time frames across guidelines; molecular risk-adapted therapy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Raised ICP (morning headache, vomiting, lethargy), cerebellar signs, cranial nerve palsies, visual loss, head tilt, endocrine (growth failure, DI, precocious puberty), seizures, behavioural change; infants — macrocephaly, regression, bulging fontanelle.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine, idiopathic intracranial hypertension, hydrocephalus from other causes, CNS infection/abscess, demyelination, vascular malformation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full neuro exam, fundoscopy, visual acuity/fields, growth and puberty.</li><li>MRI brain (± spine for medulloblastoma/ependymoma/germ cell).${r(1)}</li><li>Tumour markers (AFP, β-hCG) for germ cell tumours; endocrine tests.</li></ul>
` },

{ id: "staging", title: "Paediatric brain tumour tool", html: `
<p>Tick features: the tool applies HeadSmart-style red flags.</p>
<div class="calc" data-calc="cnschildcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Raised ICP: dexamethasone, urgent neurosurgery (ETV/EVD/shunt).</li><li>Maximal safe resection; histology and molecular classification.</li><li>Radiotherapy (craniospinal for medulloblastoma; avoid/defer in young children).</li><li>Chemotherapy per protocol; targeted therapy (BRAF/MEK inhibitors in LGG).</li><li>Endocrine, neurocognitive and psychosocial late-effects care; palliative care for DIPG.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; ${dr("levetiracetam")}; ${dr("desmopressin")}; ${dr("omeprazole")}; chemotherapy per protocol (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>NF1: optic pathway gliomas — yearly vision checks.</li><li>Infants: radiotherapy-sparing protocols.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6-year-old, morning vomiting + ataxia", "Urgent MRI: posterior fossa tumour likely"],["Headache resolved, then returned", "Does not exclude tumour — review red flags"],["Polyuria + short stature + visual loss", "Craniopharyngioma/germinoma — MRI, endocrine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hydrocephalus, herniation, posterior fossa syndrome, endocrinopathies, neurocognitive deficits, second malignancies.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong late-effects clinic; surveillance MRI per protocol.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with headache/neuro symptoms", [F.s("Red flags? fundoscopy, eyes, gait"), F.a, F.d("High risk?"), F.b([["Yes", F.e("Same-day imaging/referral")], ["Lower", F.e("Specialist review within 2 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling vomiting as gastroenteritis repeatedly", "Delay", "Think ICP"],["No fundoscopy", "Missed papilloedema", "Always examine"],["Reassured by normal exam", "Delay", "Red-flag review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest childhood solid tumour group?", "CNS tumours.")}
${qa("Intern/MO", "Imaging of choice?", "MRI.")}
${qa("Specialist", "Commonest malignant paediatric brain tumour?", "Medulloblastoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HeadSmart / RCPCH clinical guideline: diagnosis of brain tumours in children (via search summary). <a href="https://www.headsmart.org.uk/clinical/clinical-guideline/" target="_blank" rel="noopener">HeadSmart</a></li>
<li id="ref-2">Don't Forget the Bubbles: HeadSmart (via search summary). <a href="https://dontforgetthebubbles.com/headsmart/" target="_blank" rel="noopener">DFTB</a></li>
<li id="ref-3">Accelerating diagnosis for childhood brain tumours: HeadSmart UK data (via search summary). <a href="https://discovery.ucl.ac.uk/10103757/1/Accelerating%20diagnosis%20for%20childhood%20brain%20tumours-%20an%20analysis%20of%20the%20HeadSmart%20UK%20population%20data%20%28Accepted%20Version%29.pdf" target="_blank" rel="noopener">UCL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red flags, fluctuation, referral times, MRI", "<span class='warn'>Search summary</span>", "HeadSmart/RCPCH"],["Tumour types, therapies, WHO 2021", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cnschildcheck"]], "qc")}
` }
]
});
