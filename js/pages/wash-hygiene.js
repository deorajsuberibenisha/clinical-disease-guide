/* Water, sanitation and hygiene (WASH) — public health and clinic advice. NEW page (batch N-25, 4 Dec 2026).
   Sources read 4 Dec 2026 (via web-fetch agent, HTTP 200, paraphrased): WHO fact sheet 'Drinking-water' (dated 19 Nov 2026: 2024 — 74% (~6 billion) used
   safely managed drinking water, 2.1 billion without; 2022 — ≥1.7 billion used a faecally contaminated source; contaminated water causes ~505,000 diarrhoeal
   deaths/year; ~1 million diarrhoea deaths/year linked to unsafe water, sanitation and hand hygiene; diseases — cholera, diarrhoea, dysentery, typhoid,
   polio, hepatitis A; schistosomiasis, dengue via water-breeding insects; chemicals arsenic, fluoride, lead; safely managed = improved source on premises,
   available when needed, free of faecal and priority chemical contamination; basic = improved source within 30-min round trip; covering storage containers
   reduces vector breeding and contamination; WHO scheme evaluating household water treatment technologies). WHO fact sheet 'Sanitation' (dated 5 Nov 2026:
   2024 — 58% (4.8 billion) safely managed sanitation; 3.4 billion without; 1.5 billion lack basic; 354 million open defecation; 1.4 million deaths/year from
   inadequate WASH, 564,000 from unsafe sanitation; 395,000 under-5 deaths preventable (2019); cholera, dysentery, typhoid, polio, worms, stunting, AMR,
   schistosomiasis, trachoma). CDC 'About handwashing' (16 Feb 2024: key times; wet, soap, lather incl. backs/between fingers/under nails, scrub ≥20 s,
   rinse, dry; alcohol sanitiser ≥60% when soap and water unavailable).
   Bhutan STG 2024: hand hygiene in infection chapters, safe water supply and hygiene advice (grep). IMNCI 2024: cholera outbreak doxycycline. Household water
   treatment methods (boiling, chlorination, filtration, solar) NOT named in the WHO pages read — marked as standard practice. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "wash-hygiene",
title: "Water, Sanitation and Hygiene (WASH)",
subtitle: "Safe water, a toilet for every household and handwashing with soap prevent cholera, typhoid, hepatitis A and E, worms, trachoma and child stunting — scrub hands for 20 seconds at the key times",
age: "All ages", specs: ["ph", "id", "paeds"],
keywords: ["WASH", "water sanitation hygiene", "safe drinking water", "handwashing", "hand hygiene", "hand sanitiser", "open defecation", "latrine", "household water treatment", "boiling water", "chlorination", "diarrhoea prevention", "cholera prevention", "typhoid prevention", "hepatitis A", "worms", "trachoma", "stunting"],
related: ["ge-child", "ge-adult", "enteric-adult", "enteric-child", "hepatitis-adult", "worms-child", "trachoma", "polio-afp", "outbreak-notifiable", "sam-child", "dengue-adult", "amr-stewardship"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Unsafe water, sanitation and hygiene cause about 1.4 million deaths a year, mostly from diarrhoea; better WASH could have prevented around 395,000 under-5 deaths in 2019 ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Water</h4><p>Safely managed: on premises, available when needed, free of faecal and chemical contamination ${r(1)}.</p></div>
<div><h4>Sanitation</h4><p>Every household a toilet; no open defecation ${r(2)}.</p></div>
<div><h4>Hands</h4><p>Soap and water, scrub ≥20 s; sanitiser ≥60% alcohol if no water ${r(3)}.</p></div>
<div><h4>Diseases</h4><p>Cholera, typhoid, dysentery, hepatitis A, polio, worms, trachoma, schistosomiasis ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG stresses hand hygiene and safe water supply in diarrhoeal and other infection chapters ${r(4)}. Rural households may rely on springs and pipe schemes that can be contaminated after monsoon landslides — boil or treat drinking water and clean storage tanks ${LB.loc()}. Report clusters of diarrhoea or jaundice through NEWARS ${P("outbreak-notifiable", "Outbreaks")}.</p>`)}
` },

{ id: "overview", title: "Global picture (WHO)", html: `
${tbl(["Indicator", "Figure"], [
["Safely managed drinking water (2024)", "74% of people; 2.1 billion without " + r(1)],
["Faecally contaminated source (2022)", "≥1.7 billion people " + r(1)],
["Safely managed sanitation (2024)", "58%; 3.4 billion without; 354 million open defecation " + r(2)],
["Deaths from inadequate WASH", "~1.4 million/year; ~505,000 diarrhoea deaths from contaminated water " + r(1) + " " + r(2)]
])}
` },

{ id: "patho", title: "Faecal–oral route", html: `${F.chart("How WASH failure causes disease", [F.s("Faeces in environment (open defecation, broken latrines)"), F.a, F.s("Fluids, fields, flies, fingers, food"), F.a, F.s("Diarrhoea, typhoid, hepatitis A/E, worms, cholera"), F.a, F.e("Repeated infection → malnutrition and stunting")])} <p>${r(2)} ${LB.exp("F-DIAGRAM")}</p>` },

{ id: "conflicts", title: "Practical choices", html: `
${tbl(["Topic", "Position"], [
["Household water treatment", "WHO evaluates technologies against health criteria " + r(1) + "; boiling, chlorination, filtration, solar disinfection " + LB.exp("METHODS NOT NAMED IN SOURCE")],
["Sanitiser vs soap", "Soap and water first; sanitiser ≥60% alcohol only if unavailable " + r(3)],
["Water storage", "Cover containers — less contamination and mosquito breeding " + r(1)]
])}
` },

{ id: "presentation", title: "When to wash hands (CDC)", html: `
<ul>
<li>Before, during and after preparing food; before and after eating ${r(3)}.</li>
<li>Before and after caring for someone with vomiting or diarrhoea; before and after treating a wound ${r(3)}.</li>
<li>After the toilet, after changing nappies or cleaning a child ${r(3)}.</li>
<li>After blowing the nose, coughing, sneezing; after touching animals, animal feed or waste, or rubbish ${r(3)}.</li>
</ul>
<h3>The typical scenario</h3>
<p>A village health worker sees three children with watery diarrhoea from houses sharing one spring source after heavy rain. → ORS and zinc; report via NEWARS; advise boiling water, cleaning and covering storage containers, handwashing with soap, use of latrines ${r(1)} ${r(3)} ${P("ge-child", "Diarrhoea")}.</p>
` },

{ id: "ddx", title: "WASH-related diseases", html: `
${tbl(["Disease", "Page"], [
["Diarrhoea, cholera, dysentery", P("ge-child", "Diarrhoea (child)") + ", " + P("ge-adult", "Diarrhoea (adult)")],
["Typhoid", P("enteric-adult", "Enteric fever")],
["Hepatitis A/E", P("hepatitis-adult", "Hepatitis")],
["Worms", P("worms-child", "Worms")],
["Trachoma", P("trachoma", "Trachoma")],
["Polio", P("polio-afp", "AFP/polio")]
])}
` },

{ id: "invest", title: "Assessing a household or facility", html: `
<ul>
<li>Water source type and distance (basic = improved source within 30 min round trip) ${r(1)}.</li>
<li>Storage covered? Treated? ${r(1)}.</li>
<li>Toilet type; any open defecation ${r(2)}.</li>
<li>Soap and water at handwashing place ${r(3)} ${LB.exp("STATION")}.</li>
</ul>
` },

{ id: "staging", title: "Household WASH check", html: `<div class="calc" data-calc="washcheck"></div>` },

{ id: "manage", title: "Advice and action", html: `
<h3>Handwashing technique ${r(3)}</h3>
<ol><li>Wet hands with clean running water; apply soap.</li><li>Lather backs of hands, between fingers, under nails.</li><li>Scrub at least 20 seconds.</li><li>Rinse under clean running water.</li><li>Dry with a clean towel or air.</li></ol>
<h3>Water ${r(1)}</h3>
<ul><li>Use the safest source; treat at home if doubtful (boil, chlorinate, filter) ${LB.exp("METHODS")}; store covered; clean containers.</li></ul>
<h3>Sanitation ${r(2)}</h3>
<ul><li>A toilet for every household; safe disposal of child faeces; no open defecation; keep latrines away from water sources ${LB.exp("DISTANCE")}.</li></ul>
<h3>Health facilities</h3><ul><li>Hand hygiene at every patient contact; safe water and toilets for patients ${r(4)} ${P("amr-stewardship", "AMR")}.</li></ul>
` },

{ id: "drugs", title: "Products", html: `
${tbl(["Item", "Use"], [
["Soap", "First choice for hand hygiene " + r(3)],
["Alcohol hand rub ≥60%", "When soap and water not available " + r(3)],
["Chlorine tablets/solution", "Household water treatment " + LB.exp("DOSE NOT IN SOURCE")],
["ORS + zinc", "Treat diarrhoea " + P("ge-child", "Diarrhoea")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Under-5s:</b> most WASH-preventable deaths ${r(2)}.</li>
<li><b>Schools and monastic institutions:</b> toilets and handwashing stations ${LB.loc()}.</li>
<li><b>Pregnant women:</b> hepatitis E is dangerous in pregnancy ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["No running water", "Pour water from a jug for another person, or use a tippy-tap; sanitiser if available " + LB.exp("NOT IN SOURCE")],
["Cluster of jaundice in a village", "Hepatitis A/E — check water source, report " + P("outbreak-notifiable", "Outbreaks")],
["Water tank contaminated after landslide", "Boil water, clean and disinfect tank " + LB.loc()]
])}
` },

{ id: "complications", title: "Consequences of poor WASH", html: `<p>Diarrhoeal deaths, cholera and typhoid outbreaks, worm infections, stunting, trachoma, antimicrobial resistance ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Community follow-up", html: `<ul><li>Repeat household checks; school WASH monitoring; water-quality testing by local authorities ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Diarrhoea cases in a community", [F.s("Treat cases (ORS, zinc)"), F.a, F.s("Report; check water source and latrines"), F.a, F.s("Boil/treat water, cover storage"), F.a, F.e("Handwashing with soap; stop open defecation")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Quick rinse without soap", "Germs remain", "Soap + 20 s scrub " + r(3)],
["Uncovered water drums", "Contamination, mosquitoes", "Cover containers " + r(1)],
["Sanitiser on dirty hands", "Less effective", "Wash with soap when hands are visibly dirty " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "How long should hands be scrubbed?", "At least 20 seconds.")}
${qa("Intern/MO", "Minimum alcohol content of hand sanitiser?", "At least 60%.")}
${qa("Registrar", "Define safely managed drinking water.", "Improved source on premises, available when needed, free of faecal and priority chemical contamination.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Drinking-water — fact sheet. 19 Nov 2026. <a href="https://www.who.int/news-room/fact-sheets/detail/drinking-water" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">WHO. Sanitation — fact sheet. 5 Nov 2026. <a href="https://www.who.int/news-room/fact-sheets/detail/sanitation" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">CDC. About handwashing. 16 Feb 2024. <a href="https://www.cdc.gov/clean-hands/about/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (hand hygiene, safe water advice).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO water + sanitation fact sheets", "<span class='pass'>Read</span>", "Via web-fetch agent"], ["CDC handwashing", "<span class='pass'>Read</span>", "Via web-fetch agent"], ["Household water treatment methods/doses", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
