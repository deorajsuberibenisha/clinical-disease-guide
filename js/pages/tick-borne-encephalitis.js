/* Tick-borne encephalitis — NEW (batch N-396, 22 Dec 2026). Related: lyme-disease, viral-encephalitis, japanese-encephalitis, meningitis-adult, west-nile-virus, travel-medicine, autoimmune-encephalitis, transverse-myelitis, polio-afp, fever-returned-traveller. Sources (search summaries): ECDC Factsheet about tick-borne encephalitis (biphasic illness, first-phase symptoms, case definition, vaccine availability); PMC9225760, PMC8070281, PMC5894064 reviews (European biphasic, Far Eastern monophasic with mortality up to 35%, early seronegativity, PCR, CSF pleocytosis not mandatory, antibody index). Vector species, geography, milk transmission, incubation, second-phase features, vaccine schedule, prevention and differentials recalled, marked. Calculator: tbecalc. */
registerPage({
id: "tick-borne-encephalitis",
title: "Tick-borne encephalitis",
subtitle: "ECDC factsheet and reviews (via search summary): most often biphasic — first phase fever, fatigue, headache, myalgia, nausea; European subtype biphasic with second phase of meningitis, meningoencephalitis or meningoencephalomyelitis; Far Eastern subtype more severe — monophasic, mortality up to 35%, more sequelae; diagnosis — specific IgM in CSF (intrathecal) and/or serum by ELISA, seroconversion or fourfold rise, or viral RNA; most patients seronegative in the first phase; PCR useful early; CSF pleocytosis not mandatory; CSF–serum antibody index; vaccine available in endemic areas. Recalled: flavivirus spread by Ixodes ticks (I. ricinus in Europe, I. persulcatus in Siberia/Far East), also raw milk from infected goats/sheep/cows; endemic central/eastern/northern Europe, Russia, China, Japan, Mongolia; incubation about 7–14 days; first phase lasts about 5 days, symptom-free interval about a week; second phase — high fever, meningism, ataxia, tremor, altered consciousness, flaccid paralysis of shoulder girdle/neck (myelitis), cranial nerve palsies; older age worse; no antiviral — supportive care; inactivated vaccine — 3-dose primary course with boosters; prevention — repellents, clothing, tick checks, remove ticks promptly, avoid unpasteurised milk; vaccination cross-reactivity complicates serology; differentials — Lyme neuroborreliosis (same ticks), other viral encephalitis.",
age: "All ages; severe disease more common in adults over 50", specs: ["id","neuro","ph"],
keywords: ["tick-borne encephalitis","tbe","tick bite encephalitis","ixodes virus","tick borne meningitis","biphasic fever encephalitis","tbe vaccine","raw milk encephalitis","russian spring summer encephalitis","far eastern encephalitis"],
related: ["lyme-disease","viral-encephalitis","japanese-encephalitis","meningitis-adult","west-nile-virus","travel-medicine","autoimmune-encephalitis","transverse-myelitis","polio-afp","fever-returned-traveller"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A flu-like illness 1–2 weeks after a tick bite (or drinking raw goat's milk) in forested parts of Europe, Russia, northern China or Japan, which settles and then returns after a week with high fever, headache, neck stiffness, confusion, tremor or arm/shoulder weakness, is typical of tick-borne encephalitis; confirm with IgM in serum and CSF (often negative in the first phase), give supportive care (no antiviral exists), test for Lyme disease from the same tick, and recommend vaccination for people living in or travelling to endemic forest areas.${r(1,2)}</p>
<div class="glance">
<div><h4>Vector</h4><p>Ixodes ticks.</p></div>
<div><h4>Also</h4><p>Raw milk.</p></div>
<div><h4>Course</h4><p>Two phases.</p></div>
<div><h4>Test</h4><p>IgM serum + CSF.</p></div>
<div><h4>Treat</h4><p>Supportive.</p></div>
<div><h4>Prevent</h4><p>Vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tick-borne encephalitis is not known to be endemic in Bhutan; consider it in people returning from forest areas of Europe, Russia, Mongolia or north-east China with encephalitis after a tick bite; Bhutanese students and workers going to endemic areas can get advice on vaccination through travel clinics; report suspected cases to RCDC ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Several thousand cases a year in Europe and many more in Russia and Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A flavivirus (European, Siberian and Far Eastern subtypes) replicates at the bite site and lymph nodes (first viraemic phase), then may invade the brain, brainstem and spinal cord anterior horns (second phase).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Course and severity vary by subtype: European usually biphasic and milder, Far Eastern often monophasic and severe.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>First phase: fever, fatigue, headache, myalgia, nausea for a few days.</li><li>Symptom-free interval (about a week).</li><li>Second phase: meningitis, meningoencephalitis (confusion, tremor, ataxia, seizures), myelitis (flaccid weakness of neck, shoulders, arms), cranial nerve palsies, respiratory failure.</li><li>Many recover; some have lasting fatigue, memory problems or weakness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Lyme neuroborreliosis", "Erythema migrans, facial palsy, radicular pain — Borrelia serology"],["Other viral encephalitis (HSV)", "Temporal lobe signs — aciclovir until PCR negative"],["Japanese encephalitis", "Asian rice-farming areas, mosquito"],["Bacterial meningitis", "Neutrophilic CSF, low glucose"],["Guillain–Barré syndrome", "Ascending, sensory, CSF without cells"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum and CSF TBE IgM/IgG (ELISA); paired sera; CSF–serum antibody index; RT-PCR in early phase.</li><li>Ask about vaccination (cross-reacting antibodies) and other flavivirus vaccines.</li><li>CSF: lymphocytic pleocytosis (not always); MRI (thalamus, cerebellum, cord); HSV and Borrelia testing.</li></ul>
` },

{ id: "staging", title: "TBE tool", html: `
<p>Enter details: the tool suggests tests and supportive steps.</p>
<div class="calc" data-calc="tbecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive care: analgesia, antipyretics, fluids, seizure control (${dr("levetiracetam")}), ICU for coma or respiratory failure.${r(1,2)}</li><li>${dr("aciclovir")} until HSV excluded; ${dr("doxycycline")} or ${dr("ceftriaxone")} if Lyme disease possible.</li><li>Rehabilitation for weakness and cognitive problems.</li><li>Prevention: vaccination (primary course of 3 doses, then boosters) for exposed groups; repellents, long clothing, daily tick checks, prompt tick removal; avoid raw milk.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific antiviral; steroids not routinely recommended.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: more severe disease and sequelae.</li><li>Children: usually milder but can have lasting cognitive effects.</li><li>Travellers: vaccinate if prolonged outdoor exposure in endemic forests.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Encephalitis 2 weeks after hiking in Austria", "TBE serology, HSV PCR, Borrelia tests"],["Vaccinated patient with positive IgG", "Rely on IgM, antibody index, rising titres"],["Shoulder weakness after febrile illness", "TBE myelitis — MRI, rehabilitation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent paralysis, cognitive impairment, fatigue, epilepsy, death (higher with Far Eastern subtype).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological follow-up for sequelae; rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Encephalitis after tick bite (endemic area)", [F.s("Serum/CSF IgM, PCR, HSV, Borrelia"), F.a, F.d("Lyme possible?"), F.b([["Yes", F.e("Add doxycycline/ceftriaxone + supportive care")], ["No", F.e("Supportive care, rehabilitation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing only in first phase", "Seronegative", "Repeat serology/CSF in second phase"],["Forgetting Lyme from same tick", "Missed treatable infection", "Borrelia tests"],["Not asking about vaccination", "Misread serology", "Vaccine history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Ixodes ticks.")}
${qa("Intern/MO", "Typical course?", "Biphasic: flu-like illness, interval, then neurological phase.")}
${qa("Specialist", "Most severe subtype?", "Far Eastern subtype.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ECDC. Factsheet about tick-borne encephalitis (via search summary). <a href="https://www.ecdc.europa.eu/en/tick-borne-encephalitis/facts/factsheet" target="_blank" rel="noopener">ECDC</a></li>
<li id="ref-2">Tick-borne encephalitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9225760" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biphasic course, subtypes, diagnosis, vaccine availability", "<span class='warn'>Search summary</span>", "ECDC/reviews"],["Vector, geography, management, prevention details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbecalc"]], "qc")}
` }
]
});
