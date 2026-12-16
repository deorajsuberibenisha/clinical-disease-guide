/* Mercury poisoning — NEW (batch N-127, 16 Dec 2026).
   Related: lead-poisoning, arsenic-poisoning, poisoning-adult, aki-adult, tremor-adult, dental-caries.
   Sources read: WHO, Mercury and health fact sheet (forms elemental, inorganic, organic — methyl/ethyl mercury; exposure mainly by inhaling
   elemental vapour and eating contaminated fish; toxic to nervous, digestive and immune systems, lungs, kidneys, skin, eyes; neurological and
   behavioural disorders after inhalation, ingestion or dermal exposure — tremors, insomnia, memory loss, neuromuscular effects, headaches,
   cognitive and motor dysfunction; kidney effects from proteinuria to failure; fetus and young children most vulnerable; mercury in skin-
   lightening products banned in many countries; dental amalgam phase-down; thermometers and BP devices). Merck specific poisons table (mercury
   vapour — pneumonitis, supportive; swallowed liquid usually no treatment; chelation table). Marked: chelation choices, tests, Sowa Rigpa
   context (expert/local). No image used. */
registerPage({
id: "mercury-poisoning",
title: "Mercury poisoning",
subtitle: "Mercury harms the brain, kidneys and gut. People are exposed through vapour from heated or spilled mercury, mercury-containing skin-lightening creams and some traditional products, and methylmercury in fish. A swallowed thermometer bead is usually harmless; chronic exposure causes tremor, insomnia, memory loss and kidney damage.",
age: "All ages", specs: ["medicine", "emerg"],
keywords: ["mercury poisoning", "mercury toxicity", "skin lightening cream mercury", "broken thermometer", "mercury vapour", "methylmercury", "erethism", "chelation mercury"],
related: ["lead-poisoning", "arsenic-poisoning", "poisoning-adult", "aki-adult", "tremor-adult", "dental-caries"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Mercury affects the nervous, digestive and immune systems, lungs, kidneys, skin and eyes; symptoms include <b>tremor, insomnia, memory loss, headache</b> (WHO).${r(1)} Vapour → pneumonitis; swallowed liquid mercury usually needs no treatment (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Vapour</h4><p>Lungs, brain.</p></div>
<div><h4>Creams</h4><p>Kidneys.</p></div>
<div><h4>Fish</h4><p>Fetus.</p></div>
<div><h4>Thermometer</h4><p>Usually harmless.</p></div>
<div><h4>Test</h4><p>Urine/blood.</p></div>
<div><h4>Chelate</h4><p>If symptomatic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Mercury thermometers and BP machines are being phased out in Bhutanese facilities (Minamata Convention) ${LB.loc()}. Ask about imported skin-lightening creams and traditional preparations — processed mercury compounds are used in some Sowa Rigpa/Tibetan medicines ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Forms (WHO)", html: `${tbl(["Form", "Source", "Target"], [["Elemental", "Vapour from spills, heating, gold extraction", "Lungs, brain"],["Inorganic", "Creams, salts, some remedies", "Kidneys, gut"],["Methylmercury", "Fish", "Brain, fetus"]])}` },

{ id: "patho", title: "Mechanism", html: `<p>Binds sulfhydryl groups of enzymes ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Chelation", html: `<p>Benefit uncertain in chronic exposure; reserve for symptomatic patients with high levels ${LB.exp()}.</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Tremor, irritability, insomnia, memory loss, neuropathy, gingivitis, proteinuria (WHO; gingivitis expert).</li><li>Acute vapour: cough, breathlessness (Merck).</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Lead, arsenic", "See those pages"],["Thyroid disease", "TFT"],["Anxiety, depression", "Exclusion"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Use"], [["Urine mercury (24 h)", "Elemental/inorganic " + LB.exp()],["Blood mercury", "Methylmercury, acute " + LB.exp()],["Urinalysis, creatinine", "Kidney (WHO)"]])}` },

{ id: "staging", title: "Mercury tool", html: `
<p>Choose form and tick features: the tool gives the plan (WHO; Merck).</p>
<div class="calc" data-calc="hgtox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Remove source (WHO).</li><li>Vapour: oxygen, supportive (Merck).</li><li>Symptomatic: chelation (DMSA, dimercaprol) with toxicology advice ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `<p>Chelators (succimer/DMSA, dimercaprol) are not on the Bhutan NEML — specialist sourcing ${LB.loc()}.</p>` },

{ id: "populations", title: "Pregnancy and children", html: `<p>Most vulnerable — fetal brain development (WHO).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Child bit thermometer", "Reassure; check for glass injury"],["Woman using cream, proteinuria", "Stop cream; urine mercury"]])}` },

{ id: "complications", title: "Complications", html: `<p>Kidney failure, chronic neurological damage (WHO).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat levels and kidney function after removing source ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Mercury exposure", [F.s("Which form?"), F.a, F.e("Remove source"), F.a, F.e("Levels; chelate if symptomatic")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Vacuuming a spill", "Spreads vapour", "Ventilate, collect"],["Not asking about creams", "Missed source", "Ask"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Forms of mercury?", "Elemental, inorganic, organic (WHO).")}
${qa("Intern/MO", "Swallowed thermometer mercury?", "Usually no treatment (Merck).")}
${qa("Specialist", "Most vulnerable?", "Fetus and young children (WHO).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">WHO. Mercury and health — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/mercury-and-health" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Merck Manual Professional Version. Symptoms and treatment of specific poisons (mercury).</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO fact sheet", "<span class='pass'>Read directly</span>", "Forms, effects"],["Chelation, tests", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hgtox"]], "qc")}` }
]
});
