/* Sick building syndrome and building-related illness — NEW (batch N-294, 22 Dec 2026). Related: occupational-health, occupational-asthma, hypersensitivity-pneumonitis, carbon-monoxide, dry-eye, headache-adult, allergic-rhinitis, somatic-symptom-adult, byssinosis-organic-dust, pneumonia-adult. Sources (search summaries): US EPA Indoor Air Facts No. 4 (definition; inadequate ventilation; source removal); Merck/MSD Manual Building-related illnesses (term replaced by building-related symptoms; remove exposures, optimise ventilation; multiple exposures + inadequate ventilation in BRI); NHS Sick building syndrome (multifactorial causes; worse with time in building); PubMed 1986430 (core symptoms); PMC2796751 review (BRI vs SBS). Assessment details recalled, marked. Calculator: sbscalc. */
registerPage({
id: "sick-building-syndrome",
title: "Sick building syndrome and building-related illness",
subtitle: "Sick building syndrome (SBS) is acute health and comfort effects linked to time spent in a building, with no specific illness or cause identified (EPA). It is now often called \"building-related symptoms\" (Merck). Core symptoms: lethargy, mucous membrane irritation (eyes, nose, throat), headache, eye irritation, dry skin, cough, poor concentration (PubMed 1991). They worsen with time in the building and improve after leaving (NHS). Causes (NHS, EPA): likely multifactorial. Inadequate ventilation or poorly maintained air conditioning, airborne dust and fumes (VOCs from furnishings, cleaning products, printers), poor lighting, crowding, temperature and humidity problems, and psychosocial work factors. Building-related illness (BRI), by contrast, is a diagnosable illness traced to building contaminants (PMC review): Legionnaires' disease and Pontiac fever (water systems); Hypersensitivity pneumonitis (humidifiers, mould); Asthma and rhinitis (mould, dust mite); Carbon monoxide poisoning; Radon and lung cancer risk; Indoor solid-fuel smoke; Assessment: clustering among occupants, timing pattern, and exclusion of specific illness (CO levels, spirometry, allergy). Involve occupational health and building engineers. Management: remove culprit exposures and optimise ventilation (MSD); source removal or modification (EPA); improve maintenance, cleaning, humidity and temperature control; symptomatic care (lubricant eye drops, saline nasal spray, emollients); address psychosocial factors; reassurance.",
age: "Adults (office workers)", specs: ["ph","resp"],
keywords: ["sick building syndrome","building-related symptoms","building-related illness","indoor air quality ventilation","office workers headache eye irritation","symptoms improve leaving building","volatile organic compounds VOC","air conditioning maintenance","Legionnaires Pontiac fever building","mould dampness asthma","carbon monoxide indoor","occupational health building assessment"],
related: ["occupational-health","occupational-asthma","hypersensitivity-pneumonitis","carbon-monoxide","dry-eye","headache-adult","allergic-rhinitis","somatic-symptom-adult","byssinosis-organic-dust","pneumonia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Headache, fatigue, eye, nose and throat irritation and dry skin among several workers in one building that improve after leaving suggest sick building syndrome — exclude specific building-related illness (carbon monoxide, Legionella, asthma, hypersensitivity pneumonitis), then fix the building: ventilation, maintenance, pollutant sources, humidity and temperature, alongside symptomatic care and attention to work stress.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Better away.</p></div>
<div><h4>Symptoms</h4><p>Headache, irritation.</p></div>
<div><h4>Exclude</h4><p>CO, Legionella.</p></div>
<div><h4>Cause</h4><p>Ventilation.</p></div>
<div><h4>Fix</h4><p>Building.</p></div>
<div><h4>Team</h4><p>Occ health.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, indoor air problems are more often from bukhari (wood stoves), LPG heaters and poorly ventilated winter rooms than from sealed offices — always check for carbon monoxide when several occupants have headaches ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diagnosis of exclusion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Irritant effects of low-level pollutants; thermal discomfort; psychosocial amplification.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Terminology (SBS vs building-related symptoms).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, fatigue, irritation, cough, poor concentration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CO poisoning, allergic rhinitis, asthma, migraine, depression, mass psychogenic illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CO-oximetry if CO possible, spirometry, allergy tests; building survey (CO2, humidity, VOCs).</li></ul>
` },

{ id: "staging", title: "Building symptoms tool", html: `
<p>Tick features: the tool suggests SBS vs specific illness.</p>
<div class="calc" data-calc="sbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Building remediation, symptomatic care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lubricant eye drops, saline spray, emollients; ${dr("cetirizine")} if allergic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Asthmatics: worse with mould/dust.</li><li>Pregnancy: CO vigilance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Several staff with headache, new heater", "Check CO urgently"],["Office cough + fever cluster", "Consider Legionella/Pontiac fever"],["Symptoms after refurbishment", "VOCs — ventilate, source control"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Absenteeism, reduced productivity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess after building changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Building-associated symptoms", [F.s("Exclude CO/specific illness"), F.a, F.d("Specific illness?"), F.b([["Yes", F.e("Treat BRI; remediate source")], ["No", F.e("SBS — ventilation, maintenance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing CO", "Death", "CO check"],["Dismissing symptoms", "Distrust", "Investigate building"],["Treating individuals only", "Persists", "Fix building"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key pattern?", "Symptoms improve after leaving building.")}
${qa("Intern/MO", "Main cause?", "Inadequate ventilation.")}
${qa("Specialist", "SBS vs BRI?", "BRI has a specific diagnosable illness.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">US EPA. Sick building syndrome fact sheet (via search summary). <a href="https://www.epa.gov/sites/production/files/2014-08/documents/sick_building_factsheet.pdf" target="_blank" rel="noopener">EPA</a></li>
<li id="ref-2">MSD Manual. Building-related illnesses (via search summary). <a href="https://www.msdmanuals.com/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/building-related-illnesses" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">NHS. Sick building syndrome (via search summary). <a href="https://www.nhs.uk/conditions/sick-building-syndrome/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, causes, management", "<span class='warn'>Search summary</span>", "EPA, MSD, NHS"],["Assessment detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sbscalc"]], "qc")}
` }
]
});
