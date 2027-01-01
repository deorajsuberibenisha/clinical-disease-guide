/* Narcotic bowel syndrome — NEW (batch N-458, 22 Dec 2026). Related: opioid-tapering-chronic-pain, opioid-use-disorder, chronic-pain, ibs-adult, somatic-symptom-adult, constipation-adult, nausea-vomiting-adult, cyclical-vomiting, gastroparesis, chronic-intestinal-pseudo-obstruction. Sources (search summaries): Rome IV-based criteria as summarised by MDCalc and Medical Algorithms (chronic or frequently recurring abdominal pain most days treated with acute high-dose or chronic narcotics, no other explanatory diagnosis, at least two of three further features including worsening or incomplete resolution with escalating doses and a soar-and-crash pattern; at least 6 months since onset with criteria met in the prior 3 months; alarm features of gastrointestinal bleeding, unexplained iron deficiency anaemia and unintentional weight loss; use only where structural, mechanical, metabolic and systemic causes are absent; non-opiate strategies such as neuromodulators and behavioural treatment before withdrawal; supervised detoxification with other providers or programmes); StatPearls NBK493207 (most patients improve once opioids are withdrawn); PMC6374852 and PMC7266404 (hyperalgesia in about 5 to 6% of chronic opioid users); Br J Hosp Med expert opinion on opioid-induced constipation. The full Rome IV text and a tapering protocol were not retrieved. The paradox that the opioid causes the pain and its clinical signature, the central sensitisation explanation, the programme that begins before withdrawal with neuromodulators and explicit agreement, the transient worsening during withdrawal and the need to warn about it, and the value of a written emergency department plan recalled, marked. Calculator: nbscalc2. */
registerPage({
id: "narcotic-bowel-syndrome",
title: "Narcotic bowel syndrome",
subtitle: "Rome IV-based criteria and reviews (via search summary): diagnosis requires chronic or frequently recurring abdominal pain occurring most days that has been treated with acute high-dose or chronic narcotics, with no other diagnosis explaining the pain, and at least two of three further features including pain that worsens or incompletely resolves with continued or escalating doses of narcotics and a soar-and-crash pattern, the temporal criteria being at least 6 months since onset of symptoms with criteria met in the prior 3 months; alarm features requiring a full work-up for other causes include signs or symptoms of gastrointestinal bleeding, unexplained iron deficiency anaemia and unintentional weight loss, and the diagnosis should only be made in patients without signs or symptoms suggestive of a structural, mechanical, metabolic or systemic cause; initiating non-opiate pain management strategies such as neuromodulators and behavioural treatments prior to narcotic withdrawal is an important step, and working with other providers or programmes to aid supervised detoxification should be considered, while a review notes that most patients will experience an improvement in their pain once opioids have been withdrawn; prevalence estimates vary, with hyperalgesia reported in about 6% of patients taking opioids chronically in one source and approximately 5% in another, and neither the full Rome IV text nor a specific tapering protocol was retrieved. Recalled: the paradox at the centre of this condition is the thing clinicians find hardest to accept and patients hardest to hear — the opioid is CAUSING the pain it is being given for, so every dose increase produces brief relief followed by worse pain, and the clinical signature is exactly that pattern of transient improvement after each dose with escalating baseline pain, repeated emergency attendances for parenteral opioid, and a normal or unremarkable set of investigations accumulated over years; the mechanism worth explaining to the patient is central sensitisation with up-regulation of pronociceptive pathways, the same process as opioid-induced hyperalgesia elsewhere, which is why the pain is diffuse, constant and out of proportion to any finding; the practical approach that works is never an abrupt stop but a planned programme that begins BEFORE withdrawal — start a neuromodulator such as a tricyclic or duloxetine, add psychological treatment, explain the paradox explicitly and obtain the patient's agreement, then taper the opioid over weeks with a benzodiazepine-free plan and clonidine for autonomic withdrawal symptoms, with laxatives and antiemetics as needed; the trap is that withdrawal transiently worsens the pain, which the patient reads as proof that the opioid was needed, so warning them of this in advance is what prevents the programme collapsing; and the clinicians who most often perpetuate the syndrome are those in emergency departments, so a written management plan in the notes saying that parenteral opioid is not to be given is a practical and kind intervention.",
age: "Adults", specs: ["gi","psych","medicine"],
keywords: ["narcotic bowel syndrome","opioid-induced gastrointestinal hyperalgesia","pain worse with escalating opioid","soar and crash pattern","the opioid is causing the pain","taper with neuromodulators first","withdrawal worsens pain transiently","written emergency department plan"],
related: ["opioid-tapering-chronic-pain","opioid-use-disorder","chronic-pain","ibs-adult","somatic-symptom-adult","constipation-adult","nausea-vomiting-adult","cyclical-vomiting","gastroparesis","chronic-intestinal-pseudo-obstruction"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The opioid is CAUSING the pain it is being given for: each dose brings brief relief then worse pain, the baseline climbs, and years of investigations are normal. Do not stop abruptly — start a neuromodulator and psychological treatment FIRST, explain the paradox, then taper, warning the patient that withdrawal transiently worsens the pain.${r(1,2)}</p>
<div class="glance">
<div><h4>Paradox</h4><p>Drug makes pain.</p></div>
<div><h4>Pattern</h4><p>Soar and crash.</p></div>
<div><h4>Tests</h4><p>All normal.</p></div>
<div><h4>First</h4><p>Neuromodulator.</p></div>
<div><h4>Then</h4><p>Slow taper.</p></div>
<div><h4>Warn</h4><p>It gets worse first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, write a management plan in the notes stating that parenteral opioid is not to be given, because emergency attendances are what perpetuate this syndrome. Start ${dr("amitriptyline")} or another neuromodulator and arrange psychological support BEFORE tapering, explain the paradox plainly, and warn the patient that the pain worsens briefly during withdrawal — that warning is what keeps the plan from collapsing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Opioid-induced gastrointestinal hyperalgesia; about 5 to 6% of chronic opioid users ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Central sensitisation with up-regulation of pronociceptive pathways, the same process as opioid-induced hyperalgesia elsewhere, so the pain is diffuse and out of proportion to findings.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No tapering protocol was retrieved and prevalence estimates vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chronic or frequently recurring abdominal pain most days in someone on high-dose or chronic opioids, with no other explanatory diagnosis.</li><li>Pain that worsens or incompletely resolves with continued or escalating doses; a soar-and-crash pattern after each dose.</li><li>Repeated emergency attendances for parenteral opioid; normal investigations accumulated over years; nausea, vomiting, bloating and constipation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Chronic pancreatitis", "Imaging and exocrine testing"],["Irritable bowel syndrome", "Pain related to defecation; no opioid escalation pattern"],["Cannabinoid hyperemesis", "Cannabis use; relief with hot bathing"],["Chronic intestinal pseudo-obstruction", "Dilated bowel on imaging, manometry"],["Adhesive obstruction", "Obstruction on imaging; surgical history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Apply the criteria deliberately, including the temporal requirement of at least 6 months with criteria met in the prior 3 months.</li><li>Exclude alarm features: gastrointestinal bleeding, unexplained iron deficiency anaemia, unintentional weight loss.</li><li>Sufficient investigation to exclude structural, mechanical, metabolic and systemic causes — then stop investigating.</li></ul>
` },

{ id: "staging", title: "Narcotic bowel tool", html: `
<p>Enter daily opioid dose and duration and note the features: the tool applies the criteria and plans the taper.</p>
<div class="calc" data-calc="nbscalc2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain the paradox explicitly and obtain the patient's agreement before changing anything.${r(1,2)}</li><li>Start non-opioid treatment FIRST: a neuromodulator such as a tricyclic or duloxetine, plus behavioural and psychological treatment.</li><li>Then taper the opioid over weeks, with clonidine for autonomic withdrawal symptoms and laxatives and antiemetics as needed; consider supervised detoxification with other providers or programmes.</li><li>Warn that pain worsens transiently during withdrawal; most patients improve once opioids are withdrawn.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")} or ${dr("gabapentin")} as neuromodulators; avoid benzodiazepines and further opioid escalation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients attending emergency departments: a written plan preventing parenteral opioid is the key intervention.</li><li>Patients with alarm features: investigate fully before applying the diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pain worse during taper", "Expected and transient — warn in advance"],["Patient insists the opioid helps", "Point to the soar-and-crash pattern and rising baseline"],["Abrupt stop attempted", "Likely to fail; plan a programme instead"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Escalating opioid dependence, repeated hospital admission, opioid-induced constipation and bowel dysfunction, overdose.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent review during the taper with continuing neuromodulator and psychological treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic abdominal pain on escalating opioids", [F.s("Apply the criteria; exclude alarm features and structural causes; assess the dose-pain pattern"), F.a, F.d("Pain worsens with escalating opioid in a soar-and-crash pattern?"), F.b([["Yes", F.e("Narcotic bowel syndrome: neuromodulator and psychological treatment first, then taper")], ["No", F.e("Continue the search for a structural or other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating the opioid", "Worsens the pain it treats", "Recognise the paradox"],["Abrupt withdrawal", "Programme collapses", "Neuromodulator and agreement first"],["No written emergency plan", "Parenteral opioid perpetuates it", "Put the plan in the notes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the central paradox?", "The opioid causes the pain it is given for.")}
${qa("Intern/MO", "What is started before tapering?", "A neuromodulator and psychological treatment.")}
${qa("Specialist", "What happens to pain during withdrawal?", "It worsens transiently, then improves.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rome IV diagnostic criteria for narcotic bowel syndrome (via search summary). <a href="https://www.mdcalc.com/calc/10313/rome-iv-diagnostic-criteria-narcotic-bowel-syndrome-" target="_blank" rel="noopener">MDCalc</a></li>
<li id="ref-2">Narcotic bowel syndrome (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK493207" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria and temporal requirements, alarm features, exclusion requirement, sequencing of non-opioid treatment before withdrawal, improvement after withdrawal, prevalence", "<span class='warn'>Search summary</span>", "Rome IV summaries/StatPearls"],["The paradox and its clinical signature, central sensitisation explanation, programme structure with explicit agreement, transient worsening during withdrawal, written emergency plan", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nbscalc2"]], "qc")}
` }
]
});
