/* West Nile virus infection — NEW (batch N-395, 22 Dec 2026). Related: japanese-encephalitis, viral-encephalitis, meningitis-adult, polio-afp, gbs-adult, transverse-myelitis, dengue-adult, zika, chikungunya, autoimmune-encephalitis. Sources (search summaries): PMC3992778 / Ann Indian Acad Neurol 2014 (WNV AFP in Kerala, serology vs JE); CDC EID 2003 (AFP of spinal origin, not demyelinating); PMC11123700 (1% neuroinvasive; AFP anterior horn; IgM serum + CSF); PMC10919167, PMC7231183 (IVIG case). Transmission, clinical spectrum proportions, risk factors, CSF/MRI findings, cross-reactivity, prognosis and prevention recalled, marked. Calculator: wnvcalc. */
registerPage({
id: "west-nile-virus",
title: "West Nile virus infection",
subtitle: "Reviews and case series (via search summary): neuroinvasive disease in about 1% of infected people — encephalitis, meningitis or acute flaccid paralysis (AFP); AFP is usually a poliomyelitis-like anterior horn cell syndrome (can resemble Guillain–Barré) — of spinal origin, not demyelinating, which matters to avoid wrong treatment; serum IgM plus confirmatory CSF IgM speeds diagnosis; serology must separate WNV from Japanese encephalitis in India; WNV recognised in India for decades — laboratory-confirmed AFP cases from Kerala 2014; IVIG only in single case reports. Recalled: flavivirus spread by Culex mosquitoes, birds are reservoir; also via transfusion, transplant, breastfeeding (rare); about 80% asymptomatic, about 20% West Nile fever (fever, headache, myalgia, rash, fatigue for weeks); risk of neuroinvasive disease rises with age over 60, immunosuppression, diabetes; encephalitis with tremor, parkinsonism, myoclonus; AFP asymmetric, painless or painful, without sensory loss, respiratory failure possible; CSF lymphocytic pleocytosis, high protein; MRI may show thalamus/basal ganglia or anterior horn changes; IgM cross-reacts with dengue, JE — plaque reduction neutralisation test; no specific antiviral or human vaccine; supportive care, ventilation; mortality about 10% in neuroinvasive disease; prevention mosquito protection.",
age: "All ages; severe disease mainly over 60 years and in immunosuppressed people", specs: ["id","neuro","medicine"],
keywords: ["west nile virus","west nile fever","wnv","west nile encephalitis","mosquito encephalitis","acute flaccid paralysis adult virus","flavivirus encephalitis","culex virus","west nile neuroinvasive disease"],
related: ["japanese-encephalitis","viral-encephalitis","meningitis-adult","polio-afp","gbs-adult","transverse-myelitis","dengue-adult","zika","chikungunya","autoimmune-encephalitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most West Nile virus infections (spread by Culex mosquitoes) cause no symptoms or a flu-like fever with rash, but about 1 in 100 — mainly older or immunosuppressed people — develop meningitis, encephalitis (often with tremor or jerks) or a polio-like sudden weakness of one or more limbs; send serum and CSF IgM (and test for Japanese encephalitis and dengue, which cross-react), give supportive care including breathing support, and do not treat the weakness as Guillain–Barré without checking — there is no specific antiviral.${r(1,2)}</p>
<div class="glance">
<div><h4>Spread</h4><p>Culex mosquitoes.</p></div>
<div><h4>Most</h4><p>No symptoms.</p></div>
<div><h4>1%</h4><p>Brain/spinal cord.</p></div>
<div><h4>Weakness</h4><p>Polio-like.</p></div>
<div><h4>Test</h4><p>IgM serum + CSF.</p></div>
<div><h4>Treat</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, West Nile virus has not been commonly reported, but it circulates in neighbouring India; encephalitis or acute flaccid paralysis in the southern districts in the monsoon season should have serum/CSF sent through RCDC for Japanese encephalitis and other arboviruses, and AFP in children must be reported to the polio surveillance system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found across Africa, Europe, the Middle East, Asia and the Americas; the leading mosquito-borne encephalitis in the USA (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A flavivirus maintained between birds and Culex mosquitoes; humans are dead-end hosts. After viraemia the virus can cross into the brain and spinal cord, damaging neurons in the thalamus, basal ganglia, brainstem and anterior horn cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IVIG and other immunotherapies have only case-report support; care remains supportive.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>West Nile fever: fever, headache, myalgia, rash, vomiting; fatigue lasting weeks.</li><li>Meningitis: headache, neck stiffness, photophobia.</li><li>Encephalitis: confusion, tremor, parkinsonism, myoclonus, seizures, coma.</li><li>Acute flaccid paralysis: sudden asymmetric limb weakness, reduced reflexes, no sensory loss; respiratory failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Japanese encephalitis", "Children, rice-field areas, serology/PRNT"],["Guillain–Barré syndrome", "Symmetric, ascending, sensory symptoms, high CSF protein without cells"],["Polio", "Unvaccinated child — stool samples"],["HSV encephalitis", "Temporal lobe, PCR — give aciclovir until excluded"],["Dengue with neurological features", "Thrombocytopenia, NS1"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum and CSF WNV IgM (CSF IgM confirms neuroinvasive disease); PRNT to separate from JE/dengue; PCR in immunosuppressed.</li><li>CSF: lymphocytic pleocytosis, raised protein, normal glucose.</li><li>MRI brain/spine; nerve conduction (anterior horn pattern); HSV PCR.</li></ul>
` },

{ id: "staging", title: "West Nile tool", html: `
<p>Enter age and findings: the tool classifies the syndrome and next steps.</p>
<div class="calc" data-calc="wnvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive: fluids, antipyretics (${dr("paracetamol")}), seizure control (${dr("levetiracetam")}), airway and ventilation for weakness or coma.${r(1,2)}</li><li>Give ${dr("aciclovir")} until HSV encephalitis is excluded.</li><li>Monitor vital capacity and swallowing in AFP; physiotherapy and rehabilitation.</li><li>Notify per local arbovirus surveillance; check blood/organ donation exposure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific antiviral or human vaccine; IVIG not routinely recommended.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Over 60 and immunosuppressed (transplant): high risk of severe disease and death.</li><li>Pregnancy: rare congenital infection reported.</li><li>Children: usually mild.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Older man with fever, then one weak arm", "WNV/JE AFP — CSF IgM, not GBS treatment by reflex"],["IgM positive for both JE and WNV", "PRNT at reference lab"],["AFP with falling vital capacity", "ICU, ventilation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, persistent weakness, cognitive problems, fatigue, death (about 10% of neuroinvasive cases).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Rehabilitation; neurological review for persistent weakness and cognition.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + neurological signs (monsoon)", [F.s("CSF, serum/CSF IgM (JE, WNV, dengue), HSV PCR"), F.a, F.d("Flaccid weakness?"), F.b([["Yes", F.e("AFP: monitor breathing, report AFP")], ["No", F.e("Encephalitis/meningitis: supportive care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling AFP as GBS", "Wrong treatment", "Check CSF cells, asymmetry"],["Stopping aciclovir too early", "Missed HSV", "Wait for HSV PCR"],["Ignoring cross-reactivity", "Wrong diagnosis", "PRNT confirmation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Culex mosquitoes.")}
${qa("Intern/MO", "Proportion with neuroinvasive disease?", "About 1%.")}
${qa("Specialist", "Mechanism of WNV AFP?", "Anterior horn cell (polio-like) involvement.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Acute flaccid paralysis due to West Nile virus infection in adults, Ann Indian Acad Neurol 2014 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3992778" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">West Nile virus neuroinvasive disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11123700/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["1% neuroinvasive, AFP mechanism, IgM, India", "<span class='warn'>Search summary</span>", "Reviews/case series"],["Transmission, risk groups, mortality", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wnvcalc"]], "qc")}
` }
]
});
