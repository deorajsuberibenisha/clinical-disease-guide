/* Nephrogenic diabetes insipidus — NEW (batch N-438, 22 Dec 2026). Related: diabetes-insipidus, polyuria-thirst, ckd-adult, renal-fanconi-syndrome, dent-disease, magnesium-adult, lowe-syndrome, familial-hypomagnesaemia, uti-child, genetic-counselling. Sources (search summaries): Nephrogenic diabetes insipidus: a comprehensive overview (PubMed 35146976 — thiazides, NSAIDs and amiloride alone or combined); Bockenhauer and Bichet review (functional aquaporin-2 deficiency; thiazides lower sodium excretion and water loss); PubMed 10332005 (hydrochlorothiazide with amiloride in four children for up to five years, better tolerated and more effective than hydrochlorothiazide alone); PMC6985429 multicentre review of 66 children (thiazides 74%, potassium-sparing diuretics 67%, NSAIDs 42%); PMC8138272 paediatric review (favourable long-term outcomes, apparent loss of efficacy at school age); PMC12077745 systematic review. The X-linked AVPR2 and autosomal AQP2 genetics, the acquired causes led by lithium, the infant presentation and the hypernatraemia-related rather than genetic cause of intellectual disability, the desmopressin-response test, the renaming to arginine vasopressin resistance, and the practical management including free water access and sick-day planning recalled, marked. Calculator: ndicalc. */
registerPage({
id: "nephrogenic-diabetes-insipidus",
title: "Nephrogenic diabetes insipidus",
subtitle: "Reviews and case series (via search summary): the condition is a failure of the kidneys to respond to arginine vasopressin, producing a functional aquaporin-2 deficiency; the main drugs are thiazides, non-steroidal anti-inflammatory drugs and amiloride, alone or in combination, and thiazides are used partly because they lower sodium excretion and water loss, which reduces urine volume; a paediatric case series of four children given hydrochlorothiazide with amiloride for up to five years reported good tolerance, and the authors judged the combination more effective and better tolerated than hydrochlorothiazide alone; a multicentre retrospective review of 66 children found thiazides were the most common treatment at 74%, followed by potassium-sparing diuretics at 67% and non-steroidal anti-inflammatory drugs at 42%, with a call for prospective trials; a paediatric review noted generally favourable long-term outcomes but an apparent loss of drug efficacy during school age; the evidence is mostly case series and retrospective data, and a 2025 systematic review describes the antidiuretic effect of thiazides in diabetes insipidus as counterintuitive. Recalled: the hereditary form is usually X-linked from AVPR2 variants, affecting boys, with a smaller autosomal group from AQP2 variants affecting both sexes; far commoner in practice is the acquired form — lithium is the leading cause, followed by hypercalcaemia, hypokalaemia, chronic kidney disease, obstructive uropathy after relief of obstruction, and some drugs including demeclocycline, foscarnet and cidofovir; the hereditary form presents in the first weeks with unexplained fever, vomiting, constipation, irritability, failure to thrive and repeated episodes of hypernatraemic dehydration that are often attributed to gastroenteritis, and the intellectual disability that used to be described is mostly the result of repeated hypernatraemia rather than the gene, so early diagnosis genuinely protects the brain; the key test is a water deprivation test with desmopressin, in which urine stays dilute after desmopressin, unlike central diabetes insipidus — but in an infant with hypernatraemia and dilute urine the diagnosis can be made without risking a formal deprivation test; the name has been changing to arginine vasopressin resistance to avoid confusion with diabetes mellitus; management — free access to water at all times, which must be written into school and hospital plans, a low-solute and low-sodium diet to reduce the obligate urine volume, thiazide with amiloride or a non-steroidal anti-inflammatory drug, treating the cause in acquired disease, and a sick-day plan because any illness that stops drinking causes rapid hypernatraemia.",
age: "Newborns, children and adults", specs: ["neph","endo","paeds"],
keywords: ["nephrogenic diabetes insipidus","arginine vasopressin resistance","avpr2","aquaporin 2","lithium polyuria","hypernatraemic dehydration infant","dilute urine after desmopressin","thiazide amiloride polyuria"],
related: ["diabetes-insipidus","polyuria-thirst","ckd-adult","renal-fanconi-syndrome","dent-disease","magnesium-adult","lowe-syndrome","familial-hypomagnesaemia","uti-child","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant boy with unexplained fevers, vomiting, constipation and poor growth who keeps returning with hypernatraemic dehydration blamed on gastroenteritis has nephrogenic diabetes insipidus until proved otherwise; the urine stays dilute after desmopressin, the intellectual disability once attributed to the condition comes mostly from repeated hypernatraemia and so is preventable, and treatment is free access to water, a low-solute diet and a thiazide with amiloride or a non-steroidal anti-inflammatory drug.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Fever, failing.</p></div>
<div><h4>Sodium</h4><p>High, repeatedly.</p></div>
<div><h4>Urine</h4><p>Stays dilute.</p></div>
<div><h4>Adults</h4><p>Think lithium.</p></div>
<div><h4>Water</h4><p>Always available.</p></div>
<div><h4>Drugs</h4><p>Thiazide plus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a baby admitted more than once with high sodium and "gastroenteritis" needs a paired serum and urine osmolality before another diagnosis of infection is accepted. ${dr("hydrochlorothiazide")} is available and is the backbone of treatment, with a low-salt, low-protein diet. Write free access to water into the school and hospital plan — withholding fluids before a procedure is dangerous here as anywhere ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hereditary forms rare; acquired forms, especially from lithium, much commoner (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The collecting duct cannot respond to vasopressin, so aquaporin-2 is not inserted and water is lost despite maximal vasopressin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which drug combination is best; evidence is retrospective.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Polyuria and polydipsia; infants with fever, vomiting, constipation, failure to thrive.</li><li>Recurrent hypernatraemic dehydration.</li><li>Acquired disease in adults on lithium, or with hypercalcaemia, hypokalaemia or chronic kidney disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Central diabetes insipidus", "Urine concentrates after desmopressin"],["Primary polydipsia", "Low plasma sodium; urine concentrates on deprivation"],["Diabetes mellitus", "Glycosuria and hyperglycaemia"],["Renal Fanconi syndrome", "Glycosuria, aminoaciduria, acidosis"],["Chronic kidney disease", "Raised creatinine; concentrating defect is partial"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Paired serum and urine osmolality; serum sodium, calcium, potassium, glucose, creatinine.</li><li>Response to desmopressin (urine stays dilute).</li><li>AVPR2 and AQP2 sequencing; drug history including lithium.</li></ul>
` },

{ id: "staging", title: "Nephrogenic diabetes insipidus tool", html: `
<p>Enter sodium, urine osmolality and weight: the tool guides diagnosis and treatment.</p>
<div class="calc" data-calc="ndicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Free access to water at all times, written into school and hospital plans.${r(1,2)}</li><li>Low-solute, low-sodium diet to reduce obligate urine volume.</li><li>${dr("hydrochlorothiazide")} with amiloride, or with a non-steroidal anti-inflammatory drug.</li><li>Treat the cause in acquired disease; give a written sick-day plan.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Desmopressin does not work in this condition, which is the point of the test.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: highest risk of hypernatraemic brain injury.</li><li>Adults on lithium: discuss alternatives with psychiatry; some damage is permanent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nil by mouth before surgery", "Never — plan intravenous fluids and close sodium monitoring"],["Vomiting illness", "Sick-day plan; early intravenous fluids to prevent hypernatraemia"],["Drugs seem less effective at school age", "Reported pattern; review diet, adherence and fluid access"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypernatraemic brain injury, growth failure, hydronephrosis from high urine flow, chronic kidney disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly with growth, sodium, creatinine and renal tract ultrasound.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Polyuria with hypernatraemia", [F.s("Paired osmolalities; desmopressin response"), F.a, F.d("Urine stays dilute after desmopressin?"), F.b([["Yes", F.e("Nephrogenic: free water, diet, thiazide with amiloride or NSAID")], ["No", F.e("Central diabetes insipidus or primary polydipsia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated 'gastroenteritis' labels", "Brain injury from hypernatraemia", "Check osmolalities early"],["Restricting fluids before procedures", "Rapid dehydration", "Plan intravenous fluids instead"],["Missing lithium as a cause", "Avoidable chronic disease", "Take a full drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Response to desmopressin?", "The urine stays dilute.")}
${qa("Intern/MO", "Commonest acquired cause?", "Lithium.")}
${qa("Specialist", "Why do thiazides help?", "They reduce sodium excretion and obligate water loss, lowering urine volume.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nephrogenic diabetes insipidus: a comprehensive overview (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35146976/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Treatment of nephrogenic diabetes insipidus with hydrochlorothiazide and amiloride (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/10332005/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drug options and paediatric practice data, evidence quality", "<span class='warn'>Search summary</span>", "Reviews/series"],["Genetics, acquired causes, infant presentation, desmopressin test, practical plans", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ndicalc"]], "qc")}
` }
]
});
