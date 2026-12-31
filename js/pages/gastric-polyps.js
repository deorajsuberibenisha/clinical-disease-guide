/* Gastric polyps — NEW (batch N-387, 22 Dec 2026). Related: gastric-cancer-adult, familial-adenomatous-polyposis, neuroendocrine-tumours, colorectal-polyps, functional-dyspepsia, microcytic-anaemia-approach, post-gastrectomy, lynch-syndrome, gastric-antral-vascular-ectasia, vitamin-b12-deficiency. Sources (search summaries): AGA Clinical Practice Update on gastric polyps (epocrates summary — H. pylori test-and-treat, index resection, PPI continuation, FGP no surveillance); BSG guidelines on gastric premalignant conditions (Gut 2019 — biopsy intervening mucosa, eradicate H. pylori, controversy); CCJM 2023 gastric polyp review (FGP appearance); Nat Rev Gastro 2009; PMC3992058, PMC11591925, PMC11346164. Polyp types, risks, FAP link, NET type 1, bleeding, adenoma surveillance recalled, marked. Calculator: gpcalc. */
registerPage({
id: "gastric-polyps",
title: "Gastric polyps",
subtitle: "AGA Clinical Practice Update and BSG 2019 guideline (via search summary): test and treat H. pylori in all patients with hyperplastic or adenomatous gastric polyps; resect most solitary gastric polyps at index endoscopy for diagnosis and therapy; biopsy the surrounding non-polypoid mucosa (BSG) — surveillance driven by background mucosa (atrophy, intestinal metaplasia); non-dysplastic sporadic fundic gland polyps need no surveillance; patients on PPIs for valid reasons need not stop them for fundic gland polyps (consider stopping if > 20 polyps or > 1 cm); fundic gland polyps typically multiple, small (< 1 cm), smooth and glassy; no consensus on several points. Recalled: types — fundic gland (commonest in West, PPI-associated), hyperplastic (H. pylori, atrophic gastritis; malignant risk in > 1 cm), adenomas (premalignant, remove all), neuroendocrine (type 1 with autoimmune gastritis), inflammatory fibroid, GIST (submucosal); many fundic gland polyps in a young person or with duodenal adenomas → FAP; hyperplastic polyps may bleed (anaemia) or obstruct; surveillance endoscopy after adenoma at 1 year;",
age: "Adults", specs: ["gi"],
keywords: ["gastric polyp","stomach polyp","fundic gland polyp","hyperplastic gastric polyp","gastric adenoma","PPI polyps","polyp in stomach endoscopy","gastric polyp H pylori"],
related: ["gastric-cancer-adult","familial-adenomatous-polyposis","neuroendocrine-tumours","colorectal-polyps","functional-dyspepsia","microcytic-anaemia-approach","post-gastrectomy","lynch-syndrome","gastric-antral-vascular-ectasia","vitamin-b12-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Polyps in the stomach are usually found by chance at endoscopy; most are small glassy fundic gland polyps (often linked to long-term PPI use) that are harmless and need no follow-up, while hyperplastic polyps (linked to H. pylori and gastritis) and adenomas can become cancerous — remove solitary or larger polyps, biopsy the surrounding stomach lining, test and treat H. pylori, and think of FAP when there are very many fundic gland polyps in a young person.${r(1,2)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Fundic gland.</p></div>
<div><h4>Risky</h4><p>Adenoma, large hyperplastic.</p></div>
<div><h4>Do</h4><p>Remove, biopsy around.</p></div>
<div><h4>H. pylori</h4><p>Test, treat.</p></div>
<div><h4>PPI</h4><p>Continue if needed.</p></div>
<div><h4>Many, young</h4><p>Think FAP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, H. pylori and gastric cancer are common, so hyperplastic polyps and adenomas matter; endoscopy is available at JDWNRH and regional referral hospitals — send polyps and surrounding mucosa for histology and eradicate H. pylori with the national regimen ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in about 1–6% of upper endoscopies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fundic gland polyps arise from oxyntic gland cystic dilatation (PPI, APC/β-catenin); hyperplastic polyps from regenerative response to chronic inflammation; adenomas from dysplastic epithelium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size thresholds for removal; surveillance intervals.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually asymptomatic.</li><li>Iron deficiency anaemia (bleeding), rarely obstruction.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>GIST/submucosal lesions, early gastric cancer, NET, xanthoma, ectopic pancreas.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Endoscopy with polypectomy or biopsy; biopsy of antrum and body (Sydney protocol).</li><li>H. pylori testing; FBC, ferritin, B12/gastrin if atrophy.</li></ul>
` },

{ id: "staging", title: "Gastric polyp tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="gpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resect solitary/larger polyps and all adenomas.${r(1,2)}</li><li>H. pylori eradication; repeat test of cure.</li><li>Fundic gland polyps without dysplasia: no surveillance.</li><li>Surveillance per background mucosa (atrophy/metaplasia) or adenoma (1 year).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>H. pylori: ${dr("omeprazole")} + ${dr("amoxicillin")} + ${dr("clarithromycin")} per national guidance.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>FAP: duodenal surveillance.</li><li>Autoimmune gastritis: NET type 1, B12.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Multiple 3 mm glassy polyps on PPI", "Biopsy a few, no surveillance"],["2 cm hyperplastic polyp", "Resect, biopsy mucosa, treat H. pylori"],["Adenoma removed", "Endoscopy at 1 year"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, malignant change, post-polypectomy bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per histology and background mucosa.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gastric polyp", [F.s("Biopsy/resect, mucosa biopsies"), F.a, F.d("Adenoma or large hyperplastic?"), F.b([["Yes", F.e("Resect, H. pylori, surveillance")], ["No", F.e("No follow-up (FGP)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping needed PPI", "Symptoms/bleeding", "Continue"],["Not biopsying surrounding mucosa", "Missed atrophy/IM", "Sydney biopsies"],["Ignoring many FGPs in young person", "Missed FAP", "Colonoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest gastric polyp?", "Fundic gland polyp.")}
${qa("Intern/MO", "Infection to test for?", "H. pylori.")}
${qa("Specialist", "Polyp always removed?", "Adenoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AGA update on gastric polyps (via search summary). <a href="https://www.epocrates.com/online/article/gastric-polyps-aga-update-clarifies-management-surveillance-and-ppi-use" target="_blank" rel="noopener">epocrates</a></li>
<li id="ref-2">Gastric polyps review (via search summary). <a href="https://www.ccjm.org/content/90/3/157.full.pdf" target="_blank" rel="noopener">CCJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["H. pylori, resection, PPI, surveillance", "<span class='warn'>Search summary</span>", "AGA, BSG"],["Types, FAP, NET", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gpcalc"]], "qc")}
` }
]
});
