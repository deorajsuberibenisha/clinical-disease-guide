/* Life after gastrectomy: dumping, nutritional deficiencies and follow-up — NEW (batch N-115, 15 Dec 2026).
   Related: gastric-cancer-adult, anaemia-adult, osteoporosis-adult, bezoar, ugib-adult, gerd-adult, coeliac-malabsorption.
   Sources read: Merck Manual Professional, Peptic ulcer disease (surgery section: up to 30% with significant symptoms after resection — weight
   loss, maldigestion, anaemia, dumping, reactive hypoglycaemia, bilious vomiting, mechanical problems, ulcer recurrence; small frequent meals;
   steatorrhoea with Billroth II; iron and B12 deficiency, osteomalacia; IM B12 for all total gastrectomy; early dumping — weakness, dizziness,
   sweating, nausea, palpitations soon after eating; late dumping — reactive hypoglycaemia hours later; high-protein low-carbohydrate diet;
   gastroparesis, bezoar; diarrhoea after vagotomy; recurrent ulcer → PPI) and Postgastrectomy gastritis (bile reflux, atrophy, achlorhydria,
   iron and B12 deficiency, afferent loop overgrowth; cancer risk rises 15–20 years after partial gastrectomy). Bhutan context: gastric cancer
   is among the commonest cancers in Bhutan (this guide's gastric-cancer-adult) (local). NEML 2025: vitamin B12, ferrous, calcium-vitamin D,
   omeprazole (checked via dr ids). Marked: fluid timing, lab intervals, bariatric (expert). No image used. */
registerPage({
id: "post-gastrectomy",
title: "After gastrectomy: dumping and long-term care",
subtitle: "Bhutan has one of the highest rates of stomach cancer, so more people are living after partial or total gastrectomy. Many have dumping after meals, weight loss, and iron, B12 and bone problems for years. Simple diet changes and lifelong B12 and blood checks prevent most harm.",
age: "Adults after gastric surgery", specs: ["surg", "gi", "medicine"],
keywords: ["post-gastrectomy", "postgastrectomy syndrome", "dumping syndrome", "early dumping", "late dumping", "reactive hypoglycaemia after surgery", "total gastrectomy B12", "afferent loop", "bile reflux gastritis", "life after stomach cancer surgery"],
related: ["gastric-cancer-adult", "anaemia-adult", "osteoporosis-adult", "bezoar", "ugib-adult", "gerd-adult", "coeliac-malabsorption"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Up to <b>30%</b> have significant symptoms after gastric resection: weight loss, dumping, anaemia, bilious vomiting (Merck).${r(1)} <b>Early dumping</b> soon after eating; <b>late dumping</b> = reactive hypoglycaemia hours later — small frequent high-protein low-carbohydrate meals (Merck). <b>Lifelong IM vitamin B12 after total gastrectomy</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Meals</h4><p>Small, frequent.</p></div>
<div><h4>Early</h4><p>Within 30 min.</p></div>
<div><h4>Late</h4><p>Hypoglycaemia.</p></div>
<div><h4>B12</h4><p>Lifelong (total).</p></div>
<div><h4>Iron</h4><p>Common deficit.</p></div>
<div><h4>Bone</h4><p>Ca + vit D.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stomach cancer is among the commonest cancers in Bhutan; gastrectomies are done at JDWNRH and regional referral hospitals, and follow-up often returns to district hospitals ${LB.loc()}. ${dr("vitamin_b12")}, ${dr("ferrous")} and ${dr("calcium_vitd")} are available ${LB.loc()}. Traditional large rice meals with sweet tea trigger dumping — advise smaller portions ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Problems after surgery (Merck)", html: `
${tbl(["Problem", "Feature"], [
["Early dumping", "Weakness, dizziness, sweating, nausea, palpitations soon after eating"],
["Late dumping", "Hypoglycaemia hours after carbohydrate"],
["Weight loss", "Small pouch, early satiety, maldigestion"],
["Anaemia", "Iron (common), B12"],
["Bone disease", "Osteomalacia"],
["Bile reflux, ulcer recurrence", "Burning pain, bilious vomiting"],
["Gastroparesis, bezoar", "Fullness, vomiting"],
["Diarrhoea", "After vagotomy"]])}
` },

{ id: "patho", title: "Mechanisms (Merck)", html: `
${F.chart("Dumping", [F.e("Pylorus lost; food enters small bowel fast"), F.a, F.b([["Early", F.e("Fluid shift + vasoactive peptides")], ["Late", F.e("Glucose peak → insulin surge → hypoglycaemia")]])])}
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["B12 after subtotal gastrectomy", "Routine", "If deficient", "Check yearly; treat if low (Merck)"],
["Remnant endoscopic surveillance", "Routine", "Symptoms only", "Investigate symptoms promptly (Merck: low absolute risk)"]])}
` },

{ id: "presentation", title: "Review visit", html: `
<ul>
<li>Weight, symptoms after meals, vomiting, diarrhoea, fatigue, numbness, bone pain ${LB.exp()}.</li>
<li>Alarm: dysphagia, melaena, weight loss, mass — recurrence or remnant cancer.</li>
</ul>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Cancer recurrence", "Weight loss, mass, ascites (see gastric-cancer-adult)"],
["Afferent loop syndrome", "Pain relieved by bilious vomiting " + LB.exp()],
["Anastomotic stricture", "Dysphagia, vomiting " + LB.exp()],
["Hypoglycaemia from other cause", "Fasting symptoms"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["FBC, ferritin, B12, folate", "Yearly " + LB.exp()],
["Calcium, vitamin D, ALP", "Yearly " + LB.exp()],
["Glucose during symptoms", "Late dumping"],
["Endoscopy", "Alarm symptoms, bile reflux, ulcer (Merck)"]])}
` },

{ id: "staging", title: "Post-gastrectomy tool", html: `
<p>Choose the operation and tick symptoms: the tool explains symptoms and builds a follow-up plan (Merck).</p>
<div class="calc" data-calc="postgastr"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Diet: 6 small meals, protein with each, avoid sugary drinks/sweets; drink between meals ${LB.exp()} (Merck: small frequent, low carbohydrate).</li>
<li>Total gastrectomy: ${dr("vitamin_b12")} 1 mg IM every 3 months for life (Merck; interval expert).</li>
<li>Iron: ${dr("ferrous")}; calcium/vitamin D (Merck).</li>
<li>Recurrent ulcer: ${dr("omeprazole")} (Merck).</li>
<li>Refractory dumping: specialist (acarbose, octreotide) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("vitamin_b12"), "1 mg IM 3-monthly (total gastrectomy)", "Merck; interval " + LB.exp()],
[dr("ferrous"), "Iron deficiency", "Merck"],
[dr("calcium_vitd"), "Bone protection", LB.exp()],
[dr("omeprazole"), "Ulcer recurrence", "Merck"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes", "Late dumping hypoglycaemia vs drug hypos " + LB.exp()],
["Older people", "Falls, malnutrition " + LB.exp()],
["Bariatric surgery", "Similar lifelong supplements " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Sweaty and faint 20 min after rice and sweet tea", "Early dumping — smaller meals, no sweet tea"],
["Numb feet 4 years after total gastrectomy, B12 stopped", "Restart IM B12"],
["Partial gastrectomy 20 years ago, new dyspepsia", "Endoscopy"]])}
` },

{ id: "complications", title: "Long-term complications (Merck)", html: `${tbl(["Complication", "Note"], [
["B12 neuropathy, anaemia", "Merck"],
["Osteomalacia/osteoporosis", "Merck"],
["Remnant cancer after 15–20 years", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Yearly bloods and weight; oncology follow-up per surgeon ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("After gastrectomy", [F.s("Symptoms after meals?"), F.a, F.b([["< 30 min", F.e("Early dumping: diet")], ["1–3 h", F.e("Late dumping: protein, less sugar")]]), F.a, F.e("Yearly FBC, B12, iron, calcium, vit D")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Oral B12 alone after total gastrectomy", "No intrinsic factor", "IM"],
["Glucose drinks for 'weakness' after meals", "Worse dumping", "Explain"],
["Ignoring iron", "Anaemia", "Check ferritin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is late dumping?", "Reactive hypoglycaemia hours after carbohydrate (Merck).")}
${qa("Intern/MO", "Which patients need lifelong IM B12?", "All after total gastrectomy (Merck).")}
${qa("Specialist", "When does remnant cancer risk rise?", "15–20 years after partial gastrectomy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Peptic ulcer disease (surgery and postgastrectomy complications); Postgastrectomy gastritis. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/peptic-ulcer-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck PUD surgery, postgastrectomy gastritis", "<span class='pass'>Read directly</span>", "Dumping, deficiencies"],
["B12 interval, lab intervals, fluid timing", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "postgastr"]], "qc")}` }
]
});
