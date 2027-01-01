/* Small intestinal bacterial overgrowth — NEW (batch N-458, 22 Dec 2026). Related: ibs-adult, coeliac-malabsorption, bile-acid-diarrhoea, short-bowel-syndrome, chronic-intestinal-pseudo-obstruction, vitamin-b12-deficiency, gastroparesis, microscopic-colitis, crohns-adult, diverticular-disease. Sources (search summaries): ACG clinical guideline on small intestinal bacterial overgrowth, Pimentel et al., Am J Gastroenterol 2020;115:165-178, 10.14309/ajg.0000000000000501 (hydrogen breath testing with glucose or lactulose in irritable bowel syndrome and in symptomatic patients with prior abdominal surgery, conditional on very low quality evidence; advice against testing asymptomatic proton pump inhibitor users; positivity at a rise of at least 20 parts per million above baseline within 90 minutes; methane testing for intestinal methanogen overgrowth in constipation; antibiotics for symptomatic patients, with rifaximin 550 mg three times daily in the patient summary; variability of breath-test methods and definitions); PMC10132719 and guideline summaries. The full text was not retrieved. The risk of over-diagnosis in irritable bowel syndrome and the primacy of finding a predisposing cause, the list of those causes, malabsorption as the distinguishing feature with the low B12 and high folate pattern, the practical antibiotic choices and cyclical therapy, and the expectation of relapse recalled, marked. Calculator: sibocalc. */
registerPage({
id: "small-intestinal-bacterial-overgrowth",
title: "Small intestinal bacterial overgrowth",
subtitle: "American College of Gastroenterology guideline (via search summary): the 2020 guideline by Pimentel and colleagues suggests hydrogen breath testing, with glucose or lactulose, for small intestinal bacterial overgrowth in patients with irritable bowel syndrome and also in symptomatic patients with prior abdominal surgery, both conditional recommendations based on very low quality evidence, and advises against breath testing in asymptomatic people taking proton pump inhibitors; the positivity criterion cited is a rise in exhaled hydrogen of at least 20 parts per million above baseline within 90 minutes of the oral substrate; for constipation the guideline suggests methane testing using glucose or lactulose breath tests to diagnose overgrowth of methane-producing organisms, termed intestinal methanogen overgrowth; antibiotics are suggested for symptomatic patients to eradicate overgrowth, again on low-quality evidence, and the patient summary lists rifaximin 550 mg three times daily; the evidence behind these recommendations is weak and the guideline itself notes that breath-test methods and positivity definitions vary across the literature. Recalled: the clinical error that matters most is diagnosing this condition in people who simply have irritable bowel syndrome and treating them with repeated antibiotic courses, because bloating, distension and loose stools are shared by both and the breath test is poorly specific — so the question to ask before testing is whether there is a PREDISPOSING CAUSE, since this is a consequence of something else rather than a primary disease, and without one the diagnosis should be held lightly; the predisposing causes worth naming are anatomical stasis from previous surgery with a blind loop, strictures, adhesions or diverticula, motility failure from diabetic autonomic neuropathy, scleroderma, hypothyroidism or chronic intestinal pseudo-obstruction, loss of the ileocaecal valve after right hemicolectomy, and loss of gastric acid from long-term acid suppression, and finding and correcting the cause does more than any antibiotic; the feature that distinguishes genuine overgrowth from irritable bowel syndrome is MALABSORPTION, so steatorrhoea, weight loss, a low vitamin B12 with a paradoxically HIGH folate because bacteria synthesise folate, low fat-soluble vitamins and iron deficiency point to the real thing; the treatment approach in practice is a 10 to 14 day antibiotic course, with rifaximin the best studied but expensive, while metronidazole and co-trimoxazole are affordable alternatives, combined with nutritional repletion and, where the cause cannot be corrected, cyclical antibiotics rotating agents to limit resistance; and relapse is the norm when the underlying cause persists, which should be explained at the outset rather than treated as failure.",
age: "Adults, occasionally children", specs: ["gi","medicine"],
keywords: ["small intestinal bacterial overgrowth","sibo","bloating with malabsorption","hydrogen breath test 20 ppm","low b12 with high folate","blind loop syndrome","rifaximin 550 mg","find the predisposing cause"],
related: ["ibs-adult","coeliac-malabsorption","bile-acid-diarrhoea","short-bowel-syndrome","chronic-intestinal-pseudo-obstruction","vitamin-b12-deficiency","gastroparesis","microscopic-colitis","crohns-adult","diverticular-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Before testing, ask what has PREDISPOSED the patient — a blind loop, stricture, lost ileocaecal valve, dysmotility or long-term acid suppression — because this is a consequence of something else, not a primary disease. What separates genuine overgrowth from irritable bowel syndrome is MALABSORPTION: steatorrhoea, weight loss, and a low vitamin B12 with a paradoxically HIGH folate.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Why this patient?</p></div>
<div><h4>Clue</h4><p>B12 low, folate high.</p></div>
<div><h4>Test</h4><p>20 ppm, 90 min.</p></div>
<div><h4>Drug</h4><p>Rifaximin.</p></div>
<div><h4>Cheap</h4><p>Metronidazole.</p></div>
<div><h4>Expect</h4><p>Relapse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where breath testing may be unavailable, use the clinical pattern: bloating and diarrhoea WITH malabsorption in someone who has had bowel surgery, a stricture, diabetic autonomic neuropathy or long-term acid suppression. ${dr("rifaximin")} is best studied but expensive, so ${dr("metronidazole")} or ${dr("cotrimoxazole")} for 10 to 14 days are reasonable. Correct the cause where you can, and say at the outset that relapse is expected ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Excessive small bowel bacteria, almost always secondary to another problem ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Stasis, loss of acid or of the ileocaecal valve allows colonic-type bacteria to colonise the small bowel, deconjugating bile salts and consuming vitamin B12 while synthesising folate.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Breath-test methods and positivity definitions vary, and the evidence is of very low quality.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bloating, distension, flatulence and loose stools, shared with irritable bowel syndrome.</li><li>Malabsorption: steatorrhoea, weight loss, low vitamin B12 with high folate, low fat-soluble vitamins, iron deficiency.</li><li>Features of the predisposing cause: previous surgery, stricture, dysmotility, acid suppression.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Irritable bowel syndrome", "No malabsorption; normal nutritional indices"],["Coeliac disease", "Serology and duodenal biopsy"],["Bile acid diarrhoea", "Response to a bile acid sequestrant; SeHCAT"],["Pancreatic exocrine insufficiency", "Low faecal elastase"],["Giardiasis", "Stool antigen or duodenal aspirate"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hydrogen breath test with glucose or lactulose, positive at a rise of at least 20 parts per million above baseline within 90 minutes; methane testing where there is constipation.</li><li>Vitamin B12, folate, iron studies, fat-soluble vitamins, albumin, faecal elastase, coeliac serology.</li><li>Imaging for blind loops, strictures or diverticula; assessment for dysmotility and thyroid function.</li></ul>
` },

{ id: "staging", title: "Bacterial overgrowth tool", html: `
<p>Enter breath test rise, B12 and folate, and note predisposing causes: the tool weighs the diagnosis.</p>
<div class="calc" data-calc="sibocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Find and correct the predisposing cause — this does more than any antibiotic.${r(1,2)}</li><li>A 10 to 14 day antibiotic course: ${dr("rifaximin")} 550 mg three times daily is best studied; ${dr("metronidazole")} or ${dr("cotrimoxazole")} are affordable alternatives.</li><li>Nutritional repletion with vitamin B12, iron and fat-soluble vitamins.</li><li>Where the cause cannot be corrected, cyclical antibiotics rotating agents to limit resistance; explain that relapse is expected.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review the need for long-term acid suppression, which predisposes to overgrowth.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients on proton pump inhibitors without symptoms: do not test.</li><li>Patients with constipation: test for methane.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Positive test, no predisposing cause", "Hold the diagnosis lightly; reconsider irritable bowel syndrome"],["Repeated antibiotic courses", "Look again for a correctable cause"],["High folate with low B12", "Strongly supports genuine overgrowth"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition and weight loss, vitamin B12 and fat-soluble vitamin deficiency, osteomalacia, antibiotic resistance and Clostridioides difficile infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess symptoms and nutrition after each course; repeat nutritional indices periodically.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloating and loose stools with weight loss", [F.s("Look for a predisposing cause; B12, folate, iron, elastase, coeliac serology; breath test if available"), F.a, F.d("Malabsorption with a predisposing cause?"), F.b([["Yes", F.e("Treat as bacterial overgrowth: antibiotics, nutritional repletion, correct the cause")], ["No", F.e("Irritable bowel syndrome or another diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing it in plain irritable bowel syndrome", "Repeated needless antibiotics", "Require malabsorption and a cause"],["Ignoring the cause", "Inevitable relapse", "Correct stasis, valve loss or acid suppression"],["Missing the B12 and folate pattern", "A free diagnostic clue lost", "Check both together"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which vitamin pattern is characteristic?", "Low vitamin B12 with high folate.")}
${qa("Intern/MO", "What is the breath test threshold?", "A rise of at least 20 parts per million within 90 minutes.")}
${qa("Specialist", "Which drug is best studied?", "Rifaximin 550 mg three times daily.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACG clinical guideline: small intestinal bacterial overgrowth (via search summary). <a href="https://www.spg.pt/wp-content/uploads/2023/03/ACG-Clinical-Guideline-Small-Intestinal-Bacterial-Overgrowth.pdf" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-2">Small intestinal bacterial overgrowth: clinical features and management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31584459/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing recommendations and their conditional status, positivity threshold, methane testing in constipation, antibiotic advice and rifaximin dose, variability of methods", "<span class='warn'>Search summary</span>", "ACG 2020"],["Over-diagnosis risk and primacy of the predisposing cause, list of causes, malabsorption with the B12 and folate pattern, affordable antibiotic alternatives and cyclical therapy, expected relapse", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sibocalc"]], "qc")}
` }
]
});
