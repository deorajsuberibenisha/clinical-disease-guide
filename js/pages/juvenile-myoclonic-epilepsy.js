/* Juvenile myoclonic epilepsy — NEW (batch N-193, 22 Dec 2026). Related: epilepsy-adult, epilepsy-child, epilepsy-pregnancy, antiseizure-drug-toxicity, syncope-adult, contraception-adult, alcohol-adult. Sources (search summaries): MHRA valproate guidance (Drug Safety Update: contraindicated in women and girls of childbearing potential unless PPP met and only if other treatments ineffective/not tolerated; ~1 in 9 (11%) birth defects; do not stop without specialist advice; contraception during and ≥ 3 months after; Valproate report review and expert advice 2023; PAR Feb 2025; RCPCH guidance; CPRD reports to 2024/2025: 29% of women 16–44 switched to lamotrigine or another drug; after Jan 2024 males shift to lamotrigine/levetiracetam 19%; men — new measures). ILAE 2022 IGE syndrome definitions, onset age, EEG 4–6 Hz polyspike-wave, photosensitivity ~30–40%, lamotrigine may aggravate myoclonus, sodium-channel blockers aggravate, ~80% relapse on withdrawal so long-term therapy, topiramate/zonisamide/brivaracetam/perampanel alternatives, clobazam adjunct, lifestyle (sleep, alcohol) recalled, marked. Calculator: jmecheck. */
registerPage({
id: "juvenile-myoclonic-epilepsy",
title: "Juvenile myoclonic epilepsy",
subtitle: "Juvenile myoclonic epilepsy (JME) is the commonest idiopathic generalised epilepsy, making up 5–10% of all epilepsy. It starts at 10–25 years. Look for myoclonic jerks of the arms on waking (dropping things at breakfast), generalised tonic-clonic seizures (often after sleep deprivation or alcohol), and absences in about a third. Many patients are photosensitive, and EEG shows generalised 4–6 Hz polyspike-wave. Valproate is most effective. MHRA rules allow it in women and girls of childbearing potential only within the Pregnancy Prevention Programme and when other treatments fail, because of an 11% major malformation risk and neurodevelopmental harm. First-line alternatives are levetiracetam (and lamotrigine, which may worsen myoclonus). Avoid carbamazepine, oxcarbazepine, phenytoin and gabapentin, which aggravate myoclonus and absences. Response is good, but relapse after withdrawal is frequent, so treatment is usually long-term.",
age: "Onset 10–25 years", specs: ["neuro","paeds","medicine"],
keywords: ["juvenile myoclonic epilepsy","JME","morning myoclonic jerks","idiopathic generalised epilepsy","polyspike wave EEG","photosensitive epilepsy","valproate pregnancy prevention programme","levetiracetam","lamotrigine myoclonus","sleep deprivation seizure","carbamazepine aggravates","Janz syndrome"],
related: ["epilepsy-adult","epilepsy-child","epilepsy-pregnancy","antiseizure-drug-toxicity","syncope-adult","contraception-adult","alcohol-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Valproate in women/girls of childbearing potential only within the Pregnancy Prevention Programme when others fail;${r(1)} ~11% birth defect risk;${r(1,2)} use effective contraception during and ≥ 3 months after.${r(2)}</p>
<div class="glance">
<div><h4>Age</h4><p>10–25 yr.</p></div>
<div><h4>Jerks</h4><p>On waking.</p></div>
<div><h4>Triggers</h4><p>Sleep loss, alcohol.</p></div>
<div><h4>EEG</h4><p>Polyspike-wave.</p></div>
<div><h4>Drug</h4><p>Levetiracetam / VPA.</p></div>
<div><h4>Avoid</h4><p>Carbamazepine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask every teenager with a first convulsion about morning jerks — JME is often missed and wrongly treated with carbamazepine ${LB.loc()}. Levetiracetam availability may be limited; if valproate is used in girls, document counselling and contraception ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Good seizure control in ~80% with appropriate drugs, but lifelong tendency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Polygenic thalamocortical network hyperexcitability; frontal circuit involvement (subtle executive traits).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line choice for young women (levetiracetam vs lamotrigine); withdrawal in long remission.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Morning arm jerks without loss of consciousness, GTCS after sleep deprivation/alcohol, absences; photosensitivity; often diagnosed after first GTCS.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypnic jerks, syncope with myoclonus, progressive myoclonic epilepsies (cognitive decline), focal epilepsy with secondary generalisation, psychogenic attacks.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EEG (sleep-deprived; photic stimulation): generalised polyspike-wave.</li><li>MRI usually normal (needed if atypical).</li><li>Ask specifically about morning jerks.</li></ul>
` },

{ id: "staging", title: "JME tool", html: `
<p>Tick features: the tool supports diagnosis and drug choice.</p>
<div class="calc" data-calc="jmecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle: regular sleep, limit alcohol, avoid flashing light triggers if photosensitive.</li><li>Women/girls of childbearing potential: levetiracetam or lamotrigine first; valproate only within PPP if others fail.${r(1)}</li><li>Males and others: valproate is most effective (note new UK measures for men).${r(3)}</li><li>Avoid carbamazepine, oxcarbazepine, phenytoin, gabapentin, pregabalin, vigabatrin.</li><li>Long-term treatment; withdrawal often leads to relapse.</li><li>Driving advice per local regulations.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("valproate")}; ${dr("lamotrigine")}; ${dr("folic_acid")}; topiramate, clobazam (plain text). Avoid ${dr("carbamazepine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid valproate; folic acid; specialist review.</li><li>Lamotrigine + hormonal contraception: interaction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["17-year-old girl, GTCS + morning jerks", "Levetiracetam; avoid valproate; contraception counselling"],["Worse on carbamazepine", "Switch to broad-spectrum drug"],["Seizure after all-night party", "Sleep/alcohol counselling, adherence"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SUDEP (GTCS), injury, psychosocial effects, teratogenicity of treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Seizure diary, adherence, contraception/pregnancy planning yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Teen with GTCS", [F.s("Ask: morning jerks? absences?"), F.a, F.d("EEG polyspike-wave?"), F.b([["Yes", F.e("JME: broad-spectrum drug, lifestyle")], ["No", F.e("Other epilepsy work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Carbamazepine in JME", "Worse myoclonus/absences", "Broad-spectrum"],["Valproate in girls without PPP", "Teratogenicity", "Alternatives first"],["Stopping in remission", "Relapse", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic symptom?", "Morning myoclonic jerks.")}
${qa("Intern/MO", "Drug to avoid?", "Carbamazepine.")}
${qa("Specialist", "Valproate condition in women?", "Only with Pregnancy Prevention Programme when others fail.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MHRA Drug Safety Update: valproate contraindicated in women and girls unless PPP met (via search summary). <a href="https://www.gov.uk/drug-safety-update/valproate-medicines-epilim-depakote-contraindicated-in-women-and-girls-of-childbearing-potential-unless-conditions-of-pregnancy-prevention-programme-are-met" target="_blank" rel="noopener">MHRA</a></li>
<li id="ref-2">MHRA. Valproate – reproductive risks (via search summary). <a href="https://gov.uk/guidance/valproate-reproductive-risks" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-3">Valproate prescribing CPRD report (Jan 2018–Mar 2025) (via search summary). <a href="https://assets.publishing.service.gov.uk/media/6af1bfd4d6bb0a40c4a5c819/Valproate_prescribing_CPRD_report_January_2018___March_2025.pdf" target="_blank" rel="noopener">MHRA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Valproate rules, 11% risk, contraception, switching", "<span class='warn'>Search summary</span>", "MHRA"],["JME definition, EEG, aggravating drugs, relapse", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "jmecheck"]], "qc")}
` }
]
});
