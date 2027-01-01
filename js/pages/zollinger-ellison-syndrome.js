/* Zollinger-Ellison syndrome — NEW (batch N-460, 22 Dec 2026). Related: menetrier-disease, multiple-endocrine-neoplasia, neuroendocrine-tumours, perforated-peptic-ulcer, insulinoma, hypoglycaemia-adult, sepsis-adult, gas-gangrene, thyroid-adult, insulin-autoimmune-syndrome. Sources (search summaries): PMC5757869 and PMC3482635 reviews (fasting gastrin sensitivity 98 to 100% with poor specificity; requirement for both hypergastrinaemia and acid hypersecretion; fasting pH 2 or below with gastrin above 1,000 pg/mL as confirmatory; secretin test off proton pump inhibitors with a rise above 120 pg/mL giving 94% sensitivity and 100% specificity; false positives in achlorhydria; long-term proton pump inhibitor use causing hypergastrinaemia in 80 to 100%; a case of duodenal perforation after 5 days off the drug); NIH series of 293 patients (secretin as first-line provocative test, calcium test where secretin is negative); Mayo Clinic patient information (chromogranin A high in most gastrinomas; proton pump inhibitors first line; higher doses in multiple endocrine neoplasia type 1 because hypercalcaemia drives acid output); AMBOSS gastrinoma summary. No 2024 guideline was surfaced. The badly behaving ordinary ulcer and the centrality of diarrhoea, the secretory mechanism mimicking malabsorption, the trap of testing on treatment and the need for supervised withdrawal, the proportion belonging to multiple endocrine neoplasia type 1 with parathyroidectomy first, and the need for sustained high-dose acid suppression recalled, marked. Calculator: zesyncalc. */
registerPage({
id: "zollinger-ellison-syndrome",
title: "Zollinger-Ellison syndrome",
subtitle: "Reviews and series (via search summary): fasting serum gastrin is the usual first test with a sensitivity of 98 to 100% across various series, but specificity is the weak point because the level can be raised by three different processes, so diagnosis needs BOTH a high fasting gastrin and gastric acid hypersecretion, since numerous unrelated conditions cause one or the other alone, and one summary states that a fasting pH of 2 or below with a fasting gastrin above 1,000 pg/mL confirms the diagnosis while a secretin stimulation test is obtained when results are unclear; a secretin test performed off proton pump inhibitors showing a rise in serum gastrin of more than 120 pg/mL has a sensitivity of 94% and a specificity of 100%, and a National Institutes of Health series of 293 patients argues that secretin stimulation should be the first-line provocative test with the calcium test considered when secretin is negative but suspicion remains strong, while false positives are documented in achlorhydria; long-term proton pump inhibitor use causes fasting hypergastrinaemia in 80 to 100% of patients without the syndrome, and although guidance often involves stopping the drug before testing, one case report describes a duodenal perforation after 5 days off the drug in preparation for a secretin test, so any withdrawal should be supervised; chromogranin A is a supportive marker and is high in most people with gastrinomas; work-up should assess for underlying multiple endocrine neoplasia type 1; proton pump inhibitors are the first line of treatment, and in patients with multiple endocrine neoplasia type 1 hypercalcaemia drives acid output so higher doses may be required; no 2024 guideline was surfaced. Recalled: the clue that should raise the diagnosis in ordinary practice is not the textbook picture of multiple distal duodenal ulcers but the ORDINARY ulcer that behaves badly — an ulcer that recurs after eradication of Helicobacter pylori, that is large, that bleeds or perforates, that sits beyond the first part of the duodenum, or that comes with DIARRHOEA, which is present in most patients and is often the only symptom, improving dramatically on a proton pump inhibitor in a way that misleads the clinician into thinking the problem is solved; the diarrhoea is secretory and caused by the acid load inactivating pancreatic enzymes and damaging the mucosa, so it looks like malabsorption and is frequently investigated as coeliac disease; the trap that ruins the work-up is that the very drug controlling the symptoms is the drug that invalidates the gastrin test, and patients are commonly tested while taking it, so a raised gastrin is then meaningless and the diagnosis is either missed or wrongly made, which is why withdrawal must be planned with acid cover and close supervision rather than done casually; the reason the diagnosis is worth pursuing rather than simply treating the acid is that a quarter of cases belong to multiple endocrine neoplasia type 1, where the finding changes surveillance for the whole family and where parathyroidectomy may be needed FIRST because hypercalcaemia drives gastrin, and because the tumour itself may be resectable and is malignant in a substantial proportion; and the practical management point is that these patients need proton pump inhibitor doses far above the usual, often double or more, titrated against symptoms, and that the dose should not be reduced to standard just because symptoms settle.",
age: "Adults", specs: ["gi","endo","surg"],
keywords: ["zollinger-ellison syndrome","gastrinoma","ulcer that behaves badly","diarrhoea with ulcer disease","gastrin raised by proton pump inhibitors","secretin test off the drug","men1 in a quarter of cases","high-dose acid suppression"],
related: ["menetrier-disease","multiple-endocrine-neoplasia","neuroendocrine-tumours","perforated-peptic-ulcer","insulinoma","hypoglycaemia-adult","sepsis-adult","gas-gangrene","thyroid-adult","insulin-autoimmune-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect it in an ORDINARY ulcer that behaves badly: recurring after Helicobacter eradication, large, bleeding, perforating, beyond the first part of the duodenum — or with DIARRHOEA, which most patients have and which often dominates. The trap: the proton pump inhibitor that controls the symptoms also invalidates the gastrin test, so withdrawal must be planned with cover, never casual.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Bad ulcer.</p></div>
<div><h4>Also</h4><p>Diarrhoea.</p></div>
<div><h4>Need</h4><p>Gastrin AND acid.</p></div>
<div><h4>Trap</h4><p>Tested on PPI.</p></div>
<div><h4>Check</h4><p>Calcium, MEN1.</p></div>
<div><h4>Dose</h4><p>Double or more.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, think of this when an ulcer recurs after Helicobacter eradication or comes with unexplained diarrhoea. Do not measure gastrin while the patient takes ${dr("omeprazole")}, since 80 to 100% of such patients have a raised level; plan withdrawal with supervision and acid cover, because perforation has followed casual stopping. Check CALCIUM in every case, as a quarter belong to multiple endocrine neoplasia type 1 ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A gastrin-secreting tumour causing acid hypersecretion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autonomous gastrin secretion drives parietal cell mass and acid output; the acid load inactivates pancreatic enzymes and damages small bowel mucosa, producing secretory diarrhoea.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No current guideline was surfaced and thresholds come from series rather than trials.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Ulcer disease that recurs after eradication, is large, bleeds, perforates or sits distal to the first part of the duodenum.</li><li>DIARRHOEA in most patients, sometimes the only symptom, improving dramatically on acid suppression.</li><li>Features of multiple endocrine neoplasia type 1: hypercalcaemia, pituitary disease, family history.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Helicobacter-related ulcer", "Responds to eradication and stays healed"],["Proton pump inhibitor-induced hypergastrinaemia", "Gastrin raised but acid output LOW"],["Atrophic gastritis or pernicious anaemia", "Achlorhydria with high gastrin"],["Coeliac disease", "Serology and biopsy; no acid hypersecretion"],["Ménétrier disease", "Giant gastric folds with protein loss"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting serum gastrin AND documentation of acid hypersecretion — a fasting pH of 2 or below; gastrin above 1,000 pg/mL with that pH is confirmatory.</li><li>Secretin stimulation off proton pump inhibitors where results are unclear: a rise above 120 pg/mL is 94% sensitive and 100% specific; a calcium test where secretin is negative but suspicion remains.</li><li>Chromogranin A; calcium, parathyroid hormone and prolactin to screen for multiple endocrine neoplasia type 1; cross-sectional and functional imaging to localise the tumour.</li></ul>
` },

{ id: "staging", title: "Gastrinoma tool", html: `
<p>Enter gastrin, gastric pH and calcium and note the ulcer features: the tool judges the diagnosis and the testing conditions.</p>
<div class="calc" data-calc="zesyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-dose ${dr("omeprazole")} or another proton pump inhibitor, often double the usual dose or more, titrated against symptoms — do not reduce to standard dose once symptoms settle.${r(1,2)}</li><li>Screen for multiple endocrine neoplasia type 1; where present, PARATHYROIDECTOMY may be needed first, since hypercalcaemia drives gastrin.</li><li>Localise and consider resection; ${dr("octreotide")} for unresectable disease.</li><li>Plan any drug withdrawal for testing with supervision and acid cover.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Acid suppression is lifelong unless the tumour is cured; the dose is higher than for ordinary ulcer disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple endocrine neoplasia type 1: about a quarter of cases; surveillance changes for the family.</li><li>Patients with achlorhydria: secretin test false positives are documented.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Gastrin measured on treatment", "The result is meaningless — plan supervised withdrawal"],["Symptoms settle on treatment", "Do not assume the problem is solved or reduce the dose"],["Hypercalcaemia present", "Treat the parathyroids first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulcer bleeding and perforation, oesophagitis and stricture, malabsorption, metastatic disease, complications of multiple endocrine neoplasia type 1.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review and acid control, imaging surveillance, family screening where multiple endocrine neoplasia type 1 is confirmed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ulcer that behaves badly, or ulcer with diarrhoea", [F.s("Check whether the patient is on a proton pump inhibitor; plan supervised withdrawal; measure fasting gastrin with gastric pH, plus calcium and chromogranin A"), F.a, F.d("High gastrin WITH acid hypersecretion?"), F.b([["Yes", F.e("Gastrinoma: high-dose acid suppression, screen for MEN1, localise and consider resection")], ["No", F.e("Consider proton pump inhibitor effect, atrophic gastritis or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing gastrin on treatment", "Result uninterpretable", "Plan supervised withdrawal with cover"],["Ignoring diarrhoea", "The commonest symptom missed", "Ask about it in every refractory ulcer"],["Not checking calcium", "MEN1 and the family missed", "Check calcium in every case"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which symptom is present in most patients?", "Diarrhoea.")}
${qa("Intern/MO", "Why can gastrin mislead?", "Proton pump inhibitors raise it in most patients.")}
${qa("Specialist", "What must be treated first in MEN1?", "The hyperparathyroidism, since hypercalcaemia drives gastrin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Zollinger-Ellison syndrome: diagnosis and management (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5757869" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Gastrinoma: diagnostic testing (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3482635" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gastrin sensitivity and specificity, requirement for acid hypersecretion, confirmatory thresholds, secretin and calcium testing, proton pump inhibitor interference and the perforation case, chromogranin A, MEN1 dosing", "<span class='warn'>Search summary</span>", "Reviews/NIH series"],["The badly behaving ulcer and centrality of diarrhoea, secretory mechanism, trap of testing on treatment, MEN1 proportion with parathyroidectomy first, sustained high-dose suppression", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "zesyncalc"]], "qc")}
` }
]
});
