/* Toddler's diarrhoea (chronic nonspecific diarrhoea of childhood) and approach to chronic diarrhoea in young children — NEW (batch N-111, 14 Dec 2026).
   Related: ge-child, coeliac-malabsorption, giardiasis, ibd-child, sam-child, constipation-child, feeding-difficulties-child.
   Sources read: Merck Manual Professional, Diarrhea in children (acute < 2 weeks, chronic > 2 weeks; chronic causes — dietary, infection,
   coeliac, IBD, anatomic, malabsorption; ask juice/sugar/sorbitol intake; chronic diarrhoea usually causes weight loss or failure to gain;
   toddler's diarrhoea — increase dietary fat and fibre, reduce fluid especially fruit juice). Bhutan STG 2024 — diarrhoea sections (acute;
   ORS, zinc). Marked: age range, 'four Fs', stool features, natural history, investigation thresholds, Bhutan context (expert/local). No image used. */
registerPage({
id: "toddler-diarrhoea",
title: "Toddler's diarrhoea and chronic loose stools in young children",
subtitle: "A well, growing toddler who passes several loose stools a day with bits of undigested food usually has toddler's diarrhoea — a harmless pattern of fast gut transit, often fuelled by juice and low-fat diets. The key is checking growth and red flags so that coeliac disease, Giardia and malabsorption are not missed.",
age: "6 months – 5 years", specs: ["paeds", "gi"],
keywords: ["toddler's diarrhoea", "toddler diarrhea", "chronic nonspecific diarrhoea", "loose stools toddler", "undigested food in stool", "peas and carrots stool", "fruit juice diarrhoea", "chronic diarrhoea child", "functional diarrhoea", "four Fs"],
related: ["ge-child", "coeliac-malabsorption", "giardiasis", "ibd-child", "sam-child", "constipation-child", "feeding-difficulties-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic diarrhoea = &gt; 2 weeks (Merck).${r(1)} A <b>thriving</b> toddler with loose stools and undigested food likely has toddler's diarrhoea: <b>increase fat and fibre, reduce fluids especially fruit juice</b> (Merck).${r(1)} Organic chronic diarrhoea usually causes <b>weight loss or poor weight gain</b> — plot growth (Merck).</p>
<div class="glance">
<div><h4>Thriving</h4><p>Key sign.</p></div>
<div><h4>Juice</h4><p>Cut down.</p></div>
<div><h4>Fat, fibre</h4><p>Increase.</p></div>
<div><h4>Red flags</h4><p>Blood, weight loss.</p></div>
<div><h4>Exclude</h4><p>Giardia, coeliac.</p></div>
<div><h4>Outcome</h4><p>Resolves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG covers acute diarrhoea (ORS, zinc) ${r(2)}. In Bhutan, Giardia and worms are common causes of chronic loose stools — do stool microscopy before labelling toddler's diarrhoea ${LB.loc()}. Packaged juices and sweet drinks are increasingly given to toddlers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features of toddler's diarrhoea", html: `
${tbl(["Feature", "Source"], [
["Age 6 months–5 years", LB.exp()],
["3–10 loose stools/day, while awake, worse later in day", LB.exp()],
["Undigested food visible", LB.exp()],
["Normal growth, well child", "Merck (contrast)"],
["High juice/fluid, low-fat diet", "Merck"]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Fast transit (expert)", [F.e("Low fat (slows gastric emptying) + high fructose/sorbitol juice"), F.a, F.e("Rapid small bowel transit, colonic fermentation"), F.a, F.e("Loose stools with undigested food")])}
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Practice", "Merck", "This guide"], [
["Low-fat diet for diarrhoea", "Common advice", "Increase fat", "Normal/full-fat diet"],
["Antidiarrhoeal drugs", "Sometimes given", "Not used", "Avoid " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Stool pattern, blood, nocturnal stools, diet (juice, sorbitol, milk volume) (Merck) ${r(1)}.</li>
<li>Plot weight and height; examine for pallor, distension, wasting, perianal disease.</li>
<li>Onset after wheat introduction or gastroenteritis.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Giardiasis", "Smelly, bloating (see giardiasis)"],
["Coeliac disease", "Poor growth, distension (see coeliac-malabsorption)"],
["Post-infectious lactose intolerance", "After gastroenteritis, frothy"],
["Cow's milk protein allergy", "Infant, blood/mucus, eczema"],
["Overflow from constipation", "Soiling, hard stool on exam (see constipation-child)"],
["IBD", "Blood, weight loss (see ibd-child)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Thriving child with typical history " + LB.exp()],
["Stool microscopy (×3) for ova/cysts", "Bhutan — low threshold " + LB.loc()],
["FBC, coeliac serology (tTG-IgA)", "Poor growth or red flags (Merck; expert)"],
["Stool culture", "Blood in stool"]])}
` },

{ id: "staging", title: "Chronic diarrhoea tool", html: `
<p>Enter age and duration and tick features: the tool separates toddler's diarrhoea from organic causes (Merck; expert).</p>
<div class="calc" data-calc="toddlerdiarr"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reassure; explain it is harmless and outgrown by school age ${LB.exp()}.</li>
<li>The four Fs: normal <b>fat</b>, more <b>fibre</b>, limit <b>fluids</b> (especially <b>fruit juice</b>/sweet drinks) (Merck; mnemonic expert).</li>
<li>Avoid restrictive diets and antidiarrhoeals.</li>
<li>Treat specific causes when found (${dr("albendazole")}, metronidazole for Giardia).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["None", "Toddler's diarrhoea", "Diet only"],
[dr("metronidazole"), "Giardia", "See giardiasis"],
[dr("albendazole"), "Worms", "≥ 1 year"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Malnourished", "Not toddler's diarrhoea — see sam-child"],
["Infants < 6 months", "Consider milk allergy, infection"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old, 5 loose stools/day with carrots, on 75th centile, 1 L juice/day", "Toddler's diarrhoea — cut juice"],
["18-month-old, loose stools, crossing down 2 centiles", "Coeliac serology, stool tests, refer"],
["Smelly stools, bloating, village water", "Giardia — stool microscopy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["None for toddler's diarrhoea", LB.exp()],
["Nutritional harm from unnecessary diets", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recheck growth in 2–3 months ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Loose stools > 2 weeks", [F.s("Plot growth; red flags?"), F.a, F.b([["Red flags/poor growth", F.e("Stool tests, FBC, coeliac; refer")], ["Thriving", F.e("Stool microscopy (Bhutan); diet advice")]]), F.a, F.e("Review in 2–3 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Low-fat diet", "Worsens diarrhoea", "Normal fat"],
["Not plotting growth", "Missed coeliac", "Always plot"],
["Repeated antibiotics", "No benefit", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration for chronic diarrhoea?", "> 2 weeks (Merck).")}
${qa("Intern/MO", "Diet advice for toddler's diarrhoea?", "More fat and fibre, less fluid/juice (Merck).")}
${qa("Specialist", "Key differentiator from organic disease?", "Normal growth (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Diarrhea in children. <a href="https://www.merckmanuals.com/professional/pediatrics/symptoms-in-infants-and-children/diarrhea-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (diarrhoea); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck diarrhoea in children", "<span class='pass'>Read directly</span>", "Toddler's diarrhoea advice"],
["Bhutan STG", "<span class='pass'>Read</span>", "Acute diarrhoea"],
["Age range, features, four Fs", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "toddlerdiarr"]], "qc")}` }
]
});
