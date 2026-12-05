/* Prion diseases — Creutzfeldt-Jakob disease (sporadic, familial, iatrogenic, variant) and related disorders — adults.
   NEW page (batch N-45, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Overview of Prion Diseases (Appleby, May 2026: progressive, fatal,
   untreatable; transmissible spongiform encephalopathies — CJD, vCJD (beef), VPSPr, GSS (inherited), fatal insomnia (sporadic/inherited),
   kuru, prion disease with diarrhoea and autonomic neuropathy; misfolded PrPSc converts normal PrPC in a chain reaction; protease
   resistant; gliosis and spongiform change; consider in all rapid neurodegeneration; sporadic commonest, ~1–2 per million per year;
   familial PRNP (chromosome 20) mutations, > 50, autosomal dominant, variable penetrance; infectious transmission rare — transplants,
   contaminated neurosurgical instruments, blood (vCJD only), cannibalism (kuru), BSE beef (vCJD); not spread by casual contact; chronic
   wasting disease of deer/elk concern; no treatment — supportive; advance directives early; hospice; genetic counselling for familial;
   prevention — do not eat infected animals; prions resist standard disinfection).
   Merck — Creutzfeldt-Jakob Disease (Appleby, May 2026, updated Sept 2026: commonest human prion disease; sCJD ~85%, usually > 40 y,
   median ~65; familial 5–15%, earlier onset, may last longer; acquired (iatrogenic, variant); vCJD from BSE beef, onset < 30 y,
   incubation ≥ 10 y, mostly UK (178 UK cases as of May 2022, 2 since 2011; 55 elsewhere as of Mar 2026), 2 transfusion cases; most
   present with memory loss and confusion; ~25% incoordination/ataxia early; startle myoclonus mid–late; vCJD starts with psychiatric
   symptoms; also hallucinations, seizures, neuropathy, movement disorders; visual disturbance common in sCJD (field defects, diplopia,
   blurring, visual agnosia); diagnosis — DWI MRI cortical ribbon and/or basal ganglia hyperintensity; CSF 14-3-3, NSE, tau raised but
   non-specific; CSF RT-QuIC sensitivity ~90%, specificity ~99%; urine test for vCJD; EEG periodic sharp wave complexes in ~65%, late and
   transient; brain biopsy only if other conditions considered; mimics — CNS vasculitis, rapid Alzheimer disease, Hashimoto encephalopathy
   (steroid responsive), intravascular lymphoma, limbic/brainstem/cerebellar encephalitis, Lewy body dementia, lithium or bismuth toxicity;
   supportive care only; death usually within 6 months (shorter in older people), vCJD ~1.5 years; universal precautions; skin exposed to
   CNS tissue — 4% sodium hydroxide 5–10 min then wash; instruments — steam autoclave 132 °C for 1 h or 1 N NaOH or 10% sodium
   hypochlorite for 1 h; formalin ineffective).
   Bhutan STG 2024: no prion/CJD section (grep 5 Dec 2026). NEML 2025: no disease-specific medicine; symptomatic drugs only. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "prion-disease",
title: "Prion Disease (Creutzfeldt-Jakob Disease)",
subtitle: "Dementia that worsens week by week, with jerks to sound, unsteadiness or odd visual symptoms — look for treatable mimics first, confirm with MRI and CSF RT-QuIC, plan comfort care early, and protect staff and instruments",
age: "Adult", specs: ["neuro", "psych", "medicine", "id"],
keywords: ["prion disease", "Creutzfeldt-Jakob disease", "CJD", "sporadic CJD", "variant CJD", "vCJD", "mad cow disease", "BSE", "iatrogenic CJD", "familial CJD", "fatal familial insomnia", "Gerstmann-Straussler-Scheinker", "kuru", "rapidly progressive dementia", "startle myoclonus", "RT-QuIC", "14-3-3 protein", "cortical ribboning", "periodic sharp wave complexes", "transmissible spongiform encephalopathy", "prion decontamination", "sodium hydroxide instruments"],
related: ["dementia-adult", "delirium-adult", "epilepsy-adult", "psychosis-adult", "meningitis-adult", "thyroid-adult", "palliative-care", "huntington-disease"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Sep 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Rapidly progressive dementia (weeks–months), especially with <b>myoclonus</b> (startle) or <b>ataxia</b>; visual disturbance; younger patient with psychiatric onset and beef exposure in at-risk countries (vCJD); family history ${r(2)}.</p></div>
<div><h4>Exclude mimics</h4><p>CNS vasculitis, autoimmune (Hashimoto) encephalopathy, encephalitis, intravascular lymphoma, rapid Alzheimer or Lewy body disease, lithium or bismuth toxicity ${r(2)}.</p></div>
<div><h4>Confirm</h4><p>DWI MRI: cortical ribbon / basal ganglia hyperintensity. CSF <b>RT-QuIC</b> (~90% sensitive, ~99% specific). EEG sharp waves in ~65%, late ${r(2)}.</p></div>
<div><h4>Care</h4><p>No cure; death usually within 6 months (vCJD ~1.5 years). Early advance directives, hospice care, family support. Prion precautions for CNS tissue and instruments ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on prion disease ${r(3)}. MRI DWI, EEG and CSF RT-QuIC require referral; RT-QuIC is done only in specialist reference laboratories abroad ${LB.exp("RT-QUIC REFERRAL LAB")}. Inform the infection-control team before any neurosurgical or eye procedure on a suspected case — standard sterilisation does not inactivate prions ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "Share / features"], [
["Sporadic CJD", "~85%; usually > 40 y (median ~65); ~1–2 per million per year " + r(1) + " " + r(2)],
["Familial CJD, GSS, fatal familial insomnia", "5–15%; PRNP mutation (chromosome 20), autosomal dominant, variable penetrance; earlier onset " + r(1) + " " + r(2)],
["Iatrogenic CJD", "Organ and tissue transplants, contaminated neurosurgical instruments " + r(1)],
["Variant CJD", "Beef from BSE cattle; onset < 30 y; incubation ≥ 10 y; mostly UK; rare transfusion cases " + r(2)],
["Kuru", "Ritual cannibalism (historical) " + r(1)]
])}
<p>Prion diseases are not spread by casual contact ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>A normal neuronal surface protein (PrP<sup>C</sup>) misfolds into a protease-resistant form (PrP<sup>Sc</sup>, the prion). PrP<sup>Sc</sup> converts more PrP<sup>C</sup> in a chain reaction, spreading through the brain and accumulating, which kills neurons and produces gliosis and the characteristic spongiform (vacuolar) change. Prions resist ordinary sterilisation, including formalin ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["CSF 14-3-3, NSE, tau", "Often raised but not specific — RT-QuIC preferred " + r(2)],
["EEG", "Positive in ~65%, often late and transient — a normal EEG does not exclude CJD " + r(2)],
["Brain biopsy", "Only if another treatable diagnosis is being considered " + r(2)],
["Blood donation deferral for vCJD", "Most countries (US, UK) have rescinded these deferrals " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Cognitive:</b> memory loss and confusion — present at onset in most, eventually in all ${r(2)}.</li>
<li><b>Cerebellar:</b> incoordination and ataxia at onset in about a quarter ${r(2)}.</li>
<li><b>Myoclonus</b> provoked by noise or touch (startle), mid–late disease ${r(2)}.</li>
<li><b>Visual:</b> field defects, double or blurred vision, visual agnosia — common in sCJD ${r(2)}.</li>
<li>Others: hallucinations, seizures, neuropathy, movement disorders ${r(2)}.</li>
<li><b>Variant CJD:</b> starts with anxiety or depression in a young adult before cognitive decline ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Mimic", "Why it matters"], [
["Hashimoto (autoimmune) encephalopathy", "High thyroid antibodies; <b>responds to glucocorticoids</b> " + r(2) + " " + P("thyroid-adult", "Thyroid")],
["Encephalitis (limbic, brainstem, cerebellar)", "Treatable — CSF, antibodies " + r(2) + " " + P("meningitis-adult", "Meningitis/encephalitis")],
["CNS vasculitis", "Treatable with immunosuppression " + r(2)],
["Intravascular lymphoma", "Rare, treatable lymphoma " + r(2)],
["Lithium or bismuth toxicity", "Drug history and levels " + r(2)],
["Rapid Alzheimer disease, Lewy body dementia", "Slower course; different MRI " + r(2) + " " + P("dementia-adult", "Dementia")],
["Delirium", "Fluctuating, an acute medical cause " + LB.exp("DELIRIUM VS RPD") + " " + P("delirium-adult", "Delirium")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>MRI brain with diffusion-weighted imaging</b> — best non-invasive test: evolving hyperintensity in the cortical ribbon and/or basal ganglia ${r(2)}.</li>
<li><b>CSF RT-QuIC</b> — sensitivity ~90%, specificity ~99%; also routine CSF to exclude infection/inflammation ${r(2)}.</li>
<li>CSF 14-3-3, neuron-specific enolase, tau — supportive only ${r(2)}.</li>
<li>EEG — periodic sharp wave complexes (~65%) ${r(2)}.</li>
<li>Urine RT-QuIC-type test can detect vCJD ${r(2)}.</li>
<li>Mimic screen: thyroid antibodies, lithium level, encephalitis studies, vasculitis work-up ${r(2)} ${LB.exp("RPD MIMIC BLOOD PANEL")}.</li>
<li>PRNP gene testing if family history ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Rapidly progressive dementia — CJD work-up helper", html: `<div class="calc" data-calc="cjdcheck"></div>` },

{ id: "manage", title: "Management", html: `
<p>There is no treatment that alters prion disease; care is supportive ${r(1)} ${r(2)}.</p>
<ul>
<li>Break the diagnosis honestly; encourage <b>advance directives</b> soon after diagnosis; hospice/palliative care ${r(1)} ${P("palliative-care", "Palliative care")}.</li>
<li>Symptom control for myoclonus, seizures, agitation, distress ${LB.exp("CJD SYMPTOM DRUGS")}.</li>
<li>Nursing care: feeding, pressure areas, falls ${LB.exp("CJD NURSING CARE")}.</li>
<li>Genetic counselling for families with a familial prion disease ${r(1)}.</li>
<li>Notify public health according to local rules ${LB.exp("CJD NOTIFICATION BHUTAN")}.</li>
</ul>
<h4>Infection control</h4>
<ul>
<li>Universal precautions; gloves; avoid mucous-membrane exposure when handling CSF, blood or tissue ${r(2)}.</li>
<li>Skin contaminated with CNS tissue: <b>4% sodium hydroxide for 5–10 minutes</b>, then wash thoroughly with water ${r(2)}.</li>
<li>Materials that touch CNS tissue: <b>steam autoclave 132 °C for 1 hour</b>, or immerse in 1 N sodium hydroxide or 10% sodium hypochlorite for 1 hour. Formalin does not work ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["No disease-modifying drug", "Supportive care only " + r(1)],
[dr("levetiracetam"), "Seizures / myoclonus — symptomatic " + LB.exp("CJD SYMPTOM DRUGS")],
[dr("morphine"), "Distress at end of life " + P("palliative-care", "Palliative care")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young adults:</b> psychiatric onset — consider vCJD with exposure history; rare sCJD ${r(2)}.</li>
<li><b>Families with PRNP mutations:</b> earlier onset, longer course; counselling ${r(2)} ${r(1)}.</li>
<li><b>Recipients of organ or tissue transplants, past neurosurgery:</b> iatrogenic risk ${r(1)}.</li>
<li><b>Health-care workers:</b> surgeons, pathologists, laboratory staff at risk from contaminated tissue ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["70-year-old: dementia over 8 weeks, jerks when the door bangs", "DWI MRI + CSF RT-QuIC; exclude encephalitis and autoimmune causes " + r(2)],
["Rapid dementia with high thyroid antibodies", "Trial of steroids — Hashimoto encephalopathy responds " + r(2)],
["Suspected CJD patient booked for brain biopsy", "Only if another treatable diagnosis is likely; prion precautions for instruments " + r(2)],
["Family asks if relatives can catch it", "Not by casual contact; genetic counselling if familial " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Relentless decline; immobility-related complications ${LB.exp("END-STAGE CJD COMPLICATIONS")}. Death typically within 6 months in sCJD (sooner in older patients); vCJD averages 1.5 years; familial forms can last longer ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Frequent palliative reviews; carer support; bereavement support ${LB.exp("CJD FAMILY SUPPORT")}.</li><li>Autopsy confirmation if family consents ${LB.exp("CJD AUTOPSY")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Dementia progressing over weeks–months", [F.s("Exclude delirium, drugs (lithium, bismuth), infection"), F.a, F.s("MRI DWI · CSF (cells, protein, RT-QuIC) · EEG · thyroid antibodies · encephalitis screen"), F.a, F.d("Cortical ribbon/basal ganglia DWI or RT-QuIC positive?"), F.a, F.b([["Yes", F.s("Probable CJD: palliative plan, advance directives, prion precautions")], ["No", F.s("Pursue mimics — treat vasculitis, autoimmune encephalitis, lymphoma")]]), F.a, F.e("Genetic counselling if familial")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling as CJD without excluding mimics", "Missed treatable disease", "Steroid-responsive and infectious causes first " + r(2)],
["Relying on 14-3-3 alone", "Not specific", "RT-QuIC + DWI MRI " + r(2)],
["Normal EEG = not CJD", "False reassurance", "EEG positive in only ~65% " + r(2)],
["Routine sterilisation of instruments", "Iatrogenic spread", "NaOH/hypochlorite or 132 °C × 1 h " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic triad suggesting CJD?", "Rapidly progressive dementia, myoclonus, ataxia.")}
${qa("Registrar", "Most accurate CSF test?", "RT-QuIC — ~90% sensitive, ~99% specific.")}
${qa("Registrar", "Typical MRI finding?", "DWI hyperintensity of cortical ribbon and/or basal ganglia.")}
${qa("Specialist", "How is vCJD different?", "Younger (< 30 y), psychiatric onset, beef (BSE) exposure, survival ~1.5 years.")}
${qa("Specialist", "Instrument decontamination?", "Steam autoclave 132 °C for 1 h, or 1 N NaOH or 10% hypochlorite for 1 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of Prion Diseases. May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/prion-diseases/overview-of-prion-diseases" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Creutzfeldt-Jakob Disease (CJD). May 2026, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no prion section.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck prion overview", "<span class='pass'>Read</span>", "May 2026"],
["Merck CJD", "<span class='pass'>Read</span>", "Sept 2026 update"],
["Bhutan STG", "<span class='pass'>Read</span>", "No section"],
["Symptom drugs, notification", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
