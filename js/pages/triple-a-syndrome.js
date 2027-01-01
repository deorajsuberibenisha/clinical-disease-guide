/* Triple A (Allgrove) syndrome — NEW (batch N-436, 22 Dec 2026). Related: adrenal-insufficiency, achalasia-dysphagia, adrenal-function-tests, dry-eye, oropharyngeal-dysphagia, hypoglycaemia-adult, congenital-adrenal-hyperplasia, devdelay-child, neonatal-hypoglycaemia, genetic-counselling. Sources (search summaries): Flokas ME et al. Triple A syndrome (Allgrove syndrome): improving outcomes with a multidisciplinary approach, Pediatr Health Med Ther 2019 (10.2147/PHMT.S173081 — multidisciplinary diagnosis, management and follow-up; no definitive treatment; early diagnosis prevents unnecessary investigation); StatPearls NBK560701 (perioperative stress-dose glucocorticoids necessary for all patients undergoing surgery); MedlinePlus Genetics triple A syndrome (AAAS on 12q13, ALADIN, >90% detection, cases without AAAS variants); Pogliaghi et al. 2019 overview; PMC5705786; Front Endocrinol 2024 mini-review. The order of appearance of alacrima, achalasia and adrenal failure, the glucocorticoid-first pattern with preserved mineralocorticoid function, hypoglycaemic presentation, the later neurological syndrome, associated skin findings, and the practical management and sibling Schirmer testing recalled, marked. Calculator: aaacalc. */
registerPage({
id: "triple-a-syndrome",
title: "Triple A (Allgrove) syndrome",
subtitle: "Reviews (via search summary): a rare autosomal recessive disorder marked by alacrima, achalasia and ACTH-resistant adrenal insufficiency, caused by mutation in the AAAS gene on chromosome 12q13, whose protein is called ALADIN; AAAS mutations are identified in more than 90% of individuals and families, and some patients have no AAAS variant, pointing to other genetic causes; prevalence is estimated at about 1 in 1 million and may be under-reported; patients vary in clinical severity, manifestations and age of onset even among individuals sharing the same causative variant, neurological involvement is common, and adrenal insufficiency is the most common cause of debilitation and mortality; with no definitive treatment, management focuses on the individual presenting signs and symptoms, and early diagnosis can prevent unnecessary investigations and inappropriate treatments; perioperative treatment with stress doses of glucocorticoids is necessary for all patients undergoing surgery. Recalled: the order of appearance matters clinically — alacrima is present from birth and is the earliest and most constant feature, yet it is almost never noticed, so a child who cries without tears and has recurrent \"dry eyes\" or corneal problems should raise the question years before anything else happens; achalasia usually appears in the first decade with vomiting, dysphagia and failure to thrive and is often treated in isolation; adrenal insufficiency typically appears between 2 and 10 years and classically presents as hypoglycaemic seizures or collapse during an intercurrent illness, which can kill — glucocorticoid deficiency usually comes first and mineralocorticoid function is often preserved, so electrolytes may be normal and a short Synacthen test is needed rather than reliance on sodium and potassium; the neurological features develop later and include a progressive polyneuropathy, optic atrophy, autonomic dysfunction with poor pupillary responses and abnormal sweating, cerebellar ataxia, parkinsonism, bulbar weakness and amyotrophy, which is why some patients are first seen by neurologists; other features — hyperkeratosis of the palms and soles, dental and cranial anomalies; management — lifelong hydrocortisone replacement with a stress dose plan and an emergency card, fludrocortisone only if mineralocorticoid deficiency develops, pneumatic dilatation or Heller myotomy for achalasia, artificial tears and ocular surface care for alacrima, physiotherapy and aids for the neuropathy, and testing of siblings, since alacrima can be detected with a simple Schirmer test.",
age: "Infants, children and adults", specs: ["endo","gi","neuro"],
keywords: ["triple a syndrome","allgrove syndrome","alacrima","achalasia with adrenal insufficiency","crying without tears","aaas gene","aladin","hypoglycaemic seizure child adrenal"],
related: ["adrenal-insufficiency","achalasia-dysphagia","adrenal-function-tests","dry-eye","oropharyngeal-dysphagia","hypoglycaemia-adult","congenital-adrenal-hyperplasia","devdelay-child","neonatal-hypoglycaemia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who has cried without tears since birth, has been treated for achalasia, and then collapses with hypoglycaemia during a simple illness has triple A syndrome — alacrima comes first and is almost never noticed, adrenal failure is what kills, and because glucocorticoid deficiency usually precedes mineralocorticoid deficiency the electrolytes can be entirely normal, so a short Synacthen test is needed rather than reassurance from sodium and potassium.${r(1,2)}</p>
<div class="glance">
<div><h4>First</h4><p>No tears.</p></div>
<div><h4>Then</h4><p>Achalasia.</p></div>
<div><h4>Danger</h4><p>Adrenal failure.</p></div>
<div><h4>Salt</h4><p>Often normal.</p></div>
<div><h4>Test</h4><p>Synacthen.</p></div>
<div><h4>Later</h4><p>Neuropathy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about tears in any child being investigated for achalasia, and do a Schirmer test — it costs almost nothing and can make the diagnosis. Any such child needs adrenal testing before they present collapsed with hypoglycaemia. Give the family hydrocortisone with a written stress-dose plan and an emergency card ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 1 million; likely under-reported; AAAS variants in over 90% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ALADIN is a nuclear pore protein; its loss impairs nuclear import of DNA repair and antioxidant proteins, making adrenal, neuronal and oesophageal tissues vulnerable.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Why severity varies within the same genotype.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Alacrima from birth; recurrent dry eye and corneal problems.</li><li>Achalasia in the first decade with vomiting and failure to thrive.</li><li>Adrenal insufficiency from about 2–10 years, often as hypoglycaemic collapse; later neuropathy, ataxia, optic atrophy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Isolated achalasia", "Normal tears and adrenal function"],["Addison disease", "Autoantibodies, no alacrima or achalasia"],["Adrenoleukodystrophy", "Very long chain fatty acids, boys, white matter disease"],["Familial glucocorticoid deficiency", "No achalasia or alacrima; MC2R or MRAP"],["Riley–Day syndrome", "Autonomic crises, Ashkenazi ancestry, ELP1"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Schirmer test; barium swallow and manometry.</li><li>Morning cortisol with ACTH and a short Synacthen test; glucose.</li><li>AAAS sequencing; nerve conduction studies and ophthalmology when indicated.</li></ul>
` },

{ id: "staging", title: "Triple A syndrome tool", html: `
<p>Enter cortisol and glucose: the tool guides replacement and the rest of the work-up.</p>
<div class="calc" data-calc="aaacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifelong hydrocortisone with a stress-dose plan and emergency card.${r(1,2)}</li><li>Fludrocortisone only if mineralocorticoid deficiency develops.</li><li>Pneumatic dilatation or Heller myotomy for achalasia.</li><li>Artificial tears and ocular surface care; physiotherapy for neuropathy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stress-dose glucocorticoids are necessary for every operation, including dilatation for achalasia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings: screen with a Schirmer test and adrenal assessment.</li><li>Adults: progressive neurological disease dominates.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypoglycaemic seizure during illness", "Glucose then hydrocortisone; confirm adrenal failure afterwards"],["Normal electrolytes", "Do not exclude adrenal insufficiency — test cortisol"],["Surgery for achalasia", "Perioperative stress-dose steroid cover"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, aspiration and malnutrition, corneal damage, progressive neurological disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly endocrine review; ophthalmology, gastroenterology and neurology as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with achalasia or unexplained hypoglycaemia", [F.s("Ask about tears; Schirmer test; morning cortisol and Synacthen"), F.a, F.d("Alacrima with cortisol deficiency?"), F.b([["Yes", F.e("Triple A syndrome: hydrocortisone, AAAS testing, sibling screening")], ["No", F.e("Other causes of achalasia or adrenal failure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about tears", "Diagnosis missed for years", "Ask and do a Schirmer test"],["Relying on electrolytes", "Adrenal failure missed", "Mineralocorticoid function is often preserved"],["Surgery without steroid cover", "Adrenal crisis", "Stress dose for every procedure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which three features?", "Alacrima, achalasia and adrenal insufficiency.")}
${qa("Intern/MO", "Which appears first?", "Alacrima, from birth.")}
${qa("Specialist", "Why can electrolytes be normal?", "Glucocorticoid deficiency usually precedes mineralocorticoid deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Triple A syndrome: improving outcomes with a multidisciplinary approach (via search summary). <a href="https://www.dovepress.com/triple-a-syndrome-allgrove-syndrome-improving-outcomes-with-a-multidis-peer-reviewed-fulltext-article-PHMT" target="_blank" rel="noopener">Dove Press</a></li>
<li id="ref-2">MedlinePlus Genetics. Triple A syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/triple-a-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAAS genetics and detection rate, variability, perioperative steroid rule", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Order of features, glucocorticoid-first pattern, neurological syndrome, practical care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aaacalc"]], "qc")}
` }
]
});
