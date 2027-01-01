/* Barth syndrome — NEW (batch N-435, 22 Dec 2026). Related: dilated-cardiomyopathy, cardiomyopathy-adult, acute-heart-failure, neutropenia-approach, febrile-neutropenia, muscle-weakness-approach, inborn-errors-metabolism, arrhythmia-adult, devdelay-child, genetic-counselling. Sources (search summaries): NHS Genomics Education Programme Barth syndrome knowledge hub (TAFAZZIN variants, reduced cardiolipin, diagnosis by monolysocardiolipin to cardiolipin ratio, multidisciplinary management, FDA approval of elamipretide in September 2025); Barth syndrome cardiomyopathy: targeting the mitochondria with elamipretide, Heart Fail Rev (PubMed 33001359 / 10.1007/s10741-020-10031-3 — up to 95% reduction in mature cardiolipin, elamipretide mechanism, symptom-directed current treatment); Future Cardiol 2023 (temporal evolution of the heart failure phenotype); NICE draft scope ID6545 (heart transplant among options); PMC7895793, PMC6558240; elamipretide trial protocol NCT03098797. X-linked inheritance, the triad with 3-methylglutaconic aciduria, the infancy presentation and later course, neutropenia patterns and G-CSF response, growth pattern, arrhythmic sudden death, dried blood spot testing and the practical management list recalled, marked. Calculator: barthcalc. */
registerPage({
id: "barth-syndrome",
title: "Barth syndrome",
subtitle: "Reviews and regulatory documents (via search summary): the condition results from variants in the TAFAZZIN gene, which decreases production of cardiolipin, and diagnosis is usually confirmed by cardiolipin analysis using the monolysocardiolipin to cardiolipin ratio; tafazzin deficiency results in up to a 95% reduction in levels of structurally mature cardiolipin; elamipretide crosses the mitochondrial outer membrane to localise to the inner membrane where it associates with cardiolipin, and clinical results have been called encouraging in narrative review; in September 2025 elamipretide received FDA approval for improving muscle strength in individuals with Barth syndrome, and a NICE appraisal of its clinical and cost effectiveness in England is under way with comparators being current standard care; management of children with Barth syndrome requires a multidisciplinary team approach, with heart transplant in severe cases among the cardiac management options, and current treatment is aimed at addressing the symptoms of heart failure without addressing the underlying pathology. Recalled: X-linked, so essentially all patients are boys; the classic triad is cardiomyopathy, neutropenia and skeletal myopathy, with 3-methylglutaconic aciduria as the biochemical marker; presentation is often in the first year with dilated cardiomyopathy or left ventricular non-compaction, sometimes with endocardial fibroelastosis, and heart failure in infancy is the main cause of early death, although cardiac function may improve spontaneously in survivors and then deteriorate again in adolescence; neutropenia may be persistent, intermittent or cyclical and causes mouth ulcers, gingivitis and severe bacterial infection — it responds to granulocyte colony-stimulating factor, and any fever in a boy with Barth syndrome must be treated as febrile neutropenia until the count is known; skeletal myopathy is proximal, with delayed motor milestones and marked exercise intolerance out of proportion to cardiac function; growth failure with short stature in childhood followed by a late catch-up growth spurt is characteristic, and boys are often strikingly thin with low muscle bulk; other features — hypoglycaemia in the newborn, lactic acidosis, and ventricular arrhythmia, which is a recognised cause of sudden death at any age; diagnosis — monolysocardiolipin to cardiolipin ratio on a dried blood spot is sensitive, specific and easily posted, with urine organic acids showing 3-methylglutaconic acid and TAFAZZIN sequencing for confirmation; management — heart failure treatment, arrhythmia surveillance with consideration of a defibrillator, granulocyte colony-stimulating factor and prompt antibiotics, dietetic support with frequent feeds to avoid hypoglycaemia, physiotherapy, dental care, and transplantation for refractory heart failure, with outcomes after transplant reported as good.",
age: "Newborns, children and adults", specs: ["cardio","paeds"],
keywords: ["barth syndrome","tafazzin","taz","cardiolipin","monolysocardiolipin ratio","3-methylglutaconic aciduria","boy with cardiomyopathy and neutropenia","left ventricular non-compaction"],
related: ["dilated-cardiomyopathy","cardiomyopathy-adult","acute-heart-failure","neutropenia-approach","febrile-neutropenia","muscle-weakness-approach","inborn-errors-metabolism","arrhythmia-adult","devdelay-child","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A boy with dilated cardiomyopathy or left ventricular non-compaction in the first year, neutropenia causing mouth ulcers and infections, proximal weakness with striking exercise intolerance and short stature has Barth syndrome; the monolysocardiolipin to cardiolipin ratio on a dried blood spot makes the diagnosis and can be posted, granulocyte colony-stimulating factor and immediate treatment of any fever protect against sepsis, and elamipretide has now been approved for muscle strength.${r(1,2)}</p>
<div class="glance">
<div><h4>Boys</h4><p>X-linked.</p></div>
<div><h4>Heart</h4><p>Dilated, non-compaction.</p></div>
<div><h4>Blood</h4><p>Neutropenia.</p></div>
<div><h4>Muscle</h4><p>Weak, tires fast.</p></div>
<div><h4>Test</h4><p>MLCL:CL spot.</p></div>
<div><h4>Fever</h4><p>Treat at once.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any boy with unexplained cardiomyopathy should have a blood count — neutropenia alongside heart failure points strongly to Barth syndrome, and a dried blood spot can be posted to a referral laboratory for the cardiolipin ratio. Treat every fever as febrile neutropenia until the count is known, and arrange dental and growth review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; X-linked; heart failure in infancy is the main early threat (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tafazzin remodels cardiolipin in the inner mitochondrial membrane; without mature cardiolipin, mitochondrial cristae and respiratory chain assembly fail in heart, muscle and neutrophils.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Place and value of elamipretide in routine care.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dilated cardiomyopathy or left ventricular non-compaction, often in infancy.</li><li>Neutropenia (persistent, intermittent or cyclical) with ulcers and infection.</li><li>Proximal myopathy, exercise intolerance, short stature with late catch-up.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Other mitochondrial cardiomyopathies", "Different organic acids, no neutropenia"],["Severe congenital neutropenia", "No cardiomyopathy; ELANE or HAX1"],["Duchenne muscular dystrophy", "Very high creatine kinase, later cardiomyopathy"],["Myocarditis", "Acute illness, inflammatory markers"],["Carnitine deficiency", "Low free carnitine, responds to supplementation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Monolysocardiolipin to cardiolipin ratio on dried blood spot.</li><li>Urine organic acids (3-methylglutaconic acid); TAFAZZIN sequencing.</li><li>Serial blood counts, echocardiography, ECG and Holter, glucose and lactate.</li></ul>
` },

{ id: "staging", title: "Barth syndrome tool", html: `
<p>Enter neutrophil count and ejection fraction: the tool sets out infection, cardiac and growth actions.</p>
<div class="calc" data-calc="barthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Heart failure treatment; arrhythmia surveillance and defibrillator consideration.${r(1,2)}</li><li>Granulocyte colony-stimulating factor; treat any fever immediately.</li><li>Frequent feeds to avoid hypoglycaemia; dietetic and dental care.</li><li>Physiotherapy; transplantation for refractory heart failure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Elamipretide is approved for muscle strength; heart failure drugs remain symptom-directed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: highest mortality; intensive cardiac care.</li><li>Adolescents: cardiac function may deteriorate again after childhood improvement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever in a boy with Barth syndrome", "Blood count and broad-spectrum antibiotics at once"],["Cardiac function improves then worsens", "Expected pattern — keep surveillance going through adolescence"],["Refractory heart failure", "Transplant assessment; outcomes are reported as good"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, sudden arrhythmic death, sepsis, growth failure, fatigue.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly cardiology and haematology; growth and dental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with cardiomyopathy", [F.s("Blood count; urine organic acids; dried blood spot cardiolipin ratio"), F.a, F.d("Neutropenia with raised monolysocardiolipin ratio?"), F.b([["Yes", F.e("Barth syndrome: TAFAZZIN testing, G-CSF, cardiac and growth care")], ["No", F.e("Other cardiomyopathies and mitochondrial disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking a blood count in cardiomyopathy", "Diagnosis missed", "Neutropenia is the clue"],["Treating fever routinely", "Fatal sepsis", "Assume neutropenia until proven otherwise"],["Discharging after cardiac improvement", "Later deterioration missed", "Lifelong surveillance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which lipid is abnormal?", "Cardiolipin.")}
${qa("Intern/MO", "Which blood abnormality accompanies the cardiomyopathy?", "Neutropenia.")}
${qa("Specialist", "Which test confirms it on a blood spot?", "The monolysocardiolipin to cardiolipin ratio.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Genomics Education Programme. Barth syndrome (via search summary). <a href="https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/barth-syndrome/" target="_blank" rel="noopener">GEP</a></li>
<li id="ref-2">Barth syndrome cardiomyopathy: targeting the mitochondria with elamipretide (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33001359/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["TAFAZZIN and cardiolipin, diagnostic ratio, elamipretide approval, transplant option", "<span class='warn'>Search summary</span>", "NHS GEP/reviews"],["Triad and organic aciduria, course, neutropenia management, growth pattern", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "barthcalc"]], "qc")}
` }
]
});
