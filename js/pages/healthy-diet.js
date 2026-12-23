/* Healthy diet and salt reduction (WHO recommendations) — NEW (batch N-227, 22 Dec 2026). Related: htn-adult, obesity-adult, dm-adult, lipids-adult, exercise-prescription, complementary-feeding, breastfeeding, behaviour-change-counselling, ckd-adult, dental-caries. Sources (search summaries): WHO Healthy diet fact sheet (current and fs394 versions; WHO health topic healthy diet; WHO Europe nutrition recommendations; WHO EMRO reduce fat, salt and sugar; WHO Be Healthy initiative; WPRO healthy diet): salt &lt; 5 g/day (~1 teaspoon), iodised; free sugars &lt; 10% energy, &lt; 5% further benefit; saturated fat &lt; 10%; trans fat &lt; 1%, avoid industrially produced; fruit and vegetables ≥ 400 g (5 portions) excluding starchy roots; potassium offsets sodium (EMRO: &lt; 3.5 g insufficient). Total fat 30%, infant feeding, Bhutan STEPS salt intake, BP effect, practical counselling recalled, marked. Calculator: dietcalc. */
registerPage({
id: "healthy-diet",
title: "Healthy diet and salt reduction (WHO recommendations)",
subtitle: "Unhealthy diet is a leading risk factor for NCDs (hypertension, CVD, diabetes, cancers, obesity) and contributes to malnutrition in all its forms. WHO healthy diet recommendations for adults: Fruit and vegetables at least 400 g (5 portions) a day, excluding starchy roots; Legumes, nuts and whole grains; Free sugars under 10% of energy (about 50 g, 12 teaspoons, on a 2000 kcal diet), ideally under 5%; Fats under 30% of energy: saturated fat under 10%, trans fat under 1% (eliminate industrial trans fat), favouring unsaturated oils; Salt under 5 g a day (sodium under 2 g; about 1 teaspoon), with iodised salt; Potassium at least 3.5 g a day from fruit and vegetables (a counterweight to sodium's effect on BP); For infants: exclusive breastfeeding for 6 months, then complementary foods with breastfeeding to 2 years or beyond. Limit sugary drinks, processed meat and ultra-processed foods. Energy intake should balance expenditure, alongside physical activity. In Bhutan the traditional diet is often high in salt (suja butter tea with salt, ema datshi with cheese) and white rice, with rising intake of packaged snacks and sugary drinks. Mean salt intake is about 8–9 g/day (STEPS surveys), above the WHO target. Practical counselling: Reduce salt in cooking and at the table; flavour with chilli, herbs and garlic; Less salt in suja; Choose red or brown rice and more vegetables; Read labels; Limit fried foods and ghee; Water instead of sugary drinks; Use the plate model: half vegetables, a quarter whole grains, a quarter protein; Salt reduction lowers BP by about 5/3 mmHg in hypertensive people. Population measures: reformulation, front-of-pack labelling, sugar taxes, trans-fat bans.",
age: "All ages (adults focus)", specs: ["ph","medicine"],
keywords: ["healthy diet","WHO healthy diet","salt reduction","salt less than 5 g","free sugars","trans fat","saturated fat","fruit and vegetables 400 g","potassium intake","butter tea salt Bhutan","plate model","NCD prevention diet"],
related: ["htn-adult","obesity-adult","dm-adult","lipids-adult","breastfeeding","behaviour-change-counselling","ckd-adult","dental-caries"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO: ≥ 400 g fruit and vegetables, free sugars &lt; 10% (ideally &lt; 5%), saturated fat &lt; 10%, trans fat &lt; 1%, salt &lt; 5 g/day (iodised), potassium ≥ 3.5 g; in Bhutan, cut salt in suja and curries.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Salt</h4><p>&lt; 5 g/day.</p></div>
<div><h4>Sugar</h4><p>&lt; 10% (&lt; 5%).</p></div>
<div><h4>Fat</h4><p>Sat &lt; 10%, trans &lt; 1%.</p></div>
<div><h4>Fruit/veg</h4><p>≥ 400 g.</p></div>
<div><h4>Potassium</h4><p>≥ 3.5 g.</p></div>
<div><h4>Plate</h4><p>½ vegetables.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Salted butter tea (suja), dried meats and cheese-based curries push salt intake well above 5 g/day in many Bhutanese households; practical advice (less salt in suja, more vegetables, red rice, fewer packaged snacks and sweet drinks) supports the national NCD prevention programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diet is the leading modifiable NCD risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sodium raises BP; sugars and trans fats drive obesity, dyslipidaemia and insulin resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Total fat targets and sugar thresholds.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — prevention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diet history, BMI, waist, BP.</li><li>Lipids, HbA1c as indicated.</li></ul>
` },

{ id: "staging", title: "Diet tool", html: `
<p>Enter daily intakes: the tool compares with WHO targets.</p>
<div class="calc" data-calc="dietcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Individual counselling.${r(2)}</li><li>Family and community approaches.</li><li>Population policies.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: potassium may need restricting.</li><li>Children: limit sugary drinks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypertensive, drinks salty suja daily", "Reduce/unsalted suja, swap drinks"],["CKD stage 4 told to eat more fruit", "Check potassium — individualise"],["Family cooking for all", "Whole-family changes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypertension, CVD, diabetes, obesity, dental caries.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review BP, weight and diet at NCD visits.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diet assessment", [F.s("Diet history, BP, BMI"), F.a, F.d("Above salt/sugar/fat targets?"), F.b([["Yes", F.e("Specific swaps, goals")], ["No", F.e("Reinforce")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Generic advice", "No change", "Specific swaps"],["Ignoring hidden salt", "Persistent high BP", "Label reading"],["Potassium advice in advanced CKD", "Hyperkalaemia", "Check eGFR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO salt limit?", "&lt; 5 g/day.")}
${qa("Intern/MO", "Free sugar target?", "&lt; 10% of energy, ideally &lt; 5%.")}
${qa("Specialist", "Trans fat target?", "&lt; 1% of energy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Healthy diet fact sheet (via search summary). <a href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO Europe. Nutrition for a healthy life (via search summary). <a href="https://who.int/europe/news-room/fact-sheets/item/nutrition---maintaining-a-healthy-lifestyle" target="_blank" rel="noopener">WHO Europe</a></li>
<li id="ref-3">WHO EMRO. Reduce fat, salt and sugar intake (via search summary). <a href="https://www.emro.who.int/nutrition/reduce-fat-salt-and-sugar-intake/index.html" target="_blank" rel="noopener">WHO EMRO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Salt, sugar, fats, fruit/veg, potassium", "<span class='warn'>Search summary</span>", "WHO"],["Total fat, Bhutan intake, BP effect", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dietcalc"]], "qc")}
` }
]
});
