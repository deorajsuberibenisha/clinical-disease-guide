/* Farber disease — NEW (batch N-438, 22 Dec 2026). Related: lysosomal-storage-disorders, jia-child, inborn-errors-metabolism, hearing-loss, devdelay-child, epilepsy-child, sandhoff-disease, alpha-mannosidosis, aspiration-pneumonia, genetic-counselling. Sources (search summaries): PMC6944811 and PMC8853810 (Farber disease mimicking juvenile idiopathic arthritis — classic triad of joint involvement, subcutaneous nodules and hoarseness, nodules near joints and within the larynx, presentation usually within the first year, 36% of moderate cases initially diagnosed as juvenile idiopathic arthritis, diagnosis by ASAH1 testing or acid ceramidase activity, supportive management, stem cell transplantation as the only curative option, recombinant human acid ceramidase and gene therapy in development); NORD Farber disease; Orphanet J Rare Dis 10.1186/s13023-018-0845-z; The Rheumatologist review. The arthritic presentation and failure of anti-inflammatory treatment as a diagnostic clue, the distribution and feel of the nodules, laryngeal obstruction as a cause of death, the severe systemic form and its prognosis, the separate ASAH1 spinal muscular atrophy phenotype, and the practical management list recalled, marked. Calculator: farbcalc. */
registerPage({
id: "farber-disease",
title: "Farber disease",
subtitle: "Reviews and case reports (via search summary): a rare inherited lysosomal storage disorder whose classic triad is joint involvement, subcutaneous nodules and hoarseness, with nodules typically near or over joints and hoarseness caused by the formation of nodules within the larynx; it usually presents within the first year of life, although one reported case had arthritis-like symptoms at 30 months; the disease results from variants in ASAH1, which codes for the acid ceramidase enzyme, and affected individuals have two copies that are not functioning properly; it is often mistaken for juvenile idiopathic arthritis, with more than one third — 36% — of patients with moderate disease initially diagnosed as having juvenile idiopathic arthritis, and nodules and hoarseness are the clues that should prompt suspicion; diagnosis is confirmed by molecular genetic testing of ASAH1 or by measuring acid ceramidase enzyme activity, with histology and laryngoscopy used to support it in case reports; there is no disease-specific therapy, management is supportive and guided towards alleviation of symptoms and complications, stem cell transplantation is described as the only curative option in one review, work is ongoing to evaluate recombinant human acid ceramidase, and gene therapy is also being pursued. Recalled: the painful, swollen joints come first in many children and are genuinely arthritic in appearance, with contractures developing early, so the child is referred to rheumatology and started on anti-inflammatory treatment that does not work — the failure of a child's \"arthritis\" to respond, especially with a hoarse cry, should itself prompt re-examination for nodules; the nodules are firm, non-tender and periarticular, most easily felt over the wrists, fingers, elbows, ankles and at pressure points, and they also form in the larynx causing progressive hoarseness and sometimes stridor and airway obstruction, which is a real cause of death; the severe classical form also involves the lungs with infiltrates and respiratory failure, the liver and spleen, and the nervous system with hypotonia, regression and seizures, and these children usually die by 2–3 years, while attenuated forms survive into adolescence or adulthood with joint and nodule disease alone; a separate ASAH1 phenotype is spinal muscular atrophy with progressive myoclonic epilepsy, which shares the gene but not the nodules; management — pain control, physiotherapy to limit contractures, airway assessment with laryngoscopy and a plan for obstruction, nutritional support, transplantation considered in those without neurological involvement, and palliative care where the disease is severe.",
age: "Infants, children and adults", specs: ["rheum","paeds","ent"],
keywords: ["farber disease","acid ceramidase deficiency","asah1","subcutaneous nodules with arthritis child","hoarse cry infant","lipogranulomatosis","arthritis not responding to treatment","periarticular nodules"],
related: ["lysosomal-storage-disorders","jia-child","inborn-errors-metabolism","hearing-loss","devdelay-child","epilepsy-child","sandhoff-disease","alpha-mannosidosis","aspiration-pneumonia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby or toddler with painful swollen joints, a hoarse cry and firm nodules you can feel over the wrists, fingers and ankles has Farber disease, not juvenile idiopathic arthritis — more than a third of moderate cases are first labelled as such; acid ceramidase activity or ASAH1 testing confirms it, there is no specific drug, and the airway deserves as much attention as the joints because laryngeal nodules can obstruct.${r(1,2)}</p>
<div class="glance">
<div><h4>Joints</h4><p>Swollen, stiff.</p></div>
<div><h4>Voice</h4><p>Hoarse.</p></div>
<div><h4>Lumps</h4><p>Over joints.</p></div>
<div><h4>Trap</h4><p>Called JIA.</p></div>
<div><h4>Test</h4><p>Acid ceramidase.</p></div>
<div><h4>Risk</h4><p>Airway.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, feel the wrists, fingers and ankles of any infant with "arthritis" and listen to the cry. Nodules with hoarseness are nearly diagnostic and should stop further anti-inflammatory escalation. Arrange an airway assessment early, because laryngeal obstruction is a real cause of death, and refer for enzyme testing through a referral laboratory ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare autosomal recessive lysosomal storage disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acid ceramidase deficiency lets ceramide accumulate, producing granulomas in joints, skin, larynx, lungs and brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role and timing of stem cell transplantation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painful swollen joints with early contractures, usually in the first year.</li><li>Firm periarticular subcutaneous nodules; progressive hoarseness and stridor.</li><li>Severe form: lung infiltrates, hepatosplenomegaly, hypotonia, regression, seizures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Juvenile idiopathic arthritis", "No nodules or hoarseness; responds to treatment"],["Rheumatic fever", "Migratory arthritis, carditis, streptococcal evidence"],["Multicentric reticulohistiocytosis", "Adult onset, different histology"],["Mucopolysaccharidoses", "Urinary glycosaminoglycans, coarse features"],["ASAH1 spinal muscular atrophy with myoclonic epilepsy", "Same gene, weakness and myoclonus, no nodules"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Acid ceramidase activity; ASAH1 sequencing.</li><li>Nodule biopsy histology; laryngoscopy.</li><li>Chest imaging, liver and spleen assessment, developmental review.</li></ul>
` },

{ id: "staging", title: "Farber disease tool", html: `
<p>Enter age at onset: the tool frames severity, airway risk and treatment options.</p>
<div class="calc" data-calc="farbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pain control and physiotherapy to limit contractures.${r(1,2)}</li><li>Airway assessment with laryngoscopy and a written plan for obstruction.</li><li>Nutritional and respiratory support.</li><li>Consider stem cell transplantation where there is no neurological involvement; palliative care in severe disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific therapy; recombinant acid ceramidase and gene therapy are investigational.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Severe classical form: death usually by 2–3 years.</li><li>Attenuated forms: survival into adolescence or adulthood with joint and nodule disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Arthritis not responding to treatment", "Re-examine for nodules and listen to the voice"],["Stridor", "Urgent airway assessment; plan for obstruction"],["Deciding on transplantation", "Best considered before neurological involvement"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, contractures and disability, respiratory failure, neurological decline.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly with airway, joint, nutrition and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with arthritis and hoarse cry", [F.s("Examine for periarticular nodules; laryngoscopy; acid ceramidase"), F.a, F.d("Nodules with low enzyme activity?"), F.b([["Yes", F.e("Farber disease: ASAH1 testing, airway plan, supportive care")], ["No", F.e("Juvenile idiopathic arthritis and other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating arthritis treatment", "Years lost, no benefit", "Look for nodules and hoarseness"],["Ignoring the voice", "Airway obstruction missed", "Laryngoscopy early"],["Late transplant referral", "Neurological damage done", "Refer before central involvement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Joint involvement, subcutaneous nodules and hoarseness.")}
${qa("Intern/MO", "Which enzyme?", "Acid ceramidase.")}
${qa("Specialist", "What proportion of moderate cases are first called juvenile idiopathic arthritis?", "About 36%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Farber disease mimicking juvenile idiopathic arthritis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8853810/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NORD. Farber disease (via search summary). <a href="https://rarediseases.org/rare-diseases/farbers-disease/" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, ASAH1 genetics, misdiagnosis rate, diagnostic tests, treatment status", "<span class='warn'>Search summary</span>", "Reviews/case reports"],["Arthritic presentation and treatment failure clue, nodule distribution, airway risk, prognosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "farbcalc"]], "qc")}
` }
]
});
