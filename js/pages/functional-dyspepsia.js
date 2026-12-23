/* Functional dyspepsia — NEW (batch N-253, 22 Dec 2026). Related: apd-adult, ibs-adult, gastroparesis, gastric-cancer-adult, bloating-approach, coeliac-malabsorption, gerd-adult, anxiety-adult, depression-adult, chronic-pain. Sources: the batch search did not return Rome IV dyspepsia content — content recalled from Rome IV criteria (Stanghellini et al., Gastroenterology 2016), BSG guidelines on functional dyspepsia (Black et al., Gut 2022), ACG/CAG dyspepsia guideline (Moayyedi 2017), and Asian consensus on FD, marked. Calculator: fdcalc. */
registerPage({
id: "functional-dyspepsia",
title: "Functional dyspepsia",
subtitle: "Functional dyspepsia (FD) is the commonest cause of dyspepsia (affecting about 7–10% of adults). It is a disorder of gut–brain interaction. Rome IV: one or more of bothersome postprandial fullness, early satiety, epigastric pain or epigastric burning, with no structural disease (including at endoscopy if done). Symptoms present for 3 months, with onset at least 6 months before. Subtypes: Postprandial distress syndrome (PDS): meal-induced fullness or early satiety, at least 3 days a week; Epigastric pain syndrome (EPS): epigastric pain or burning, at least 1 day a week; Overlap is common, with IBS and GORD as well; Alarm features needing endoscopy: Age over 55–60 with weight loss, dysphagia, persistent vomiting, GI bleeding or anaemia, an abdominal mass, a family history of gastric cancer; In high-incidence regions (Asia, including Bhutan) a lower age threshold, around 40–45, is often used; Management (BSG 2022, ACG/CAG 2017): Explain the gut–brain model; build a therapeutic relationship; Test and treat Helicobacter pylori (urea breath test or stool antigen) in all; Regular aerobic exercise; small, low-fat meals; First line: PPI (standard dose, 4–8 weeks; especially EPS; stop if no response); Second line: low-dose tricyclic antidepressant (amitriptyline 10 mg, titrating to 30–50 mg) as a gut–brain neuromodulator; Prokinetics for PDS (not long-term metoclopramide: tardive dyskinesia; domperidone has QT risk); Mirtazapine (early satiety with weight loss), or an SSRI or SNRI is not effective in FD alone; Gut-directed psychological therapy (CBT, hypnotherapy); Avoid repeated endoscopy and opioids;",
age: "Adults", specs: ["gi","medicine"],
keywords: ["functional dyspepsia","Rome IV dyspepsia","postprandial distress syndrome","epigastric pain syndrome","early satiety","test and treat H pylori","PPI dyspepsia","amitriptyline neuromodulator","prokinetic dyspepsia","dyspepsia alarm features endoscopy","gut brain interaction","mirtazapine early satiety"],
related: ["apd-adult","ibs-adult","gastroparesis","gastric-cancer-adult","bloating-approach","coeliac-malabsorption","gerd-adult","anxiety-adult","depression-adult","chronic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fullness, early satiety, epigastric pain or burning for ≥ 3 months with no structural cause: functional dyspepsia (PDS or EPS); endoscope if alarm features or older age (lower age threshold in Asia); test and treat H. pylori, PPI first, then low-dose amitriptyline, prokinetics for PDS, exercise and gut–brain explanation; avoid repeated scopes and opioids.${r(1,2,3)}</p>
<div class="glance">
<div><h4>PDS</h4><p>Fullness, satiety.</p></div>
<div><h4>EPS</h4><p>Pain, burning.</p></div>
<div><h4>Alarm</h4><p>Endoscope.</p></div>
<div><h4>All</h4><p>H. pylori test.</p></div>
<div><h4>1st</h4><p>PPI.</p></div>
<div><h4>2nd</h4><p>TCA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Gastric cancer is relatively common in Bhutan and H. pylori prevalence is high — use a low threshold for endoscopy in people over 40 with new dyspepsia and treat H. pylori in all; omeprazole and amitriptyline are on the essential list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, chronic, relapsing; not dangerous but disabling ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired accommodation, delayed emptying, visceral hypersensitivity, duodenal eosinophilia, post-infection, psychological factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Endoscopy age threshold; empirical PPI vs H. pylori first.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Epigastric pain/burning, fullness, early satiety, bloating, nausea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Peptic ulcer, gastric cancer, GORD, gastroparesis, biliary pain, coeliac, drugs (NSAIDs).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, coeliac serology, H. pylori test.</li><li>Endoscopy if alarm or older age.</li></ul>
` },

{ id: "staging", title: "FD tool", html: `
<p>Tick symptoms and risk features: the tool classifies and suggests next steps.</p>
<div class="calc" data-calc="fdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>H. pylori, PPI, TCA, prokinetic, psychology.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("amitriptyline")}; ${dr("metoclopramide")} (short term only); H. pylori eradication (${dr("clarithromycin")} + ${dr("amoxicillin")} + PPI, per local resistance).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older: low threshold for endoscopy.</li><li>Weight loss with early satiety: exclude cancer; consider mirtazapine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["45-year-old Bhutanese, new dyspepsia, weight loss", "Urgent endoscopy"],["Normal scope, H. pylori negative, PPI failed", "Low-dose amitriptyline"],["Requests third endoscopy", "Explain FD; avoid repeat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced quality of life, weight loss, anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 8–12 weeks; step treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dyspepsia", [F.s("Alarm features / age?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Endoscopy")], ["No", F.e("H. pylori test-and-treat → PPI → TCA")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term PPI without benefit", "Side effects", "Stop non-responders"],["Missing gastric cancer", "Late diagnosis", "Alarm features, Asian thresholds"],["Opioids for pain", "Worse symptoms", "Neuromodulators"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two FD subtypes?", "PDS and EPS.")}
${qa("Intern/MO", "First test?", "H. pylori.")}
${qa("Specialist", "Second-line drug?", "Low-dose TCA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Black CJ, et al. BSG guidelines on functional dyspepsia (Gut 2022) (recalled, not searched). <a href="https://gut.bmj.com/content/71/9/1697" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">Moayyedi P, et al. ACG/CAG guideline: dyspepsia (2017) (recalled). <a href="https://journals.lww.com/ajg/fulltext/2017/07000/acg_and_cag_clinical_guideline__management_of.11.aspx" target="_blank" rel="noopener">AJG</a></li>
<li id="ref-3">Stanghellini V, et al. Rome IV gastroduodenal disorders (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27147122/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "fdcalc"]], "qc")}
` }
]
});
