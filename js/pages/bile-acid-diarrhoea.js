/* Bile acid diarrhoea — NEW (batch N-253, 22 Dec 2026). Related: chronic-diarrhoea-adult, ibs-adult, microscopic-colitis, crohns-adult, coeliac-malabsorption, faecal-tests-interpretation, short-bowel-syndrome, gallstones-adult, chronic-pancreatitis-adult, faecal-incontinence. Sources: no search run for this topic this batch — content recalled from BSG guidelines for the investigation of chronic diarrhoea in adults (Arasaradnam et al., Gut 2018: SeHCAT or empirical sequestrant trial), Walters/Pattni reviews (types 1–3), and NICE DG44 SeHCAT (2021), marked. Calculator: badcalc. */
registerPage({
id: "bile-acid-diarrhoea",
title: "Bile acid diarrhoea",
subtitle: "Bile acid diarrhoea (BAD) is excess bile acids reaching the colon, causing secretory, watery diarrhoea, urgency and nocturnal stools. It is common (about 1% of adults; up to 30% of people labelled IBS-D) and underdiagnosed. Types: Type 1: ileal disease or resection (Crohn's, radiation); Type 2: primary or idiopathic (overproduction from reduced FGF19 feedback); Type 3: other causes: post-cholecystectomy, coeliac disease, microscopic colitis, chronic pancreatitis, SIBO, metformin, radiation, diabetes; Diagnosis: SeHCAT scan: 7-day retention under 15% supports BAD. Under 10% is moderate; under 5% is severe and predicts response; Fasting serum 7α-hydroxy-4-cholesten-3-one (C4), raised; 48-hour faecal bile acids; Where tests are unavailable, a trial of bile acid sequestrant is acceptable (BSG 2018); Treatment: Bile acid sequestrant: colestyramine 4 g once to four times daily (start low; separate from other drugs by 1 hour before or 4–6 hours after; bloating and constipation), colesevelam (better tolerated; tablets), colestipol; Low-fat diet helps; Loperamide as an adjunct; Treat underlying causes; Obeticholic acid (an FXR agonist) is under investigation; Check fat-soluble vitamins (and B12 in ileal disease);",
age: "Adults", specs: ["gi","medicine"],
keywords: ["bile acid diarrhoea","bile acid malabsorption","SeHCAT scan 15%","serum C4","colestyramine","colesevelam","IBS-D bile acid","post-cholecystectomy diarrhoea","ileal resection diarrhoea","Crohn ileal bile acid","chronic watery diarrhoea","BSG 2018 chronic diarrhoea"],
related: ["chronic-diarrhoea-adult","ibs-adult","microscopic-colitis","crohns-adult","coeliac-malabsorption","faecal-tests-interpretation","short-bowel-syndrome","gallstones-adult","chronic-pancreatitis-adult","faecal-incontinence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic watery diarrhoea with urgency or nocturnal stools — especially after ileal resection, Crohn's, cholecystectomy or "IBS-D" — think bile acid diarrhoea; confirm with SeHCAT (&lt; 15% retention) or serum C4, or give a trial of colestyramine; separate it from other medicines; treat the cause.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Watery, urgent.</p></div>
<div><h4>After</h4><p>Ileal/cholecystectomy.</p></div>
<div><h4>Test</h4><p>SeHCAT &lt; 15%.</p></div>
<div><h4>No test</h4><p>Trial.</p></div>
<div><h4>Drug</h4><p>Colestyramine.</p></div>
<div><h4>Separate</h4><p>Other meds.</p></div>
</div>
${box("bt", "Bhutan note", `<p>SeHCAT and C4 tests are not available in Bhutan — an empirical sequestrant trial is reasonable once infection, coeliac disease and colorectal cancer are excluded; colestyramine may need special procurement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, underdiagnosed, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bile acids stimulate colonic secretion and motility; failed ileal reabsorption or overproduction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Test first vs empirical trial.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Watery stools, urgency, nocturnal diarrhoea, incontinence.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IBS-D, microscopic colitis, coeliac, SIBO, pancreatic insufficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SeHCAT, C4; coeliac serology, faecal calprotectin, FIT.</li></ul>
` },

{ id: "staging", title: "BAD tool", html: `
<p>Enter SeHCAT and features: the tool grades severity and suggests treatment.</p>
<div class="calc" data-calc="badcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sequestrant, diet, cause.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Colestyramine; colesevelam; ${dr("loperamide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-cholecystectomy: common.</li><li>Ileal resection &gt; 100 cm: fat malabsorption — sequestrants may worsen steatorrhoea.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["IBS-D unresponsive, nocturnal stools", "SeHCAT or trial colestyramine"],["Crohn's ileal resection 30 cm, diarrhoea", "Type 1 BAD — sequestrant"],["On levothyroxine + colestyramine", "Separate dosing by 4 h"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Incontinence, fat-soluble vitamin deficiency.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Titrate to lowest effective dose.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic watery diarrhoea", [F.s("Exclude red flags, coeliac, colitis"), F.a, F.d("SeHCAT available?"), F.b([["Yes", F.e("< 15% → sequestrant")], ["No", F.e("Empirical colestyramine trial")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling all as IBS", "Missed treatable cause", "Think BAD"],["Co-administering drugs", "Reduced absorption", "Separate"],["High starting dose", "Bloating, stopping", "Start low"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SeHCAT cut-off?", "&lt; 15% retention.")}
${qa("Intern/MO", "Treatment?", "Bile acid sequestrant.")}
${qa("Specialist", "Type 2 mechanism?", "Reduced FGF19 feedback.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arasaradnam RP, et al. BSG chronic diarrhoea guidelines (Gut 2018) (recalled, not searched). <a href="https://gut.bmj.com/content/67/8/1380" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">NICE DG44. SeHCAT for bile acid diarrhoea (recalled). <a href="https://www.nice.org.uk/guidance/dg44" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Walters JRF, Pattni SS. Managing bile acid diarrhoea (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/21180607/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, tests, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "badcalc"]], "qc")}
` }
]
});
