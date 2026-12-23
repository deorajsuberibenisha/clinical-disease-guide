/* Iron studies interpretation (ferritin, transferrin saturation, serum iron) — NEW (batch N-168, 22 Dec 2026). Related: anaemia-adult, anaemia-child, anaemia-preg, fbc-interpretation, wilson-haemochromatosis, ckd-adult, hf-adult, heavy-menstrual-bleeding-adolescent, ugib-adult, colorectal-cancer-adult, coeliac-malabsorption, thal-child. Sources (search summaries): BSG guidelines for iron deficiency anaemia in adults 2021 (Gut 70:2030; BSG IRONDE): confirm iron deficiency with iron studies before investigation; serum ferritin single most useful marker; TSAT helpful if false-normal ferritin suspected. BMJ clinical review (doi 10.1136/bmj.j2513): ferritin acute-phase — raised in liver disease, malignancy, infection, inflammation; normal ferritin may not exclude deficiency. PMC review/table: IDA low ferritin, low TSAT, high TIBC; ACD normal/high ferritin, low iron/TSAT; TSAT alone poor sensitivity/specificity; ferritin up to ~100 µg/L with inflammation suggests deficiency. Ferritin &lt; 15/30 thresholds, TSAT &lt; 20%, high ferritin causes (metabolic syndrome, alcohol), HF/CKD definitions (ferritin &lt; 100 or 100–299 with TSAT &lt; 20%) recalled, marked. Calculator: ironcalc. */
registerPage({
id: "iron-studies-interpretation",
title: "Iron studies interpretation (ferritin, transferrin saturation, serum iron)",
subtitle: "Iron studies separate iron deficiency from anaemia of inflammation and iron overload. Low ferritin means iron deficiency. Ferritin is an acute-phase protein, though, so infection, inflammation, liver disease and cancer can push it into the normal range even when iron stores are empty. Read ferritin with transferrin saturation and CRP. Always look for the cause of iron deficiency, including GI blood loss in men and post-menopausal women.",
age: "All ages", specs: ["medicine","paeds","obg"],
keywords: ["iron studies","ferritin","transferrin saturation","TSAT","serum iron","TIBC","iron deficiency test","anaemia of chronic disease","anaemia of inflammation","high ferritin","iron overload test","functional iron deficiency"],
related: ["anaemia-adult","anaemia-child","anaemia-preg","fbc-interpretation","wilson-haemochromatosis","ckd-adult","hf-adult","ugib-adult","colorectal-cancer-adult","coeliac-malabsorption","thal-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ferritin is the single most useful marker of iron deficiency;${r(1)} it is an acute-phase protein, so a normal value can hide deficiency in inflammation;${r(2)} add TSAT and CRP.${r(1,3)}</p>
<div class="glance">
<div><h4>Low ferritin</h4><p>= iron deficiency.</p></div>
<div><h4>Inflammation</h4><p>Ferritin &lt; 100 may still be deficient.</p></div>
<div><h4>TSAT</h4><p>&lt; 20% low.</p></div>
<div><h4>High ferritin</h4><p>Usually inflammation/liver.</p></div>
<div><h4>Overload</h4><p>TSAT &gt; 45%.</p></div>
<div><h4>Always</h4><p>Find the cause.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ferritin is available at JDWNRH and regional referral hospitals; where it is unavailable, a therapeutic trial of oral iron with Hb recheck at 2–4 weeks is reasonable in suspected iron deficiency ${LB.loc()}. Hookworm, heavy menstrual bleeding, pregnancy, H. pylori and gastric cancer are important local causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Iron deficiency is the commonest nutritional deficiency worldwide and can occur without anaemia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Tests explained", html: `
${tbl(["Test", "Meaning", "Pitfalls"], [["Ferritin", "Iron stores", "Raised by inflammation, liver disease, alcohol, cancer"],["Transferrin saturation (TSAT)", "Iron available for red cells", "Diurnal variation, falls with inflammation"],["Serum iron", "Circulating iron", "Fluctuates; not useful alone"],["TIBC/transferrin", "Iron-binding capacity", "High in deficiency, low in inflammation/malnutrition"],["Reticulocyte Hb / soluble transferrin receptor", "Functional iron supply", "Not widely available"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ferritin cut-offs vary: &lt; 15 µg/L (WHO, specific), &lt; 30 (more sensitive), &lt; 100 with inflammation, CKD or heart failure ${LB.exp()}.${r(1,3)}</p>
` },

{ id: "presentation", title: "Patterns", html: `
${tbl(["Pattern", "Ferritin", "TSAT", "TIBC"], [["Iron deficiency", "Low", "Low", "High"],["Anaemia of inflammation", "Normal/high", "Low", "Low/normal"],["Mixed (deficiency + inflammation)", "Normal-ish (&lt; 100)", "Low", "Normal"],["Iron overload", "High", "High (&gt; 45%)", "Low/normal"],["Thalassaemia trait", "Normal", "Normal", "Normal"]])}
` },

{ id: "ddx", title: "Differential of microcytosis", html: `
<p>Iron deficiency, thalassaemia trait (normal ferritin, high RBC count), anaemia of inflammation, sideroblastic anaemia, lead poisoning.</p>
` },

{ id: "invest", title: "Investigating iron deficiency", html: `
<ul><li>Men and post-menopausal women: upper and lower GI investigation; coeliac serology.${r(1)}</li><li>Pre-menopausal women: menstrual history; GI investigation if GI symptoms, age ≥ 50 or family history.</li><li>Children: diet, worms, milk excess.</li></ul>
` },

{ id: "staging", title: "Iron studies interpreter", html: `
<p>Enter results: the tool interprets the pattern.</p>
<div class="calc" data-calc="ironcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral iron once daily or alternate days (better absorption) ${LB.exp()}; continue 3 months after Hb normal.</li><li>IV iron: intolerance, malabsorption, CKD, HF, late pregnancy, ongoing losses.</li><li>High ferritin: check CRP, liver tests, alcohol, TSAT; TSAT &gt; 45% → test for haemochromatosis.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ferrous")}; ${dr("iron_sucrose")} (IV); ${dr("albendazole")} for hookworm; ${dr("vitamin_b12")} / ${dr("folic_acid")} if mixed deficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: ferritin &lt; 30 = deficiency ${LB.exp()}.</li><li>CKD/HF: iron deficiency if ferritin &lt; 100, or 100–299 with TSAT &lt; 20% ${LB.exp()}.</li><li>Children: higher prevalence; diet counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["RA patient, Hb 9.8, ferritin 80, TSAT 12%", "Likely combined deficiency — treat iron, investigate"],["Ferritin 900, TSAT 30%, fatty liver", "Metabolic hyperferritinaemia — not overload"],["Man 60, ferritin 6", "Urgent GI investigation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed GI cancer; unnecessary iron in overload; iron poisoning in children (keep tablets safe).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb at 2–4 weeks (should rise ~10–20 g/L); ferritin after course.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected iron problem", [F.s("Ferritin, TSAT, CRP, FBC"), F.a, F.d("Ferritin low (or &lt; 100 with inflammation and TSAT &lt; 20%)?"), F.b([["Yes", F.e("Iron deficiency — find cause, replace")], ["No", F.e("Inflammation / overload / thalassaemia — interpret pattern")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal ferritin excludes deficiency", "Missed IDA in inflammation", "Check CRP, TSAT"],["Iron without finding cause", "Missed cancer", "Investigate"],["High ferritin = haemochromatosis", "Unnecessary venesection", "Check TSAT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Best single test for iron deficiency?", "Serum ferritin.")}
${qa("Intern/MO", "Why can ferritin mislead?", "Acute-phase protein — raised in inflammation.")}
${qa("Specialist", "TSAT threshold suggesting overload?", "&gt; 45%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Snook J, et al. BSG guidelines for the management of iron deficiency anaemia in adults. Gut 2021 (via search summary). <a href="https://gut.bmj.com/content/gutjnl/70/11/2030.full.pdf" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">Iron studies clinical review. BMJ 2017 (doi 10.1136/bmj.j2513) (via search summary). <a href="https://www.doi.org/10.1136/bmj.j2513" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">Anaemia of chronic disease review (PMC8515119) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8515119/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Ferritin role, patterns, TSAT limits", "<span class='warn'>Search summary</span>", "BSG/BMJ"],["Cut-offs, CKD/HF definitions", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ironcalc"]], "qc")}
` }
]
});
