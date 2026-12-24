/* Subacute sclerosing panencephalitis (SSPE) — NEW (batch N-296, 22 Dec 2026). Related: measles-child, immunisation-schedule, epilepsy-child, autoimmune-encephalitis, viral-encephalitis, developmental-epileptic-encephalopathies, prion-disease, outbreak-notifiable, palliative-care, juvenile-myoclonic-epilepsy. Sources (search summaries): Clin Infect Dis 2017 / PMC3706451 / PMC2870033 SSPE epidemiology (measles before age 2 consistent risk; 1:4635 US resurgence, ~1:5560 England & Wales < 1 year, 1:1700–1:3300 < 5 years Germany; California series median age 12, latency 9.5 years); MSD Manual SSPE (EEG, CT/MRI, CSF, measles serology; anticonvulsants and supportive care only accepted treatments). Dyken staging, EEG complexes, isoprinosine/interferon and WHO vaccination recalled, marked. Calculator: sspecalc. */
registerPage({
id: "sspe",
title: "Subacute sclerosing panencephalitis (SSPE)",
subtitle: "A fatal progressive encephalitis from persistent defective measles virus infection of the brain, appearing years after measles. Measles before age 2 is the most consistent risk factor (via search summary); Risk is about 1 in 1,700 to 1 in 3,300 for infection under age 5, and about 1 in 5,560 for infection under age 1 in England and Wales; Median latency is about 9.5 years; median age at diagnosis about 12 years (range 3–35); It is NOT caused by measles vaccine. Vaccination prevents SSPE; Clinical stages (Dyken, recalled): Stage I: behavioural change, declining school performance; Stage II: myoclonic jerks (periodic, stereotyped), seizures, dementia, visual problems (chorioretinitis); Stage III: rigidity, extrapyramidal signs, unresponsiveness; Stage IV: vegetative state, autonomic failure; Diagnosis (via search summary): EEG, MRI, CSF examination and measles serology. Raised CSF measles antibody (CSF/serum antibody index) is key. EEG shows periodic high-voltage complexes (Radermecker complexes) every 4–10 seconds, synchronous with myoclonus (recalled). MRI shows periventricular and subcortical white matter changes, later atrophy. Treatment: no established therapy. Anticonvulsants and supportive care are the only accepted treatments (via search summary). Isoprinosine (inosine pranobex) with or without intraventricular interferon-alpha or ribavirin may slow progression in some patients (recalled, limited evidence). Levetiracetam or valproate for myoclonus (recalled). Palliative care and family support. Prevention: 2-dose measles vaccination with high coverage (WHO) to protect infants too young to be vaccinated.",
age: "Children and adolescents (young adults)", specs: ["paeds","neuro","id"],
keywords: ["subacute sclerosing panencephalitis SSPE","measles complication years later","measles before age 2 risk","periodic myoclonus child","Radermecker periodic complexes EEG","CSF measles antibody index","Dyken stages","declining school performance behaviour change","isoprinosine inosine pranobex","measles vaccination prevents SSPE","chorioretinitis measles","fatal progressive encephalitis child"],
related: ["measles-child","immunisation-schedule","epilepsy-child","autoimmune-encephalitis","viral-encephalitis","developmental-epileptic-encephalopathies","prion-disease","outbreak-notifiable","palliative-care","juvenile-myoclonic-epilepsy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or adolescent with declining school performance, behaviour change and then periodic myoclonic jerks, years after measles (especially before age 2), has SSPE until proven otherwise — confirm with raised CSF measles antibodies and periodic EEG complexes; there is no cure (anticonvulsants, supportive and palliative care, isoprinosine in some centres), and the only real treatment is prevention through 2-dose measles vaccination.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Measles persistence.</p></div>
<div><h4>Risk</h4><p>Measles &lt; 2 yrs.</p></div>
<div><h4>Latency</h4><p>~10 years.</p></div>
<div><h4>Sign</h4><p>Periodic myoclonus.</p></div>
<div><h4>Test</h4><p>CSF measles Ab.</p></div>
<div><h4>Prevent</h4><p>MR vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has achieved high measles–rubella coverage and was verified as having eliminated measles, but imported outbreaks remain possible — any child with progressive myoclonus and cognitive decline should be tested for SSPE, and its occurrence reported as a measles programme indicator ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Invariably progressive; vaccine-preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutated measles virus (M protein defects) spreads cell to cell in neurons without budding.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antiviral/immunomodulator benefit.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Behaviour change, myoclonus, seizures, dementia, visual loss, rigidity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Juvenile myoclonic epilepsy, autoimmune encephalitis, Wilson disease, leukodystrophies, prion disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EEG, MRI, CSF measles IgG (antibody index), serum measles IgG, fundoscopy.</li></ul>
` },

{ id: "staging", title: "SSPE assessment tool", html: `
<p>Enter history: the tool estimates likelihood and stage.</p>
<div class="calc" data-calc="sspecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, anticonvulsants, palliative care.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("valproate")}; ${dr("levetiracetam")}; isoprinosine (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: fulminant course reported.</li><li>Immunocompromised: measles inclusion body encephalitis (different).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child 9, falling grades, head drops", "EEG + CSF measles antibodies"],["Family asks about vaccine cause", "Explain vaccine prevents SSPE"],["Stage III, family distress", "Palliative care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death (usually within 1–3 years), aspiration, contractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology, palliative care, family support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cognitive decline + myoclonus", [F.s("Measles history? EEG"), F.a, F.d("Periodic complexes + CSF measles Ab?"), F.b([["Yes", F.e("SSPE — supportive/palliative")], ["No", F.e("Other encephalopathy work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled behavioural problem", "Delay", "Ask measles history"],["Blaming vaccine", "Vaccine hesitancy", "Correct information"],["Missing fundoscopy", "Missed chorioretinitis", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Biggest risk factor?", "Measles before age 2.")}
${qa("Intern/MO", "EEG finding?", "Periodic complexes.")}
${qa("Specialist", "Key CSF test?", "Measles antibody index.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SSPE epidemiology (Clin Infect Dis 2017) (via search summary). <a href="https://academic.oup.com/cid/article/65/2/226/3106013" target="_blank" rel="noopener">CID</a></li>
<li id="ref-2">MSD Manual. SSPE (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/viral-exanthems-in-infants-and-children/subacute-sclerosing-panencephalitis-sspe" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">SSPE review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3706451/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk, latency, diagnosis, treatment", "<span class='warn'>Search summary</span>", "CID, MSD"],["Stages, EEG, isoprinosine", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sspecalc"]], "qc")}
` }
]
});
