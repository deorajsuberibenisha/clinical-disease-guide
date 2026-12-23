/* Volatile substance misuse (inhalants, solvents, glue sniffing) — NEW (batch N-260, 22 Dec 2026). Related: substance-use-adult, adolescent-health, cannabis-use, renal-tubular-acidosis, vitamin-b12-deficiency, neuropathy-adult, toxic-alcohol-poisoning, child-abuse, suicide-self-harm, lead-poisoning. Sources: no search run for this topic this batch — content recalled from NICE NG64 drug misuse prevention, UNODC guidance on inhalant use among street children, Advisory Council on the Misuse of Drugs nitrous oxide review (2023), and toxicology references (Goldfrank's; toluene dRTA, sudden sniffing death), marked. Calculator: inhalantcalc. */
registerPage({
id: "volatile-substance-misuse",
title: "Volatile substance misuse (inhalants, solvents, glue sniffing)",
subtitle: "Inhaling glue, petrol, lighter gas (butane), aerosols, correction fluid, paint thinners or nitrous oxide. Mostly adolescents (peak age 12–16), street children and marginalised groups. Cheap and easy to get. Methods: sniffing from a container, \"bagging\" (from a bag), \"huffing\" (soaked rag), or spraying directly into the mouth (butane: most dangerous). Acute effects: rapid intoxication like alcohol (euphoria, slurred speech, ataxia, hallucinations), then drowsiness. Danger signs: \"Sudden sniffing death\": catecholamine-sensitised myocardium causes VF, often after exertion or fright. Avoid chasing or startling an intoxicated person; Asphyxia (plastic bag), aspiration, laryngeal cold injury (aerosols), burns (flammable), trauma; Clues: perioral rash (\"glue sniffer's rash\"), chemical smell, paint stains, intoxication without alcohol smell; Chronic harms: Toluene: cerebellar ataxia, cognitive decline, leukoencephalopathy, distal renal tubular acidosis with hypokalaemia (weakness); n-hexane (glues): peripheral neuropathy; Nitrous oxide: B12 inactivation, causing subacute combined degeneration and neuropathy (rising with \"whippets\" or \"balloons\"; check B12, homocysteine, MMA); Leaded petrol: lead toxicity; Benzene: bone marrow suppression; Liver and kidney injury; depression; Management: Acute: calm environment, ABCs, ECG monitoring, potassium and acid-base check, avoid adrenaline or sympathomimetics if possible (arrhythmia); treat VF per ALS (beta-blockers may help refractory VF); Nitrous oxide myelopathy: IM hydroxocobalamin urgently; Ongoing: psychosocial assessment (HEADSSS), family involvement, safeguarding, school support, motivational interviewing, CBT; treat comorbidity; harm-reduction messages (never alone, no bags, no butane to the mouth, no running);",
age: "Adolescents and young adults mainly", specs: ["psych","paeds","emerg"],
keywords: ["volatile substance misuse","inhalant abuse","glue sniffing","solvent abuse","butane inhalation","sudden sniffing death","toluene renal tubular acidosis","n-hexane neuropathy","nitrous oxide B12 myelopathy","huffing bagging","street children inhalants","subacute combined degeneration nitrous"],
related: ["substance-use-adult","adolescent-health","cannabis-use","renal-tubular-acidosis","vitamin-b12-deficiency","neuropathy-adult","toxic-alcohol-poisoning","child-abuse","suicide-self-harm","lead-poisoning"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Teen intoxicated with no alcohol smell, perioral rash, solvent odour → think inhalants; keep calm and don't chase (sudden sniffing death from VF); monitor ECG, check potassium and acid-base (toluene dRTA); nitrous oxide users with numb legs need B12 checks and IM hydroxocobalamin; follow with psychosocial and safeguarding support.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>12–16 years.</p></div>
<div><h4>Danger</h4><p>VF on fright.</p></div>
<div><h4>Toluene</h4><p>dRTA, low K.</p></div>
<div><h4>N₂O</h4><p>B12 myelopathy.</p></div>
<div><h4>Glue</h4><p>Neuropathy.</p></div>
<div><h4>Long-term</h4><p>Psychosocial.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Inhalant use (glue, correction fluid, petrol) is reported among Bhutanese school-age youth and is often the first substance used; school health programmes, counsellors and the Bhutan Narcotics Control Authority support early intervention ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cheap, hidden, potentially fatal from first use ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lipophilic CNS depressants; myocardial sensitisation to catecholamines; toxic metabolites.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of refractory VF (beta-blockers).${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Intoxication, rash, smell, ataxia, weakness, neuropathy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alcohol, hypoglycaemia, head injury, other drugs, CO poisoning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, U&amp;E (K), blood gas, LFT, FBC; B12/homocysteine (N₂O); lead level (petrol).</li></ul>
` },

{ id: "staging", title: "Inhalant assessment tool", html: `
<p>Tick features: the tool lists risks and actions.</p>
<div class="calc" data-calc="inhalantcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute supportive; psychosocial long-term.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Potassium chloride (hypokalaemia); hydroxocobalamin (N₂O); ${dr("sodium_bicarbonate")} (dRTA, selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Street children: outreach, shelter.</li><li>Pregnancy: toluene embryopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old collapsed after running from teachers", "Sudden sniffing death — ALS, VF"],["Weak legs, K 2.1, normal anion gap acidosis", "Toluene dRTA — replace K"],["Numb feet after daily balloons", "N₂O — B12, IM hydroxocobalamin, stop"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, encephalopathy, neuropathy, renal and liver damage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Counselling, school, family; neurology if deficits.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected inhalant use", [F.s("ABC, calm, ECG"), F.a, F.d("Arrhythmia / low K / neuro deficit?"), F.b([["Yes", F.e("Admit, monitor, correct")], ["No", F.e("Psychosocial + safeguarding")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Chasing/restraining", "VF death", "Calm approach"],["Missing dRTA", "Paralysis", "Check K, gas"],["Ignoring N₂O", "Permanent myelopathy", "Ask, check B12"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sudden sniffing death?", "VF from sensitised myocardium.")}
${qa("Intern/MO", "Toluene metabolic effect?", "Distal RTA, hypokalaemia.")}
${qa("Specialist", "N₂O neurological syndrome?", "Subacute combined degeneration.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG64. Drug misuse prevention (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng64" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">ACMD. Nitrous oxide updated harms assessment (2023) (recalled). <a href="https://www.gov.uk/government/publications/nitrous-oxide-updated-harms-assessment" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-3">Inhalant abuse review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK430754/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Toxicity, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "inhalantcalc"]], "qc")}
` }
]
});
