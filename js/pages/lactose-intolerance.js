/* Lactose intolerance (lactase deficiency) — NEW (batch N-120, 16 Dec 2026).
   Related: ibs-adult, coeliac-malabsorption, cows-milk-allergy, ge-child, toddler-diarrhoea, ge-adult, sam-child.
   Sources read: Merck Manual Professional, Carbohydrate intolerance (Mar 2025): osmotic diarrhoea and colonic fermentation; primary adult
   hypolactasia is the usual state worldwide (lactase persistence mainly NW European, East African, Middle Eastern descent); secondary after
   mucosal damage (coeliac, tropical sprue, gastroenteritis) — recovers; congenital rare; symptoms usually need > 250–375 mL milk; symptoms after
   much smaller amounts suggest another diagnosis; resembles IBS; rash/wheeze/anaphylaxis suggest cow's milk allergy; stool pH < 6; hydrogen
   breath test (50 g lactose, rise > 20 ppm; sens 78%, spec > 95%); lactose tolerance test (glucose rise < 20 mg/dL); treatment = remove
   disaccharide. NHS Lactose intolerance (symptoms, food list, red flags: weight loss, blood in stool 3 weeks). Marked: lactase enzyme drops,
   yoghurt/cheese tolerance, calcium replacement (expert); Bhutanese dairy (ezay datshi, suja) local. */
registerPage({
id: "lactose-intolerance",
title: "Lactose intolerance",
subtitle: "Bloating, wind, cramps and loose stools after milk are common in adults worldwide because lactase falls after weaning. It is not an allergy and not dangerous. Most people can still take a cup of milk, curd and cheese; treat only if symptoms bother them — and look for another cause if there are red flags.",
age: "Children and adults", specs: ["gi", "medicine", "paeds"],
keywords: ["lactose intolerance", "lactase deficiency", "milk intolerance", "dairy intolerance", "hypolactasia", "secondary lactose intolerance", "hydrogen breath test", "bloating after milk", "lactose free diet"],
related: ["ibs-adult", "coeliac-malabsorption", "cows-milk-allergy", "ge-child", "toddler-diarrhoea", "ge-adult", "sam-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lactase falls after weaning in most of the world, so <b>lactase deficiency is the usual adult state</b> (Merck).${r(1)} Undigested lactose causes osmotic diarrhoea, bloating, wind and cramps; symptoms usually need more than <b>250–375 mL of milk</b> at once (Merck).${r(1)} Diagnosis is clinical, supported by a trial off lactose or a hydrogen breath test; treatment is reducing lactose (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Low lactase.</p></div>
<div><h4>Symptoms</h4><p>Gas, bloating, loose stool.</p></div>
<div><h4>Threshold</h4><p>> 250 mL milk.</p></div>
<div><h4>Test</h4><p>Trial off milk.</p></div>
<div><h4>Not</h4><p>An allergy.</p></div>
<div><h4>Treat</h4><p>Smaller dairy portions.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutanese diets include milk tea (suja), cheese (datshi) and curd; aged cheese and curd contain less lactose and are usually tolerated ${LB.loc()}. Lactose intolerance is not listed in the STG; secondary intolerance after gastroenteritis in children is managed by continued feeding ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Note (Merck)"], [
["Primary (adult hypolactasia)", "Commonest; lactase declines after weaning; genetic"],
["Secondary", "After mucosal damage — coeliac, tropical sprue, gastroenteritis; recovers"],
["Congenital", "Very rare; from first feeds"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Undigested lactose draws water into the bowel (osmotic diarrhoea); colonic bacteria ferment it into hydrogen, CO₂ and methane, causing gas, bloating and pain (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Confirm with breath test", "Always", "Clinical trial enough", "Clinical trial off lactose usually enough (Merck)"],
["Complete avoidance", "Strict", "Reduce to tolerance", "Reduce — keep calcium " + LB.exp()]])}
` },

{ id: "presentation", title: "Symptoms", html: `
<ul>
<li>Bloating, wind, rumbling, cramps, watery stool 30 min–few hours after dairy (Merck; NHS).</li>
<li>Children: diarrhoea after milk, poor weight gain (Merck).</li>
<li>Often recognised early in life; overlaps with IBS (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cow's milk allergy", "Rash, wheeze, vomiting, anaphylaxis — infants (Merck)"],
["IBS", "Symptoms with many foods (Merck)"],
["Coeliac disease", "Weight loss, anaemia — may cause secondary deficiency"],
["Giardiasis, post-infectious", "Recent diarrhoea " + LB.exp()],
["Inflammatory bowel disease, cancer", "Blood, weight loss, age > 50 (NHS red flags)"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Detail (Merck)"], [
["Lactose-free trial 2 weeks then re-challenge", "Usually enough " + LB.exp()],
["Hydrogen breath test", "50 g lactose; rise > 20 ppm; sensitivity 78%, specificity > 95%"],
["Lactose tolerance test", "Glucose rises < 20 mg/dL"],
["Stool pH", "< 6 suggests carbohydrate malabsorption"],
["Coeliac serology, stool tests", "If red flags/secondary " + LB.exp()]])}` },

{ id: "staging", title: "Lactose intolerance checker", html: `
<p>Tick the features: the tool judges how likely lactose intolerance is and flags features that suggest something else (Merck; NHS red flags).</p>
<div class="calc" data-calc="lactosechk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reduce lactose to the tolerated amount; spread dairy through the day; take with meals ${LB.exp()}.</li>
<li>Curd/yoghurt and hard/aged cheese are usually tolerated ${LB.exp()}.</li>
<li>Lactose-free milk or lactase enzyme drops/tablets if available ${LB.exp()}.</li>
<li>Maintain calcium and vitamin D intake (other foods or ${dr("calcium_vitd")}) ${LB.exp()}.</li>
<li>Secondary: treat the cause; lactose returns as the bowel heals (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Lactase enzyme supplements reduce symptoms in some people ${LB.exp()}. Some tablets contain lactose as filler — rarely enough to matter ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Primary deficiency rare; think allergy or secondary after gastroenteritis — continue breastfeeding " + LB.exp()],
["Children after diarrhoea", "Continue normal feeding; lactose-free only if diarrhoea worsens " + LB.exp()],
["Older adults", "New symptoms → exclude other disease " + LB.exp()],
["Pregnancy", "Ensure calcium " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Symptoms after a spoon of milk in tea", "Too little to cause it — look for another diagnosis (Merck)"],
["Weight loss + anaemia + bloating", "Coeliac serology, endoscopy"],
["Child with prolonged diarrhoea after gastroenteritis", "Secondary intolerance — short lactose-reduced trial"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Note"], [
["Low calcium intake, bone health", LB.exp()],
["Missed coeliac/IBD", "Red flags ignored"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 2–4 weeks of diet change; if no improvement, the diagnosis is probably wrong ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptoms after dairy", [F.d("Red flags?"), F.a, F.b([["Yes", F.e("Investigate (coeliac, IBD, cancer)")], ["No", F.e("2-week lactose-free trial → reintroduce to tolerance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it milk allergy", "Unneeded strict avoidance", "Allergy = rash, wheeze (Merck)"],
["Total dairy ban", "Low calcium", "Reduce to tolerance"],
["Blaming tiny amounts", "Other disease missed", "Threshold > 250 mL (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mechanism of diarrhoea?", "Osmotic, plus fermentation gas (Merck).")}
${qa("Intern/MO", "Breath test positive result?", "Hydrogen rise > 20 ppm (Merck).")}
${qa("Specialist", "Name causes of secondary lactase deficiency.", "Coeliac, tropical sprue, gastroenteritis (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Carbohydrate intolerance (Mar 2025). <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/carbohydrate-intolerance" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NHS. Lactose intolerance. <a href="https://www.nhs.uk/conditions/lactose-intolerance/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck carbohydrate intolerance", "<span class='pass'>Read directly</span>", "Mechanism, tests"],
["NHS", "<span class='pass'>Read directly</span>", "Red flags"],
["Bhutan STG", "<span class='warn'>Not covered</span>", "—"],
["Calculator", "<span class='pass'>Tested</span>", "lactosechk"]], "qc")}` }
]
});
