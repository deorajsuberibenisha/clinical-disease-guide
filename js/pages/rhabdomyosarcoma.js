/* Rhabdomyosarcoma — NEW (batch N-181, 22 Dec 2026). Related: soft-tissue-sarcoma, childhood-solid-tumours, neuroblastoma, palliative-child, cancer-survivorship, febrile-neutropenia, neurocutaneous-syndromes, undescended-testis-child. Sources (search summaries): Reviews and trial analyses (PMC8976559, PMC4096484, PMC5657295, PMC4646073, PMC6797586, PMC6933601; NCI PDQ childhood RMS): survival &lt; 20% high-risk to &gt; 90% low-risk; FOXO1 fusion status replaced histology in COG risk stratification; after metastatic status FOXO1 most important; PAX7-FOXO1 OS 82% vs PAX3-FOXO1 61%; &gt; 90% low-risk localised cured; metastatic 21% and recurrent 30% OS; backbone VAC (North America) or IVA (Europe) largely unchanged; COG D9803. Sites, botryoid, favourable sites (orbit, non-parameningeal head/neck, GU non-bladder/prostate, biliary), Li–Fraumeni/NF1/DICER1, staging (MRI, CT chest, marrow, PET), local control surgery/RT, vincristine neuropathy, maintenance vinorelbine/cyclophosphamide (EpSSG) recalled, marked. Calculator: rmscheck. */
registerPage({
id: "rhabdomyosarcoma",
title: "Rhabdomyosarcoma",
subtitle: "Rhabdomyosarcoma is the commonest soft tissue sarcoma of childhood. It arises from primitive muscle-like cells in the head and neck (orbit, parameningeal sites), genitourinary tract (bladder, prostate, paratesticular, vagina), or limbs. It presents as a painless growing mass, proptosis, nasal or ear discharge, urinary obstruction, or a grape-like vaginal mass (botryoid). FOXO1 fusion status, more than embryonal versus alveolar histology, now drives risk. Treatment is multimodal: VAC or IVA chemotherapy with surgery and/or radiotherapy. Survival is above 90% in low-risk but under 20–30% in metastatic disease.",
age: "Children (peaks under 6 and in adolescence)", specs: ["paeds","onc"],
keywords: ["rhabdomyosarcoma","RMS","embryonal rhabdomyosarcoma","alveolar rhabdomyosarcoma","FOXO1 fusion","botryoid sarcoma","orbital mass child","paratesticular mass","parameningeal","VAC chemotherapy","soft tissue sarcoma child","proptosis child"],
related: ["soft-tissue-sarcoma","childhood-solid-tumours","neuroblastoma","palliative-child","cancer-survivorship","febrile-neutropenia","neurocutaneous-syndromes","undescended-testis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">FOXO1 fusion status now drives risk (replaced histology);${r(1)} VAC/IVA backbone;${r(2)} low-risk &gt; 90% cure, metastatic ~20%.${r(1,2)}</p>
<div class="glance">
<div><h4>Sites</h4><p>Head/neck, GU, limbs.</p></div>
<div><h4>Signs</h4><p>Painless mass.</p></div>
<div><h4>Gene</h4><p>FOXO1 fusion.</p></div>
<div><h4>Image</h4><p>MRI + CT chest.</p></div>
<div><h4>Chemo</h4><p>VAC/IVA.</p></div>
<div><h4>Local</h4><p>Surgery/RT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Proptosis, persistent unilateral nasal/ear discharge with mass, or a vaginal "grape-like" mass in a child needs urgent imaging and paediatric oncology referral ${LB.loc()}. Treatment usually requires referral abroad; support completion ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~3–4% of childhood cancers; embryonal (~70%, younger, favourable) vs alveolar (adolescents, extremities, fusion-positive) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Myogenic lineage tumour; PAX3/PAX7–FOXO1 fusions in alveolar; embryonal linked to RAS pathway; syndromes (Li–Fraumeni, NF1, DICER1, Costello).${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>VAC (North America) vs IVA (Europe); maintenance strategies differ.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Orbit: proptosis; parameningeal: nasal/ear discharge, cranial nerve palsies; GU: haematuria, urinary retention, paratesticular mass, botryoid vaginal mass; limb: growing mass; metastases to lung, bone, marrow.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Neuroblastoma, Ewing sarcoma, lymphoma, orbital cellulitis, haemangioma, hernia/hydrocele (paratesticular).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI primary; CT chest; PET-CT; bone marrow aspirates; LP for parameningeal.</li><li>Biopsy: histology, FOXO1 fusion.${r(1)}</li></ul>
` },

{ id: "staging", title: "RMS risk tool", html: `
<p>Tick features: the tool gives a simplified risk group.</p>
<div class="calc" data-calc="rmscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Chemotherapy: VAC (vincristine, actinomycin D, cyclophosphamide) or IVA (ifosfamide).${r(2)}</li><li>Local control: surgery if function-preserving, otherwise RT.</li><li>Paratesticular: inguinal orchidectomy (never scrotal approach).</li><li>Metastatic/relapse: intensified regimens, trials, palliative care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cyclophosphamide")}; ${dr("ondansetron")}; vincristine, actinomycin D (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: dose reduction.</li><li>Adolescents/young adults: poorer outcomes, alveolar more common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4-year-old with rapidly progressive proptosis", "Urgent MRI orbit — RMS vs cellulitis"],["Painless scrotal mass in a boy", "Ultrasound; inguinal approach"],["Grape-like vaginal mass in infant", "Botryoid RMS — refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neuropathy, infertility, RT late effects (growth, cataract, dental), second cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging schedule; late effects clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with growing soft tissue mass", [F.s("MRI; refer before biopsy"), F.a, F.d("RMS confirmed?"), F.b([["Yes", F.e("Staging + FOXO1 → risk group → VAC/IVA + local control")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Scrotal biopsy of paratesticular mass", "Contamination", "Inguinal approach"],["Treating proptosis as cellulitis without imaging", "Delay", "MRI"],["Biopsy at non-centre", "Poor planning", "Refer first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest childhood soft tissue sarcoma?", "Rhabdomyosarcoma.")}
${qa("Intern/MO", "Botryoid RMS site?", "Vagina/bladder in infants.")}
${qa("Specialist", "Key molecular prognostic marker?", "FOXO1 fusion status.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rhabdomyosarcoma risk stratification review (PMC8976559) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8976559" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PAX-FOXO1 fusion and outcome in RMS (PMC4096484) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4096484" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NCI PDQ. Childhood rhabdomyosarcoma treatment (via search summary). <a href="https://www.cancer.gov/cancertopics/pdq/treatment/childrhabdomyosarcoma/healthprofessional/" target="_blank" rel="noopener">NCI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FOXO1, survival, VAC/IVA", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, favourable sites, local control", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rmscheck"]], "qc")}
` }
]
});
